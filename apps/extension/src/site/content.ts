import { install } from '../content/index.ts';
import { ContentRequest, Permit, Preview, Recipe, SelectionRef } from './contracts.ts';
import { discover, materialize } from './fields.ts';
import type { Plan } from './fields.ts';
import { covers, LIMITS } from './policy.ts';

const isolated = globalThis as typeof globalThis & { __tksSiteInstalled?: boolean };
if (!isolated.__tksSiteInstalled && window === window.top) {
    isolated.__tksSiteInstalled = true;
    initialize();
}

function initialize() {
    let permit: Permit | null = null;
    let selection: { ref: SelectionRef; recipeId: string; nodes: Element[]; plan: Plan[] } | null = null;
    const allowed = () => !!permit && permit.url === location.href && covers(permit, location.href) && Date.now() < permit.expiresAt;
    /** Accepts a permit for exactly this address. Only Start may replace the permit of an earlier toolbar click. */
    const admit = (raw: unknown, start: boolean) => {
        const next = Permit.safeParse(raw);
        if (!next.success || (permit && permit.leaseId !== next.data.leaseId && !start)) return false;
        permit = next.data;
        if (allowed()) return true;
        permit = null;
        return false;
    };
    const places = new WeakMap<Element, number>();
    const recordKey = (el: Element, root: Element) => {
        let place = places.get(el);
        if (place === undefined || root.children[place] !== el) places.set(el, place = Array.prototype.indexOf.call(root.children, el));
        return `record-${place + 1}`;
    };
    const ids = new WeakMap<Element, string>();
    const identity = (el: Element) => ids.get(el) ?? (ids.set(el, crypto.randomUUID()), ids.get(el)!);

    const picker = install({
        allowed, recordKey, label: 'Tk-Web-Scraper', confirmedMessage: 'Group confirmed. Review the columns below, then save.',
        // Sticky headers and late images change these all the time. Text, links and membership changes still end the selection.
        cosmetic: /^(class|style|src|srcset|sizes|width|height|loading|tabindex|data-(?!record-id$).*)$/,
        admitMessage({ permit: supplied, ...request }) {
            if (request.action === 'CANCEL') { permit = null; selection = null; return request; }
            if (!admit(supplied, request.action === 'START')) return null;
            if (request.action === 'START') selection = null;
            return request;
        }
    });
    chrome.runtime.onMessage.addListener((raw, sender, send) => {
        if (sender.id !== chrome.runtime.id || sender.tab || raw?.channel !== 'tks-site-document') return false;
        try {
            const command = ContentRequest.parse(raw.command);
            if (!permit || !admit(raw.permit, false) || !permit.extract) throw Error('Access to this page ended. Click the toolbar button again.');
            const live = picker.confirmedSelection();
            if (!live) throw Error('The page changed. Select the group again.');
            const { view, items } = live;
            if (!items.length || items.length > LIMITS.rows) throw Error(`This group has ${items.length} records. The limit is 1,000.`);
            if (command.op === 'preview') {
                if (command.tabId !== view.tabId || command.documentId !== view.documentId) throw Error('The preview belongs to another page.');
                const deadline = Date.now() + LIMITS.heartbeat;
                const plan = discover(items, deadline);
                if (!plan.length) throw Error('No visible text or links were found in this group.');
                const ref = SelectionRef.parse({ id: crypto.randomUUID(), leaseId: permit.leaseId, tabId: view.tabId, documentId: view.documentId,
                    generation: view.generation, candidateRevision: view.candidateRevision, count: items.length });
                const recipe = Recipe.parse({ id: crypto.randomUUID(), revision: 0, fields: plan.map(({ id, label, type }) =>
                    ({ id, sourceId: id, label, type, required: false, included: true, keepQuery: false })) });
                const rows = materialize(items.slice(0, 5), plan, recipe, identity, deadline, allowed, true);
                const preview = Preview.parse({ selection: ref, recipeId: recipe.id, rows, suggestions: plan.map(({ locator: _locator, ...field }) => { void _locator; return field; }) });
                selection = { ref, recipeId: recipe.id, nodes: items, plan };
                send({ ok: true, preview });
                return false;
            }
            const { ref, nodes, plan, recipeId } = selection ?? {};
            if (!ref || !nodes || !plan || JSON.stringify(SelectionRef.parse(command.selection)) !== JSON.stringify(ref) || command.recipe.id !== recipeId ||
                ref.leaseId !== permit.leaseId || ref.generation !== view.generation || ref.candidateRevision !== view.candidateRevision ||
                items.length !== nodes.length || items.some((item, i) => item !== nodes[i])) throw Error('The selection changed. Refresh the preview and review it again.');
            if (Date.now() >= command.deadline) throw Error('Saving took too long. Try again.');
            if (command.op === 'validate') { send({ ok: true }); return false; }
            const rows = materialize(items, plan, command.recipe, identity, command.deadline, allowed);
            if (!allowed()) throw Error('Access to this page ended.');
            send({ ok: true, rows });
        } catch (error) {
            send({ ok: false, error: (error instanceof Error ? error.message : 'The page could not be read.').slice(0, 400) });
        }
        return false;
    });
}
