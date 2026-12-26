import { z } from 'zod';
import type { PickerView } from '@tks/contracts';
import { watchPicker } from '../sidepanel/index.ts';
import { Preview, Recipe } from './contracts.ts';
import type { Field, Preview as FieldPreview } from './contracts.ts';
import { normalize } from './fields.ts';

const element = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const button = (id: string) => element<HTMLButtonElement>(id);
const Site = z.object({ status: z.enum(['unknown', 'blocked', 'unapproved', 'error', 'approved']), reason: z.string(), origin: z.string(),
    pathPrefix: z.string().optional(), expiresAt: z.number().optional() });
const Answer = z.object({ ok: z.boolean(), error: z.string().optional(), site: Site.optional(), preview: Preview.optional(),
    count: z.number().int().optional(), status: z.enum(['partial', 'complete']).optional() });
let view: PickerView | undefined;
let key = '';
let pending = false;
let checking = false;
let preview: FieldPreview | null = null;
let fields: Field[] = [];
let revision = 0;

async function send(command: unknown) {
    const answer = Answer.parse(await chrome.runtime.sendMessage({ channel: 'tks-site-panel', command }));
    if (!answer.ok) throw Error(answer.error || 'The request was denied.');
    return answer;
}
async function showSite(tabId: number) {
    if (checking || tabId < 0) return;
    checking = true;
    try {
        const { site } = await send({ op: 'site', tabId });
        if (!site || view?.tabId !== tabId) return;
        document.body.dataset.site = site.status;
        element('source').textContent = site.origin || (site.status === 'unknown' ? 'Page not opened for the tool yet' : 'This page cannot be used');
        element('site-reason').textContent = site.reason;
        element('site-expiry').textContent = site.expiresAt ? `Pages under ${site.pathPrefix} · approval ends ${new Date(site.expiresAt).toLocaleDateString()}` : '';
        button('review').hidden = site.status !== 'unapproved';
    } catch { element('site-reason').textContent = 'The extension is not answering. Reload the page and click the toolbar button.'; }
    finally { checking = false; }
}
const doubts = { position: 'Matched by position. Check that every record shows the same kind of value here', repeated: 'Some records have several values here, so the others may not be the same kind',
    optional: 'This part has no name on the page and is missing in some records, so its values may be of different kinds', mixed: 'This column seems to hold different kinds of values' };
const recipe = () => Recipe.safeParse({ id: preview?.recipeId, revision, fields });
function updateButtons() {
    const checked = preview ? recipe() : undefined;
    button('refresh-preview').disabled = pending || !key;
    button('extract').disabled = pending || !key || !checked?.success;
    if (preview && !checked?.success) element('result').textContent = 'Keep at least one column, and give every column its own name.';
    for (const input of document.querySelectorAll<HTMLInputElement | HTMLSelectElement>('#field-list input,#field-list select')) input.disabled = pending;
}
function fillPreview() {
    const table = element<HTMLTableElement>('field-preview');
    table.replaceChildren();
    if (!preview) return;
    const shown = fields.filter(field => field.included);
    table.createCaption().textContent = `First ${preview.rows.length} of ${preview.selection.count} records`;
    const header = table.createTHead().insertRow();
    for (const field of shown) {
        const th = document.createElement('th');
        th.scope = 'col';
        th.textContent = field.label || 'No name';
        header.append(th);
    }
    const body = table.createTBody();
    for (const record of preview.rows) {
        const row = body.insertRow();
        for (const field of shown) {
            const original = record.cells[preview.suggestions.findIndex(suggestion => suggestion.id === field.sourceId)]!;
            const cell = original.state === 'ok' ? normalize(original.raw, field) : original;
            row.insertCell().textContent = cell.state === 'ok' ? String(cell.value) : { missing: 'Missing', ambiguous: 'More than one', invalid: 'Not usable as this type' }[cell.state];
        }
    }
}
function editor() {
    const list = element('field-list');
    list.replaceChildren();
    for (const field of preview ? fields : []) {
        const suggestion = preview!.suggestions.find(entry => entry.id === field.sourceId)!;
        const card = document.createElement('fieldset');
        card.className = 'field-card';
        const legend = document.createElement('legend');
        legend.textContent = suggestion.label;
        const name = document.createElement('input');
        name.type = 'text';
        name.maxLength = 80;
        name.value = field.label;
        name.setAttribute('aria-label', `Column name for ${suggestion.label}`);
        const type = document.createElement('select');
        type.setAttribute('aria-label', `Type of ${suggestion.label}`);
        for (const value of suggestion.type === 'link' ? ['link'] : ['text', 'number']) type.add(new Option(value, value));
        type.value = field.type;
        const changed = () => { revision++; element('result').textContent = ''; fillPreview(); updateButtons(); };
        const check = (text: string, value: boolean, set: (value: boolean) => void) => {
            const wrap = document.createElement('label'), input = document.createElement('input');
            wrap.className = 'check';
            input.type = 'checkbox';
            input.checked = value;
            input.addEventListener('change', () => { set(input.checked); changed(); });
            wrap.append(input, text);
            return wrap;
        };
        name.addEventListener('input', () => { field.label = name.value; changed(); });
        type.addEventListener('change', () => { field.type = type.value as Field['type']; changed(); });
        const note = document.createElement('small');
        note.textContent = [`${suggestion.available} of ${preview!.selection.count} filled`, suggestion.missing && `${suggestion.missing} missing`, suggestion.ambiguous && `${suggestion.ambiguous} with more than one value`,
            suggestion.trimmed && `${suggestion.trimmed} links have extra address parts`].filter(Boolean).join(' · ');
        card.append(legend, name, type, check('Include', field.included, value => { field.included = value; }), check('Required', field.required, value => { field.required = value; }));
        if (suggestion.type === 'link' && suggestion.trimmed) card.append(check('Keep the part after “?” in this link. It can contain private codes', field.keepQuery, value => { field.keepQuery = value; }));
        card.append(note);
        if (suggestion.doubt) {
            const warning = document.createElement('small');
            warning.className = 'value-warning';
            warning.textContent = `${doubts[suggestion.doubt]}. Look at the preview before you include it.`;
            card.append(warning);
        }
        list.append(card);
    }
    fillPreview();
}
async function requestPreview() {
    if (!view || !key || pending) return;
    const snapshot = key;
    pending = true;
    preview = null;
    editor();
    element('field-status').textContent = 'Reading the columns…';
    updateButtons();
    try {
        const answer = await send({ op: 'preview', tabId: view.tabId, documentId: view.documentId });
        if (snapshot !== key || !answer.preview) return;
        preview = answer.preview;
        // Images and long descriptions are often protected works, so the Owner adds them on purpose.
        fields = preview.suggestions.map(({ id, label, type, image, doubt }) => ({ id, sourceId: id, label, type, required: false, included: !image && !doubt && !/^description/i.test(label), keepQuery: false, uncertain: !!doubt }));
        if (!fields.some(field => field.included)) fields[0]!.included = true;
        revision = 0;
        element('field-status').textContent = [`${fields.length} columns found. Rename or untick them, then save.`, preview.suggestions.some(entry => entry.doubt) && 'Columns marked (check) are not included until you tick them.',
            preview.dropped && `${preview.dropped} more columns were left out. Choose a smaller box to see them.`,
            preview.limited && 'These records are very large, so some parts were not searched for columns.'].filter(Boolean).join(' ');
        editor();
    } catch (error) { element('field-status').textContent = (error as Error).message; }
    finally { pending = false; updateButtons(); }
}
watchPicker((next, readiness) => {
    view = next;
    const ready = readiness === 'verified';
    document.body.dataset.readiness = readiness;
    element('state').textContent = readiness === 'checking' ? 'Checking' : readiness === 'sourceDenied' ? 'Not approved' : readiness === 'browserGesture' ? 'Click toolbar' : readiness === 'runtimeError' || next.state === 'error' ? 'Stopped' :
        next.confirmed ? 'Confirmed' : next.state === 'locked' ? 'Locked' : next.state === 'selecting' ? 'Selecting' : 'Ready';
    if (readiness === 'checking') element('message').textContent = 'Checking the page…';
    else if (/owned fixture/.test(next.message)) element('message').textContent = 'Click the toolbar button on the page and try again.';
    if (!ready) button('start').disabled = true;
    void showSite(next.tabId);
    const nextKey = ready && next.confirmed ? `${next.tabId}|${next.documentId}|${next.generation}|${next.candidateRevision}` : '';
    if (nextKey !== key) {
        key = nextKey;
        preview = null;
        fields = [];
        element('field-status').textContent = 'Confirm a group to see its columns.';
        if (key) element('result').textContent = '';
        editor();
        if (key) void requestPreview();
    }
    updateButtons();
});
button('refresh-preview').addEventListener('click', () => void requestPreview());
button('extract').addEventListener('click', async event => {
    const checked = recipe();
    if (!event.isTrusted || pending || !preview || !key || !checked.success) return;
    const { selection } = preview;
    pending = true;
    element('result').textContent = 'Saving…';
    updateButtons();
    try {
        const saved = await send({ op: 'extract', selection, recipe: checked.data });
        element('result').textContent = `Saved ${saved.count} records${saved.status === 'partial' ? '. Some values need checking' : ''}. Open Saved data.`;
        element('field-status').textContent = 'Saved. Refresh the preview to save this group again.';
    } catch (error) { element('result').textContent = (error as Error).message; }
    finally { preview = null; editor(); pending = false; updateButtons(); }
});
const open = (id: string, action: () => Promise<unknown>) => button(id).addEventListener('click', event => {
    if (event.isTrusted) action().catch(error => { element('site-reason').textContent = (error as Error).message; });
});
open('open-workspace', () => send({ op: 'workspace' }));
open('open-approvals', () => chrome.tabs.create({ url: chrome.runtime.getURL('approval.html') }));
open('review', () => send({ op: 'review', tabId: view?.tabId ?? -1 }));
