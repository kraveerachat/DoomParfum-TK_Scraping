import { z } from 'zod';
import { watchPicker } from '../sidepanel/index.ts';
import { Preview, Recipe, fieldTypes } from './contracts.ts';
import type { Field, Preview as FieldPreview } from './contracts.ts';
import { normalize } from './fields.ts';
import type { PickerView } from '@tks/contracts';

function element<T extends HTMLElement = HTMLElement>(id: string) { return document.getElementById(id) as T; }
const status = element('field-status');
const result = element('result');
const issue = z.object({ ok: z.boolean(), error: z.string().optional(), preview: Preview.optional(),
    count: z.number().int().optional(), status: z.enum(['partial', 'complete']).optional() });
const start = element<HTMLButtonElement>('start');
const extract = element<HTMLButtonElement>('extract');
const workspace = element<HTMLButtonElement>('open-workspace');
const refresh = element<HTMLButtonElement>('refresh-preview');
let view: PickerView | undefined;
let key = '';
let pending = false;
let admission = false;
let preview: FieldPreview | null = null;
let fields: Field[] = [];
let revision = 0;

async function send(command: unknown) {
    const decision = issue.parse(await chrome.runtime.sendMessage({ channel: 'tks-development-panel', command }));
    if (!decision.ok) throw Error(decision.error || 'Development request was denied.');
    return decision;
}
function updateButtons() {
    refresh.disabled = pending || !key;
    extract.disabled = pending || !key || !preview || !Recipe.safeParse({ id: preview.recipeId, revision, fields }).success;
    workspace.disabled = pending || !admission;
    for (const input of document.querySelectorAll<HTMLInputElement | HTMLSelectElement>('#field-list input,#field-list select,#field-mapping select'))
        input.disabled = pending || !preview;
}
function fillPreview() {
    const tbl = element<HTMLTableElement>('field-preview');
    tbl.replaceChildren();
    if (!preview) return;
    const columns = fields.filter(f => f.included);
    if (!columns.length) return;
    const header = tbl.createTHead().insertRow();
    for (const field of columns) {
        const th = document.createElement('th');
        th.scope = 'col';
        th.textContent = field.label || 'Unnamed';
        header.append(th);
    }
    const body = tbl.createTBody();
    for (const record of preview.rows) {
        const tr = body.insertRow();
        for (const field of columns) {
            const index = preview.suggestions.findIndex(c => c.id === field.sourceId);
            const original = record.cells[index];
            const cell = original?.state === 'ok' ? normalize(original.raw, field.type, field.required) : original;
            const td = tr.insertCell();
            td.textContent = cell?.state === 'ok' ? String(cell.value) : cell?.state === 'ambiguous' ? 'Ambiguous' :
                cell?.state === 'invalid' ? 'Invalid for selected type' : field.required ? 'Missing (required)' : 'Missing';
        }
    }
    const caption = tbl.createCaption();
    caption.textContent = `Sample of ${preview.rows.length} / ${preview.selection.count} records · approved source values`;
}
function editor() {
    const list = element('field-list');
    const mapping = element('field-mapping');
    list.replaceChildren();
    mapping.replaceChildren();
    element('advanced-fields').hidden = !preview;
    if (!preview) { fillPreview(); return; }
    const columns = preview.suggestions;
    for (const field of fields) {
        const suggested = columns.find(option => option.id === field.sourceId)!;
        const row = document.createElement('div');
        row.className = 'field-card';
        const label = document.createElement('input');
        label.type = 'text';
        label.maxLength = 80;
        label.value = field.label;
        label.setAttribute('aria-label', 'Column name');
        const type = document.createElement('select');
        type.setAttribute('aria-label', `Field type for ${suggested.label}`);
        for (const value of fieldTypes) {
            const option = document.createElement('option');
            option.value = option.textContent = value;
            option.disabled = value === 'link' && suggested.type !== 'link';
            type.append(option);
        }
        type.value = field.type;
        const include = document.createElement('input');
        include.type = 'checkbox';
        include.checked = field.included;
        const required = document.createElement('input');
        required.type = 'checkbox';
        required.checked = field.required;
        const check = (input: HTMLInputElement, text: string) => {
            const wrap = document.createElement('label');
            wrap.className = 'check';
            wrap.append(input, document.createTextNode(text));
            return wrap;
        };
        const coverage = document.createElement('small');
        coverage.textContent = `${suggested.available}/${preview.selection.count} present · ${suggested.missing} missing · ${suggested.ambiguous} ambiguous · matches ${suggested.cardinality.min}–${suggested.cardinality.max}`;
        row.append(label, type, check(include, 'Include'), check(required, 'Required'), coverage);
        list.append(row);
        const path = document.createElement('select');
        path.setAttribute('aria-label', `Relative field for ${field.label}`);
        for (const option of columns) {
            const item = document.createElement('option');
            item.value = option.id;
            item.textContent = `${option.label} · ${option.path}`;
            path.append(item);
        }
        path.value = field.sourceId;
        mapping.append(path);
        const changed = () => {
            revision++;
            result.textContent = '';
            fillPreview();
            updateButtons();
        };
        label.addEventListener('input', () => { field.label = label.value; changed(); });
        type.addEventListener('change', () => { field.type = type.value as Field['type']; changed(); });
        required.addEventListener('change', () => { field.required = required.checked; changed(); });
        include.addEventListener('change', () => { field.included = include.checked; changed(); });
        path.addEventListener('change', () => {
            field.sourceId = path.value;
            field.type = columns.find(column => column.id === field.sourceId)!.type;
            changed();
            editor();
        });
    }
    fillPreview();
}
async function requestPreview() {
    if (!view || !key || pending) return;
    const snapshot = key;
    pending = true;
    status.textContent = 'Detecting fields in the current selection…';
    updateButtons();
    try {
        const response = await send({ op: 'preview', tabId: view.tabId, documentId: view.documentId });
        if (snapshot !== key) return;
        preview = Preview.parse(response.preview);
        fields = preview.suggestions.map(f => ({ id: f.id, sourceId: f.id, label: f.label, type: f.type, required: false, included: true }));
        revision = 0;
        status.textContent = `${fields.length} automatic columns · review before extraction.`;
        editor();
    } catch (error) { status.textContent = (error as Error).message; }
    finally { pending = false; updateButtons(); }
}
watchPicker((next, readiness) => {
    view = next;
    admission = readiness === 'verified';
    document.body.dataset.readiness = readiness;
    const displayed = readiness === 'sourceDenied' ? 'Source Not Authorized' : readiness === 'runtimeError' ? 'Runtime Error' :
        !admission ? 'Awaiting Authorization' : next.confirmed ? 'Confirmed' : next.state === 'locked' ? 'Locked' :
            next.state === 'selecting' ? 'Selecting' : next.state === 'error' ? 'Runtime Error' : 'Idle';
    element('state').textContent = displayed;
    if (readiness === 'checking') element('message').textContent = 'Checking current source and tab authorization…';
    if (!admission) start.disabled = true;
    const nextKey = admission && next.confirmed ? `${next.tabId}|${next.documentId}|${next.generation}|${next.candidateRevision}` : '';
    if (nextKey !== key) {
        key = nextKey;
        preview = null;
        fields = [];
        status.textContent = 'Confirm a fixture group to detect columns.';
        result.textContent = '';
        editor();
        if (key) void requestPreview();
    }
    updateButtons();
});
refresh.addEventListener('click', () => void requestPreview());
extract.addEventListener('click', async event => {
    if (!event.isTrusted || pending || !preview || !key) return;
    const recipe = Recipe.safeParse({ id: preview.recipeId, revision, fields });
    if (!recipe.success) return;
    const selection = preview.selection;
    pending = true;
    result.textContent = 'Extracting and saving the approved records…';
    updateButtons();
    try {
        const saved = await send({ op: 'extract', selection, recipe: recipe.data });
        result.textContent = `Saved ${saved.count} records (${saved.status}). Open Data Workspace.`;
    } catch (error) { result.textContent = (error as Error).message; }
    finally { preview = null; pending = false; updateButtons(); }
});
workspace.addEventListener('click', async event => {
    if (!event.isTrusted) return;
    try { await send({ op: 'workspace' }); }
    catch (error) { result.textContent = (error as Error).message; }
});
