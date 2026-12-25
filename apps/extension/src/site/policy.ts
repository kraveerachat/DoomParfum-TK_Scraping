import { z } from 'zod';

z.config({ jitless: true }); // MV3 CSP forbids generated JavaScript validators.
export const PROFILE = 'OWNER_SITE';
export const DAY = 86_400_000;
export const MAX_DAYS = 90;
export const LIMITS = Object.freeze({ rows: 1000, fields: 16, fieldBytes: 4096, itemBytes: 8 * 1024 * 1024, duration: 30_000, heartbeat: 4500 });
export const uuid = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
export const bytes = (text: string) => new TextEncoder().encode(text).byteLength;

const id = z.string().regex(uuid);
const clock = z.number().int().nonnegative();
export const Actions = z.strictObject({ inspect: z.boolean(), extract: z.boolean(), store: z.boolean(), export: z.boolean() });
export type Action = keyof z.infer<typeof Actions>;
export const Basis = z.enum(['own-site', 'written-permission', 'terms-allow']);
const QueryKeys = z.array(z.string().regex(/^[\w.[\]-]{1,60}$/)).max(8);
const prefix = z.string().max(400).refine(path => {
    try { return path.startsWith('/') && !/[?#\\]/.test(path) && new URL(path, 'https://a.test').pathname === path && !path.startsWith('//'); }
    catch { return false; }
}, 'Enter a path that starts with /.');
const httpsAddress = z.string().max(1000).refine(raw => {
    const url = parse(raw);
    return url?.protocol === 'https:' && !url.username && !url.password;
}, 'Enter the https address of the terms or licence.');
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(day => Number.isFinite(Date.parse(day)) && new Date(day).toISOString().startsWith(day), 'Enter the date you read the terms.');

export const Approval = z.strictObject({
    schema: z.literal(1), id, siteId: id, revision: z.number().int().positive(),
    origin: z.string().max(300), pathPrefix: prefix, queryKeys: QueryKeys,
    termsUrl: httpsAddress, termsReadOn: isoDate, basis: Basis, reference: z.string().max(400),
    actions: Actions, createdAt: clock, expiresAt: clock
}).refine(a => {
    const url = parse(a.origin);
    return !!url && url.origin === a.origin && !blockedReason(a.origin) && a.actions.inspect &&
        (a.basis !== 'written-permission' || !!a.reference.trim()) &&
        a.expiresAt > a.createdAt && a.expiresAt <= a.createdAt + MAX_DAYS * DAY;
}, 'Invalid approval.');
export type Approval = z.infer<typeof Approval>;
export const ApprovalForm = z.strictObject({
    url: z.string().max(4000), pathPrefix: prefix, typedHost: z.string().max(300), queryKeys: QueryKeys,
    termsUrl: httpsAddress, termsReadOn: isoDate, basis: Basis, reference: z.string().max(400),
    actions: Actions, days: z.number().int().min(1).max(MAX_DAYS)
});
export type ApprovalForm = z.infer<typeof ApprovalForm>;
export type Revocations = Record<string, number>;

function parse(raw: string): URL | undefined {
    try { return new URL(raw); }
    catch { return undefined; }
}
/** Why this address can never be approved or read, or '' when an approval is possible. */
export function blockedReason(raw: string): string {
    const url = parse(raw);
    if (!url) return 'This page has no web address that can be approved.';
    const host = url.hostname.toLowerCase();
    if (host.includes('fragrantica')) return 'Fragrantica is blocked. Its owner must give written permission first.';
    if (url.protocol !== 'https:') return 'Only secure https pages can be approved.';
    if (url.username || url.password) return 'Addresses that contain a user name or password are blocked.';
    if (host.startsWith('[') || /^\d+(\.\d+){3}$/.test(host)) return 'Numeric network addresses are blocked.';
    if (!host.includes('.') || host.endsWith('.') || /\.(local|internal|localhost|lan|corp|home|intranet|private|home\.arpa)$/.test(host)) return 'Local and private network names are blocked.';
    if (host === 'chromewebstore.google.com' || (host === 'chrome.google.com' && url.pathname.startsWith('/webstore'))) return 'Extension stores are blocked.';
    return '';
}
export function covers(approval: Pick<Approval, 'origin' | 'pathPrefix'>, raw: string): boolean {
    const url = parse(raw);
    if (!url || blockedReason(raw) || url.origin !== approval.origin || /%(2f|5c)/i.test(url.pathname)) return false;
    const base = approval.pathPrefix.replace(/\/+$/, '');
    return url.pathname === base || url.pathname.startsWith(base + '/');
}
/** The page address that may be saved: approved query keys only, no fragment. */
export function pageAddress(approval: Pick<Approval, 'queryKeys'>, raw: string): string {
    const url = new URL(raw);
    const kept = [...url.searchParams].filter(([key]) => approval.queryKeys.includes(key));
    url.search = new URLSearchParams(kept).toString();
    url.hash = '';
    return url.href;
}
type Stored = Partial<Approval> | null;
const stored = (records: unknown[], origin: string) => records.filter(record => (record as Stored)?.origin === origin);
const revisionOf = (record: unknown) => { const { revision } = (record ?? {}) as Partial<Approval>; return Number.isSafeInteger(revision) ? revision! : 0; };
const lastRevision = (records: unknown[]) => records.reduce<number>((top, record) => Math.max(top, revisionOf(record)), 0);
/** One approval per origin: the newest record replaces every earlier one, whatever its state. A damaged newest record denies. */
export function newest(records: unknown[], origin: string): Approval | undefined {
    const own = stored(records, origin), last = Approval.safeParse(own.at(-1));
    return last.success && last.data.revision === lastRevision(own) ? last.data : undefined;
}

export function live(approval: Approval, revoked: Revocations, now: number): boolean {
    return Number.isFinite(now) && !Object.hasOwn(revoked, approval.id) && approval.createdAt <= now && now < approval.expiresAt;
}
export function currentApproval(records: unknown[], revoked: Revocations, raw: string, now = Date.now()): Approval | undefined {
    const approval = newest(records, parse(raw)?.origin ?? '');
    return approval && covers(approval, raw) && live(approval, revoked, now) ? approval : undefined;
}
export const permitted = (approval: Approval, action: Action) => approval.actions[action];

export function createApproval(input: unknown, existing: unknown[], now = Date.now()): Approval {
    const form = ApprovalForm.parse(input);
    const reason = blockedReason(form.url);
    if (reason) throw Error(reason);
    const url = new URL(form.url);
    if (form.typedHost.trim().toLowerCase() !== url.hostname) throw Error(`Type the site name exactly: ${url.hostname}`);
    if (!covers({ origin: url.origin, pathPrefix: form.pathPrefix }, form.url)) throw Error('The approved path must contain the page you opened.');
    if (Date.parse(form.termsReadOn) > now + DAY) throw Error('The date you read the terms cannot be in the future.');
    if (form.basis === 'written-permission' && !form.reference.trim()) throw Error('Describe the written permission.');
    const own = stored(existing, url.origin), siteId = own.map(record => (record as Stored)?.siteId).filter(value => typeof value === 'string' && uuid.test(value)).at(-1);
    return Approval.parse({
        schema: 1, id: crypto.randomUUID(), siteId: siteId ?? crypto.randomUUID(), revision: lastRevision(own) + 1,
        origin: url.origin, pathPrefix: form.pathPrefix, queryKeys: form.queryKeys, termsUrl: form.termsUrl, termsReadOn: form.termsReadOn,
        basis: form.basis, reference: form.reference.trim(), actions: form.actions, createdAt: now, expiresAt: now + form.days * DAY
    });
}
