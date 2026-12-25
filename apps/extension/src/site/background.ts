import { z } from 'zod';
import { emptyView, Reply, Request, timeout } from '@tks/contracts';
import type { RequestMessage } from '@tks/contracts';
import { approvalFor, approve, listApprovals, readState, revoke } from './approvals.ts';
import { ApprovalRequest, columns, Dataset, PanelRequest, Preview, Row, WorkspaceRequest } from './contracts.ts';
import type { Permit, Preview as FieldPreview } from './contracts.ts';
import { serialize } from './export.ts';
import { blockedReason, covers, LIMITS, newest, pageAddress, permitted, PROFILE } from './policy.ts';
import type { Action, Approval } from './policy.ts';
import { deleteDataset, listDatasets, loadDataset, storeDataset } from './store.ts';

// One lease at a time, held only in memory. When the worker stops, access ends and a new toolbar
// click is needed, so there is no stored lease list whose failed read could hide a revocation (N1).
type Lease = { id: string; tabId: number; url: string; documentId: string; generation: number; approval: Approval; epoch: number };
let lease: Lease | undefined;
let epoch = 0;
let granting: { tabId: number } | undefined; // a toolbar click whose lease is not set yet
let preview: FieldPreview | null = null;
let pendingEffect = false;
let pickerQueue: Promise<unknown> = Promise.resolve();
const holder = () => lease?.tabId ?? granting?.tabId;
const page = (name: string) => chrome.runtime.getURL(name);
const rowsSchema = z.array(Row).min(1).max(LIMITS.rows);
const current = (expected: Lease) => lease === expected && epoch === expected.epoch;

function cancel() {
    const previous = lease;
    lease = undefined;
    preview = null;
    epoch++;
    if (previous?.documentId) {
        void chrome.tabs.sendMessage(previous.tabId, { channel: 'tks-broker', v: 1, requestId: crypto.randomUUID(), action: 'CANCEL',
            tabId: previous.tabId, documentId: previous.documentId, generation: previous.generation }, { documentId: previous.documentId }).catch(() => undefined);
    }
}
chrome.tabs.onUpdated.addListener((id, changes) => { if (holder() === id && (changes.status === 'loading' || changes.url)) cancel(); });
chrome.tabs.onActivated.addListener(({ tabId }) => { if (holder() !== undefined && holder() !== tabId) cancel(); });
chrome.tabs.onRemoved.addListener(tabId => { if (holder() === tabId) cancel(); });
chrome.permissions.onRemoved.addListener(cancel);

chrome.action.onClicked.addListener(tab => {
    if (tab.id === undefined) return;
    const tabId = tab.id;
    void chrome.sidePanel.open({ tabId }).catch(() => undefined);
    cancel();
    const requested = epoch;
    const grant = granting = { tabId };
    void (async () => {
        const now = await chrome.tabs.get(tabId);
        if (!now.active || !now.url || now.url !== tab.url) return;
        const approval = await approvalFor(now.url);
        if (epoch !== requested || !approval) return;
        lease = { id: crypto.randomUUID(), tabId, url: now.url, documentId: '', generation: 0, approval, epoch };
    })().catch(() => undefined).finally(() => { if (granting === grant) granting = undefined; });
});

/** Rechecks tab, document address and stored approval. Any doubt ends the lease. */
async function access(expected: Lease, action: Action): Promise<Permit> {
    try {
        const tab = await chrome.tabs.get(expected.tabId);
        const approval = await approvalFor(expected.url);
        if (!current(expected) || !tab.active || tab.url !== expected.url || approval?.id !== expected.approval.id) throw Error();
    } catch {
        if (current(expected)) cancel();
        throw Error('Access to this page ended. Click the toolbar button on the page again.');
    }
    if (!permitted(expected.approval, action)) throw Error(`The approval for this site has no permission to ${action}.`);
    const { id: approvalId, origin, pathPrefix, expiresAt, actions } = expected.approval;
    return { leaseId: expected.id, approvalId, origin, pathPrefix, url: expected.url, extract: actions.extract, issuedAt: Date.now(), expiresAt };
}

async function picker(request: RequestMessage) {
    const reject = (message: string, readiness: 'sourceDenied' | 'browserGesture' | 'runtimeError' = 'browserGesture') =>
        ({ requestId: request.requestId, ok: false, readiness, error: { code: 'DENIED', message, retryable: false } });
    const respond = (message: string) => ({ requestId: request.requestId, ok: true, view: { ...emptyView(request.tabId), message } });
    const expected = lease;
    if (request.action === 'CANCEL' && expected?.tabId === request.tabId) {
        cancel();
        return respond('Selection cancelled. Click the toolbar button to start again.');
    }
    if (pendingEffect && request.action !== 'STATUS') return reject('Wait until saving has finished.');
    if (!expected || expected.tabId !== request.tabId) {
        const site = await siteStatus(request.tabId);
        return reject(site.reason, site.status === 'approved' || site.status === 'unknown' ? 'browserGesture' : 'sourceDenied');
    }
    try {
        let permit = await access(expected, 'inspect');
        if (!expected.documentId && request.action === 'STATUS') return respond('Ready. Press Start Selection.');
        if (!expected.documentId && request.action === 'START') {
            const injection = await chrome.scripting.executeScript({ target: { tabId: expected.tabId, frameIds: [0] }, files: ['content.js'], world: 'ISOLATED' });
            permit = await access(expected, 'inspect');
            expected.documentId = injection[0]?.documentId || '';
        }
        if (!expected.documentId) return reject('Press Start Selection first.');
        if (!['STATUS', 'START'].includes(request.action) && (expected.documentId !== request.documentId || expected.generation !== request.generation))
            return reject('The selection changed. Review it again.');
        if (request.action !== 'STATUS') preview = null;
        const result = Reply.parse(await timeout(chrome.tabs.sendMessage(expected.tabId, { ...request, channel: 'tks-broker', permit,
            documentId: expected.documentId, generation: expected.generation }, { documentId: expected.documentId })));
        await access(expected, 'inspect');
        if (result.requestId !== request.requestId || (result.view && (result.view.documentId !== expected.documentId || result.view.tabId !== expected.tabId)))
            throw Error('The answer came from another page.');
        if (result.view) expected.generation = result.view.generation;
        if (preview && (!result.view?.confirmed || result.view.candidateRevision !== preview.selection.candidateRevision ||
            result.view.generation !== preview.selection.generation)) preview = null;
        return result;
    } catch (error) {
        if (current(expected)) cancel();
        return reject(error instanceof Error && error.message !== 'TIMEOUT' ? error.message : 'The page did not answer. Click the toolbar button again.', 'runtimeError');
    }
}

async function siteStatus(tabId: number) {
    const closed = (status: 'unknown' | 'blocked' | 'unapproved' | 'error', reason: string, origin = '') => ({ status, reason, origin });
    const { url } = await chrome.tabs.get(tabId);
    if (!url) return closed('unknown', 'Click the toolbar button on the page you want to use.');
    const blocked = blockedReason(url);
    if (blocked) return closed('blocked', blocked);
    const { origin } = new URL(url);
    let state;
    try { state = await readState(); }
    catch { return closed('error', 'Site approvals cannot be read, so access is off. Restart the browser and try again.', origin); }
    const approval = newest(state.approvals, origin);
    if (!approval) return closed('unapproved', 'This site is not approved yet.', origin);
    if (Object.hasOwn(state.revoked, approval.id)) return closed('unapproved', 'You revoked the approval for this site. Saved data is kept: review what you still need.', origin);
    if (Date.now() >= approval.expiresAt) return closed('unapproved', 'The approval for this site expired. Read its terms again before you renew.', origin);
    if (!covers(approval, url)) return closed('unapproved', `Only pages under ${approval.pathPrefix} are approved on this site.`, origin);
    return { status: 'approved' as const, origin, pathPrefix: approval.pathPrefix, expiresAt: approval.expiresAt, active: lease?.tabId === tabId,
        reason: lease?.tabId === tabId ? 'Approved and ready.' : 'Approved. Click the toolbar button on this page to start.' };
}

async function documentRequest(expected: Lease, command: unknown, action: Action) {
    const permit = await access(expected, action);
    if (!expected.documentId) throw Error('Press Start Selection first.');
    const raw: unknown = await timeout(chrome.tabs.sendMessage(expected.tabId, { channel: 'tks-site-document', command, permit },
        { documentId: expected.documentId }), LIMITS.duration);
    const response = z.object({ ok: z.boolean(), error: z.string().max(400).optional(), preview: Preview.optional(), rows: rowsSchema.optional() }).parse(raw);
    await access(expected, action);
    if (!response.ok) throw Error(response.error ?? 'The selected page content changed.');
    return response;
}
async function effect<T>(action: () => Promise<T>) {
    if (pendingEffect) throw Error('Wait until the current operation has finished.');
    pendingEffect = true;
    try { return await action(); }
    finally { pendingEffect = false; }
}

async function panel(raw: unknown) {
    const command = PanelRequest.parse(raw);
    if (command.op === 'workspace') { await chrome.tabs.create({ url: page('workspace.html') }); return { ok: true }; }
    if (command.op === 'site') return { ok: true, site: await siteStatus(command.tabId) };
    if (command.op === 'review') {
        const { url } = await chrome.tabs.get(command.tabId);
        const reason = url ? blockedReason(url) : 'Click the toolbar button on the page first.';
        if (!url || reason) throw Error(reason);
        const address = new URL(url);
        // Values can hold private tokens and would stay in the browser history; the form needs only the key names.
        const keys = [...new Set(address.searchParams.keys())].map(key => `${encodeURIComponent(key)}=`).join('&');
        await chrome.tabs.create({ url: `${page('approval.html')}#${encodeURIComponent(address.origin + address.pathname + (keys && `?${keys}`))}` });
        return { ok: true };
    }
    const expected = lease;
    const context = command.op === 'preview' ? command : command.selection;
    if (!expected || context.tabId !== expected.tabId || context.documentId !== expected.documentId) throw Error('Confirm a group on the current page first.');
    if (command.op === 'preview') {
        if (pendingEffect) throw Error('Wait until saving has finished.');
        const shown = Preview.parse((await documentRequest(expected, command, 'extract')).preview);
        const { selection } = shown;
        if (selection.leaseId !== expected.id || selection.tabId !== expected.tabId || selection.documentId !== expected.documentId ||
            selection.generation !== expected.generation) throw Error('The preview belongs to another selection.');
        preview = shown;
        return { ok: true, preview };
    }
    return effect(async () => {
        const reviewed = preview;
        const { selection, recipe } = command;
        await access(expected, 'store');
        if (!reviewed || preview !== reviewed || selection.id !== reviewed.selection.id || recipe.id !== reviewed.recipeId || selection.generation !== expected.generation)
            throw Error('Refresh the preview and review it before saving.');
        preview = null; // one save for each reviewed preview
        const deadline = Date.now() + LIMITS.duration;
        const rows = rowsSchema.parse((await documentRequest(expected, { ...command, deadline }, 'extract')).rows);
        if (rows.length !== reviewed.selection.count) throw Error('The number of records changed. Select the group again.');
        const fields = columns({ recipe });
        const { approval } = expected;
        const url = new URL(expected.url);
        const data = Dataset.parse({ schema: 1, id: crypto.randomUUID(), name: `${url.hostname} · ${url.pathname.split('/').filter(Boolean).at(-1) ?? 'home'}`.slice(0, 400),
            createdAt: Date.now(), profile: PROFILE, source: pageAddress(approval, expected.url), recipe, rows,
            approval: { id: approval.id, siteId: approval.siteId, revision: approval.revision, origin: approval.origin, termsUrl: approval.termsUrl, basis: approval.basis },
            status: rows.some(row => row.cells.some((cell, i) => cell.state === 'ok' ? fields[i]?.uncertain : fields[i]?.required || cell.state !== 'missing')) ? 'partial' : 'complete' });
        await storeDataset(data, async () => {
            await documentRequest(expected, { op: 'validate', selection, recipe, deadline }, 'extract');
            await access(expected, 'store');
        }, () => current(expected) && Date.now() < Math.min(deadline, approval.expiresAt));
        return { ok: true, count: rows.length, status: data.status };
    });
}

async function exportAccess(source: string) {
    const approval = await approvalFor(source);
    if (!approval) throw Error('The approval for this site ended, so export is off. Saved data is kept until you delete it.');
    if (!permitted(approval, 'export')) throw Error('The approval for this site has no permission to export.');
}
async function workspace(raw: unknown) {
    const command = WorkspaceRequest.parse(raw);
    switch (command.op) {
        case 'list': return { ok: true, datasets: await listDatasets() };
        case 'load': {
            const dataset = await loadDataset(command.id);
            return { ok: true, dataset, notice: await exportAccess(dataset.source).then(() => '', (error: Error) => error.message) };
        }
        case 'delete': await deleteDataset(command.id); return { ok: true };
        case 'export': {
            const data = await loadDataset(command.id);
            await exportAccess(data.source);
            const text = serialize(data, command.request);
            await exportAccess(data.source);
            const { format } = command.request;
            const day = new Date(data.createdAt).toISOString().slice(0, 10);
            return { ok: true, text, filename: `${format === 'doomparfum' ? 'doomparfum' : 'tks'}-${new URL(data.source).hostname}-${day}-${data.id.slice(0, 8)}${format === 'summary' ? '-summary' : ''}.${format === 'json' ? 'json' : 'csv'}` };
        }
    }
}

async function approvalPage(raw: unknown) {
    const command = ApprovalRequest.parse(raw);
    if (command.op === 'list') return { ok: true, sites: await listApprovals() };
    cancel(); // also stops a toolbar click that is still being checked
    try {
        if (command.op === 'revoke') { await revoke(command.id); return { ok: true }; }
        return { ok: true, approval: await approve(command.form) };
    } finally { cancel(); }
}

const problem = (error: unknown) => error instanceof z.ZodError ? error.issues[0]?.message ?? 'Check the form.' : error instanceof Error ? error.message : 'The operation failed.';
chrome.runtime.onMessage.addListener((raw, sender, send) => {
    if (sender.id !== chrome.runtime.id || sender.frameId || !raw || typeof raw !== 'object') return false;
    const from = sender.url?.split('#')[0];
    let action: Promise<unknown>;
    if (from === page('sidepanel.html')) {
        if (raw.channel === 'tks-site-panel') action = panel(raw.command);
        else {
            const request = Request.safeParse(raw);
            if (!request.success) return false;
            action = pickerQueue.catch(() => undefined).then(() => picker(request.data));
            pickerQueue = action;
        }
    } else if (from === page('workspace.html') && raw.channel === 'tks-site-workspace') action = workspace(raw.command);
    else if (from === page('approval.html') && raw.channel === 'tks-site-approval') action = approvalPage(raw.command);
    else return false;
    void action.then(send, error => send({ ok: false, error: problem(error).slice(0, 400) }));
    return true;
});
