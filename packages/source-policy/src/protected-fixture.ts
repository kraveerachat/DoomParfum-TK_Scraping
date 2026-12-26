import candidate from './fixture-grant-v2.json' with { type: 'json' };
import { authorize, FIXTURE_GRANT, FIXTURE_V1_IDENTITY, isOwnedFixtureUrl } from './index.ts';

export const FIXTURE_V2_CONFIG_SHA256 = '9f0864dc8287dcf44cc07196cdabdb161a70afe62036a56c296be7691bd0197a';
const serializedCandidate = `${JSON.stringify(candidate)}\n`;
Object.freeze(candidate.paths);
Object.freeze(candidate.requestedCapabilities);
export const FIXTURE_V2_CANDIDATE = Object.freeze(candidate);

export type FixtureCapability = 'inspect-structure' | 'extract-fields' | 'store-records' | 'export-records';
export type FixtureOperation = 'inspect' | 'extract' | 'store' | 'export-fresh' | 'export-stored';
const operationCapabilities: Readonly<Record<FixtureOperation, readonly FixtureCapability[]>> = {
    inspect: ['inspect-structure'],
    extract: ['inspect-structure', 'extract-fields'],
    store: ['store-records'],
    'export-fresh': ['extract-fields', 'export-records'],
    'export-stored': ['export-records']
};

// This is a rights matrix, not authorization to perform an operation. Later
// callers must also validate the current recipe, provenance and operation limits.
export function hasOperationCapabilities(operation: FixtureOperation, capabilities: readonly FixtureCapability[]): boolean {
    return Object.hasOwn(operationCapabilities, operation) &&
        operationCapabilities[operation].every(capability => capabilities.includes(capability));
}

export type FixtureContext = Readonly<{
    sourceId: string;
    grantId: string;
    grantRevision: number;
    policyVersion: number;
    configSha256: string | null;
    url: string;
    tabId: number;
    documentId: string;
    sessionId: string;
    generation: number;
    candidateRevision: number;
}>;
// The trusted broker must construct this from current browser/extension state,
// never deserialize it from page, recipe, panel command or agent input.
export type LiveFixtureContext = Readonly<{ binding: FixtureContext; active: boolean; revoked: boolean }>;
type Validity = Readonly<{ notBefore: string | null; expiresAt: string | null; revoked: boolean }>;

export function isCurrentFixtureWindow(window: Validity, now: number): boolean {
    if (window.revoked !== false || !Number.isFinite(now) || !window.notBefore || !window.expiresAt) return false;
    const start = Date.parse(window.notBefore), end = Date.parse(window.expiresAt);
    if (!Number.isFinite(start) || !Number.isFinite(end) || end > Date.parse(FIXTURE_GRANT.expiresAt)) return false;
    const utc = (time: number) => new Date(time).toISOString().replace('.000Z', 'Z');
    return window.notBefore === utc(start) && window.expiresAt === utc(end) && start <= now && now < end;
}

export async function verifyProtectedFixtureV2Integrity(bytes = new TextEncoder().encode(serializedCandidate)): Promise<boolean> {
    try {
        const digest = await crypto.subtle.digest('SHA-256', Uint8Array.from(bytes));
        return Array.from(new Uint8Array(digest), value => value.toString(16).padStart(2, '0')).join('') === FIXTURE_V2_CONFIG_SHA256;
    } catch {
        return false;
    }
}

const bindingFields = ['sourceId', 'grantId', 'grantRevision', 'policyVersion', 'configSha256', 'url', 'tabId', 'documentId', 'sessionId', 'generation', 'candidateRevision'] as const;
const safeIndex = (value: number) => Number.isSafeInteger(value) && value >= 0;

export type FixtureDecision = 'INSPECT_ONLY' | 'INVALID_CONTEXT' | 'SOURCE_DENIED' | 'GRANT_MISMATCH' | 'CAPABILITY_DENIED' | 'V2_UNAPPROVED';

export function evaluateFixtureOperation(operation: FixtureOperation, requested: FixtureContext | null, live: LiveFixtureContext | null, now = Date.now()): FixtureDecision {
    if (!requested || live?.active !== true || live.revoked !== false || !live.binding || !Number.isFinite(now) ||
        typeof requested.documentId !== 'string' || !requested.documentId || typeof requested.sessionId !== 'string' || !requested.sessionId ||
        ![requested.tabId, requested.generation, requested.candidateRevision].every(safeIndex) ||
        bindingFields.some(field => requested[field] !== live.binding[field])) return 'INVALID_CONTEXT';
    if (!isOwnedFixtureUrl(requested.url)) return 'SOURCE_DENIED';

    if (requested.grantId === FIXTURE_V2_CANDIDATE.grantId) {
        if (requested.sourceId !== FIXTURE_V2_CANDIDATE.sourceId || requested.grantRevision !== FIXTURE_V2_CANDIDATE.grantRevision ||
            requested.policyVersion !== FIXTURE_V2_CANDIDATE.policyVersion || requested.configSha256 !== FIXTURE_V2_CONFIG_SHA256) return 'GRANT_MISMATCH';
        // S1 intentionally has no v2 issuance or activation path. An edited
        // config, matching context or passing review cannot itself enable v2.
        return 'V2_UNAPPROVED';
    }
    const expected = FIXTURE_V1_IDENTITY;
    if (requested.sourceId !== expected.sourceId || requested.grantId !== expected.grantId || requested.grantRevision !== expected.grantRevision ||
        requested.policyVersion !== expected.policyVersion || requested.configSha256 !== null) return 'GRANT_MISMATCH';
    if (!authorize(requested.url, FIXTURE_GRANT, now).allowed) return 'SOURCE_DENIED';
    return hasOperationCapabilities(operation, ['inspect-structure']) ? 'INSPECT_ONLY' : 'CAPABILITY_DENIED';
}
