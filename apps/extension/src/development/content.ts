import { install } from '../content/index.ts';
import { ContentRequest, Preview, Recipe, SelectionRef } from './contracts.ts';
import { discover, materialize } from './fields.ts';
import { fixturePath, validSession, LIMITS, PROFILE } from './scope.ts';
import type { Session } from './scope.ts';

const isolated = globalThis as typeof globalThis & { __tksDevelopmentInstalled?: boolean };
if (!isolated.__tksDevelopmentInstalled && fixturePath(location.href)) {
    isolated.__tksDevelopmentInstalled = true;
    initialize();
}

function initialize() {
    let session: Session | null = null;
    let selection: { ref: SelectionRef; recipeId: string; nodes: Element[]; plan: ReturnType<typeof discover> } | null = null;
    const ids = new WeakMap<Element, string>();
    const key = (el: Element) => {
        const existing = ids.get(el);
        if (existing) return existing;
        const id = crypto.randomUUID();
        ids.set(el, id);
        return id;
    };
    const allowed = () => validSession(session) && !!fixturePath(location.href);
    const picker = install({ allowed, recordKey: key, label: 'DEVELOPMENT / FIXTURE ONLY',
        confirmedMessage: 'Group confirmed. Review the automatic fields, then approve extraction.',
        admitMessage(raw) {
            const { developmentSession, ...request } = raw;
            if (Object.hasOwn(request, 'fixtureInspection')) return null;
            if (request.action === 'CANCEL') { session = null; selection = null; return request; }
            if (!validSession(developmentSession) || (session && session.sessionId !== developmentSession.sessionId)) return null;
            session = developmentSession;
            return request;
        }
    });
    chrome.runtime.onMessage.addListener((raw, sender, send) => {
        if (sender.id !== chrome.runtime.id || sender.tab || raw?.channel !== 'tks-development-document') return false;
        const incoming = ContentRequest.safeParse(raw.command);
        const permit = raw.session as unknown;
        if (!incoming.success || !validSession(permit) || permit.sessionId !== session?.sessionId) {
            send({ ok: false, error: 'Development document authority ended.' });
            return false;
        }
        session = permit;
        const command = incoming.data;
        try {
            if (!allowed()) throw Error('Fixture scope ended.');
            const live = picker.confirmedSelection();
            if (!live) throw Error('Confirm a current group first.');
            const { view, items } = live;
            if (!items.length || items.length > LIMITS.rows) throw Error('Record budget exceeded.');
            if (command.op === 'preview') {
                if (command.tabId !== view.tabId || command.documentId !== view.documentId) throw Error('Document scope changed.');
                const ref = SelectionRef.parse({ id: crypto.randomUUID(), tabId: view.tabId, documentId: view.documentId,
                    sessionId: permit.sessionId, generation: view.generation, candidateRevision: view.candidateRevision,
                    source: location.href, count: items.length });
                const deadline = Date.now() + LIMITS.heartbeat;
                const plan = discover(items, deadline);
                if (!plan.length) throw Error('No approved visible fields found.');
                const recipeId = crypto.randomUUID();
                const recipe = Recipe.parse({ id: recipeId, revision: 0, fields: plan.map(field => ({
                    id: field.id, sourceId: field.id, label: field.label, type: field.type, required: false, included: true
                })) });
                const rows = materialize(items.slice(0, 5), plan, recipe, key, deadline, allowed);
                if (!allowed()) throw Error('Development authorization ended during preview.');
                selection = { ref, recipeId, nodes: items, plan };
                const preview = Preview.parse({ selection: ref, recipeId, rows, suggestions: plan.map(({ locator, ...field }) => {
                    void locator;
                    return field;
                }) });
                send({ ok: true, preview });
            } else {
                const ref = command.selection;
                if (!selection || Object.keys(ref).some(k => ref[k as keyof SelectionRef] !== selection!.ref[k as keyof SelectionRef]) ||
                    ref.source !== location.href || ref.tabId !== view.tabId || ref.documentId !== view.documentId ||
                    ref.generation !== view.generation || ref.candidateRevision !== view.candidateRevision ||
                    command.recipe.id !== selection.recipeId || items.length !== selection.nodes.length ||
                    items.some((item, i) => item !== selection!.nodes[i]))
                    throw Error('Selection or field recipe changed. Confirm and review a fresh preview.');
                if (!allowed() || Date.now() >= command.deadline) throw Error('Extraction deadline or authorization ended.');
                if (command.op === 'validate') send({ ok: true, profile: PROFILE });
                else {
                    const rows = materialize(items, selection.plan, command.recipe, key, command.deadline, allowed);
                    if (!allowed() || Date.now() >= command.deadline) throw Error('Extraction deadline or authorization ended.');
                    send({ ok: true, rows, profile: PROFILE });
                }
            }
        } catch (error) {
            send({ ok: false, error: error instanceof Error ? error.message : 'Development document unavailable.' });
        }
        return false;
    });
}
