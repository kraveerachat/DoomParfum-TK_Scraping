import { z } from 'zod';
import { Dataset } from './contracts.ts';
import type { Dataset as FixtureDataset, Row } from './contracts.ts';
import { bytes, LIMITS, readSession, validSession } from './scope.ts';

const el = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const dropdown = el<HTMLSelectElement>('datasets');
const table = el<HTMLTableElement>('records');
const search = el<HTMLInputElement>('search');
const filter = el<HTMLSelectElement>('filter');
const exportScope = el<HTMLSelectElement>('export-scope');
const status = el('workspace-status');
const selected = new Set<string>();
const pageSize = 50;
let data: FixtureDataset | undefined;
let page = 0;
let column = -1;
let descending = false;
let busy = false;
let viewVersion = 0;

const header = z.object({ id: z.string(), name: z.string(), rows: z.number().int(), status: z.enum(['complete','partial']) });
const response = z.object({ ok: z.boolean(), error: z.string().optional(), datasets: z.array(header).optional(),
    dataset: Dataset.optional(), text: z.string().optional(), expiresAt: z.number().int().optional(),
    session: z.unknown().optional(), filename: z.string().optional() });
async function send(command: unknown) {
    const reply = response.parse(await chrome.runtime.sendMessage({ channel: 'tks-development-workspace', command }));
    if (!reply.ok) throw Error(reply.error || 'Development data operation rejected.');
    return reply;
}
const issues = (row: Row) => row.cells.filter(cell => cell.state !== 'ok').length;
const display = (value: Row['cells'][number]['value']) => value === null ? '' : String(value);
const fields = () => data?.recipe.fields.filter(field => field.included) ?? [];
const note = (error: unknown) => status.textContent = error instanceof Error ? error.message : 'Development workspace unavailable.';
function controls() {
    const blocked = busy || !data || (exportScope.value === 'selected' && !selected.size);
    el<HTMLButtonElement>('csv').disabled = blocked;
    el<HTMLButtonElement>('json').disabled = blocked;
    el<HTMLButtonElement>('delete').disabled = busy || !data;
}

function detail(row: Row) {
    const details = el('detail-fields');
    details.replaceChildren();
    if (row.sourceRecordId) {
        const dt = document.createElement('dt'), dd = document.createElement('dd');
        dt.textContent = 'Synthetic record ID';
        dd.textContent = row.sourceRecordId;
        details.append(dt, dd);
    }
    for (const [index, field] of fields().entries()) {
        const cell = row.cells[index]!;
        const dt = document.createElement('dt'), dd = document.createElement('dd');
        dt.textContent = field.label;
        dd.textContent = cell.state === 'ok' ? display(cell.value) : `${cell.state}${field.required ? ' (required)' : ''}`;
        details.append(dt, dd);
    }
    el<HTMLDialogElement>('detail').showModal();
}
function render() {
    el('dataset-tools').hidden = !data;
    el('dataset-name').textContent = data?.name ?? 'Data Workspace';
    el('dataset-source').textContent = data ? `${data.selection.source} · ${data.status} · development scope revision ${data.scopeRevision}` : 'Select a dataset from this development run.';
    table.replaceChildren();
    if (!data) { controls(); return; }
    const cols = fields();
    const warningCount = data.rows.filter(issues).length;
    el('dataset-counts').textContent = `${data.rows.length} records · ${cols.length} columns · ${warningCount} rows with warnings · ${selected.size} selected`;
    const caption = table.createCaption();
    caption.textContent = 'Extracted synthetic records';
    const titles = table.createTHead().insertRow();
    const addHeader = (label: string) => {
        const th = document.createElement('th');
        th.scope = 'col';
        th.textContent = label;
        titles.append(th);
        return th;
    };
    addHeader('Select');
    for (const [index, field] of cols.entries()) {
        const th = addHeader('');
        th.setAttribute('aria-sort', column === index ? (descending ? 'descending' : 'ascending') : 'none');
        const btn = document.createElement('button');
        btn.textContent = field.label;
        btn.addEventListener('click', () => { descending = column === index && !descending; column = index; page = 0; render(); });
        th.append(btn);
    }
    addHeader('Details');
    const query = search.value.trim().toLocaleLowerCase();
    const matches = data.rows.filter(row => (filter.value !== 'issues' || issues(row)) &&
        (filter.value !== 'selected' || selected.has(row.id)) &&
        (!query || row.cells.some(cell => display(cell.value).toLocaleLowerCase().includes(query))));
    if (column >= 0)
        matches.sort((a, b) => {
            const left = a.cells[column]?.value ?? null, right = b.cells[column]?.value ?? null;
            const order = typeof left === 'number' && typeof right === 'number' ? left - right : display(left).localeCompare(display(right));
            return descending ? -order : order;
        });
    page = Math.min(page, Math.max(0, Math.ceil(matches.length / pageSize) - 1));
    const from = page * pageSize;
    const body = table.createTBody();
    for (const row of matches.slice(from, from + pageSize)) {
        const tr = body.insertRow();
        const selection = document.createElement('input');
        selection.type = 'checkbox';
        selection.checked = selected.has(row.id);
        selection.setAttribute('aria-label', `Select record ${row.sourceRecordId || (data.rows.indexOf(row) + 1)}`);
        selection.addEventListener('change', () => {
            if (selection.checked) selected.add(row.id);
            else selected.delete(row.id);
            render();
        });
        tr.insertCell().append(selection);
        for (const cell of row.cells) {
            const td = tr.insertCell();
            td.textContent = cell.state === 'ok' ? display(cell.value) : cell.state;
            if (cell.state !== 'ok') td.className = 'value-warning';
        }
        const btn = document.createElement('button');
        btn.textContent = 'Inspect';
        btn.addEventListener('click', () => detail(row));
        tr.insertCell().append(btn);
    }
    el('visible-count').textContent = matches.length ? `${from + 1}–${Math.min(from + pageSize, matches.length)} of ${matches.length}` : 'No matching records.';
    el<HTMLButtonElement>('previous').disabled = !page;
    el<HTMLButtonElement>('next').disabled = from + pageSize >= matches.length;
    controls();
}
async function selectDataset(id: string) {
    const version = ++viewVersion;
    data = undefined;
    selected.clear();
    page = 0;
    column = -1;
    render();
    if (!id) return;
    try {
        const loaded = Dataset.parse((await send({ op: 'load', id })).dataset);
        if (version !== viewVersion) return;
        data = loaded;
        status.textContent = '';
        render();
    } catch (error) { if (version === viewVersion) note(error); }
}
async function list() {
    try {
        const reply = await send({ op: 'list' });
        dropdown.replaceChildren();
        for (const entry of reply.datasets ?? []) {
            const option = document.createElement('option');
            option.value = entry.id;
            option.textContent = `${entry.name} · ${entry.rows} records`;
            dropdown.append(option);
        }
        if (!dropdown.options.length) dropdown.add(new Option('No datasets yet', ''));
        await selectDataset(dropdown.value);
    } catch (error) { note(error); }
}
async function download(format: 'csv' | 'json') {
    if (!data || busy || (exportScope.value === 'selected' && !selected.size)) return;
    const snapshot = data;
    busy = true;
    controls();
    try {
        const result = await send({ op: 'export', id: data.id, format, ...(exportScope.value === 'selected' ? { selected: [...selected] } : {}) });
        const live = await readSession();
        if (data !== snapshot || !validSession(result.session) || result.session.sessionId !== live.sessionId ||
            snapshot.selection.sessionId !== live.sessionId || !result.expiresAt || result.expiresAt <= Date.now() ||
            typeof result.text !== 'string' || bytes(result.text) > LIMITS.itemBytes || !result.filename ||
            !/^tks-fictional-[a-f0-9-]{36}-[a-f0-9-]{36}\.(csv|json)$/.test(result.filename))
            throw Error('Local export is stale or unavailable.');
        const type = format === 'csv' ? 'text/csv;charset=utf-8' : 'application/json;charset=utf-8';
        const url = URL.createObjectURL(new Blob([result.text], { type }));
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = result.filename;
        anchor.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        status.textContent = 'Download requested in the disposable development export folder.';
    } catch (error) { note(error); }
    finally { busy = false; controls(); }
}
dropdown.addEventListener('change', () => void selectDataset(dropdown.value));
search.addEventListener('input', () => { page = 0; render(); });
filter.addEventListener('change', () => { page = 0; render(); });
exportScope.addEventListener('change', controls);
el('previous').addEventListener('click', () => { page--; render(); });
el('next').addEventListener('click', () => { page++; render(); });
for (const format of ['csv', 'json'] as const)
    el(format).addEventListener('click', event => { if (event.isTrusted) void download(format); });
const dialog = el<HTMLDialogElement>('confirm-deletion');
el('delete').addEventListener('click', event => { if (event.isTrusted) dialog.showModal(); });
dialog.addEventListener('close', async () => {
    if (dialog.returnValue !== 'delete' || !data || busy) return;
    busy = true;
    controls();
    try { await send({ op: 'delete', id: data.id }); await list(); status.textContent = 'Dataset deleted.'; }
    catch (error) { note(error); }
    finally { busy = false; controls(); }
});
setInterval(() => {
    void readSession().then(() => {
        if (data && Date.now() >= data.expiresAt) { data = undefined; render(); status.textContent = 'Dataset expired.'; }
    }, error => { data = undefined; render(); note(error); });
}, 1000);
void list();
