import { Request, Reply, emptyView, timeout } from '@tks/contracts';
import type { RequestMessage, ReplyMessage } from '@tks/contracts';
import { authorize, FIXTURE_V1_STAMP } from '@tks/source-policy';
import { panelSender } from './guards.ts';
import { z } from 'zod';
type Lease = {
    tabId: number;
    url: string;
    documentId: string;
    generation: number;
    grantStamp?: string;
};
const LeaseSchema = z.strictObject({ tabId: z.number().int().nonnegative(), url: z.string(), documentId: z.string(), generation: z.number().int().nonnegative(), grantStamp: z.string().max(80).optional() });
const key = (tabId: number) => `lease:${tabId}`;
const epochs = new Map<number, number>();
const epoch = (tabId: number) => epochs.get(tabId) || 0;
async function storedLease(tabId: number): Promise<Lease | undefined> {
    const parsed = LeaseSchema.safeParse((await chrome.storage.session.get(key(tabId)))[key(tabId)]);
    return parsed.success && parsed.data.tabId === tabId ? parsed.data : undefined;
}
async function lease(tabId: number): Promise<Lease | undefined> {
    const stored = await storedLease(tabId);
    return stored?.grantStamp === FIXTURE_V1_STAMP ? stored : undefined;
}
async function revoke(tabId: number) {
    epochs.set(tabId, epoch(tabId) + 1);
    // Old revisions can be used only for targeted cleanup, never as authority.
    const current = await storedLease(tabId);
    await chrome.storage.session.remove(key(tabId));
    if (current?.documentId)
        await chrome.tabs.sendMessage(tabId, { channel: 'tks-broker', ...message('CANCEL', current) }, { documentId: current.documentId }).catch(() => undefined);
}
function message(action: RequestMessage['action'], current: Lease): RequestMessage { return { v: 1, requestId: crypto.randomUUID(), action, tabId: current.tabId, documentId: current.documentId, generation: current.generation }; }
// Recovery is deliberately fail-closed. A worker restart resets previous leases;
// content also has a heartbeat watchdog, independent of worker lifetime.
const ready = (async () => {
    const saved = await chrome.storage.session.get(null);
    for (const name of Object.keys(saved).filter(name => name.startsWith('lease:')))
        await revoke(Number(name.slice(6)));
})();
chrome.action.onClicked.addListener(tab => {
    if (tab.id === undefined)
        return;
    const tabId = tab.id;
    // Must be invoked synchronously in the browser gesture handler.
    const opening = chrome.sidePanel?.open ? chrome.sidePanel.open({ tabId }) : Promise.reject(new Error('Side Panel unavailable'));
    void opening.catch(async () => {
        const popup = await chrome.windows.create({ url: chrome.runtime.getURL('sidepanel.html'), type: 'popup', width: 390, height: 740 });
        if (popup?.id !== undefined)
            await chrome.storage.session.set({ [`fallback:${popup.id}`]: tabId });
    });
    void ready.then(async () => {
        await revoke(tabId);
        const activationEpoch = epoch(tabId);
        const active = await chrome.tabs.get(tabId).catch(() => null);
        if (active?.active && active.url === tab.url && authorize(tab.url || '').allowed && epoch(tabId) === activationEpoch) {
            await chrome.storage.session.set({ [key(tabId)]: { tabId, url: tab.url, documentId: '', generation: 0, grantStamp: FIXTURE_V1_STAMP } });
            if (epoch(tabId) !== activationEpoch) await revoke(tabId);
        }
    });
});
chrome.tabs.onActivated.addListener(({ tabId, windowId }) => {
    void ready.then(async () => {
        const saved = await chrome.storage.session.get(null);
        for (const name of Object.keys(saved).filter(name => name.startsWith('lease:'))) {
            const other = Number(name.slice(6));
            if (other === tabId)
                continue;
            const tab = await chrome.tabs.get(other).catch(() => null);
            if (!tab || tab.windowId === windowId)
                await revoke(other);
        }
    });
});
chrome.tabs.onUpdated.addListener((tabId, change) => { if (change.status === 'loading' || change.url)
    void ready.then(() => revoke(tabId)); });
chrome.tabs.onRemoved.addListener(tabId => { void ready.then(() => revoke(tabId)); });
chrome.permissions.onRemoved.addListener(() => { void ready.then(async () => { const saved = await chrome.storage.session.get(null); for (const name of Object.keys(saved).filter(name => name.startsWith('lease:')))
    await revoke(Number(name.slice(6))); }); });
const queues = new Map<number, Promise<unknown>>();
chrome.runtime.onMessage.addListener((raw, sender, respond) => {
    if (!panelSender(sender, chrome.runtime.id))
        return false;
    const parsed = Request.safeParse(raw);
    if (!parsed.success) {
        respond({ requestId: 'invalid', ok: false, error: { code: 'INVALID_MESSAGE', message: 'Invalid command.', retryable: false } });
        return false;
    }
    const request = parsed.data;
    const job = (queues.get(request.tabId) || Promise.resolve()).catch(() => undefined).then(() => handle(request));
    queues.set(request.tabId, job);
    void job.then(respond).finally(() => { if (queues.get(request.tabId) === job)
        queues.delete(request.tabId); });
    return true;
});
async function handle(request: RequestMessage): Promise<ReplyMessage> {
    await ready;
    const requestEpoch = epoch(request.tabId);
    const fail = (code: NonNullable<ReplyMessage['error']>['code'], text: string): ReplyMessage => ({ requestId: request.requestId, ok: false, error: { code, message: text, retryable: code === 'UNAVAILABLE' } });
    try {
        const tab = await chrome.tabs.get(request.tabId);
        if (!tab.active || !authorize(tab.url || '').allowed) {
            await revoke(request.tabId);
            return fail('DENIED', authorize(tab.url || '').reason);
        }
        let current = await storedLease(request.tabId);
        if (!current || current.grantStamp !== FIXTURE_V1_STAMP || current.url !== tab.url) {
            if (current) await revoke(request.tabId);
            return fail('DENIED', 'Click the extension toolbar on this fixture to authorize its current tab.');
        }
        if (request.action === 'STATUS' && !current.documentId)
            return { requestId: request.requestId, ok: true, view: { ...emptyView(request.tabId), message: 'Fixture authorized. Start Selection to inspect structure.' } };
        if (request.action === 'START' && !current.documentId) {
            const results = await chrome.scripting.executeScript({ target: { tabId: request.tabId, frameIds: [0] }, files: ['content.js'], world: 'ISOLATED' });
            const documentId = results[0]?.documentId;
            // Navigation/tab-switch may have revoked consent during injection.
            const after = await chrome.tabs.get(request.tabId);
            const stillCurrent = await lease(request.tabId);
            if (!documentId || !after.active || after.url !== current.url || stillCurrent?.url !== current.url ||
                epoch(request.tabId) !== requestEpoch || !authorize(current.url).allowed) {
                await revoke(request.tabId);
                return fail('STALE_DOCUMENT', 'Document changed. Activate the toolbar again.');
            }
            current = { ...current, documentId };
            await chrome.storage.session.set({ [key(request.tabId)]: current });
        }
        if (epoch(request.tabId) !== requestEpoch || !authorize(current.url).allowed) {
            await revoke(request.tabId);
            return fail('STALE_DOCUMENT', 'Authorization changed. Activate the toolbar again.');
        }
        if (!current.documentId)
            return fail('INVALID_SELECTION', 'Start Selection first.');
        if (!['START', 'STATUS', 'CANCEL'].includes(request.action) && (request.documentId !== current.documentId || request.generation !== current.generation))
            return fail('STALE_DOCUMENT', 'Selection changed. Refresh and reselect.');
        const command = { ...request, documentId: current.documentId, generation: current.generation, channel: 'tks-broker' };
        const reply = Reply.parse(await timeout(chrome.tabs.sendMessage(request.tabId, command, { documentId: current.documentId })));
        if (reply.requestId !== request.requestId || (reply.view && (reply.view.tabId !== current.tabId || reply.view.documentId !== current.documentId)))
            return fail('STALE_DOCUMENT', 'Mismatched document response.');
        const latest = await lease(request.tabId);
        if (!latest || latest.documentId !== current.documentId || latest.url !== current.url ||
            epoch(request.tabId) !== requestEpoch || !authorize(current.url).allowed) {
            if (epoch(request.tabId) === requestEpoch && latest?.documentId === current.documentId)
                await revoke(request.tabId);
            return fail('STALE_DOCUMENT', 'Authorization changed while the request was running.');
        }
        if (reply.view)
            await chrome.storage.session.set({ [key(request.tabId)]: { ...current, generation: reply.view.generation } });
        if (epoch(request.tabId) !== requestEpoch || !authorize(current.url).allowed) {
            await revoke(request.tabId);
            return fail('STALE_DOCUMENT', 'Authorization changed while saving selection state.');
        }
        return reply;
    }
    catch (error) {
        await revoke(request.tabId);
        return fail(error instanceof Error && error.message === 'TIMEOUT' ? 'TIMEOUT' : 'UNAVAILABLE', 'Page connection lost. Click the toolbar and start again.');
    }
}
