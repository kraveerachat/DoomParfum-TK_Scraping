export const FIXTURE_ORIGIN = 'http://127.0.0.1:4173';
export const FIXTURE_PATHS = ['catalogue', 'table', 'single', 'nested', 'mutation', 'navigation', 'alternate', 'large', 'stress'].map(name => `/fixtures/${name}`);
export const FIXTURE_GRANT = Object.freeze({
    id: 'owned-fixtures-v1', status: 'approved', expiresAt: '2027-11-25T00:00:00Z',
    origin: FIXTURE_ORIGIN, paths: FIXTURE_PATHS, action: 'inspect-structure'
});
export type Grant = typeof FIXTURE_GRANT;
export function authorize(raw: string, grant: Grant = FIXTURE_GRANT, now = Date.now()): {
    allowed: boolean;
    reason: string;
} {
    if (grant.status !== 'approved' || now >= Date.parse(grant.expiresAt) || !Number.isFinite(Date.parse(grant.expiresAt)))
        return { allowed: false, reason: 'Source grant revoked or expired.' };
    try {
        const url = new URL(raw);
        const allowed = url.origin === grant.origin && grant.paths.includes(url.pathname) && !url.username && !url.password && !url.search && !url.hash;
        return { allowed, reason: allowed ? 'Owned synthetic fixture · inspect only' : 'Source denied. Open a named owned fixture; external pages are not authorized.' };
    }
    catch {
        return { allowed: false, reason: 'Unsupported page. Open an owned HTTP fixture.' };
    }
}
