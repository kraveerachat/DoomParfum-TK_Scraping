import { z } from 'zod';
import { columns, Dataset, Mapping } from './contracts.ts';
import type { Dataset as SiteDataset, ExportRequest, Row } from './contracts.ts';
import { doomParfum } from './doomparfum.ts';
import { summarize } from './summary.ts';

const el = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const button = (id: string) => el<HTMLButtonElement>(id);
const picker = (id: string) => el<HTMLSelectElement>(id);
const table = (id: string) => el<HTMLTableElement>(id);
const datasets = picker('datasets'), search = el<HTMLInputElement>('search'), filter = picker('filter'), scope = picker('export-scope');
const ticked = new Set<string>();
const pageSize = 50;
const gap = { ok: '', missing: 'missing', ambiguous: 'more than one', invalid: 'not usable' };
let data: SiteDataset | undefined;
let page = 0, column = -1, descending = false, busy = false, version = 0, locked = false;
let summaryOrder: { by: 'value' | 'count'; descending: boolean } = { by: 'count', descending: true };

const Header = z.object({ id: z.string(), name: z.string(), rows: z.number().int(), createdAt: z.number() });
const Answer = z.object({ ok: z.boolean(), error: z.string().optional(), datasets: z.array(Header).optional(), dataset: Dataset.optional(),
    notice: z.string().optional(), text: z.string().optional(), filename: z.string().regex(/^[\w.-]{1,320}\.(csv|json)$/).optional() });
async function send(command: unknown) {
    const answer = Answer.parse(await chrome.runtime.sendMessage({ channel: 'tks-site-workspace', command }));
    if (!answer.ok) throw Error(answer.error || 'The request was denied.');
    return answer;
}
const status = (text: string) => { el('workspace-status').textContent = text; };
const problem = (error: unknown) => status(error instanceof Error ? error.message : 'Saved data is unavailable.');
const show = (cell: Row['cells'][number]) => cell.state === 'ok' ? String(cell.value) : '';
const gaps = (row: Row) => row.cells.some(cell => cell.state !== 'ok');

function controls() {
    const off = busy || !data || locked;
    for (const id of ['csv', 'json']) button(id).disabled = off || (scope.value === 'selected' && !ticked.size);
    button('summary-csv').disabled = off;
    button('doomparfum-csv').disabled = off;
    button('delete').disabled = busy || !data;
}
function heading(row: HTMLTableRowElement, text: string, sorted?: 'ascending' | 'descending' | 'none', sort?: () => void) {
    const th = document.createElement('th');
    th.scope = 'col';
    if (!sort) th.textContent = text;
    else {
        const control = document.createElement('button');
        control.textContent = text;
        control.addEventListener('click', sort);
        th.setAttribute('aria-sort', sorted ?? 'none');
        th.append(control);
    }
    row.append(th);
}
function renderRecords() {
    const target = table('records');
    target.replaceChildren();
    if (!data) return;
    const fields = columns(data), all = data.rows;
    el('dataset-counts').textContent = `${all.length} records · ${fields.length} columns · ${all.filter(gaps).length} records with gaps · ${ticked.size} ticked`;
    const titles = target.createTHead().insertRow();
    heading(titles, 'Tick');
    for (const [index, field] of fields.entries())
        heading(titles, field.label, column === index ? (descending ? 'descending' : 'ascending') : 'none', () => { descending = column === index && !descending; column = index; page = 0; renderRecords(); });
    const query = search.value.trim().toLocaleLowerCase();
    const rows = all.filter(row => (filter.value !== 'issues' || gaps(row)) && (filter.value !== 'selected' || ticked.has(row.id)) &&
        (!query || row.cells.some(cell => show(cell).toLocaleLowerCase().includes(query))));
    if (column >= 0) rows.sort((a, b) => {
        const left = a.cells[column]!, right = b.cells[column]!;
        const order = typeof left.value === 'number' && typeof right.value === 'number' ? left.value - right.value : show(left).localeCompare(show(right));
        return descending ? -order : order;
    });
    page = Math.max(0, Math.min(page, Math.ceil(rows.length / pageSize) - 1));
    const from = page * pageSize, body = target.createTBody();
    for (const row of rows.slice(from, from + pageSize)) {
        const line = body.insertRow(), tick = document.createElement('input');
        tick.type = 'checkbox';
        tick.checked = ticked.has(row.id);
        tick.setAttribute('aria-label', `Tick record ${all.indexOf(row) + 1}`);
        tick.addEventListener('change', () => {
            if (tick.checked) ticked.add(row.id); else ticked.delete(row.id);
            const at = [...body.rows].indexOf(line);
            renderRecords();
            (table('records').tBodies[0]?.rows[at]?.querySelector('input') ?? filter).focus();
        });
        line.insertCell().append(tick);
        for (const cell of row.cells) {
            const td = line.insertCell();
            td.textContent = show(cell) || gap[cell.state];
            td.title = show(cell);
            if (cell.state !== 'ok') td.className = 'value-warning';
        }
    }
    el('visible-count').textContent = rows.length ? `${from + 1}–${Math.min(from + pageSize, rows.length)} of ${rows.length}` : 'No matching records.';
    button('previous').disabled = !page;
    button('next').disabled = from + pageSize >= rows.length;
    controls();
}
function renderSummary() {
    const target = table('summary');
    target.replaceChildren();
    if (!data) return;
    const field = Number(picker('summary-field').value), rows = summarize(data, field);
    const values = rows.filter(row => row.state === 'ok').length, without = rows.filter(row => row.state !== 'ok').reduce((sum, row) => sum + row.count, 0);
    el('summary-counts').textContent = `${values} different values in ${data.rows.length} records${without ? ` · ${without} records without a usable value` : ''}`;
    const { by, descending: down } = summaryOrder;
    rows.sort((a, b) => (by === 'count' ? a.count - b.count || b.value.localeCompare(a.value) : a.value.localeCompare(b.value)) * (down ? -1 : 1));
    const titles = target.createTHead().insertRow();
    const sort = (next: 'value' | 'count') => () => { summaryOrder = { by: next, descending: by === next ? !down : next === 'count' }; renderSummary(); };
    const sorted = (name: string) => by === name ? (down ? 'descending' : 'ascending') : 'none';
    heading(titles, columns(data)[field]!.label, sorted('value'), sort('value'));
    heading(titles, 'Records', sorted('count'), sort('count'));
    const body = target.createTBody();
    for (const row of rows) {
        const line = body.insertRow(), value = line.insertCell();
        value.textContent = row.state === 'ok' ? row.value : `(${gap[row.state]})`;
        if (row.state !== 'ok') value.className = 'value-warning';
        line.insertCell().textContent = String(row.count);
    }
}

const targets: [Exclude<keyof Mapping, 'brandText'>, string, RegExp][] = [
    ['brand_name', 'Brand (required)', /brand|house|maker|designer|แบรนด์|ยี่ห้อ/i], ['perfume_name', 'Perfume name (required)', /^(name|title|perfume.*|product( name| title)?|ชื่อ.*)$/i],
    ['edition_label', 'Edition', /edition/i], ['concentration_code', 'Concentration', /concentration/i], ['gender_label', 'Gender', /gender|เพศ/i], ['release_year', 'Release year', /year|ปี/i],
    ['external_key', 'ID column, if the page shows one', /^(sku|id|product (id|code))$/i], ['link', 'Link to the page of this one perfume, used as its key', /./]];
function buildMapping() {
    const fields = columns(data!), used = new Set<number>();
    const example = (index: number) => {
        const cell = data!.rows.map(row => row.cells[index]!).find(cell => cell.state === 'ok');
        return cell ? ` · ${String(cell.value).slice(0, 60)}` : '';
    };
    el('mapping').replaceChildren(...targets.map(([name, text, hint]) => {
        const label = document.createElement('label'), select = document.createElement('select');
        select.id = `map-${name}`;
        select.add(new Option('Not in this data', ''));
        fields.forEach((field, i) => { if (name !== 'link' || field.type === 'link') select.add(new Option(field.label + example(i), String(i))); });
        // A link is never chosen here: the first one is often the brand's, and it would become the key.
        // Nor is any column when two or more could be meant.
        const possible = name === 'link' ? [] : fields.flatMap((field, i) => !used.has(i) && hint.test(field.label.replace(/ \d+$/, '')) && field.type !== 'link' && !/^image/i.test(field.label) ? [i] : []);
        const match = possible.length === 1 && !fields[possible[0]!]!.uncertain ? possible[0]! : -1;
        if (match >= 0) { select.value = String(match); used.add(match); }
        label.append(text, select);
        return label;
    }));
    const label = document.createElement('label'), brand = document.createElement('input');
    brand.id = 'brand-text';
    brand.maxLength = 200;
    label.append('Brand to use where the page shows none', brand);
    el('mapping').children[0]!.after(label);
}
function mapping(): Mapping {
    const chosen = Object.fromEntries(targets.map(([name]) => { const { value } = picker(`map-${name}`); return [name, value === '' ? null : Number(value)]; }));
    return Mapping.parse({ ...chosen, brandText: el<HTMLInputElement>('brand-text').value });
}
function renderMapping() {
    if (!data) return;
    const { incomplete, unclearYears, unchecked, complete } = doomParfum(data, mapping());
    el('mapping-result').textContent = `${complete} of ${data.rows.length} rows are complete.${unchecked ? ` ${unchecked} rows have values that need checking.` : ''}${unclearYears ? ` ${unclearYears} years were unclear and are left empty.` : ''}`;
    const reasons = { brand_name: 'no brand', perfume_name: 'no perfume name', external_key: 'no key of their own' };
    const advice = { brand_name: 'Choose a brand column or type the brand.', perfume_name: 'Choose the name column.',
        external_key: 'Choose an ID column or the link to each perfume. If that link was shortened, save the page again and keep the link part after “?”.' };
    el('incomplete').replaceChildren(...(['brand_name', 'perfume_name', 'external_key'] as const).flatMap(name => {
        const rows = incomplete.filter(entry => entry.missing.includes(name)).map(entry => entry.row);
        if (!rows.length) return [];
        const item = document.createElement('li');
        item.textContent = `${rows.length} rows have ${reasons[name]}: ${rows.slice(0, 20).join(', ')}${rows.length > 20 ? ' and more' : ''}. ${advice[name]}`;
        return [item];
    }));
}
function render() {
    el('dataset-tools').hidden = !data;
    el('dataset-name').textContent = data?.name ?? 'Saved data';
    el('dataset-source').textContent = data ? `${data.source} · saved ${new Date(data.createdAt).toLocaleString()}` : '';
    if (data) {
        picker('summary-field').replaceChildren(...columns(data).map((field, i) => new Option(field.label, String(i))));
        buildMapping();
        renderSummary();
        renderMapping();
    }
    renderRecords();
    controls();
}
async function load(id: string) {
    const mine = ++version;
    data = undefined;
    ticked.clear();
    page = 0;
    column = -1;
    el('notice').hidden = true;
    render();
    if (!id) return;
    try {
        const answer = await send({ op: 'load', id });
        if (mine !== version) return;
        data = answer.dataset;
        locked = !!answer.notice;
        el('notice').textContent = answer.notice ?? '';
        el('notice').hidden = !answer.notice;
        render();
    } catch (error) { if (mine === version) problem(error); }
}
async function list(keep = '') {
    try {
        const { datasets: found = [] } = await send({ op: 'list' });
        datasets.replaceChildren(...found.map(entry => new Option(`${entry.name} · ${entry.rows} records · ${new Date(entry.createdAt).toLocaleString()}`, entry.id)));
        if (!found.length) datasets.add(new Option('No saved data yet', ''));
        if (found.some(entry => entry.id === keep)) datasets.value = keep;
        await load(datasets.value);
    } catch (error) { problem(error); }
}
async function download(request: ExportRequest) {
    if (!data || busy) return;
    busy = true;
    controls();
    try {
        const { text, filename } = await send({ op: 'export', id: data.id, request });
        if (text === undefined || !filename) throw Error('The file could not be made.');
        const url = URL.createObjectURL(new Blob([text], { type: filename.endsWith('.json') ? 'application/json' : 'text/csv;charset=utf-8' }));
        Object.assign(document.createElement('a'), { href: url, download: filename }).click();
        setTimeout(() => URL.revokeObjectURL(url), 10_000);
        status(`Downloading ${filename}`);
    } catch (error) { problem(error); }
    finally { busy = false; controls(); }
}
const click = (id: string, action: () => void) => button(id).addEventListener('click', event => { if (event.isTrusted) action(); });
const selected = () => scope.value === 'selected' ? { selected: [...ticked] } : {};
click('csv', () => void download({ format: 'csv', ...selected() }));
click('json', () => void download({ format: 'json', ...selected() }));
click('summary-csv', () => void download({ format: 'summary', field: Number(picker('summary-field').value) }));
click('doomparfum-csv', () => void download({ format: 'doomparfum', mapping: mapping() }));
click('previous', () => { page--; renderRecords(); });
click('next', () => { page++; renderRecords(); });
click('delete', () => el<HTMLDialogElement>('confirm-deletion').showModal());
datasets.addEventListener('change', () => { status(''); void load(datasets.value); });
search.addEventListener('input', () => { page = 0; renderRecords(); });
filter.addEventListener('change', () => { page = 0; renderRecords(); });
scope.addEventListener('change', controls);
picker('summary-field').addEventListener('change', renderSummary);
el('mapping').addEventListener('input', renderMapping);
const views = [...document.querySelectorAll<HTMLButtonElement>('[data-view]')];
for (const tab of views) tab.addEventListener('click', () => {
    for (const other of views) {
        other.setAttribute('aria-pressed', String(other === tab));
        el(`view-${other.dataset.view}`).hidden = other !== tab;
    }
});
const dialog = el<HTMLDialogElement>('confirm-deletion');
dialog.addEventListener('close', async () => {
    if (dialog.returnValue !== 'delete' || !data || busy) return;
    dialog.returnValue = '';
    try { await send({ op: 'delete', id: data.id }); await list(); status('Dataset deleted.'); }
    catch (error) { problem(error); }
});
// Another tab may have saved data, or the approval may have changed, while this one was hidden.
document.addEventListener('visibilitychange', () => { if (!document.hidden && !busy && !dialog.open) void list(datasets.value); });
void list();
