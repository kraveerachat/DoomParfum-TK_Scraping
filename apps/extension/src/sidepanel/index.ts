import { Reply, emptyView, timeout } from '@tks/contracts';
import type { PickerView, RequestMessage } from '@tks/contracts';
declare const __TKS_DEV_PICKER__: boolean | undefined;
type Readiness = 'checking' | 'sourceDenied' | 'browserGesture' | 'runtimeError' | 'verified';
let readiness: Readiness = 'checking';
let watch: ((view: PickerView, readiness: Readiness) => void) | undefined;
export function watchPicker(callback: NonNullable<typeof watch>) {
    watch = callback;
    watch(view, readiness);
}
const el = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
let view: PickerView = emptyView();
let busy = false;
let queued: { action: RequestMessage['action']; snapshot: PickerView; recordId: string } | null = null;
let tabId = -1;
// Resolve once in this extension page, where current means its containing window.
// Never use lastFocusedWindow: focus may move while this panel remains open.
const hostWindow = chrome.windows.getCurrent();
const controls = { start: 'START', cancel: 'CANCEL', parent: 'PARENT', child: 'CHILD', confirm: 'CONFIRM', reselect: 'RESELECT', manual: 'MANUAL', undo: 'UNDO', exclude: 'EXCLUDE', include: 'INCLUDE' } as const;
function render() {
    for (const key of ['count', 'scope', 'confidence', 'state', 'message'] as const)
        el(key).textContent = String(view[key]);
    const active = view.state === 'selecting' || view.state === 'locked';
    for (const id of Object.keys(controls))
        el<HTMLButtonElement>(id).disabled = busy || tabId < 0 || (id !== 'start' && !active);
    el<HTMLButtonElement>('confirm').disabled = busy || view.state !== 'locked' || view.count === 0 || view.confirmed;
    el<HTMLButtonElement>('parent').disabled = busy || !active || view.candidateTotal < 2;
    el<HTMLButtonElement>('child').disabled = busy || !active || view.candidateTotal < 2;
    el<HTMLButtonElement>('manual').disabled = busy || view.state !== 'locked' || !view.manualAvailable;
    const select = el<HTMLSelectElement>('record');
    const previous = select.value;
    select.replaceChildren();
    for (const id of [...view.recordIds, ...view.excludedIds]) {
        const option = document.createElement('option');
        option.value = id;
        option.textContent = `${id}${view.excludedIds.includes(id) ? ' (excluded)' : ''}`;
        select.append(option);
    }
    if ([...select.options].some(option => option.value === previous))
        select.value = previous;
    if (!select.options.length) {
        const option = document.createElement('option');
        option.textContent = 'No stable IDs';
        option.value = '';
        select.append(option);
    }
    el<HTMLButtonElement>('exclude').disabled = busy || !active || !select.value || view.count < 2;
    el<HTMLButtonElement>('include').disabled = busy || !active || !view.excludedIds.length;
    watch?.(view, readiness);
}
async function command(action: RequestMessage['action'], snapshot = view, recordId = el<HTMLSelectElement>('record').value) {
    if (busy) {
        if (action !== 'STATUS')
            queued = { action, snapshot, recordId };
        return;
    }
    busy = true;
    try {
        const window = await hostWindow;
        if (window.id === undefined)
            throw Error('Panel window unavailable.');
        let tab: chrome.tabs.Tab | undefined;
        if (window.type === 'popup') {
            const key = `fallback:${window.id}`;
            const target = (await chrome.storage.session.get(key))[key];
            if (typeof target !== 'number')
                throw Error('Popup target unavailable. Activate the source toolbar again.');
            tab = await chrome.tabs.get(target);
        }
        else {
            [tab] = await chrome.tabs.query({ active: true, windowId: window.id });
        }
        tabId = tab?.id ?? -1;
        if (tabId < 0)
            throw Error('No active tab.');
        el('source').textContent = tab?.url ? new URL(tab.url).origin : 'Tab access unavailable — click its toolbar action';
        if (view.tabId !== tabId)
            view = emptyView(tabId);
        if (!['START', 'STATUS', 'CANCEL'].includes(action) && snapshot.tabId !== tabId)
            throw Error('Target tab changed. Review its current state.');
        const request: RequestMessage = { v: 1, requestId: crypto.randomUUID(), action, tabId, documentId: snapshot.documentId, generation: snapshot.generation, candidateRevision: snapshot.candidateRevision };
        if (action === 'EXCLUDE' || action === 'INCLUDE')
            request.recordId = recordId;
        const raw = await timeout(chrome.runtime.sendMessage(request), 5500);
        let reply;
        if (typeof __TKS_DEV_PICKER__ !== 'undefined') {
            const { readiness: reported, ...body } = raw;
            reply = Reply.parse(body);
            readiness = reported === 'sourceDenied' || reported === 'browserGesture' || reported === 'runtimeError' ? reported :
                reply.ok ? 'verified' : 'runtimeError';
        } else reply = Reply.parse(raw);
        if (reply.requestId !== request.requestId)
            throw Error('Mismatched response.');
        if (reply.view)
            view = reply.view;
        if (!reply.ok)
            view = { ...(reply.view || { ...emptyView(tabId), state: 'error' as const }), message: reply.error?.message || 'Request rejected.' };
        if (action === 'CANCEL')
            el('start').focus();
    }
    catch {
        readiness = 'runtimeError';
        view = { ...emptyView(tabId), state: 'error', message: 'Connection unavailable. Click the toolbar on an owned fixture and try again.' };
    }
    finally {
        busy = false;
        render();
        if (queued) {
            const next = queued;
            queued = null;
            void command(next.action, next.snapshot, next.recordId);
        }
    }
}
for (const [id, action] of Object.entries(controls))
    el(id).addEventListener('click', () => { void command(action); });
document.addEventListener('keydown', event => { if (event.key === 'Escape')
    void command('CANCEL'); });
void command('STATUS');
setInterval(() => { void command('STATUS'); }, 1000);
