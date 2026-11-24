import { Reply, emptyView, timeout } from '@tks/contracts';
import type { PickerView, RequestMessage } from '@tks/contracts';
const el = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
let view: PickerView = emptyView();
let busy = false;
let queued: RequestMessage['action'] | null = null;
let tabId = -1;
const controls = { start: 'START', cancel: 'CANCEL', parent: 'PARENT', child: 'CHILD', confirm: 'CONFIRM', reselect: 'RESELECT', manual: 'MANUAL', undo: 'UNDO', exclude: 'EXCLUDE', include: 'INCLUDE' } as const;
function render() {
    for (const key of ['count', 'scope', 'confidence', 'state', 'message'] as const)
        el(key).textContent = String(view[key]);
    const active = view.state === 'selecting' || view.state === 'locked';
    for (const id of Object.keys(controls))
        el<HTMLButtonElement>(id).disabled = busy || tabId < 0 || (id !== 'start' && !active);
    el<HTMLButtonElement>('confirm').disabled = busy || !active || view.count === 0 || view.confirmed;
    el<HTMLButtonElement>('parent').disabled = busy || !active || view.candidateTotal < 2;
    el<HTMLButtonElement>('child').disabled = busy || !active || view.candidateTotal < 2;
    el<HTMLButtonElement>('manual').disabled = busy || view.state !== 'selecting';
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
}
async function command(action: RequestMessage['action']) {
    if (busy) {
        if (action !== 'STATUS')
            queued = action;
        return;
    }
    busy = true;
    try {
        let [tab] = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
        if (tab?.url === chrome.runtime.getURL('sidepanel.html')) {
            const target = (await chrome.storage.session.get('fallbackTarget')).fallbackTarget;
            if (typeof target === 'number')
                tab = await chrome.tabs.get(target);
        }
        tabId = tab?.id ?? -1;
        if (tabId < 0)
            throw Error('No active tab.');
        el('source').textContent = tab?.url ? new URL(tab.url).origin : 'Tab access unavailable — click its toolbar action';
        if (view.tabId !== tabId)
            view = emptyView(tabId);
        const request: RequestMessage = { v: 1, requestId: crypto.randomUUID(), action, tabId, documentId: view.documentId, generation: view.generation };
        if (action === 'EXCLUDE' || action === 'INCLUDE')
            request.recordId = el<HTMLSelectElement>('record').value;
        const reply = Reply.parse(await timeout(chrome.runtime.sendMessage(request), 5500));
        if (reply.requestId !== request.requestId)
            throw Error('Mismatched response.');
        if (reply.view)
            view = reply.view;
        if (!reply.ok)
            view = { ...emptyView(tabId), state: 'error', message: reply.error?.message || 'Request rejected.' };
        if (action === 'CANCEL')
            el('start').focus();
    }
    catch {
        view = { ...emptyView(tabId), state: 'error', message: 'Connection unavailable. Click the toolbar on an owned fixture and try again.' };
    }
    finally {
        busy = false;
        render();
        if (queued) {
            const next = queued;
            queued = null;
            void command(next);
        }
    }
}
for (const [id, action] of Object.entries(controls))
    el(id).addEventListener('click', () => { void command(action); });
document.addEventListener('keydown', event => { if (event.key === 'Escape')
    void command('CANCEL'); });
void command('STATUS');
setInterval(() => { void command('STATUS'); }, 1000);
