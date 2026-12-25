import type { Cell, Field, Recipe, Row, Suggestion } from './contracts.ts';
import { LIMITS, bytes } from './policy.ts';

type Step = { tag: string; cls?: string; cell?: number; of?: number; key?: string };
type Path = { steps: Step[]; attribute: 'text' | 'href' | 'src' };
export type Plan = Suggestion & { locator: Path };
const excluded = 'script,style,noscript,template,iframe,object,embed,svg,canvas,video,audio,form,input,textarea,select,datalist,button,' +
    '[contenteditable]:not([contenteditable="false"]),[role="textbox"],[hidden],[inert],[aria-hidden="true"],[data-tks-overlay]';
const maxDepth = 24;
const maxNodes = 400;
const tables = new Set(['td', 'th']);
const headings = 'h1,h2,h3,h4,h5,h6';
const semantic = /^(h[1-6]|img|del|ins|s|time)$/;
/** Words in a class name that say what the value is. Other names, such as text-sm or meta, only describe its look. */
const meaning = /(^|[^a-z])(brand|house|maker|designer|manufacturer|name|title|year|date|gender|sex|price|cost|sale|size|volume|ml|type|category|family|concentration|edition|notes?|accords?|rating|score|reviews?|sku|code|id|perfumer|nose|stock|award|country|origin|desc|description|link|photo|image|img)([^a-z]|$)/;
const spaced = (name: string) => name.replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase();
const meaningful = (name: string) => meaning.test(spaced(name));

// Page layout cannot change during one synchronous read, so each node is measured once per read.
let measured = new WeakMap<Node, boolean>();
let boundaries = new Set<Element>(); // the records: scrolling or clipping outside them does not hide a value
function begin(records: Element[]) { measured = new WeakMap(); boundaries = new Set(records); }
function visible(node: Element): boolean {
    const known = measured.get(node);
    if (known !== undefined) return known;
    const parent = node.parentElement;
    const result = node === document.documentElement || !!parent && !folded(parent, node) && shown(node) && visible(parent);
    measured.set(node, result);
    return result;
}
const folded = (parent: Element, node: Node) => parent instanceof HTMLDetailsElement && !parent.open && node !== parent.querySelector(':scope > summary');
const clips = (overflow: string) => overflow === 'hidden' || overflow === 'clip';
const scrolls = (style: CSSStyleDeclaration) => /auto|scroll/.test(style.overflowX + style.overflowY);
function shown(node: Element) {
    if (node.matches(excluded)) return false;
    const style = getComputedStyle(node);
    if (style.display === 'contents') return true;
    if (style.display === 'none' || style.visibility !== 'visible' || Number(style.opacity) < 0.05 || style.contentVisibility === 'hidden' ||
        !node.checkVisibility() || !node.getClientRects().length || cutAway(style)) return false;
    // Text meant only for screen readers sits in a clipped one-pixel box, and a closed fold has no height.
    const box = node.getBoundingClientRect();
    return style.display === 'inline' || !((box.width <= 1 && style.overflowX !== 'visible') || (box.height <= 1 && style.overflowY !== 'visible'));
}
function cutAway({ clipPath, clip }: CSSStyleDeclaration) {
    if (/^(circle|ellipse)\(0(px|%)?[ )]/.test(clipPath)) return true;
    const inset = /^inset\(([^)]*)\)/.exec(clipPath)?.[1]?.split(' round ')[0]?.trim().split(/\s+/).map(part => part.endsWith('%') ? parseFloat(part) : 0);
    if (inset) {
        const [top = 0, right = top, bottom = top, left = right] = inset;
        if (top + bottom >= 100 || left + right >= 100) return true;
    }
    const rect = /^rect\(([^)]*)\)/.exec(clip)?.[1]?.split(/[ ,]+/).map(parseFloat);
    return !!rect && (rect[1]! - rect[3]! <= 1 || rect[2]! - rect[0]! <= 1);
}
const clear = (color: string) => color === 'transparent' || /^rgba\(.*, 0\)$/.test(color) || /\/ 0\)$/.test(color);
/** Whether the letters themselves can be seen: size, colour, and a place inside the page and the boxes that cut them off. */
function textShown(node: Node, parent: Element): boolean {
    const known = measured.get(node);
    if (known !== undefined) return known;
    const result = !folded(parent, node) && lettersShown(node, parent);
    measured.set(node, result);
    return result;
}
function lettersShown(node: Node, parent: Element): boolean {
    const style = getComputedStyle(parent);
    if (parseFloat(style.fontSize) < 1 || (clear(style.webkitTextFillColor) && style.backgroundClip !== 'text')) return false;
    const range = document.createRange();
    range.selectNodeContents(node);
    let rects = [...range.getClientRects()].filter(rect => rect.width > 0.5 && rect.height > 0.5);
    let reachable = false, position = style.position, inside = !boundaries.size;
    for (let el: Element | null = parent; el && rects.length && !reachable; el = el.parentElement) {
        const own = getComputedStyle(el);
        const applies = el === parent || (position !== 'fixed' && (position !== 'absolute' || own.position !== 'static'));
        if (applies && own.display !== 'inline' && own.display !== 'contents') {
            if (scrolls(own)) reachable = true;
            else if (!inside && (clips(own.overflowX) || clips(own.overflowY))) {
                const box = el.getBoundingClientRect();
                rects = rects.filter(rect => (!clips(own.overflowX) || (rect.right > box.left + 1 && rect.left < box.right - 1)) &&
                    (!clips(own.overflowY) || (rect.bottom > box.top + 1 && rect.top < box.bottom - 1)));
            }
            if (el !== parent && own.position !== 'static') position = own.position;
        }
        inside ||= boundaries.has(el);
    }
    if (reachable) return rects.length > 0;
    const rightToLeft = getComputedStyle(document.documentElement).direction === 'rtl';
    return rects.some(rect => rect.bottom + scrollY > 0 && (rightToLeft || rect.right + scrollX > 0));
}
/** Whether an element starts apart from the text before it, as a new line, box or gap. */
function gaps(el: Element): [boolean, boolean] {
    if (/^(br|del|ins)$/.test(el.localName)) return [true, true];
    const style = getComputedStyle(el);
    if (style.display === 'contents') return [false, false];
    if (style.display !== 'inline') return [true, true];
    const wide = (...sizes: string[]) => sizes.reduce((sum, size) => sum + (parseFloat(size) || 0), 0) >= 2;
    return [wide(style.marginLeft, style.paddingLeft, style.borderLeftWidth), wide(style.marginRight, style.paddingRight, style.borderRightWidth)];
}
function safeText(el: Element): string | null {
    let text = '', nodes = 0;
    const visit = (node: Node, parent: Element | null): boolean => {
        if (++nodes > maxNodes) return false;
        if (node.nodeType === Node.TEXT_NODE && parent && node.nodeValue) text += !node.nodeValue.trim() ? ' ' : textShown(node, parent) ? node.nodeValue : '';
        if (!(node instanceof Element)) return true;
        const [before, after] = node === el ? [false, false] : gaps(node);
        if (before) text += ' ';
        if (visible(node) && (text.length > LIMITS.fieldBytes * 2 || ![...node.childNodes].every(child => visit(child, node)))) return false;
        if (after) text += ' ';
        return true;
    };
    if (!visit(el, null)) return null;
    text = text.replace(/\s+/g, ' ').trim();
    return bytes(text) <= LIMITS.fieldBytes ? text : null;
}
/** The label a page gives this element: a dt before its dd, or the row heading of a table inside a record. */
function keyOf(el: Element): string {
    let source: Element | null | undefined;
    if (el.localName === 'dd') { source = el.previousElementSibling; while (source?.localName === 'dd') source = source.previousElementSibling; }
    else if (el.parentElement?.localName === 'dl' && el.localName === 'div') source = el.querySelector(':scope > dt');
    else if (el instanceof HTMLTableRowElement && el.cells.length > 1 && el.parentElement?.localName !== 'thead' && !boundaries.has(el) && el.cells[1]!.localName === 'td') source = el.cells[0];
    if (!source || !/^(dt|th)$/.test(source.localName) || !visible(source)) return '';
    const text = safeText(source)?.replace(/\s*[:：]$/, '') ?? '';
    return text.length <= 70 ? text : '';
}
const isKey = (el: Element) => el.localName === 'dt' ? el.parentElement?.querySelector(':scope > dd') : el.localName === 'th' && el.parentElement && keyOf(el.parentElement);
const hasOwnText = (el: Element) => [...el.childNodes].some(node => node.nodeType === Node.TEXT_NODE && !!node.nodeValue?.trim() && textShown(node, el));
const children = (parent: Element, { tag, cls, key }: Step) =>
    [...parent.children].filter(child => child.localName === tag && (!cls || child.classList.contains(cls)) && visible(child) && (!key || keyOf(child) === key));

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
const describe = (path: Path) => (path.steps.map(step => step.tag + (step.cls ? `.${step.cls}` : '') + (step.key ? `{${step.key}}` : '') + (step.cell === undefined ? '' : `[${step.cell + 1}/${step.of}]`)).join(' > ') || 'record') +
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
    const tag = child.localName, key = keyOf(child);
    if (key) return { tag, key };
    const same = children(child.parentElement!, { tag });
    if (!tables.has(tag)) {
        const cls = [...child.classList]
            .filter(name => /^[A-Za-z_-][\w-]{0,79}$/.test(name) && ((uses.get(`${tag}.${name}`) ?? 0) > 1 || samples < 3 || (!/\d/.test(name) && meaningful(name))) && same.filter(el => el.classList.contains(name)).length === 1)
            .reduce<string | undefined>((best, name) => best && (meaningful(best) !== meaningful(name) ? meaningful(best) : uses.get(`${tag}.${best}`)! >= uses.get(`${tag}.${name}`)!) ? best : name, undefined);
        if (cls) return { tag, cls };
        if (same.length === 1) return { tag };
    }
    return { tag, cell: same.indexOf(child), of: same.length };
}
function label(el: Element, path: Path): string {
    if (path.attribute === 'src') return 'Image';
    if (path.attribute === 'href') return 'Link';
    const key = path.steps.flatMap(step => step.key ?? []).at(-1);
    if (key) return key;
    const cell = el.closest('td,th');
    const row = cell?.parentElement;
    if (cell instanceof HTMLTableCellElement && row instanceof HTMLTableRowElement) {
        const heading = row.closest('table')?.tHead?.rows[0];
        const text = heading && heading.cells.length === row.cells.length && visible(heading.cells[cell.cellIndex]!) ? safeText(heading.cells[cell.cellIndex]!) : '';
        return text?.slice(0, 80).trim() || `Column ${cell.cellIndex + 1}`;
    }
    if (el.closest(headings)) return 'Name';
    const source = el.getAttribute('itemprop') || (el.classList.length <= 3 && path.steps.at(-1)?.cls) || '';
    const words = spaced(source).split(/[^a-z]+/).filter(word => word.length > 1);
    if (words.length && words.length <= 4 && !/\d/.test(source.replace(/_{1,2}\w*\d\w*$/, ''))) return (words[0]![0]!.toUpperCase() + words.join(' ').slice(1)).slice(0, 60);
    return el.localName === 'li' ? 'Note' : 'Text';
}
type Found = { path: Path; label: string };
function pathsIn(record: Element, uses: Map<string, number>, samples: number): { found: Found[]; limited: boolean } {
    let visited = 0, limited = false;
    const found: Found[] = [];
    const add = (path: Path, el: Element) => found.push({ path, label: label(el, path) });
    const walk = (el: Element, steps: Step[]) => {
        if (!visible(el) || isKey(el)) return;
        if (++visited > maxNodes || steps.length > maxDepth) { limited = true; return; }
        if (el.localName === 'img') { if (rawValue(el, 'src')) add({ steps, attribute: 'src' }, el); return; }
        if (hasOwnText(el)) add({ steps, attribute: 'text' }, el);
        if (el.localName === 'a' && rawValue(el, 'href')) add({ steps, attribute: 'href' }, el);
        for (const child of el.children)
            if (child instanceof HTMLElement && /^[a-z][a-z0-9-]*$/.test(child.localName) && visible(child)) walk(child, [...steps, stepTo(child, uses, samples)]);
    };
    walk(record, []);
    return { found, limited };
}
const expired = (deadline: number) => { if (Date.now() >= deadline) throw Error('Reading this page took too long. Choose a smaller group.'); };

/** A step that names its value: a label, a heading or price tag, or a class that says what it holds. */
const named = (step: Step) => !!step.key || semantic.test(step.tag) || (!!step.cls && meaningful(step.cls));
/** Set when the values of one column may belong to different things. The Owner must check it, and it is never included by default. */
function doubtOf(records: Element[], path: Path, hits: (Element | undefined)[], values: string[], ambiguous: number): Suggestion['doubt'] {
    const { steps, attribute } = path;
    if (steps.some(step => tables.has(step.tag))) return '';
    const lastWhere = (test: (step: Step) => boolean) => steps.reduce((found, step, i) => test(step) ? i : found, -1);
    const last = lastWhere(named), counted = lastWhere(step => step.cell !== undefined);
    if (counted >= 0) {
        // A numbered position is safe only when a named element inside it occurs once in every record.
        const anchor = last > counted ? steps[last]! : undefined;
        if (!anchor || anchor.key || records.some(record => [...record.querySelectorAll(anchor.tag)].filter(el => !anchor.cls || el.classList.contains(anchor.cls)).length > 1)) return 'position';
    }
    if (ambiguous && last < steps.length - 1) return 'repeated';
    const container: Path = { steps: steps.slice(0, last + 1), attribute: 'text' };
    if (last < steps.length - 1 && values.length && values.length < records.length && records.some((record, i) => !hits[i] && resolve(record, container)?.length)) return 'optional';
    if (last < steps.length - 1 && attribute === 'text' && values.some(value => /^[\d.,\s]+$/.test(value)) && values.some(value => !/\d/.test(value))) return 'mixed';
    return '';
}

export type Discovery = { plan: Plan[]; dropped: number; limited: boolean };
export function discover(records: Element[], deadline: number): Discovery {
    begin(records);
    const started = Date.now(), first = Math.min(20, records.length);
    const candidates = new Map<string, Found>();
    let limited = false, overflow = 0;
    const uses = classUse(records.slice(0, 200));
    for (const [index, record] of records.entries()) {
        expired(deadline);
        if (index >= first && Date.now() - started > (deadline - started) / 3) { limited = true; break; }
        const inRecord = pathsIn(record, uses, Math.min(records.length, 200));
        limited ||= inRecord.limited;
        for (const found of inRecord.found) {
            const key = describe(found.path);
            if (candidates.has(key)) continue;
            if (candidates.size < LIMITS.fields * 4) candidates.set(key, found);
            else overflow++;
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
        // Long text is often a protected description, so it gets a name that is not included by default.
        return { path, name: name === 'Text' && values.some(value => value.length > 160) ? 'Description' : name, hits, values, ambiguous, trimmed, misfit };
    };
    // A numbered position means nothing when records have different numbers of parts: a missing part would shift
    // the next value into its column. Table cells keep their position and mark only the odd rows.
    const scored = [...candidates.values()].map(score).flatMap(entry => {
        if (!entry.misfit || entry.path.steps.every(step => step.cell === undefined || tables.has(step.tag))) return [entry];
        const open = { ...entry.path, steps: entry.path.steps.map(({ tag, cls, key, cell, of }) => tables.has(tag) ? { tag, cls, key, cell, of } : { tag, cls, key }) };
        const key = describe(open);
        if (candidates.has(key)) return [];
        candidates.set(key, { path: open, label: entry.name });
        return [score({ path: open, label: entry.name })];
    }).filter(entry => entry.values.length || entry.ambiguous);
    const order = new Map(scored.map((entry, i) => [entry, i]));
    scored.sort((a, b) => b.values.length - a.values.length || a.ambiguous - b.ambiguous || order.get(a)! - order.get(b)!);
    // Two paths can reach the same element. Keep a path only when it adds an element.
    const taken = { text: new Set<Element>(), href: new Set<Element>(), src: new Set<Element>() };
    const useful = scored.filter(entry => {
        const seen = taken[entry.path.attribute];
        const added = entry.hits.filter(el => el && !seen.has(el)) as Element[];
        added.forEach(el => seen.add(el));
        return added.length > 0 || !entry.values.length;
    });
    const kept = useful.slice(0, LIMITS.fields).sort((a, b) => order.get(a)! - order.get(b)!);
    const names = new Map<string, number>();
    const plan = kept.map((entry, i): Plan => {
        const doubt = doubtOf(records, entry.path, entry.hits, entry.values, entry.ambiguous);
        const n = (names.get(entry.name.toLowerCase()) ?? 0) + 1;
        names.set(entry.name.toLowerCase(), n);
        const numeric = entry.path.attribute === 'text' && entry.values.length > 0 && entry.values.every(value => value.length < 16 && String(Number(value)) === value);
        return { id: `field-${i + 1}`, label: (n === 1 ? entry.name : `${entry.name.slice(0, 66)} ${n}`).slice(0, 70) + (doubt && ' (check)'), path: describe(entry.path).slice(0, 600), locator: entry.path,
            type: entry.path.attribute !== 'text' ? 'link' : numeric ? 'number' : 'text', image: entry.path.attribute === 'src', doubt,
            available: entry.values.length, ambiguous: entry.ambiguous, missing: records.length - entry.values.length - entry.ambiguous, trimmed: entry.trimmed };
    });
    return { plan, dropped: useful.length - kept.length + overflow, limited };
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
function cellAt(record: Element, locator: Path): { raw: string | null; state?: 'missing' | 'ambiguous' } {
    const found = resolve(record, locator);
    return found?.length === 1 ? { raw: rawValue(found[0]!, locator.attribute) } : { raw: null, state: found?.length === 0 ? 'missing' : 'ambiguous' };
}
/** What each column shows now, so that a later read can prove that the reviewed values are still the same. */
export function snapshot(records: Element[], columns: Plan[], deadline: number): string[] {
    begin(records);
    return columns.map(({ locator }) => JSON.stringify(records.map(record => {
        expired(deadline);
        const { raw, state } = cellAt(record, locator);
        return state ? [state] : raw;
    })));
}
/** `sample` keeps complete link addresses so the panel can show the effect of keeping a query. Saved rows never do. */
export function materialize(records: Element[], plan: Plan[], recipe: Recipe, identity: (el: Element) => string, deadline: number, allowed: () => boolean, sample = false): Row[] {
    begin(records);
    const used = recipe.fields.filter(field => field.included).map(field => {
        const source = plan.find(entry => entry.id === field.sourceId);
        if (!source || (field.type === 'link') !== (source.locator.attribute !== 'text') || field.uncertain !== !!source.doubt) throw Error('A column no longer matches the preview.');
        return { field, locator: source.locator };
    });
    if (!used.length || !records.length || records.length > LIMITS.rows) throw Error('Choose between 1 and 1,000 records.');
    const ids = records.map(record => record.getAttribute('data-record-id'));
    let size = 0;
    return records.map((record, index) => {
        expired(deadline);
        if (!allowed()) throw Error('Access to this page ended.');
        const cells = used.map(({ field, locator }): Cell => {
            const { raw, state } = cellAt(record, locator);
            if (state) return { raw, value: null, state, trimmed: false };
            const cell = normalize(raw, field);
            return field.type === 'link' && !sample && cell.state === 'ok' ? { ...cell, raw: String(cell.value) } : cell;
        });
        const id = ids[index];
        const row = { id: identity(record), sourceRecordId: id && /^[\w-]{1,80}$/.test(id) && ids.indexOf(id) === ids.lastIndexOf(id) ? id : null, cells };
        size += bytes(JSON.stringify(row)) + 1;
        if (size > LIMITS.itemBytes) throw Error('This selection is larger than 8 MB. Choose fewer columns or records.');
        return row;
    });
}
