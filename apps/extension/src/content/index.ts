import { Request, emptyView } from '@tks/contracts';
import type { PickerView, ReplyMessage, RequestMessage } from '@tks/contracts';
import { authorize } from '@tks/source-policy';
import { isCurrentFixtureInspection } from '@tks/source-policy/fixture-owner-authority';
import type { FixtureV2Inspection } from '@tks/source-policy/fixture-owner-authority';
import { detect, manual, intact, stableRecordId, eligible, LIMITS } from '@tks/picker';
import type { Candidate } from '@tks/picker';
// This marker belongs to the isolated world, not the host page's window.
const isolated = globalThis as typeof globalThis & {
    __tksInstalled?: boolean;
};
declare const __TKS_DEV_PICKER__: boolean | undefined;
if (typeof __TKS_DEV_PICKER__ === 'undefined' && !isolated.__tksInstalled && authorize(location.href).allowed) {
    isolated.__tksInstalled = true;
    install();
}
type PickerOptions = {
    allowed: () => boolean;
    admitMessage: (raw: Record<string, unknown>) => Record<string, unknown> | null;
    recordKey: (el: Element, root: Element) => string | null;
    confirmedMessage: string;
    label: string;
    /** Attribute names whose change alone does not end a selection that is still intact. */
    cosmetic?: RegExp;
    /** Why `allowed` is false, when that is not about the site's authorization. */
    stopReason?: () => string;
};
export function install(options?: PickerOptions) {
    let inspectionGrant: FixtureV2Inspection | null = null;
    const inspectAllowed = options?.allowed ?? (() => inspectionGrant ? isCurrentFixtureInspection(inspectionGrant, location.href) : authorize(location.href).allowed);
    const recordKey = options?.recordKey ?? stableRecordId;
    let view: PickerView = emptyView();
    let candidates: Candidate[] = [];
    let selected: Candidate | null = null;
    let explicitScope = false;
    let hover: Element | null = null;
    let host: HTMLDivElement | null = null;
    let shadow: ShadowRoot | null = null;
    let hostStyle = '';
    let abort: AbortController | null = null;
    let observer: MutationObserver | null = null;
    let frame = 0;
    let heartbeat = 0;
    let pointerFrame = 0;
    let inputMode: 'pointer' | 'keyboard' | null = null;
    type Binding = { tabId: number; documentId: string; generation: number; url: string; scope: Candidate | null; excluded: string[] };
    type PointerProof = Binding & { target: Element; id: number; kind: string; button: number; pressedStamp: number; releasedStamp: number | null };
    let pointerProof: PointerProof | null = null;
    let keyboardProof: (Binding & { target: Element }) | null = null;
    let pendingTab: { event: KeyboardEvent; expected: Element | null; tabId: number; documentId: string; generation: number; url: string } | null = null;
    let selectionUrl = '';
    let watchdog: ReturnType<typeof setInterval> | undefined;
    let focus: HTMLElement | null = null;
    let excluded = new Set<string>();
    let history: {
        index: number;
        excluded: string[];
        liveScope?: Candidate;
    }[] = [];
    let lastPointer: {
        x: number;
        y: number;
    } | null = null;
    const current = () => selected;
    function invalidateKeyboard() { keyboardProof = null; pendingTab = null; }
    function invalidateInput() { pointerProof = null; invalidateKeyboard(); }
    function binding(): Binding { return { tabId: view.tabId, documentId: view.documentId, generation: view.generation, url: selectionUrl, scope: selected, excluded: [...excluded] }; }
    function matchesBinding(proof: Binding) {
        return proof.tabId === view.tabId && proof.documentId === view.documentId && proof.generation === view.generation &&
            proof.url === selectionUrl && proof.url === location.href &&
            (proof.scope && selected ? sameScope(proof.scope, selected) : proof.scope === selected) &&
            proof.excluded.length === excluded.size && proof.excluded.every(id => excluded.has(id));
    }
    function validDocument() {
        if (!view.documentId || view.tabId < 0 || !selectionUrl || selectionUrl !== location.href || !inspectAllowed()) {
            end('error', 'Document or authorization changed. Activate toolbar again.');
            return false;
        }
        if (!overlayIntact() || (selected && !intact(selected))) {
            end('error', 'Selection no longer matches. Reselect.');
            return false;
        }
        return true;
    }
    function validTarget(target: Element) {
        return target.ownerDocument === document && target.isConnected && !!manual(target) &&
            (!explicitScope || !selected || selected.items.some(item => item === target || item.contains(target)));
    }
    function rejectActivation() {
        view = { ...view, message: 'Click an item, or Tab to it then Enter. Hover is preview only.' };
        schedule();
    }
    /** Drops purely cosmetic changes, but only while they leave the selected records intact. */
    function relevant(records: MutationRecord[]) {
        const cosmetic = options?.cosmetic;
        if (!cosmetic) return records;
        const rest = records.filter(record => record.type !== 'attributes' || record.target === host || !cosmetic.test(record.attributeName || ''));
        return rest.length === records.length || !selected || intact(selected) ? rest : records;
    }
    function save() { history.push({ index: view.candidateIndex, excluded: [...excluded], ...(options && selected ? { liveScope: selected } : {}) }); if (history.length > 30)
        history.shift(); }
    function cancelPointerFrame() {
        if (pointerFrame)
            cancelAnimationFrame(pointerFrame);
        pointerFrame = 0;
    }
    function cleanup() {
        abort?.abort();
        abort = null;
        observer?.disconnect();
        observer = null;
        if (frame)
            cancelAnimationFrame(frame);
        frame = 0;
        cancelPointerFrame();
        lastPointer = null;
        inputMode = null;
        invalidateInput();
        selectionUrl = '';
        if (watchdog)
            clearInterval(watchdog);
        watchdog = undefined;
        host?.remove();
        host = null;
        shadow = null;
        hostStyle = '';
        focus?.focus({ preventScroll: true });
        focus = null;
    }
    function end(state: 'idle' | 'error', message: string) {
        cleanup();
        candidates = [];
        selected = null;
        explicitScope = false;
        hover = null;
        excluded.clear();
        history = [];
        view = { ...emptyView(view.tabId), documentId: view.documentId, generation: view.generation + 1, state, message };
    }
    function refresh() {
        const candidate = current();
        if (!candidate) {
            view = { ...view, count: 0, scope: view.state === 'locked' ? 'Item locked. Choose Manual singleton.' : 'No repeating group. Click an item, or Tab to it then Enter to lock.', confidence: 'none', recordIds: [], excludedIds: [] };
            return;
        }
        const items = candidate.items.filter(el => !excluded.has(recordKey(el, candidate.root) || ''));
        const root = candidate.root;
        // Scope contains structural labels only, never text or form values.
        view = { ...view, count: items.length, scope: `${root.tagName.toLowerCase()} > ${candidate.items[0]?.tagName.toLowerCase() || 'element'}`, confidence: candidate.confidence, candidateTotal: candidates.length, recordIds: items.map(el => recordKey(el, root)).filter((id): id is string => id !== null), excludedIds: [...excluded] };
    }
    function box(element: Element, kind: string) {
        const rect = element.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > innerHeight || rect.right < 0 || rect.left > innerWidth)
            return;
        const node = document.createElement('div');
        node.className = kind;
        Object.assign(node.style, { left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px`, height: `${rect.height}px` });
        shadow?.append(node);
    }
    function draw() {
        frame = 0;
        if (!shadow)
            return;
        if (!validDocument()) return;
        shadow.querySelectorAll('div,output').forEach(el => el.remove());
        if (selected) {
            box(selected.root, 'group');
            for (const item of selected.items.filter(el => !excluded.has(recordKey(el, selected!.root) || '')).slice(0, LIMITS.overlays))
                box(item, 'item');
        }
        if (hover && inputMode)
            box(hover, 'hover');
        if (!selected && !hover)
            return;
        const label = document.createElement('output');
        label.textContent = `${options ? options.label + ' · ' : ''}${selected ? `${view.count} ${view.confidence === 'manual' ? 'manual item' : 'matched items'}` : 'No repeating group'} · ${view.state}${view.confirmed ? ' · confirmed' : ''} · Esc cancels${selected && selected.items.length > LIMITS.overlays ? ' · first 200 outlined' : ''}`;
        shadow.append(label);
    }
    function schedule() { if (!frame)
        frame = requestAnimationFrame(draw); }
    function sameScope(a: Candidate, b: Candidate) {
        return a.root === b.root && a.items.length === b.items.length && a.items.every((item, index) => item === b.items[index]);
    }
    function choose(target: Element) {
        if (eligible(target) && target === hover) {
            if (selected && !intact(selected)) {
                end('error', 'Selection no longer matches. Reselect.');
                return;
            }
            // Same-target motion preserves reviewed scope, filters and revision.
            // A different target must refresh discovery, even inside an old item.
            schedule();
            return;
        }
        // Leaving a candidate must clear its scope, including over ineligible controls.
        // Otherwise old outlines remain visible and the next normal page click is stolen.
        const previous = selected;
        if (previous && !intact(previous)) {
            end('error', 'Selection no longer matches. Reselect.');
            return;
        }
        hover = eligible(target) ? target : null;
        const discovered = hover ? detect(hover) : [];
        let index = previous ? discovered.findIndex(candidate => sameScope(previous, candidate)) : -1;
        if (index < 0 && previous && explicitScope) {
            // A valid explicit scope is never silently replaced. Keep one extra
            // retained scope (at most ancestors + 1), alongside fresh alternatives.
            index = discovered.length;
            discovered.push(previous);
        }
        candidates = discovered;
        selected = candidates[index < 0 ? 0 : index] || null;
        if (index < 0) {
            excluded.clear();
            explicitScope = false;
        }
        else if (selected && excluded.size) {
            const valid = new Set(selected.items.map(item => recordKey(item, selected!.root)).filter((id): id is string => id !== null));
            excluded = new Set([...excluded].filter(id => valid.has(id)));
        }
        // History stores candidate indexes. Every changed-target refresh clears
        // it; current exclusions survive only for the retained identity scope.
        history = [];
        view = { ...view, candidateRevision: view.candidateRevision + 1, manualAvailable: false, candidateIndex: index < 0 ? 0 : index, candidateTotal: candidates.length, confirmed: false, message: explicitScope ? 'Reviewed scope retained. Point inside it to lock, or use Parent/Child or Reselect.' : candidates.length ? 'Click the page to lock. Review count, then Confirm Selection.' : 'No repeating group. Click the item, or Tab to it then Enter, then use Manual singleton.' };
        if (!hover)
            view.message = explicitScope ? 'Reviewed scope retained; this control is not selectable. Return inside the scope or Reselect.' : 'This page control is not selectable. Point to a visible record.';
        refresh();
        schedule();
    }
    function lock(target: Element) {
        if (!validDocument() || !validTarget(target)) {
            if (view.state === 'selecting') rejectActivation();
            return;
        }
        // Capture from the trusted click/Enter itself, never a pending hover frame.
        if (explicitScope && selected && !selected.items.some(item => item === target || item.contains(target))) {
            view = { ...view, message: 'Point inside the reviewed scope to lock it, or use Parent/Child or Reselect.' };
            schedule();
            return;
        }
        if (target !== hover)
            choose(target);
        if (view.state !== 'selecting')
            return;
        if (selected?.items.some(item => item === target || item.contains(target))) {
            if (!intact(selected)) {
                end('error', 'Selection no longer matches. Reselect.');
                return;
            }
            hover = target;
        }
        else {
            choose(target);
        }
        if (!hover || !manual(hover))
            return;
        explicitScope = true;
        view = { ...view, candidateRevision: view.candidateRevision + 1, state: 'locked', manualAvailable: true, message: selected ? 'Group locked. Review scope and Confirm Selection.' : 'Item locked. Choose Manual singleton in the panel.' };
        refresh();
        schedule();
    }
    function lockFromEnter(eventTarget: EventTarget | null) {
        // A queued hover frame is preview work, never authority for a newer Enter.
        // Generated keyboard clicks use this same independently established focus proof.
        cancelPointerFrame();
        const proof = keyboardProof;
        keyboardProof = null; // one activation; its generated click cannot relock
        pointerProof = null;
        if (!validDocument()) return false;
        if (!proof || inputMode !== 'keyboard' || !matchesBinding(proof) ||
            proof.target !== document.activeElement || proof.target !== eventTarget || !validTarget(proof.target)) {
            rejectActivation();
            return false;
        }
        // Apply the same bounded discovery/retention rules as the pending preview.
        // Trusted Tab focus wins over old pointer coordinates; script focus cannot grant it.
        lock(proof.target);
        return view.state === 'locked';
    }
    function cycle(direction: 1 | -1) {
        invalidateInput();
        if (!selected)
            return;
        // Traverse containment, not score order. Sibling scopes cannot masquerade as parents.
        const alternatives = candidates.map((candidate, index) => ({ candidate, index })).filter(({ candidate }) => candidate !== selected && (direction === 1 ? candidate.root.contains(selected!.root) : selected!.root.contains(candidate.root)));
        alternatives.sort((a, b) => direction === 1 ? a.candidate.depth - b.candidate.depth : b.candidate.depth - a.candidate.depth);
        const next = alternatives[0];
        if (!next)
            return;
        if (!intact(next.candidate)) {
            end('error', 'Alternative scope changed. Reselect.');
            return;
        }
        save();
        explicitScope = true;
        selected = next.candidate;
        excluded.clear();
        view = { ...view, candidateRevision: view.candidateRevision + 1, candidateIndex: next.index, confirmed: false };
        refresh();
        schedule();
    }
    function overlayIntact() {
        if (!host || host.parentNode !== document.documentElement || !host.isConnected)
            return false;
        const style = getComputedStyle(host), rootStyle = getComputedStyle(document.documentElement);
        const rect = host.getBoundingClientRect();
        // Fixed insets follow the layout viewport, which may reserve a scrollbar
        // gutter inside innerWidth. Validate our exact style and visible origin,
        // rather than mistaking that legitimate gutter for overlay truncation.
        return host.style.cssText === hostStyle && style.position === 'fixed' && style.pointerEvents === 'none' &&
            style.display !== 'none' && style.visibility === 'visible' && style.opacity !== '0' &&
            rootStyle.display !== 'none' && rootStyle.visibility === 'visible' && rootStyle.opacity !== '0' &&
            rect.width > 0 && rect.height > 0 && Math.abs(rect.left) <= 1 && Math.abs(rect.top) <= 1;
    }
    function clickTarget(event: MouseEvent): Element | null {
        const path = event.composedPath().filter((node): node is Element => node instanceof Element);
        const leaf = path[0];
        // Genuine form controls keep their normal action, including descendants.
        if (!leaf || leaf.closest('button,input,textarea,select,form'))
            return null;
        const link = path.find(node => node.matches('a[href]') && eligible(node));
        return link || (manual(leaf) ? leaf : null);
    }
    function nextFocus(backwards: boolean): Element | null {
        const nodes = document.querySelectorAll<HTMLElement>('a[href],button,input,select,textarea,[tabindex],[contenteditable="true"]');
        if (nodes.length > LIMITS.siblings)
            return null;
        const order = Array.from(nodes).filter(node => node.tabIndex >= 0 && !node.matches(':disabled') && !node.closest('[inert],[hidden]') && node.getClientRects().length && getComputedStyle(node).visibility === 'visible');
        order.sort((a, b) => (a.tabIndex > 0 ? a.tabIndex : Infinity) - (b.tabIndex > 0 ? b.tabIndex : Infinity));
        const current = order.indexOf(document.activeElement as HTMLElement);
        return order[current < 0 ? (backwards ? order.length - 1 : 0) : current + (backwards ? -1 : 1)] || null;
    }
    function begin() {
        cleanup();
        selectionUrl = location.href;
        selected = null;
        explicitScope = false;
        candidates = [];
        hover = null;
        excluded.clear();
        history = [];
        focus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        view = { ...emptyView(view.tabId), documentId: view.documentId, generation: view.generation + 1, state: 'selecting', message: 'Hover previews. Click to lock, or Tab to a record then Enter. Alt+Up/Down changes scope; Escape cancels.' };
        host = document.createElement('div');
        host.setAttribute('data-tks-overlay', '');
        host.style.cssText = 'all:initial!important;position:fixed!important;inset:0!important;pointer-events:none!important;z-index:2147483647!important;contain:layout style!important;';
        hostStyle = host.style.cssText;
        shadow = host.attachShadow({ mode: 'closed' });
        const style = document.createElement('style');
        style.textContent = ':host{pointer-events:none}div{position:fixed;box-sizing:border-box;pointer-events:none}.group{border:2px solid #197c62;background:#197c6208}.item{border:1px dashed #197c62}.hover{outline:2px solid #bf6300;outline-offset:2px}output{position:fixed;bottom:16px;left:16px;background:#143e33;color:white;padding:10px 14px;border-radius:8px;font:13px system-ui;box-shadow:0 2px 8px #0003}';
        shadow.append(style);
        document.documentElement.append(host);
        abort = new AbortController();
        const signal = abort.signal;
        // Keep device position separate from the client coordinates used for preview.
        let pointerPosition: { id: number; kind: string; x: number; y: number } | null = null;
        function rememberPointerPosition(event: PointerEvent) {
            pointerPosition = { id: event.pointerId, kind: event.pointerType, x: event.screenX, y: event.screenY };
        }
        document.addEventListener('pointermove', event => {
            if (!event.isTrusted || view.state !== 'selecting') return;
            if (selectionUrl !== location.href || !inspectAllowed()) { end('error', 'Document or authorization changed. Activate toolbar again.'); return; }
            invalidateKeyboard(); // even minor observable motion ends keyboard authority
            rememberPointerPosition(event);
            if (pointerProof && (pointerProof.releasedStamp !== null || event.pointerId !== pointerProof.id ||
                event.pointerType !== pointerProof.kind || clickTarget(event) !== pointerProof.target)) pointerProof = null;
            lastPointer = { x: event.clientX, y: event.clientY };
            inputMode = 'pointer';
            if (pointerFrame) return;
            pointerFrame = requestAnimationFrame(() => {
                pointerFrame = 0;
                if (view.state !== 'selecting' || inputMode !== 'pointer' || !lastPointer || !validDocument()) return;
                const target = document.elementFromPoint(lastPointer.x, lastPointer.y);
                if (target && target !== host) choose(target);
            });
        }, { signal, passive: true });
        const pointerBoundary = (event: PointerEvent) => {
            if (!event.isTrusted || view.state !== 'selecting' || !validDocument()) return;
            cancelPointerFrame();
            // Scroll/layout can retarget a resting pointer without any device
            // movement. A frame entry can also report a changed screen position
            // without a parent pointermove. An unknown position is inconclusive.
            const stationary = pointerPosition?.id === event.pointerId && pointerPosition.kind === event.pointerType &&
                pointerPosition.x === event.screenX && pointerPosition.y === event.screenY &&
                event.movementX === 0 && event.movementY === 0;
            rememberPointerPosition(event);
            lastPointer = null;
            if (!stationary) invalidateKeyboard();
            if (!stationary || inputMode === 'pointer') inputMode = null;
            // A pen can produce compatibility boundaries for the idle mouse.
            // Only a boundary from this press's pointer can cancel its proof;
            // other actual presses/moves still invalidate through their handlers.
            if (pointerProof && pointerProof.releasedStamp === null && event.pointerId === pointerProof.id && event.pointerType === pointerProof.kind &&
                (event.relatedTarget === null || clickTarget(event) !== pointerProof.target)) pointerProof = null;
            schedule();
        };
        document.addEventListener('pointerout', pointerBoundary, { signal, passive: true, capture: true });
        document.addEventListener('pointerover', pointerBoundary, { signal, passive: true, capture: true });
        document.addEventListener('focusout', () => { keyboardProof = null; pointerProof = null; }, { signal, capture: true });
        document.addEventListener('focusin', event => {
            // Script focus() may be trusted; only a real Tab default action may
            // steer keyboard preview. Synchronous script redirection during key
            // dispatch and prevented defaults cannot establish focus authority.
            const pending = pendingTab;
            pendingTab = null;
            keyboardProof = null;
            if (!event.isTrusted || !pending || pending.event.eventPhase !== Event.NONE || pending.event.defaultPrevented ||
                view.state !== 'selecting' || pending.tabId !== view.tabId || pending.documentId !== view.documentId ||
                pending.generation !== view.generation || pending.url !== location.href || !validDocument() ||
                !(event.target instanceof Element) || event.target !== pending.expected || event.target !== document.activeElement) return;
            cancelPointerFrame();
            pointerProof = null;
            if (!validDocument()) return;
            choose(event.target);
            if (view.state === 'selecting' && validTarget(event.target)) {
                inputMode = 'keyboard';
                keyboardProof = { ...binding(), target: event.target };
            }
        }, { signal, capture: true });
        const selectClick = (event: MouseEvent) => {
            if (!event.isTrusted || (view.state !== 'selecting' && view.state !== 'locked')) return;
            if (!validDocument()) { event.preventDefault(); event.stopImmediatePropagation(); return; }
            const target = clickTarget(event);
            if (!target || event.button > 1) { pointerProof = null; return; }
            event.preventDefault();
            event.stopImmediatePropagation();
            cancelPointerFrame();
            const proof = pointerProof;
            pointerProof = null; // consume or discard, including rejected activations
            if (!validDocument() || view.state !== 'selecting') return;
            // Chromium's activation carries its release packet timestamp. Exact
            // equality is transaction correlation, never an elapsed-time window.
            // Pointer identity/type/button, actual target and scoped session must
            // ALSO match; trust/detail/class alone never establishes authority.
            if (event instanceof PointerEvent && proof && proof.releasedStamp !== null &&
                event.pointerId === proof.id && event.pointerType === proof.kind && event.button === proof.button &&
                event.timeStamp === proof.releasedStamp && event.timeStamp >= proof.pressedStamp &&
                target === proof.target && matchesBinding(proof) && validTarget(target)) {
                invalidateKeyboard();
                lock(target);
            } else if (event instanceof PointerEvent && event.pointerType) {
                invalidateKeyboard();
                rejectActivation();
            } else {
                lockFromEnter(target); // keyboard-generated activation, never pointer fallback
            }
        };
        document.addEventListener('click', selectClick, { capture: true, signal });
        document.addEventListener('auxclick', selectClick, { capture: true, signal });
        document.addEventListener('pointerdown', event => {
            if (!event.isTrusted) return;
            invalidateInput();
            rememberPointerPosition(event);
            inputMode = 'pointer';
            if (view.state !== 'selecting' && view.state !== 'locked') return;
            if (!validDocument()) return;
            const target = clickTarget(event);
            if (!target || event.button > 1) return;
            event.preventDefault();
            event.stopImmediatePropagation();
            cancelPointerFrame();
            if (view.state !== 'selecting' || !event.isPrimary || !['mouse', 'pen', 'touch'].includes(event.pointerType) || !validDocument()) return;
            if (explicitScope && !validTarget(target)) { rejectActivation(); return; }
            choose(target); // actual press target previews; a press alone never locks
            if (view.state === 'selecting' && validTarget(target)) pointerProof = {
                ...binding(), target, id: event.pointerId, kind: event.pointerType, button: event.button,
                pressedStamp: event.timeStamp, releasedStamp: null
            };
        }, { capture: true, signal });
        document.addEventListener('pointerup', event => {
            if (!event.isTrusted || !pointerProof) return;
            if (!validDocument()) return;
            const proof = pointerProof;
            if (proof.releasedStamp !== null || event.pointerId !== proof.id || event.pointerType !== proof.kind ||
                event.button !== proof.button || clickTarget(event) !== proof.target || !matchesBinding(proof) ||
                !validDocument() || !validTarget(proof.target)) { pointerProof = null; return; }
            proof.releasedStamp = event.timeStamp;
        }, { capture: true, signal });
        document.addEventListener('pointercancel', event => { if (event.isTrusted) invalidateInput(); }, { capture: true, signal });
        document.addEventListener('keyup', event => { if (event.isTrusted && event.key === 'Tab') pendingTab = null; }, { capture: true, signal });
        document.addEventListener('keydown', event => {
            if (!event.isTrusted) return;
            if (!validDocument()) { event.preventDefault(); return; }
            pointerProof = null;
            pendingTab = null;
            if (event.key === 'Tab') {
                keyboardProof = null;
                pendingTab = { event, expected: nextFocus(event.shiftKey), tabId: view.tabId, documentId: view.documentId, generation: view.generation, url: selectionUrl };
            } else if (event.key === 'Escape') {
                event.preventDefault();
                end('idle', 'Selection cancelled. Normal page controls restored.');
            } else if (event.altKey && event.key === 'ArrowUp') {
                event.preventDefault(); cycle(1);
            } else if (event.altKey && event.key === 'ArrowDown') {
                event.preventDefault(); cycle(-1);
            } else if (event.key === 'Enter' && !(event.target instanceof Element && event.target.closest('button,input,textarea,select,form'))) {
                event.stopImmediatePropagation();
                // Valid native link activation may generate a click; the locked
                // handler suppresses navigation without a second lock/approval.
                if (view.state !== 'selecting' || !lockFromEnter(event.target)) event.preventDefault();
            }
        }, { capture: true, signal });
        window.addEventListener('scroll', schedule, { capture: true, passive: true, signal });
        window.addEventListener('resize', schedule, { passive: true, signal });
        window.addEventListener('pagehide', () => end('error', 'Document changed. Activate toolbar again.'), { signal });
        observer = new MutationObserver(all => {
            const records = relevant(all);
            if (!host?.isConnected || records.some(record => record.target === host) || host.parentNode !== document.documentElement) {
                end('error', 'Overlay changed. Selection invalidated; reselect explicitly.');
                return;
            }
            const root = selected?.root || hover;
            if (!root)
                return;
            // Bounded batch work, no full-document query per mutation. Changes
            // inside scope or to its ancestors can alter membership/visibility.
            if (records.length > 100 || records.some(record => record.addedNodes.length + record.removedNodes.length > LIMITS.siblings || root.contains(record.target) ||
                (record.type === 'attributes' && record.target.contains(root)) ||
                [...record.addedNodes, ...record.removedNodes].some(node => node.contains(root)) ||
                (record.target instanceof Element && record.target.closest('style,link[rel="stylesheet"]'))))
                end('error', 'DOM changed. Selection invalidated; reselect explicitly.');
        });
        observer.observe(document.documentElement, { childList: true, subtree: true, attributes: true, characterData: true });
        heartbeat = Date.now();
        watchdog = setInterval(() => {
            if (!inspectAllowed() || selectionUrl !== location.href || Date.now() - heartbeat > 4500)
                end('error', options?.stopReason?.() || 'Authorization or panel connection ended. Start again.');
            else if (!overlayIntact())
                end('error', 'Overlay changed. Selection invalidated; reselect explicitly.');
        }, 1000);
    }
    chrome.runtime.onMessage.addListener((raw, sender, respond) => {
        if (sender.id !== chrome.runtime.id || sender.tab || !raw || raw.channel !== 'tks-broker')
            return false;
        const envelope = options ? options.admitMessage(raw) : raw;
        if (!envelope) return false;
        const { channel: _channel, fixtureInspection, ...body } = envelope;
        void _channel;
        const parsed = Request.safeParse(body);
        if (!parsed.success)
            return false;
        const request = parsed.data;
        const reply = (ok = true, error?: ReplyMessage['error']) => respond({ requestId: request.requestId, ok, view, error });
        if (view.documentId && (view.documentId !== request.documentId || view.tabId !== request.tabId)) {
            reply(false, { code: 'STALE_DOCUMENT', message: 'Document scope mismatch.', retryable: false });
            return false;
        }
        const supplied: unknown = fixtureInspection;
        const grant = isCurrentFixtureInspection(supplied, location.href) ? supplied : null;
        if (request.action !== 'CANCEL' && (
            (supplied !== undefined && !grant) ||
            (request.action !== 'START' && inspectionGrant?.stamp !== grant?.stamp))) {
            end('error', 'Inspection authorization changed. Activate toolbar again.');
            reply(false, { code: 'DENIED', message: 'Inspection authorization changed.', retryable: false });
            return false;
        }
        if (request.action === 'START') inspectionGrant = grant;
        if (request.action !== 'CANCEL' && !inspectAllowed()) {
            const reason = options?.stopReason?.();
            end('error', reason || 'Source authorization ended.');
            reply(false, { code: 'DENIED', message: reason || 'Source denied.', retryable: false });
            return false;
        }
        if (request.action !== 'CANCEL' && (view.state === 'selecting' || view.state === 'locked') && !overlayIntact()) {
            end('error', 'Overlay changed. Selection invalidated; reselect explicitly.');
            reply(false, { code: 'INVALID_SELECTION', message: 'Overlay integrity ended. Reselect.', retryable: false });
            return false;
        }
        view = { ...view, documentId: request.documentId, tabId: request.tabId };
        if (!['START', 'STATUS', 'CANCEL'].includes(request.action) && request.generation !== view.generation) {
            reply(false, { code: 'STALE_DOCUMENT', message: 'Selection generation changed.', retryable: false });
            return false;
        }
        if (!['START', 'STATUS', 'CANCEL', 'RESELECT'].includes(request.action) && request.candidateRevision !== view.candidateRevision) {
            reply(false, { code: 'STALE_DOCUMENT', message: 'Candidate changed. Review the current scope and try again.', retryable: false });
            return false;
        }
        heartbeat = Date.now();
        const error = act(request);
        reply(!error, error);
        return false;
    });
    function act(request: RequestMessage): ReplyMessage['error'] | undefined {
        if (request.action !== 'STATUS') invalidateInput();
        switch (request.action) {
            case 'STATUS': return;
            case 'START':
            case 'RESELECT':
                begin();
                return;
            case 'CANCEL':
                end('idle', 'Selection cancelled. Normal page controls restored.');
                return;
            case 'PARENT':
                cycle(1);
                return;
            case 'CHILD':
                cycle(-1);
                return;
            case 'MANUAL': {
                if (view.state !== 'locked' || !view.manualAvailable || !hover)
                    return;
                const candidate = manual(hover);
                if (!candidate)
                    return;
                explicitScope = true;
                candidates = [candidate];
                selected = candidate;
                excluded.clear();
                history = [];
                view = { ...view, candidateRevision: view.candidateRevision + 1, manualAvailable: false, candidateIndex: 0, state: 'locked', confirmed: false, message: 'Manual singleton, not a repeating group. Confirm this scope explicitly.' };
                refresh();
                schedule();
                return;
            }
            case 'CONFIRM':
                if (!validDocument()) return { code: 'STALE_DOCUMENT', message: 'Document or authorization changed.', retryable: false };
                if (view.state !== 'locked' || !selected || !intact(selected) || view.count < 1) {
                    end('error', 'Selection no longer matches. Reselect.');
                    return { code: 'INVALID_SELECTION', message: 'A valid locked selection is required.', retryable: false };
                }
                view = { ...view, state: 'locked', confirmed: true, message: options?.confirmedMessage ?? 'Selection confirmed for this document. Extraction is not implemented in P1a.' };
                schedule();
                return;
            case 'EXCLUDE':
            case 'INCLUDE': {
                if (!selected || !request.recordId || !selected.items.some(el => recordKey(el, selected!.root) === request.recordId))
                    return;
                if (request.action === 'EXCLUDE' && view.count <= 1)
                    return;
                save();
                explicitScope = true;
                if (request.action === 'EXCLUDE')
                    excluded.add(request.recordId);
                else
                    excluded.delete(request.recordId);
                view = { ...view, candidateRevision: view.candidateRevision + 1, confirmed: false, message: 'Filter uses a unique stable record ID within this scope. Review and confirm.' };
                refresh();
                schedule();
                return;
            }
            case 'UNDO': {
                const previous = history.pop();
                if (!previous)
                    return;
                if (options && (!previous.liveScope || candidates[previous.index] !== previous.liveScope || !intact(previous.liveScope))) {
                    end('error', 'Undo scope changed. Reselect the group.');
                    return { code: 'STALE_DOCUMENT', message: 'Undo scope is no longer current.', retryable: false };
                }
                explicitScope = true;
                selected = candidates[previous.index] || selected;
                excluded = new Set(previous.excluded);
                view = { ...view, candidateRevision: view.candidateRevision + 1, candidateIndex: previous.index, confirmed: false };
                refresh();
                schedule();
                return;
            }
        }
    }
    return {
        confirmedSelection() {
            if (!selected || view.state !== 'locked' || !view.confirmed || !validDocument()) return null;
            if (relevant(observer?.takeRecords() ?? []).length) {
                end('error', 'DOM changed. Selection invalidated; reselect explicitly.');
                return null;
            }
            const candidate = selected;
            const items = candidate.items.filter(el => !excluded.has(recordKey(el, candidate.root) || ''));
            return { view, root: candidate.root, items };
        }
    };
}
