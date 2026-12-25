export const LIMITS = Object.freeze({ ancestors: 8, siblings: 1200, signatureChildren: 16, overlays: 200 });
export interface Candidate {
    root: Element;
    items: Element[];
    score: number;
    confidence: 'manual' | 'ambiguous' | 'medium' | 'high';
    selector: string;
    depth: number;
}
const forbidden = 'script,style,input,textarea,select,button,form,iframe,object,embed,[hidden],[aria-hidden="true"],[data-tks-overlay]';
export function eligible(el: Element): boolean {
    if (el.closest(forbidden))
        return false;
    const style = getComputedStyle(el);
    return style.display !== 'none' && style.visibility !== 'hidden' && el.getClientRects().length > 0;
}
function signature(el: Element): string[] {
    return [el.tagName, el.getAttribute('role') || '', ...Array.from(el.children).slice(0, LIMITS.signatureChildren).filter(child => !child.matches(forbidden)).map(child => child.tagName)];
}
function similarity(a: string[], b: string[]): number {
    if (a[0] !== b[0] || a[1] !== b[1])
        return 0;
    const left = new Set(a.slice(2)), right = new Set(b.slice(2));
    const union = new Set([...left, ...right]);
    // Matching tag/role is structural evidence even when optional fields differ.
    return union.size ? 0.4 + 0.6 * [...left].filter(tag => right.has(tag)).length / union.size : 1;
}
export function detect(target: Element): Candidate[] {
    if (!eligible(target))
        return [];
    const result: Candidate[] = [];
    let child: Element | null = target;
    for (let depth = 0; child?.parentElement && depth < LIMITS.ancestors; depth++, child = child.parentElement) {
        const root: Element = child.parentElement;
        if (root === document.body || root === document.documentElement || root.matches('thead,tfoot,table'))
            continue;
        if (root.children.length > LIMITS.siblings)
            continue; // Never silently report a truncated count.
        const siblings = Array.from(root.children).filter(eligible);
        const sig = signature(child);
        const items = siblings.filter(el => similarity(sig, signature(el)) >= 0.66);
        if (items.length < 2 || !items.includes(child))
            continue;
        // Table scope must be tbody; heading/footer rows never become records.
        if (child.tagName === 'TR' && root.tagName !== 'TBODY')
            continue;
        const structural = items.reduce((sum, el) => sum + similarity(sig, signature(el)), 0) / items.length;
        const coverage = items.length / siblings.length;
        const repeat = Math.min(items.length / 5, 1);
        const score = 0.35 * structural + 0.25 * coverage + 0.20 + 0.10 * repeat + 0.10 - 0.30 * (1 - coverage);
        const commonTags = [...new Set(signature(items[0]!).slice(2))].filter(tag => items.every(el => signature(el).slice(2).includes(tag)));
        const selector = `:scope > ${child.tagName.toLowerCase()}${commonTags.map(tag => `:has(> ${tag.toLowerCase()})`).join('')}`;
        const resolved = Array.from(root.querySelectorAll(selector)).filter(eligible);
        if (resolved.length !== items.length || !resolved.every((el, i) => el === items[i]))
            continue;
        result.push({ root, items, score, confidence: score >= 0.9 ? 'high' : 'medium', selector, depth });
    }
    result.sort((a, b) => b.score - a.score || a.depth - b.depth);
    if (result[0] && result[1] && Math.abs(result[0].score - result[1].score) < 0.035)
        result[0].confidence = 'ambiguous';
    return result;
}
export function manual(target: Element): Candidate | null {
    if (!eligible(target) || !target.parentElement || target === document.body)
        return null;
    return { root: target.parentElement, items: [target], score: 0, confidence: 'manual', selector: ':manual-singleton', depth: 0 };
}
export function stableRecordId(el: Element, root: Element): string | null {
    const id = el.getAttribute('data-record-id');
    if (!id || !/^[a-zA-Z][\w-]{0,79}$/.test(id))
        return null;
    return Array.from(root.children).filter(e => e.getAttribute('data-record-id') === id).length === 1 ? id : null;
}
export function intact(candidate: Candidate): boolean {
    if (!candidate.root.isConnected || candidate.items.some(el => !el.isConnected || el.parentElement !== candidate.root || !eligible(el)))
        return false;
    if (candidate.confidence === 'manual')
        return candidate.items.length === 1;
    if (!candidate.items.length || candidate.root.children.length > LIMITS.siblings)
        return false;
    // The exact scoped selector already defines detection's accepted membership.
    // Re-anchoring on items[0] would apply a different, non-transitive similarity.
    const matches = Array.from(candidate.root.querySelectorAll(candidate.selector)).filter(eligible);
    return matches.length === candidate.items.length && matches.every((el, i) => el === candidate.items[i]);
}
