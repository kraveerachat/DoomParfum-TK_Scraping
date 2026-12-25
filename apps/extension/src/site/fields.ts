import type { Cell, Field, Recipe, Row, Suggestion } from './contracts.ts';
import { LIMITS, bytes } from './policy.ts';

type Step = { tag: string; cls?: string; cell?: number; of?: number; prop?: string; key?: string; row?: boolean };
type Path = { steps: Step[]; attribute: 'text' | 'href' | 'src' };
export type Plan = Suggestion & { locator: Path };
const excluded = 'script,style,noscript,template,iframe,object,embed,svg,canvas,video,audio,form,input,textarea,select,datalist,button,' +
    '[contenteditable]:not([contenteditable="false"]),[role="textbox"],[hidden],[inert],[aria-hidden="true"]:not(del,ins),[data-tks-overlay],[class^="material-icons"],[class*=" material-icons"],[class^="material-symbols"],[class*=" material-symbols"]';
const maxDepth = 24;
const maxNodes = 400;
const tables = new Set(['td', 'th']);
const headings = 'h1,h2,h3,h4,h5,h6';
const semantic = /^(h[1-6]|img|del|ins|s|time)$/;
/** Words in a class name that say what the value is. Other names, such as text-sm or meta, only describe its look. */
const meaning = /(^|[^a-z])(brand|house|maker|designer|manufacturer|name|title|year|date|gender|sex|price|cost|sale|amount|size|volume|ml|type|category|family|concentration|edition|notes?|accords?|rating|score|reviews?|sku|code|id|perfumer|nose|stock|award|country|origin|desc|description|link|photo|image|img)([^a-z]|$)/;
const spaced = (name: string) => name.replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase();
/** Names of layout tools that contain such a word by accident, such as ml-2 for a left margin or size-4. */
const prefix = /^(text|font|type|fs|fw|is|has|u)-/;
const look = /font-size|(^|-)ml-|(^|-)(size|type|title)-(\w*\d\w*|[a-z]|auto|base|full|fit|min|max|px|[xs]s|sm|md|lg|xl|mini|micro|tiny|small|medium|large|normal|regular|bold|thumbnail|body|caption|heading|display)(-|$)|(^|-)origin-(top|bottom|left|right|center)/;
/** One spelling for the same name: ml2, sizeSmall and size_small become ml-2, size-small and size-small. */
const hyphened = (name: string) => name.replace(/_/g, '-').replace(/([a-z])(?=[A-Z0-9])/g, '$1-').toLowerCase();
const meaningful = (name: string) => !prefix.test(name) && !look.test(hyphened(name)) && meaning.test(spaced(name));
/** Words that can name a column but are also common in names for its look, so they do not prove what a value is. */
const loose = /(^|[^a-z])(title|link|photo|image|img|sale|id|note)(?=[^a-z]|$)/g;
const vouches = (name: string) => meaningful(name) && (/(product|item|perfume|fragrance)[-_ ]*title/.test(spaced(name)) || meaning.test(spaced(name).replace(loose, '$1')));
const worth = (name: string) => vouches(name) ? 2 : meaningful(name) ? 1 : 0;

// Page layout cannot change during one synchronous read, so each node is measured once per read.
let measured = new WeakMap<Node, boolean>();
let boundaries = new Set<Element>(); // the records: scrolling or clipping outside them does not hide a value
function begin(records: Element[]) { measured = new WeakMap(); boundaries = new Set(records); }
/** Whole texts that label a value. A plain table cell labels its row only when it says one of these or ends with a colon. */
const labelWords = new RegExp(`^(${['brand( name)?', 'house', 'maker', 'designer', 'manufacturer', '((perfume|product|fragrance) )?name', 'perfume', 'fragrance', '(release |launch )?year', 'year of release', '(release|launch) date', 'released?', 'launched', 'gender', 'sex', 'price', 'size', 'volume',
    '(product |fragrance )?type', 'category', '(fragrance |olfactory |scent )?family', 'concentration', 'strength', 'edition', '((top|head|heart|middle|base) )?notes?', '(main )?accords?', 'rating', 'sku', '(product |item )?(code|id|number)', 'perfumers?', 'nose', 'country( of origin)?', 'origin', 'made in',
    'stock', 'availability', 'longevity', 'sillage', 'seasons?', 'แบรนด์', 'ยี่ห้อ', 'ชื่อ(สินค้า|น้ำหอม)?', 'ปี(ที่ออก|ที่วางจำหน่าย)?', 'เพศ', 'ราคา', 'ขนาด', 'ปริมาณ', 'ประเภท', 'หมวดหมู่', 'ความเข้มข้น', '(แนว)?กลิ่น', 'โน้ต.{0,12}', 'ผู้ปรุง', 'ประเทศ.{0,12}', 'รหัส(สินค้า)?'].join('|')})$`, 'iu');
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
    if (style.display === 'none' || style.visibility !== 'visible' || Number(style.opacity) < 0.05 || style.contentVisibility === 'hidden' || /opacity\(0%?\)/.test(style.filter) ||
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
    let position = style.position, inside = !boundaries.size, onPage = true;
    for (let el: Element | null = parent; el && rects.length; el = el.parentElement) {
        const own = getComputedStyle(el);
        const applies = el === parent || (position !== 'fixed' && (position !== 'absolute' || own.position !== 'static'));
        if (applies && own.display !== 'inline' && own.display !== 'contents') {
            const box = el.getBoundingClientRect();
            if (scrolls(own)) {
                // Scrolling reaches everything except what lies before the start of the content.
                const left = own.direction === 'rtl' ? -Infinity : box.left - el.scrollLeft, top = box.top - el.scrollTop;
                if (!rects.some(rect => rect.right > left && rect.bottom > top)) return false;
                rects = [box];
            } else if (!inside && (clips(own.overflowX) || clips(own.overflowY)))
                rects = rects.filter(rect => (!clips(own.overflowX) || (rect.right > box.left + 1 && rect.left < box.right - 1)) &&
                    (!clips(own.overflowY) || (rect.bottom > box.top + 1 && rect.top < box.bottom - 1)));
            if (el !== parent && own.position !== 'static') position = own.position;
        }
        if (boundaries.has(el)) {
            inside = true;
            // Text pushed far away from its own record was moved out of sight.
            const box = el.getBoundingClientRect(), far = 1000;
            if (box.width && box.height) {
                onPage = box.left + scrollX >= 0; // a slide outside the window is still one of the records
                rects = rects.filter(rect => rect.right > box.left - far && rect.left < box.right + far && rect.bottom > box.top - far && rect.top < box.bottom + far);
            }
        }
    }
    const rightToLeft = getComputedStyle(document.documentElement).direction === 'rtl';
    return rects.some(rect => rect.bottom + scrollY > 0 && (rightToLeft || !onPage || rect.right + scrollX > 0));
}
/** Whether an element starts apart from the text before it, as a new line, box or gap. */
function gaps(el: Element): [boolean, boolean] {
    if (/^(br|del|ins|s|strike)$/.test(el.localName)) return [true, true];
    const style = getComputedStyle(el);
    if (style.display === 'contents') return [false, false];
    if (style.display !== 'inline') return [true, true];
    const wide = (...sizes: string[]) => sizes.reduce((sum, size) => sum + (parseFloat(size) || 0), 0) >= 2;
    return [wide(style.marginLeft, style.paddingLeft, style.borderLeftWidth), wide(style.marginRight, style.paddingRight, style.borderRightWidth)];
}
/** Whether two texts in touching elements are separate values, such as an old and a new price, and not one value in two styles. */
function apart(left: string, right: string, siblings: boolean) {
    const ends = (a: RegExp, b: RegExp) => a.test(left) && b.test(right);
    if (ends(/[\d%)\p{Ll}\p{Lo}]$/u, /^\p{Sc}/u) || (ends(/\d\s*\p{Sc}$/u, /^[\d\p{L}]/u) && /^[^\p{Sc}]*\d\s*\p{Sc}/u.test(left)) || ends(/\d$/, /^([-\u2212+]?\d|\p{Lu}|\()/u) || ends(/[\p{Ll}\p{Lo}]$/u, /^[\d(]/u) || ends(/[%)]$/, /^[\p{L}\d]/u)) return true;
    // One word can change its style half-way, as in McQueen, so letters are split only between two neighbouring elements.
    return siblings && (ends(/\p{Lu}$/u, /^[\d(]/) || ends(/\p{Ll}$/u, /^\p{Lu}/u) || ends(/\p{Lu}{2}$/u, /^\p{Lu}\p{Ll}/u) || ends(/\p{Lo}$/u, /^\p{Script=Latin}/u) || ends(/\p{Script=Latin}$/u, /^\p{Lo}/u));
}
function safeText(el: Element): string | null {
    let text = '', nodes = 0, edge: '' | 'script' | 'in' | 'out' | 'siblings' = '';
    const visit = (node: Node, parent: Element | null): boolean => {
        if (++nodes > maxNodes) return false;
        if (node.nodeType === Node.TEXT_NODE && parent && node.nodeValue) {
            const value = node.nodeValue.replace(/[\u00ad\u200b\u200e\u200f\u2060\ufeff]/g, ''); // these are never seen
            const added = !value.trim() ? value && ' ' : textShown(node, parent) ? value : '';
            if (added) { text += (edge && (edge === 'script' ? /\d$/.test(text) && /^\d/.test(added) : apart(text.slice(-20), added.slice(0, 20), edge === 'siblings')) ? ' ' : '') + added; edge = ''; }
        }
        if (!(node instanceof Element)) return true;
        const [before, after] = node === el ? [false, false] : gaps(node), joins = !/^su[bp]$/.test(node.localName); // H2O stays whole, but raised cents must not make 29 into 2999
        if (joins) edge = edge === 'out' || edge === 'siblings' ? 'siblings' : 'in';
        else edge ||= 'script';
        if (before) text += ' ';
        if (visible(node) && (text.length > LIMITS.fieldBytes * 2 || ![...node.childNodes].every(child => visit(child, node)))) return false;
        if (after) text += ' ';
        if (joins && edge !== 'siblings') edge = 'out';
        else edge ||= 'script';
        return true;
    };
    if (!visit(el, null)) return null;
    text = text.replace(/\s+/g, ' ').trim();
    return bytes(text) <= LIMITS.fieldBytes ? text : null;
}
const labelText = (el: Element) => { const text = visible(el) ? safeText(el)?.replace(/\s*[:：]$/, '') ?? '' : ''; return text.length <= 70 ? text : ''; };
/** The label a page gives this element in a definition list. Several dt before one dd are read together. */
function keyOf(el: Element): string {
    let source: Element[] = [];
    if (el.localName === 'dd') {
        let before = el.previousElementSibling;
        while (before?.localName === 'dd') before = before.previousElementSibling;
        for (; before?.localName === 'dt'; before = before.previousElementSibling) source.unshift(before);
    } else if (el.parentElement?.localName === 'dl' && el.localName === 'div') source = [...el.querySelectorAll(':scope > dt')];
    else if (el.getAttribute('itemprop') === 'additionalProperty') source = [...el.querySelectorAll('[itemprop="name"]')].slice(0, 2);
    const text = source.map(labelText).filter(Boolean).join(' / ');
    return text.length <= 70 ? text : '';
}
const isKey = (el: Element) => (el.localName === 'dt' && !!el.parentElement?.querySelector(':scope > dd')) ||
    (el.getAttribute('itemprop') === 'name' && !!el.parentElement?.closest('[itemprop="additionalProperty"]') && !!keyOf(el.parentElement.closest('[itemprop="additionalProperty"]')!));
const colon = (cell: Element) => /[:：]\s*$/.test(visible(cell) ? safeText(cell) ?? '' : '');
const saysLabel = (cell: Element) => labelWords.test(labelText(cell)) || colon(cell);
/** Whether a plain first cell and its neighbour could both be labels, so that the pair may be a row of headings. */
const unsure = (head: Element, value: Element) => head.localName !== 'th' && (colon(value) || (!colon(head) && saysLabel(value)));
/** The labelled cells of a specification row inside a record: label, value, and perhaps label, value again. */
function labelled(row: Element): [string, Element][] {
    if (!(row instanceof HTMLTableRowElement) || boundaries.has(row) || row.parentElement?.localName === 'thead' || !row.cells.length || row.cells.length % 2) return [];
    const cells = [...row.cells], pairs: [string, Element][] = [];
    for (let i = 0; i < cells.length; i += 2) {
        const head = cells[i]!, text = labelText(head), value = cells[i + 1]!;
        if (!text || value.localName !== 'td' || (head.localName !== 'th' && !saysLabel(head))) return [];
        // "Type | Perfume" is a label with its value; "Name | Year" is a row of headings.
        if (unsure(head, value) && !/^(perfume|fragrance)$/i.test(labelText(value))) return [];
        pairs.push([text, value]);
    }
    return pairs;
}
const hasOwnText = (el: Element) => [...el.childNodes].some(node => node.nodeType === Node.TEXT_NODE && !!node.nodeValue && !/^[\s\p{Sc}]*$/u.test(node.nodeValue) && textShown(node, el));
/** One price whose currency, number and raised cents are separate parts. It is read whole, because a number without its currency
 *  is a different price. Any second number, such as a count of reviews, is another value and prevents this. */
function splitPrice(el: Element): boolean {
    if (!el.children.length || el.children.length > 4 || el.querySelector('a,img,del,ins,s,strike,[itemprop]')) return false; // four bounds the cost
    const parts = [...el.children].filter(visible), text = safeText(el) ?? '';
    const cents = parts.filter(part => part.localName === 'sup').map(part => safeText(part) ?? '').find(value => /^\d\d$/.test(value));
    return /^(\p{Sc} ?\d[\d.,]*|\d[\d.,]* ?\p{Sc})$/u.test(cents ? text.replace(` ${cents}`, '') : text) && !parts.some(part => safeText(part) === text);
}
const fits = (el: Element, { tag, cls, prop, key }: Step) => el.localName === tag && (!cls || el.classList.contains(cls)) && (!prop || el.getAttribute('itemprop') === prop) && (!key || keyOf(el) === key);
const children = (parent: Element, step: Step) => step.row
    ? [...parent.children].flatMap(row => visible(row) ? labelled(row).flatMap(([key, cell]) => key === step.key && visible(cell) ? [cell] : []) : [])
    : [...parent.children].filter(child => fits(child, step) && visible(child));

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
const describe = (path: Path) => (path.steps.map(step => (step.row ? 'tr ' : '') + step.tag + (step.prop ? `[${step.prop}]` : '') + (step.cls ? `.${step.cls}` : '') + (step.key ? `{${step.key}}` : '') + (step.cell === undefined ? '' : `[${step.cell + 1}/${step.of}]`)).join(' > ') || 'record') +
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
    const prop = child.getAttribute('itemprop') ?? '';
    if (/^[\w-]{1,40}$/.test(prop) && same.filter(el => el.getAttribute('itemprop') === prop).length === 1) return { tag, prop };
    if (!tables.has(tag)) {
        const cls = [...child.classList]
            .filter(name => /^[A-Za-z_-][\w-]{0,79}$/.test(name) && ((uses.get(`${tag}.${name}`) ?? 0) > 1 || samples < 3 || (!/\d/.test(name) && meaningful(name))) && same.filter(el => el.classList.contains(name)).length === 1)
            .reduce<string | undefined>((best, name) => best && (worth(best) !== worth(name) ? worth(best) > worth(name) : uses.get(`${tag}.${best}`)! >= uses.get(`${tag}.${name}`)!) ? best : name, undefined);
        if (cls) return { tag, cls };
        if (same.length === 1) return { tag };
    }
    return { tag, cell: same.indexOf(child), of: same.length };
}
const otherThanName = /(^|[^a-z])(brand|house|maker|designer|manufacturer|price|year|category|family|perfumer|notes?|gender|concentration)([^a-z]|$)/;
/** The schema.org name of this element. A general one such as "name" inside a brand means the brand. */
function propOf(el: Element): string {
    let source = el.closest('[itemprop]'), record: Element | null = el;
    while (record && !boundaries.has(record)) record = record.parentElement;
    const inRecord = (node: Element | null | undefined): node is Element => !!node && node !== record && !!record?.contains(node);
    if (!inRecord(source)) return '';
    const outer = source.parentElement?.closest('[itemprop]');
    if (/^(name|value|url|image|description|text)$/.test(source.getAttribute('itemprop')!) && inRecord(outer)) source = outer;
    return source.getAttribute('itemprop')!.split(/\s+/)[0]!;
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
        if (text) return text.slice(0, 70).trim();
    }
    const heading = path.steps.findIndex(step => /^h[1-6]$/.test(step.tag));
    const own = (steps: Step[]) => propOf(el) || steps.flatMap(step => step.cls && meaningful(step.cls) ? step.cls : []).at(-1) || '';
    // A heading is the name, unless it or its schema.org part says that it is something else, such as the brand.
    if (el.closest(headings) && !otherThanName.test(spaced(own(path.steps.slice(Math.max(heading, 0)))))) return 'Name';
    const source = own(path.steps) || (el.classList.length <= 3 && path.steps.at(-1)?.cls) || '';
    const suffix = path.steps.some(step => /^(del|s)$/.test(step.tag)) ? ' (old)' : path.steps.some(step => step.tag === 'ins') ? ' (new)' : '';
    const words = spaced(source).split(/[^a-z]+/).filter(word => word.length > 1);
    if (words.length && words.length <= 4 && !/\d/.test(source.replace(/_{1,2}\w*\d\w*$/, ''))) return (words[0]![0]!.toUpperCase() + words.join(' ').slice(1)).slice(0, 60) + suffix;
    return cell instanceof HTMLTableCellElement ? `Column ${cell.cellIndex + 1}` : (el.localName === 'li' ? 'Note' : 'Text') + suffix;
}
type Found = { path: Path; label: string };
function pathsIn(record: Element, uses: Map<string, number>, samples: number): { found: Found[]; limited: boolean } {
    let visited = 0, limited = false;
    const found: Found[] = [];
    const add = (path: Path, el: Element) => found.push({ path, label: label(el, path) });
    const walk = (el: Element, steps: Step[]) => {
        if (!visible(el) || isKey(el) || (el.localName === 'thead' && el !== record)) return;
        if (++visited > maxNodes || steps.length > maxDepth) { limited = true; return; }
        if (el.localName === 'img') { if (rawValue(el, 'src')) add({ steps, attribute: 'src' }, el); return; }
        if (el !== record && splitPrice(el)) { add({ steps, attribute: 'text' }, el); return; }
        if (hasOwnText(el)) add({ steps, attribute: 'text' }, el);
        if (el.localName === 'a' && rawValue(el, 'href')) add({ steps, attribute: 'href' }, el);
        for (const child of el.children) {
            const pairs = visible(child) ? labelled(child) : [];
            for (const [key, cell] of pairs) if (visible(cell)) walk(cell, [...steps, { tag: 'td', key, row: true }]);
            if (pairs.length) continue;
            if (child instanceof HTMLElement && /^[a-z][a-z0-9-]*$/.test(child.localName) && visible(child)) walk(child, [...steps, stepTo(child, uses, samples)]);
        }
    };
    walk(record, []);
    return { found, limited };
}
const expired = (deadline: number) => { if (Date.now() >= deadline) throw Error('Reading this page took too long. Choose a smaller group.'); };

/** A step that names its value: a label, a heading or price tag, or a class that says what it holds. */
const named = (step: Step) => !!step.key || (!!step.prop && !/^(value|additionalProperty)$/.test(step.prop)) || semantic.test(step.tag) || (!!step.cls && vouches(step.cls));
/** Set when the values of one column may belong to different things. The Owner must check it, and it is never included by default. */
function doubtOf(records: Element[], path: Path, hits: (Element | undefined)[], values: string[]): Suggestion['doubt'] {
    const { steps, attribute } = path;
    const lastWhere = (test: (step: Step) => boolean) => steps.reduce((found, step, i) => test(step) ? i : found, -1);
    // When the records are table rows, the place of a cell is its column. Lines inside the cell are judged like any others.
    const column = (step: Step) => step === steps[0] && tables.has(step.tag);
    const last = lastWhere(step => named(step) || column(step)), counted = lastWhere(step => step.cell !== undefined && !column(step));
    if (counted >= 0) {
        // A numbered position is safe only when a named element inside it occurs once in every record.
        const anchor = last > counted ? steps[last]! : undefined;
        const alike = (record: Element) => anchor!.row ? [...record.querySelectorAll('tr')].flatMap(labelled).filter(([key]) => key === anchor!.key) : [...record.querySelectorAll(anchor!.tag)].filter(el => fits(el, anchor!));
        if (!anchor || records.some(record => alike(record).length > 1)) return 'position';
    }
    // Rows with another number of cells have columns of their own, whose places need not mean the same.
    const cell = steps[0];
    if (cell && column(cell) && records.filter(record => record.querySelectorAll(`:scope > ${cell.tag}`).length === cell.of).length * 2 <= records.length) return 'position';
    const labels = steps.filter(step => step.row).map(step => step.key);
    if (labels.length && records.some(record => [...record.querySelectorAll('tr')].some(row => [...row.cells].some((head, i) => i % 2 === 0 && !!row.cells[i + 1] && labels.includes(labelText(head)) && unsure(head, row.cells[i + 1]!))))) return 'mixed';
    if (steps.some(step => step.prop === 'additionalProperty')) return 'mixed'; // a property whose own label could not be read
    if (last < steps.length - 1 && records.some(record => (resolve(record, path)?.length ?? 0) > 1)) return 'repeated';
    const container: Path = { steps: steps.slice(0, last + 1), attribute: 'text' };
    if (last < steps.length - 1 && values.length && values.length < records.length && records.some((record, i) => !hits[i] && resolve(record, container)?.some(el => safeText(el) !== ''))) return 'optional';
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
        const open = { ...entry.path, steps: entry.path.steps.map(step => tables.has(step.tag) ? step : { ...step, cell: undefined, of: undefined }) };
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
    // A part that names itself gets the plain name; parts inside it that borrow the name get a number.
    const names = new Map<string, number>(), numbers = new Map<typeof kept[number], number>();
    const borrowed = ({ path }: { path: Path }) => path.steps.length > 0 && !named(path.steps.at(-1)!);
    for (const entry of [...kept.filter(entry => !borrowed(entry)), ...kept.filter(borrowed)]) {
        const n = (names.get(entry.name.toLowerCase()) ?? 0) + 1;
        names.set(entry.name.toLowerCase(), n);
        numbers.set(entry, n);
    }
    const plan = kept.map((entry, i): Plan => {
        const doubt = doubtOf(records, entry.path, entry.hits, entry.values);
        const n = numbers.get(entry)!;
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
