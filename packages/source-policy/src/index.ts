export const FIXTURE_ORIGIN = 'http://127.0.0.1:4173';
export const FIXTURE_PATHS = Object.freeze(['catalogue', 'table', 'single', 'nested', 'mutation', 'navigation', 'alternate', 'large', 'stress'].map(name => `/fixtures/${name}`));
export const FIXTURE_GRANT = Object.freeze({
    id: 'owned-fixtures-v1', status: 'approved', expiresAt: '2027-11-25T00:00:00Z',
    origin: FIXTURE_ORIGIN, paths: FIXTURE_PATHS, action: 'inspect-structure'
});
export type Grant = typeof FIXTURE_GRANT;
export const FIXTURE_V1_IDENTITY = Object.freeze({ sourceId: FIXTURE_GRANT.id, grantId: FIXTURE_GRANT.id, grantRevision: 1, policyVersion: 1 });
export const FIXTURE_V1_STAMP = 'owned-fixtures-v1:1:1';
export function isOwnedFixtureUrl(raw: string): boolean {
    return FIXTURE_PATHS.some(path => raw === `${FIXTURE_ORIGIN}${path}`);
}
export function authorize(raw: string, grant: Grant = FIXTURE_GRANT, now = Date.now()): {
    allowed: boolean;
    reason: string;
} {
    // Caller-supplied grants cannot replace or shadow the protected seed.
    if (grant !== FIXTURE_GRANT || !Number.isFinite(now) || now >= Date.parse(FIXTURE_GRANT.expiresAt))
        return { allowed: false, reason: 'Source grant revoked or expired.' };
    try {
        new URL(raw); // distinguish unsupported URLs from denied source scope
        const allowed = isOwnedFixtureUrl(raw);
        return { allowed, reason: allowed ? 'Owned synthetic fixture · inspect only' : 'Source denied. Open a named owned fixture; external pages are not authorized.' };
    }
    catch {
        return { allowed: false, reason: 'Unsupported page. Open an owned HTTP fixture.' };
    }
}
