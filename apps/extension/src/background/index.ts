import { Request, Reply, emptyView, timeout } from '@tks/contracts';
import type { RequestMessage, ReplyMessage } from '@tks/contracts';
import { authorize, FIXTURE_V1_STAMP } from '@tks/source-policy';
import { isCurrentFixtureInspection, makeFixtureAuthorityReader } from '@tks/source-policy/fixture-owner-authority';
import type { FixtureV2Inspection } from '@tks/source-policy/fixture-owner-authority';
import { panelSender } from './guards.ts';
import { z } from 'zod';
type Lease = {
    tabId: number;
    url: string;
    documentId: string;
    generation: number;
    grantStamp?: string;
};
const LeaseSchema = z.strictObject({ tabId: z.number().int().nonnegative(), url: z.string(), documentId: z.string(), generation: z.number().int().nonnegative(), grantStamp: z.string().max(110).optional() });
type Inspection = { stamp: string; grant?: FixtureV2Inspection };
const readAuthority = makeFixtureAuthorityReader(async file => {
    const url = chrome.runtime.getURL(file);
    const response = await fetch(url, { redirect: 'error', cache: 'no-store' });
    if (!response.ok || response.url !== url) throw Error('Protected local asset unavailable');
    return new Uint8Array(await response.arrayBuffer());
});
const stillCurrent = (permit: Inspection, url: string) => permit.grant ? isCurrentFixtureInspection(permit.grant, url) : authorize(url).allowed;
async function inspection(url: string): Promise<Inspection | null> {
    if (!authorize(url).allowed) return null;
    const policy = await readAuthority();
    const permit = policy.mode === 'V1_INSPECT' ? { stamp: FIXTURE_V1_STAMP } :
        policy.mode === 'V2_INSPECT' ? { stamp: policy.grant.stamp, grant: policy.grant } : null;
    return permit && stillCurrent(permit, url) ? permit : null;
}
const key = (tabId: number) => `lease:${tabId}`;
const epochs = new Map<number, number>();
const epoch = (tabId: number) => epochs.get(tabId) || 0;
// Chrome may never settle a message to a document that is navigating away.
// Revocation releases that wait so it cannot hold the tab's command queue.
const inFlight = new Map<number, (reason: Error) => void>();
// A toolbar click has no stored lease until its checks finish. Listing it here
// lets a permission removal or tab switch revoke it in that gap.
const granting = new Set<{ tabId: number }>();
// Tabs whose lease could not be removed from storage. The next command retries
// before it can use what was left behind; a worker restart clears all leases.
const unremoved = new Set<number>();
async function storedLease(tabId: number): Promise<Lease | undefined> {
    const parsed = LeaseSchema.safeParse((await chrome.storage.session.get(key(tabId)))[key(tabId)]);
    return parsed.success && parsed.data.tabId === tabId ? parsed.data : undefined;
}
async function revoke(tabId: number) {
    epochs.set(tabId, epoch(tabId) + 1);
    inFlight.get(tabId)?.(new Error('SUPERSEDED'));
    // Old revisions can be used only for targeted cleanup, never as authority.
    let current: Lease | undefined;
    try {
        current = await storedLease(tabId);
        await chrome.storage.session.remove(key(tabId));
        unremoved.delete(tabId);
    } catch (error) {
        unremoved.add(tabId);
        throw error;
    }
    if (current?.documentId)
        void chrome.tabs.sendMessage(tabId, { channel: 'tks-broker', ...message('CANCEL', current) }, { documentId: current.documentId }).catch(() => undefined); // may never settle; never wait for it
}
async function leasedTabs() {
    const pending = [...granting].map(grant => grant.tabId); // before waiting: a grant that finishes meanwhile is then in storage
    const saved = await chrome.storage.session.get(null);
    return new Set([...pending, ...Object.keys(saved).filter(name => name.startsWith('lease:')).map(name => Number(name.slice(6)))]);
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
    const grant = { tabId };
    void ready.then(async () => {
        granting.add(grant);
        const revoked = revoke(tabId);
        const activationEpoch = epoch(tabId); // read before waiting, so a later revocation is always noticed
        await revoked;
        const active = await chrome.tabs.get(tabId).catch(() => null);
        const permit = active?.active && active.url && active.url === tab.url ? await inspection(active.url) : null;
        if (permit && active?.url && stillCurrent(permit, active.url) && epoch(tabId) === activationEpoch) {
            await chrome.storage.session.set({ [key(tabId)]: { tabId, url: active.url, documentId: '', generation: 0, grantStamp: permit.stamp } });
            if (epoch(tabId) !== activationEpoch || !stillCurrent(permit, active.url)) await revoke(tabId);
        }
    }).finally(() => granting.delete(grant));
});
chrome.tabs.onActivated.addListener(({ tabId, windowId }) => {
    void ready.then(async () => {
        await Promise.allSettled([...await leasedTabs()].filter(other => other !== tabId).map(async other => {
            const tab = await chrome.tabs.get(other).catch(() => null);
            if (!tab || tab.windowId === windowId)
                await revoke(other);
        }));
    });
});
chrome.tabs.onUpdated.addListener((tabId, change) => { if (change.status === 'loading' || change.url)
    void ready.then(() => revoke(tabId)).catch(() => undefined); }); // recorded in unremoved
chrome.tabs.onRemoved.addListener(tabId => { void ready.then(() => revoke(tabId)).catch(() => undefined); });
chrome.permissions.onRemoved.addListener(() => { void ready.then(async () => { await Promise.allSettled([...await leasedTabs()].map(revoke)); }); });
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
        if (unremoved.has(request.tabId)) {
            await revoke(request.tabId);
            return fail('DENIED', 'Click the extension toolbar on this fixture to authorize its current tab.');
        }
        const tab = await chrome.tabs.get(request.tabId);
        const permit = tab.active && tab.url ? await inspection(tab.url) : null;
        if (!permit) {
            await revoke(request.tabId);
            const source = authorize(tab.url || '');
            return fail('DENIED', source.allowed ? 'Inspection denied. An active fixture tab and current authorization are required.' : source.reason);
        }
        let current = await storedLease(request.tabId);
        if (!current || current.grantStamp !== permit.stamp || current.url !== tab.url ||
            epoch(request.tabId) !== requestEpoch || !stillCurrent(permit, current.url)) {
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
            const observed = await storedLease(request.tabId);
            const refreshed = await inspection(current.url);
            if (!documentId || !after.active || after.url !== current.url || observed?.url !== current.url || observed.grantStamp !== permit.stamp ||
                refreshed?.stamp !== permit.stamp || epoch(request.tabId) !== requestEpoch || !stillCurrent(permit, current.url)) {
                await revoke(request.tabId);
                return fail('STALE_DOCUMENT', 'Document changed. Activate the toolbar again.');
            }
            current = { ...current, documentId };
            await chrome.storage.session.set({ [key(request.tabId)]: current });
        }
        const beforeCommand = permit.grant ? await inspection(current.url) : permit;
        if (beforeCommand?.stamp !== permit.stamp || epoch(request.tabId) !== requestEpoch || !stillCurrent(permit, current.url)) {
            await revoke(request.tabId);
            return fail('STALE_DOCUMENT', 'Authorization changed. Activate the toolbar again.');
        }
        if (!current.documentId)
            return fail('INVALID_SELECTION', 'Start Selection first.');
        if (!['START', 'STATUS', 'CANCEL'].includes(request.action) && (request.documentId !== current.documentId || request.generation !== current.generation))
            return fail('STALE_DOCUMENT', 'Selection changed. Refresh and reselect.');
        const command = { ...request, documentId: current.documentId, generation: current.generation, channel: 'tks-broker',
            ...(permit.grant ? { fixtureInspection: permit.grant } : {}) };
        const superseded = new Promise<never>((_, reject) => { inFlight.set(request.tabId, reject); });
        const reply = Reply.parse(await Promise.race([timeout(chrome.tabs.sendMessage(request.tabId, command, { documentId: current.documentId })), superseded]).finally(() => inFlight.delete(request.tabId)));
        if (reply.requestId !== request.requestId || (reply.view && (reply.view.tabId !== current.tabId || reply.view.documentId !== current.documentId)))
            return fail('STALE_DOCUMENT', 'Mismatched document response.');
        const latest = await storedLease(request.tabId);
        const beforeView = permit.grant ? await inspection(current.url) : permit;
        if (!latest || latest.grantStamp !== permit.stamp || latest.documentId !== current.documentId || latest.url !== current.url ||
            beforeView?.stamp !== permit.stamp || epoch(request.tabId) !== requestEpoch || !stillCurrent(permit, current.url)) {
            if (epoch(request.tabId) === requestEpoch && latest?.documentId === current.documentId)
                await revoke(request.tabId);
            return fail('STALE_DOCUMENT', 'Authorization changed while the request was running.');
        }
        if (reply.view)
            await chrome.storage.session.set({ [key(request.tabId)]: { ...current, generation: reply.view.generation } });
        const beforeReply = permit.grant ? await inspection(current.url) : permit;
        if (beforeReply?.stamp !== permit.stamp || epoch(request.tabId) !== requestEpoch || !stillCurrent(permit, current.url)) {
            await revoke(request.tabId);
            return fail('STALE_DOCUMENT', 'Authorization changed while saving selection state.');
        }
        return reply;
    }
    catch (error) {
        // The authorization this request used is already revoked. Revoking again
        // would discard a newer toolbar authorization for the same tab.
        if (error instanceof Error && error.message === 'SUPERSEDED')
            return fail('STALE_DOCUMENT', 'Authorization changed. Activate the toolbar again.');
        await revoke(request.tabId);
        return fail(error instanceof Error && error.message === 'TIMEOUT' ? 'TIMEOUT' : 'UNAVAILABLE', 'Page connection lost. Click the toolbar and start again.');
    }
}
