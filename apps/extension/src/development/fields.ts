import type { Cell, Recipe, Row, Suggestion } from './contracts.ts';
import { LIMITS, ORIGIN, bytes, fixturePath } from './scope.ts';

type Step = { tag: string; cell?: number };
type Path = { steps: Step[]; attribute: 'text' | 'href' };
type Plan = Suggestion & { locator: Path };
const excluded = 'script,style,iframe,object,embed,template,form,input,textarea,select,button,[hidden],[inert],[aria-hidden="true"]';
const fields = new Set(['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'li', 'td', 'a', 'span', 'strong', 'em', 'dt', 'dd']);
const wrappers = new Set(['article', 'section', 'div', 'header', 'main', 'ul', 'ol', 'dl', 'li', 'tr', 'td', ...fields]);
const maxDepth = 6;
const maxNodes = 128;

function visible(node: Element) {
    if (node.closest(excluded) || !node.isConnected) return false;
    const style = getComputedStyle(node);
    if (style.visibility !== 'visible' || !node.getClientRects().length) return false;
    for (let ancestor: Element | null = node; ancestor; ancestor = ancestor.parentElement) {
        const own = ancestor === node ? style : getComputedStyle(ancestor);
        if (own.display === 'none' || own.opacity === '0' || own.contentVisibility === 'hidden') return false;
    }
    return true;
}
function safeText(el: Element): string | null {
    const values: string[] = [];
    let nodes = 0, size = 0;
    const visit = (current: Node) => {
        if (++nodes > maxNodes) return false;
        if (current.nodeType === Node.TEXT_NODE) {
            const text = current.nodeValue || '';
            size += bytes(text);
            if (size > LIMITS.fieldBytes) return false;
            values.push(text);
        }
        if (current instanceof Element && !visible(current)) return true;
        for (const child of current.childNodes) if (!visit(child)) return false;
        return true;
    };
    return visit(el) ? values.join('').trim() : null;
}
function valuesFor(record: Element, path: Path): Element[] {
    let pool = [record];
    for (const step of path.steps) {
        pool = pool.flatMap(node => {
            const matches = Array.from(node.children).filter(child => child.localName === step.tag);
            const cell = step.cell === undefined ? undefined : matches[step.cell];
            return (step.cell === undefined ? matches : cell ? [cell] : []).filter(visible);
        });
        if (pool.length > maxNodes) return pool.slice(0, maxNodes + 1);
    }
    return pool.filter(visible);
}
function rawValue(el: Element, as: Path['attribute']): string | null {
    if (as === 'text') return safeText(el);
    const raw = el.getAttribute('href');
    if (!raw || bytes(raw) > LIMITS.fieldBytes) return null;
    try {
        const target = new URL(raw, ORIGIN);
        return fixturePath(target.href) && (raw === target.pathname || raw === target.href) ? target.href : null;
    } catch { return null; }
}
function display(path: Path) {
    return (path.steps.length ? path.steps.map(s => s.tag + (s.cell === undefined ? '' : `[${s.cell + 1}]`)).join(' > ') : 'record') +
        (path.attribute === 'href' ? ' @href' : '');
}
function fieldLabel(path: Path, record: Element) {
    if (path.attribute === 'href') return 'Fixture link';
    const last = path.steps.at(-1);
    if (last?.tag === 'td') return `Column ${(last.cell ?? 0) + 1}`;
    const tag = last?.tag || record.localName;
    if (/^h[1-6]$/.test(tag) || tag === 'a') return 'Name';
    if (tag === 'p') return 'Description';
    if (tag === 'li') return 'Note';
    return 'Text';
}
function paths(record: Element) {
    let visited = 0;
    const result: Path[] = [];
    const add = (node: Element, steps: Step[]) => {
        if (++visited > maxNodes || !visible(node)) return;
        if (fields.has(node.localName)) {
            // Avoid duplicate names from an anchor nested inside a heading.
            if (node.localName !== 'a' || !node.parentElement?.matches('h1,h2,h3,h4,h5,h6'))
                result.push({ steps, attribute: 'text' });
            if (node.localName === 'a' && rawValue(node, 'href')) result.push({ steps, attribute: 'href' });
        }
        if (steps.length >= maxDepth) return;
        let td = 0;
        for (const child of node.children) {
            const cell = child.localName === 'td' ? td++ : undefined;
            if (wrappers.has(child.localName)) add(child, [...steps, { tag: child.localName, cell }]);
            if (visited >= maxNodes) break;
        }
    };
    add(record, []);
    return result;
}

export function discover(nodes: Element[], deadline: number): Plan[] {
    const candidates = new Map<string, Path>();
    for (const node of nodes.slice(0, 20)) {
        if (Date.now() >= deadline) throw Error('Field detection timed out.');
        for (const p of paths(node)) {
            if (candidates.size >= LIMITS.fields * 4) break;
            candidates.set(display(p), p);
        }
    }
    const scores = [...candidates].map(([path, locator]) => {
        let available = 0, ambiguous = 0, min = Number.MAX_SAFE_INTEGER, max = 0;
        const samples: string[] = [];
        for (const node of nodes) {
            if (Date.now() >= deadline) throw Error('Field detection timed out.');
            const values = valuesFor(node, locator);
            min = Math.min(min, values.length);
            max = Math.max(max, values.length);
            if (values.length > 1) ambiguous++;
            if (values.length === 1) {
                const value = rawValue(values[0]!, locator.attribute);
                if (value) { available++; samples.push(value); }
            }
        }
        const type = locator.attribute === 'href' ? 'link' : samples.length && samples.every(value => Number.isFinite(Number(value)) && /^[+-]?\d+(\.\d+)?$/.test(value)) ? 'number' :
            samples.length && samples.every(value => /^(true|false)$/i.test(value)) ? 'boolean' : 'text';
        return { path, locator, type, available, ambiguous, missing: nodes.length - available - ambiguous, cardinality: { min, max } } as const;
    }).filter(field => field.available || field.ambiguous);
    scores.sort((a, b) => b.available - a.available || a.ambiguous - b.ambiguous ||
        Number(a.locator.attribute === 'href') - Number(b.locator.attribute === 'href'));
    const labels = new Map<string, number>();
    return scores.slice(0, LIMITS.fields).map((field, i) => {
        const base = fieldLabel(field.locator, nodes[0]!);
        const n = (labels.get(base) ?? 0) + 1;
        labels.set(base, n);
        return { id: `field-${i + 1}`, label: n === 1 ? base : `${base} ${n}`, ...field };
    });
}

export function normalize(raw: string | null, type: Recipe['fields'][number]['type'], required: boolean): Cell {
    if (raw === null || bytes(raw) > LIMITS.fieldBytes) return { raw: null, value: null, state: 'invalid' };
    const value = raw.trim();
    if (!value) return { raw, value: null, state: 'missing' };
    if (type === 'text') return { raw, value, state: 'ok' };
    if (type === 'number' && /^[+-]?\d+(\.\d+)?$/.test(value) && Number.isFinite(Number(value)))
        return { raw, value: Number(value), state: 'ok' };
    if (type === 'boolean' && /^(true|false)$/i.test(value)) return { raw, value: value.toLowerCase() === 'true', state: 'ok' };
    if (type === 'link' && fixturePath(value)) return { raw, value, state: 'ok' };
    return { raw: required ? null : raw, value: null, state: 'invalid' };
}
export function materialize(nodes: Element[], plan: Plan[], recipe: Recipe, identity: (el: Element) => string,
    deadline: number, check: () => boolean): Row[] {
    const columns = recipe.fields.filter(f => f.included).map(f => {
        const suggestion = plan.find(p => p.id === f.sourceId);
        if (!suggestion || (f.type === 'link' && suggestion.locator.attribute !== 'href')) throw Error('Unapproved relative field.');
        return { f, suggestion };
    });
    if (!columns.length || nodes.length > LIMITS.rows) throw Error('Field or record budget exceeded.');
    const counts = new Map<string, number>();
    for (const node of nodes) {
        const stable = node.getAttribute('data-record-id');
        if (stable && /^[a-z][a-z0-9-]{0,79}$/.test(stable)) counts.set(stable, (counts.get(stable) || 0) + 1);
    }
    let size = 0;
    return nodes.map(node => {
        if (Date.now() >= deadline || !check()) throw Error('Extraction deadline or authority ended.');
        const stable = node.getAttribute('data-record-id');
        const cells: Cell[] = columns.map(({ f, suggestion }) => {
            const matches = valuesFor(node, suggestion.locator);
            if (matches.length !== 1) return { raw: null, value: null, state: matches.length ? 'ambiguous' : 'missing' };
            const raw = rawValue(matches[0]!, suggestion.locator.attribute);
            return normalize(raw, f.type, f.required);
        });
        const row = { id: identity(node), sourceRecordId: stable && counts.get(stable) === 1 ? stable : null, cells };
        size += bytes(JSON.stringify(row)) + 1;
        if (size > LIMITS.itemBytes) throw Error('Extracted data exceeds the dataset size budget.');
        return row;
    });
}
