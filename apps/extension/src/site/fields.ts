import type { Cell, Field, Recipe, Row, Suggestion } from './contracts.ts';
import { LIMITS, bytes } from './policy.ts';

type Step = { tag: string; cls?: string; cell?: number; of?: number };
type Path = { steps: Step[]; attribute: 'text' | 'href' | 'src' };
export type Plan = Suggestion & { locator: Path };
const excluded = 'script,style,noscript,template,iframe,object,embed,svg,canvas,video,audio,form,input,textarea,select,datalist,button,' +
    '[contenteditable]:not([contenteditable="false"]),[role="textbox"],[hidden],[inert],[aria-hidden="true"],[data-tks-overlay]';
const maxDepth = 8;
const maxNodes = 400;
const tables = new Set(['td', 'th']);

// Page layout cannot change during one synchronous read, so each element is measured once per read.
let measured = new WeakMap<Element, boolean>();
function visible(node: Element): boolean {
    const known = measured.get(node);
    if (known !== undefined) return known;
    const result = node === document.documentElement || shown(node) && !!node.parentElement && visible(node.parentElement);
    measured.set(node, result);
    return result;
}
function shown(node: Element) {
    if (node.matches(excluded)) return false;
    const style = getComputedStyle(node);
    if (style.display === 'contents') return true;
    if (style.display === 'none' || style.visibility !== 'visible' || style.opacity === '0' || style.contentVisibility === 'hidden' || !node.getClientRects().length) return false;
    // Text meant only for screen readers sits in a clipped one-pixel box.
    const box = node.getBoundingClientRect();
    return !(box.width <= 1 && box.height <= 1 && style.overflow !== 'visible');
}
function safeText(el: Element): string | null {
    let text = '', nodes = 0;
    const visit = (node: Node): boolean => {
        if (++nodes > maxNodes) return false;
        if (node.nodeType === Node.TEXT_NODE) text += node.nodeValue ?? '';
        if (node instanceof Element && !visible(node)) return true;
        return text.length <= LIMITS.fieldBytes * 2 && [...node.childNodes].every(visit);
    };
    if (!visit(el)) return null;
    text = text.replace(/\s+/g, ' ').trim();
    return bytes(text) <= LIMITS.fieldBytes ? text : null;
}
const hasOwnText = (el: Element) => [...el.childNodes].some(node => node.nodeType === Node.TEXT_NODE && !!node.nodeValue?.trim());
const children = (parent: Element, { tag, cls }: Step) =>
    [...parent.children].filter(child => child.localName === tag && (!cls || child.classList.contains(cls)) && visible(child));

/** Elements at this path, or null when a numbered step does not fit this record. */
function resolve(record: Element, path: Path): Element[] | null {
    let pool = [record];
    for (const step of path.steps) {
        const next: Element[] = [];
        for (const parent of pool) {
            const matches = children(parent, step);
            if (step.cell === undefined) next.push(...matches);
            else if (matches.length === step.of) next.push(matches[step.cell]!);
            else if (matches.length) return null;
        }
        pool = next;
        if (pool.length > maxNodes) return null;
    }
    return pool.filter(visible);
}
function rawValue(el: Element, attribute: Path['attribute']): string | null {
    if (attribute === 'text') return safeText(el);
    const raw = el.getAttribute(attribute);
    if (!raw?.trim()) return '';
    try {
        const url = new URL(raw, document.baseURI);
        return /^https?:$/.test(url.protocol) && !url.username && !url.password && bytes(url.href) <= LIMITS.fieldBytes ? url.href : null;
    } catch { return null; }
}
const describe = (path: Path) => (path.steps.map(step => step.tag + (step.cls ? `.${step.cls}` : '') + (step.cell === undefined ? '' : `[${step.cell + 1}/${step.of}]`)).join(' > ') || 'record') +
    (path.attribute === 'text' ? '' : ` @${path.attribute}`);

/** How many sample records use each class, so that one-off classes such as item-17 never name a column. */
function classUse(records: Element[]) {
    const uses = new Map<string, number>();
    for (const record of records) {
        const own = new Set<string>();
        for (const el of [...record.querySelectorAll('*')].slice(0, maxNodes)) for (const cls of el.classList) own.add(`${el.localName}.${cls}`);
        for (const key of own) uses.set(key, (uses.get(key) ?? 0) + 1);
    }
    return uses;
}
function stepTo(child: Element, uses: Map<string, number>, samples: number): Step {
    const tag = child.localName;
    const same = children(child.parentElement!, { tag });
    if (!tables.has(tag)) {
        const cls = [...child.classList]
            .filter(name => /^[A-Za-z_-][\w-]{0,79}$/.test(name) && ((uses.get(`${tag}.${name}`) ?? 0) > 1 || samples < 3) && same.filter(el => el.classList.contains(name)).length === 1)
            .reduce<string | undefined>((best, name) => best && uses.get(`${tag}.${best}`)! >= uses.get(`${tag}.${name}`)! ? best : name, undefined);
        if (cls) return { tag, cls };
        if (same.length === 1) return { tag };
    }
    return { tag, cell: same.indexOf(child), of: same.length };
}
function label(el: Element, path: Path): string {
    if (path.attribute === 'src') return 'Image';
    if (path.attribute === 'href') return 'Link';
    const cell = el.closest('td,th');
    const row = cell?.parentElement;
    if (cell instanceof HTMLTableCellElement && row instanceof HTMLTableRowElement) {
        const heading = row.closest('table')?.tHead?.rows[0];
        const text = heading && heading.cells.length === row.cells.length && visible(heading.cells[cell.cellIndex]!) ? safeText(heading.cells[cell.cellIndex]!) : '';
        return text?.slice(0, 80).trim() || `Column ${cell.cellIndex + 1}`;
    }
    if (el.closest('h1,h2,h3,h4,h5,h6')) return 'Name';
    const source = el.getAttribute('itemprop') || (el.classList.length <= 3 && path.steps.at(-1)?.cls) || '';
    const words = source.replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase().split(/[^a-z]+/).filter(word => word.length > 1);
    if (words.length && words.length <= 4 && !/\d/.test(source.replace(/_{1,2}\w*\d\w*$/, ''))) return (words[0]![0]!.toUpperCase() + words.join(' ').slice(1)).slice(0, 60);
    return el.localName === 'p' ? 'Description' : el.localName === 'li' ? 'Note' : 'Text';
}
type Found = { path: Path; label: string };
function pathsIn(record: Element, uses: Map<string, number>, samples: number): Found[] {
    let visited = 0;
    const found: Found[] = [];
    const add = (path: Path, el: Element) => found.push({ path, label: label(el, path) });
    const walk = (el: Element, steps: Step[]) => {
        if (++visited > maxNodes || !visible(el)) return;
        if (el.localName === 'img') { if (rawValue(el, 'src')) add({ steps, attribute: 'src' }, el); return; }
        if (hasOwnText(el)) add({ steps, attribute: 'text' }, el);
        if (el.localName === 'a' && rawValue(el, 'href')) add({ steps, attribute: 'href' }, el);
        if (steps.length < maxDepth) for (const child of el.children)
            if (child instanceof HTMLElement && /^[a-z][a-z0-9-]*$/.test(child.localName) && visible(child)) walk(child, [...steps, stepTo(child, uses, samples)]);
    };
    walk(record, []);
    return found;
}
const expired = (deadline: number) => { if (Date.now() >= deadline) throw Error('Reading this page took too long. Choose a smaller group.'); };

export function discover(records: Element[], deadline: number): Plan[] {
    measured = new WeakMap();
    const samples = records.slice(0, 20);
    const uses = classUse(samples);
    const candidates = new Map<string, Found>();
    for (const record of samples) {
        expired(deadline);
        for (const found of pathsIn(record, uses, samples.length)) {
            const key = describe(found.path);
            if (candidates.size < LIMITS.fields * 4 && !candidates.has(key)) candidates.set(key, found);
        }
    }
    const score = ({ path, label: name }: Found) => {
        const hits: (Element | undefined)[] = [], values: string[] = [];
        let ambiguous = 0, trimmed = 0, misfit = false;
        for (const record of records) {
            expired(deadline);
            const found = resolve(record, path);
            misfit ||= !found;
            if (!found || found.length > 1) ambiguous++;
            const only = found?.length === 1 ? found[0] : undefined;
            const value = only && rawValue(only, path.attribute);
            hits.push(value ? only : undefined);
            if (value) { values.push(value); if (path.attribute !== 'text' && link(value, false).trimmed) trimmed++; }
        }
        return { path, name, hits, values, ambiguous, trimmed, misfit };
    };
    // A numbered position means nothing when records have different numbers of parts: a missing part would shift
    // the next value into its column. Table cells keep their position and mark only the odd rows.
    const scored = [...candidates.values()].map(score).flatMap(entry => {
        if (!entry.misfit || entry.path.steps.every(step => step.cell === undefined || tables.has(step.tag))) return [entry];
        const open = { ...entry.path, steps: entry.path.steps.map(({ tag, cls, cell, of }) => tables.has(tag) ? { tag, cls, cell, of } : { tag, cls }) };
        const key = describe(open);
        if (candidates.has(key)) return [];
        candidates.set(key, { path: open, label: entry.name });
        return [score({ path: open, label: entry.name })];
    }).filter(entry => entry.values.length || entry.ambiguous);
    const order = new Map(scored.map((entry, i) => [entry, i]));
    scored.sort((a, b) => b.values.length - a.values.length || a.ambiguous - b.ambiguous || order.get(a)! - order.get(b)!);
    // Two paths can reach the same element. Keep a path only when it adds an element.
    const taken = { text: new Set<Element>(), href: new Set<Element>(), src: new Set<Element>() };
    const kept = scored.filter(entry => {
        const seen = taken[entry.path.attribute];
        const added = entry.hits.filter(el => el && !seen.has(el)) as Element[];
        added.forEach(el => seen.add(el));
        return added.length > 0 || !entry.values.length;
    }).slice(0, LIMITS.fields).sort((a, b) => order.get(a)! - order.get(b)!);
    const names = new Map<string, number>();
    return kept.map((entry, i) => {
        const n = (names.get(entry.name.toLowerCase()) ?? 0) + 1;
        names.set(entry.name.toLowerCase(), n);
        const numeric = entry.path.attribute === 'text' && entry.values.length > 0 && entry.values.every(value => value.length < 16 && String(Number(value)) === value);
        return { id: `field-${i + 1}`, label: n === 1 ? entry.name : `${entry.name.slice(0, 74)} ${n}`, path: describe(entry.path).slice(0, 600), locator: entry.path,
            type: entry.path.attribute !== 'text' ? 'link' : numeric ? 'number' : 'text', image: entry.path.attribute === 'src',
            available: entry.values.length, ambiguous: entry.ambiguous, missing: records.length - entry.values.length - entry.ambiguous, trimmed: entry.trimmed };
    });
}

function link(raw: string, keepQuery: boolean) {
    const url = new URL(raw);
    if (!keepQuery) url.search = '';
    url.hash = '';
    return { value: url.href, trimmed: url.href !== raw };
}
/** Applies one column's settings to a value read from the page. Also used by the panel to update its preview. */
export function normalize(raw: string | null, field: Pick<Field, 'type' | 'keepQuery'>): Cell {
    const cell = (state: Cell['state'], value: Cell['value'] = null, trimmed = false): Cell => ({ raw, value, state, trimmed });
    if (raw === null) return cell('invalid');
    if (!raw) return cell('missing');
    if (field.type === 'link') { const { value, trimmed } = link(raw, field.keepQuery); return cell('ok', value, trimmed); }
    if (field.type === 'number') return /^[+-]?\d+(\.\d+)?$/.test(raw) && Number.isFinite(Number(raw)) ? cell('ok', Number(raw)) : cell('invalid');
    return cell('ok', raw);
}
/** `sample` keeps complete link addresses so the panel can show the effect of keeping a query. Saved rows never do. */
export function materialize(records: Element[], plan: Plan[], recipe: Recipe, identity: (el: Element) => string, deadline: number, allowed: () => boolean, sample = false): Row[] {
    measured = new WeakMap();
    const used = recipe.fields.filter(field => field.included).map(field => {
        const source = plan.find(entry => entry.id === field.sourceId);
        if (!source || (field.type === 'link') !== (source.locator.attribute !== 'text')) throw Error('A column no longer matches the preview.');
        return { field, locator: source.locator };
    });
    if (!used.length || !records.length || records.length > LIMITS.rows) throw Error('Choose between 1 and 1,000 records.');
    const ids = records.map(record => record.getAttribute('data-record-id'));
    let size = 0;
    return records.map((record, index) => {
        expired(deadline);
        if (!allowed()) throw Error('Access to this page ended.');
        const cells = used.map(({ field, locator }): Cell => {
            const found = resolve(record, locator);
            if (!found || found.length !== 1) return { raw: null, value: null, state: found?.length === 0 ? 'missing' : 'ambiguous', trimmed: false };
            const cell = normalize(rawValue(found[0]!, locator.attribute), field);
            return field.type === 'link' && !sample && cell.state === 'ok' ? { ...cell, raw: String(cell.value) } : cell;
        });
        const id = ids[index];
        const row = { id: identity(record), sourceRecordId: id && /^[\w-]{1,80}$/.test(id) && ids.indexOf(id) === ids.lastIndexOf(id) ? id : null, cells };
        size += bytes(JSON.stringify(row)) + 1;
        if (size > LIMITS.itemBytes) throw Error('This selection is larger than 8 MB. Choose fewer columns or records.');
        return row;
    });
}
