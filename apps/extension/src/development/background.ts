import { z } from 'zod';
import { emptyView, Reply, Request, timeout } from '@tks/contracts';
import type { RequestMessage } from '@tks/contracts';
import { PanelRequest, WorkspaceRequest, Preview, Row, Dataset } from './contracts.ts';
import type { Preview as FieldPreview } from './contracts.ts';
import { deleteDataset, listDatasets, loadDataset, reserveDownload, storeDataset } from './store.ts';
import { serializeDataset } from './export.ts';
import { bytes, EXPIRES, fixturePath, LIMITS, OWNER_DECISION_SHA256, PROFILE, readSession, SCOPE_REVISION, validSession } from './scope.ts';
import type { Session } from './scope.ts';

type Lease = { tabId: number; url: string; documentId: string; generation: number; sessionId: string; epoch: number };
let lease: Lease | undefined;
let epoch = 0;
let granting: { tabId: number } | undefined; // a toolbar click whose lease is not set yet
const holder = () => lease?.tabId ?? granting?.tabId;
let preview: FieldPreview | null = null;
let pendingEffect = false;
let pickerQueue: Promise<unknown> = Promise.resolve();
const panelUrl = chrome.runtime.getURL('sidepanel.html');
const workspaceUrl = chrome.runtime.getURL('workspace.html');
const rowsSchema = z.array(Row).min(1).max(LIMITS.rows);
const current = (expected: Lease) => lease?.epoch === expected.epoch && lease?.tabId === expected.tabId && epoch === expected.epoch;
const isolatedView = (tabId: number, message: string) => ({ ...emptyView(tabId), message });

function cancel() {
    const previous = lease;
    lease = undefined;
    preview = null;
    epoch++;
    if (previous?.documentId) {
        void chrome.tabs.sendMessage(previous.tabId, { channel: 'tks-broker', v: 1, requestId: crypto.randomUUID(),
            tabId: previous.tabId, documentId: previous.documentId, generation: previous.generation, action: 'CANCEL'
        }, { documentId: previous.documentId }).catch(() => undefined);
    }
}
chrome.tabs.onUpdated.addListener((id, changes) => {
    if (holder() === id && (changes.status === 'loading' || changes.url)) cancel();
});
chrome.tabs.onActivated.addListener(({ tabId }) => { if (holder() !== undefined && holder() !== tabId) cancel(); });
chrome.tabs.onRemoved.addListener(tabId => { if (holder() === tabId) cancel(); });
chrome.permissions.onRemoved.addListener(cancel);

async function sourceAccess(expected: Lease) {
    const tab = await chrome.tabs.get(expected.tabId);
    const session = await readSession();
    if (!current(expected) || !tab.active || tab.url !== expected.url || !fixturePath(expected.url) || session.sessionId !== expected.sessionId)
        throw Error('Fixture tab or development lease changed. Activate the toolbar again.');
    return session;
}
chrome.action.onClicked.addListener(tab => {
    if (tab.id === undefined) return;
    const tabId = tab.id;
    void chrome.sidePanel.open({ tabId }).catch(() => undefined);
    cancel();
    const requestedEpoch = epoch;
    const grant = granting = { tabId };
    void (async () => {
        const currentTab = await chrome.tabs.get(tabId);
        const scope = await readSession();
        if (epoch !== requestedEpoch || !currentTab.active || !currentTab.url || tab.url !== currentTab.url || !fixturePath(currentTab.url))
            return;
        lease = { tabId, url: currentTab.url, documentId: '', generation: 0, sessionId: scope.sessionId, epoch };
    })().catch(() => undefined).finally(() => { if (granting === grant) granting = undefined; });
});

async function picker(request: RequestMessage) {
    const reject = (message: string, readiness: 'sourceDenied' | 'browserGesture' | 'runtimeError' = 'browserGesture') => ({ requestId: request.requestId, ok: false, readiness,
        error: { code: 'DENIED', message, retryable: false } });
    const respond = (message: string) => ({ requestId: request.requestId, ok: true, view: isolatedView(request.tabId, message) });
    if (request.action === 'CANCEL' && lease?.tabId === request.tabId) {
        cancel();
        return respond('Selection cancelled. Activate the toolbar to start again.');
    }
    if (pendingEffect && request.action !== 'STATUS') return reject('Wait for the current operation.');
    const expected = lease;
    try { await readSession(); }
    catch (error) { if (expected) cancel(); return reject((error as Error).message, 'sourceDenied'); }
    try {
        if (!expected || expected.tabId !== request.tabId) {
            const tab = await chrome.tabs.get(request.tabId);
            if (tab.url && !fixturePath(tab.url)) return reject('This tab is outside the exact authorized fixture scope.', 'sourceDenied');
            return reject('Click the development extension toolbar on an approved fixture.');
        }
        let session = await sourceAccess(expected);
        if (!expected.documentId && request.action === 'STATUS') return respond('Fixture ready. Start Selection.');
        if (!expected.documentId && request.action === 'START') {
            const injection = await chrome.scripting.executeScript({ target: { tabId: expected.tabId, frameIds: [0] },
                files: ['content.js'], world: 'ISOLATED' });
            session = await sourceAccess(expected);
            expected.documentId = injection[0]?.documentId || '';
        }
        if (!expected.documentId) return reject('Start Selection first.');
        if (!['STATUS', 'START'].includes(request.action) && (expected.documentId !== request.documentId || expected.generation !== request.generation))
            return reject('Selection changed. Review the active fixture again.');
        if (request.action !== 'STATUS') preview = null;
        const result = Reply.parse(await timeout(chrome.tabs.sendMessage(expected.tabId, { ...request, channel: 'tks-broker',
            developmentSession: session, documentId: expected.documentId, generation: expected.generation }, { documentId: expected.documentId })));
        await sourceAccess(expected);
        if (result.requestId !== request.requestId || (result.view &&
            (result.view.documentId !== expected.documentId || result.view.tabId !== expected.tabId)))
            throw Error('Picker response is for a different document.');
        if (result.view) expected.generation = result.view.generation;
        if (preview && (!result.view?.confirmed || result.view.candidateRevision !== preview.selection.candidateRevision ||
            result.view.generation !== preview.selection.generation)) preview = null;
        return result;
    } catch (error) {
        if (expected && current(expected)) cancel();
        return reject(error instanceof Error ? error.message : 'Fixture connection ended.', 'runtimeError');
    }
}

async function documentRequest(expected: Lease, command: unknown, scope: Session) {
    if (!validSession(scope) || !current(expected) || !expected.documentId) throw Error('Development document lease ended.');
    const raw: unknown = await timeout(chrome.tabs.sendMessage(expected.tabId, { channel: 'tks-development-document', command, session: scope },
        { documentId: expected.documentId }), LIMITS.duration);
    const response = z.object({ ok: z.boolean(), error: z.string().max(400).optional(), preview: Preview.optional(), rows: rowsSchema.optional(),
        profile: z.literal(PROFILE).optional() }).parse(raw);
    if (!response.ok) throw Error(response.error ?? 'The selected fixture changed.');
    await sourceAccess(expected);
    return response;
}

async function limitedStart(session: Session) {
    const key = 'tks-development-extraction-starts';
    const prior = await chrome.storage.session.get(key);
    const now = Date.now();
    const log = z.object({ session: z.string(), starts: z.array(z.number().int()).max(LIMITS.startsPerMinute) }).safeParse(prior[key]);
    if (prior[key] !== undefined && !log.success) throw Error('Development rate record is invalid.');
    const starts = log.success && log.data.session === session.sessionId ? log.data.starts.filter(value => now - value < 60_000) : [];
    if (starts.length >= LIMITS.startsPerMinute) throw Error('At most 12 extraction starts per minute.');
    await chrome.storage.session.set({ [key]: { session: session.sessionId, starts: [...starts, now] } });
    return now + LIMITS.duration;
}

async function effect<T>(action: () => Promise<T>) {
    if (pendingEffect) throw Error('A development operation is already running.');
    pendingEffect = true;
    try { return await action(); }
    finally { pendingEffect = false; }
}

async function panel(raw: unknown) {
    const command = PanelRequest.parse(raw);
    if (command.op === 'workspace') {
        await readSession();
        await chrome.tabs.create({ url: workspaceUrl });
        return { ok: true };
    }
    const expected = lease;
    const context = command.op === 'preview' ? command : command.selection;
    if (!expected || context.tabId !== expected.tabId || context.documentId !== expected.documentId)
        throw Error('Confirm a group in the current fixture.');
    if (command.op === 'preview') {
        const scope = await sourceAccess(expected);
        if (pendingEffect) throw Error('Wait for extraction to finish.');
        const response = await documentRequest(expected, command, scope);
        preview = Preview.parse(response.preview);
        if (preview.selection.source !== expected.url || preview.selection.sessionId !== scope.sessionId ||
            preview.selection.documentId !== expected.documentId || preview.selection.generation !== expected.generation)
            throw Error('Preview authority does not match the active document.');
        return { ok: true, preview };
    }
    return effect(async () => {
        const reviewed = preview;
        const { selection, recipe } = command;
        let scope = await sourceAccess(expected);
        if (!reviewed || selection.id !== reviewed.selection.id || recipe.id !== reviewed.recipeId ||
            selection.source !== expected.url || selection.sessionId !== scope.sessionId || selection.generation !== expected.generation)
            throw Error('Review and explicitly approve a fresh field preview.');
        const deadline = await limitedStart(scope);
        scope = await sourceAccess(expected);
        if (preview !== reviewed) throw Error('Preview changed before extraction.');
        preview = null;
        const response = await documentRequest(expected, { ...command, deadline }, scope);
        const rows = rowsSchema.parse(response.rows);
        if (response.profile !== PROFILE || rows.length !== selection.count) throw Error('Extracted membership changed.');
        const createdAt = Date.now();
        const fields = recipe.fields.filter(field => field.included);
        const partial = rows.some(row => row.cells.some((cell, index) => cell.state !== 'ok' &&
            (fields[index]?.required || cell.state !== 'missing')));
        const data = Dataset.parse({ schema: 1, id: crypto.randomUUID(), name: `Fixture ${fixturePath(expected.url)!.split('/').at(-1)}`,
            createdAt, expiresAt: Math.min(EXPIRES, createdAt + LIMITS.retention), profile: PROFILE, scopeRevision: SCOPE_REVISION,
            ownerDecisionSha256: OWNER_DECISION_SHA256, modality: 'fixture-browser', selection, recipe,
            fieldEvidence: reviewed.suggestions, rows, status: partial ? 'partial' : 'complete' });
        await storeDataset(data, async () => {
            const currentScope = await sourceAccess(expected);
            const validation = await documentRequest(expected, { op: 'validate', selection, recipe, deadline }, currentScope);
            if (validation.profile !== PROFILE || Date.now() >= deadline) throw Error('Selection validation ended before storage.');
            return sourceAccess(expected);
        }, () => current(expected) && Date.now() < deadline);
        return { ok: true, id: data.id, count: rows.length, status: data.status };
    });
}

async function workspace(raw: unknown) {
    const command = WorkspaceRequest.parse(raw);
    switch (command.op) {
        case 'list': return { ok: true, datasets: await listDatasets(readSession) };
        case 'load': return { ok: true, dataset: await loadDataset(command.id, readSession) };
        case 'delete': return effect(async () => { await deleteDataset(command.id, readSession); return { ok: true }; });
        case 'export': return effect(async () => {
            const data = await loadDataset(command.id, readSession);
            const text = serializeDataset(data, command.format, command.selected);
            await reserveDownload(command.id, bytes(text), readSession);
            const session = await readSession();
            if (session.sessionId !== data.selection.sessionId || Date.now() >= data.expiresAt) throw Error('Export provenance expired.');
            return { ok: true, text, session, expiresAt: data.expiresAt,
                filename: `tks-fictional-${data.id}-${crypto.randomUUID()}.${command.format}` };
        });
    }
}

chrome.runtime.onMessage.addListener((raw, sender, send) => {
    if (sender.id !== chrome.runtime.id || !raw) return false;
    let action: Promise<unknown>;
    if (sender.url === panelUrl) {
        if (raw.channel === 'tks-development-panel') action = panel(raw.command);
        else {
            const request = Request.safeParse(raw);
            if (!request.success) return false;
            action = pickerQueue.catch(() => undefined).then(() => picker(request.data));
            pickerQueue = action;
        }
    } else if (sender.url === workspaceUrl && raw.channel === 'tks-development-workspace') action = workspace(raw.command);
    else return false;
    void action.then(send, error => send({ ok: false, error: error instanceof Error ? error.message : 'Development operation failed.' }));
    return true;
});
