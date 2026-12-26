import decision from './owner-decision.json' with { type: 'json' };

export const PROFILE = 'SYNTHETIC_DEVELOPMENT';
export const OWNER_DECISION_SHA256 = '82fef91ac5ea5f4920a87d817fb437c9325c7ec7107e1e29569645822d07ca0e';
export const SCOPE_REVISION = 1;
export const ORIGIN = 'http://127.0.0.1:4173';
export const PATHS = Object.freeze(['/fixtures/catalogue', '/fixtures/table', '/fixtures/single',
    '/fixtures/nested', '/fixtures/mutation', '/fixtures/navigation', '/fixtures/alternate', '/fixtures/large', '/fixtures/stress']);
export const LIMITS = Object.freeze({ rows: 1000, fields: 16, fieldBytes: 4096, duration: 30_000, startsPerMinute: 12,
    itemBytes: 8 * 1024 * 1024, profileBytes: 32 * 1024 * 1024, retention: 86_400_000, heartbeat: 3000 });
export const EXPIRES = Date.parse(decision.expiresAt);
export const uuid = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
export const bytes = (s: string) => new TextEncoder().encode(s).byteLength;
export type Session = {
    profile: typeof PROFILE;
    scopeRevision: typeof SCOPE_REVISION;
    ownerDecisionSha256: typeof OWNER_DECISION_SHA256;
    sessionId: string;
    serverPid: number;
    verifiedAt: number;
    revoked: false;
};

export function approvedTime(now: number) {
    const merged = Date.parse(decision.mergedAt), received = Date.parse(decision.receivedAt);
    const start = Date.parse(decision.notBefore);
    return Number.isFinite(now) && merged < received && received < start && start <= now && now < EXPIRES &&
        EXPIRES - start <= 30 * LIMITS.retention && EXPIRES <= Date.parse('2027-11-25T00:00:00Z');
}
export function fixturePath(url: string): string | undefined {
    return PATHS.find(path => url === ORIGIN + path);
}
export function validSession(input: unknown, now = Date.now()): input is Session {
    if (!input || typeof input !== 'object' || Object.keys(input).length !== 7) return false;
    const s = input as Session;
    return approvedTime(now) && s.profile === PROFILE && s.scopeRevision === SCOPE_REVISION &&
        s.ownerDecisionSha256 === OWNER_DECISION_SHA256 && s.revoked === false &&
        typeof s.sessionId === 'string' && uuid.test(s.sessionId) &&
        Number.isSafeInteger(s.serverPid) && s.serverPid > 0 && Number.isFinite(s.verifiedAt) &&
        s.verifiedAt <= now && now - s.verifiedAt < LIMITS.heartbeat;
}
export async function readSession(): Promise<Session> {
    if (!approvedTime(Date.now())) throw Error('Development scope is outside the Owner-approved UTC window.');
    const response = await fetch(chrome.runtime.getURL('development-session.json'), { cache: 'no-store', redirect: 'error' });
    if (!response.ok) throw Error('Start a verified development runner.');
    const raw = await response.text();
    if (bytes(raw) > 2048) throw Error('Invalid development runner state.');
    const session: unknown = JSON.parse(raw);
    if (!validSession(session)) throw Error('Development runner unavailable, expired or revoked.');
    return session;
}
