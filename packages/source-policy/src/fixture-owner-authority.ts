import candidate from './fixture-grant-v2-issued-candidate.json' with { type: 'json' };
import { FIXTURE_GRANT, FIXTURE_ORIGIN, FIXTURE_PATHS, isOwnedFixtureUrl } from './index.ts';
import { isCurrentFixtureWindow } from './protected-fixture.ts';

export const FIXTURE_ISSUED_CANDIDATE_SHA256 = '543b5f6c3507b49b072ecd7ac7fbe3cefccb7e127a10e40f63ed38e1bf96873e';
export const FIXTURE_RIGHTS_EVIDENCE_SHA256 = '5c0a2aafabe6425ddea814e4135609c57ba9210bc831e4b2a096f06e209e115e';
const encoder = new TextEncoder();
const candidateText = `${JSON.stringify(candidate)}\n`;
const proofFields = ['schema', 'decision', 'reviewedImplementationSha', 'configurationSha256', 'buildManifestSha256', 'rightsEvidenceSha256', 'ownerRightsDecisionSha256'] as const;
const buildAssets = ['THIRD_PARTY_NOTICES.txt', 'background.js', 'content.js', 'manifest.json', 'sidepanel.css', 'sidepanel.html', 'sidepanel.js'] as const;
export const FIXTURE_OWNER_RECEIPT_FILE = 'fixture-v2-owner-approval.json';

export type FixtureReleasePins = Readonly<{ ownerPublicKeySpki: string; reviewedImplementationSha: string }>;
// Provision only in an independently reviewed Owner-controlled deployment. No
// user setting, detached receipt, environment variable or agent input sets pins.
const releasePins: FixtureReleasePins | null = null;

export type OwnerApprovalPayload = Readonly<{
    schema: 'tks.fixture-owner-decision.v1';
    decision: 'approve-fixture-rights';
    reviewedImplementationSha: string;
    configurationSha256: string;
    buildManifestSha256: string;
    rightsEvidenceSha256: string;
    ownerRightsDecisionSha256: string;
}>;
export type FixtureV2Inspection = Readonly<{ stamp: string; notBefore: string; expiresAt: string }>;
type ReadAsset = (file: string) => Promise<Uint8Array<ArrayBuffer>>;
type CandidateBytes = Uint8Array<ArrayBuffer>;

const sha256Pattern = /^[0-9a-f]{64}$/;
const sha1Pattern = /^[0-9a-f]{40}$/;
const record = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value);

async function sha256(bytes: Uint8Array): Promise<string> {
    return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', Uint8Array.from(bytes))), b => b.toString(16).padStart(2, '0')).join('');
}

export async function verifyIssuedCandidateIntegrity(bytes = encoder.encode(candidateText)): Promise<boolean> {
    try {
        return await sha256(bytes) === FIXTURE_ISSUED_CANDIDATE_SHA256 && candidate.state === 'CANDIDATE' && candidate.approval === null &&
            candidate.sourceId === FIXTURE_GRANT.id && candidate.grantId === 'owned-fixtures-v2' && candidate.grantRevision === 2 && candidate.policyVersion === 2 &&
            candidate.origin === FIXTURE_ORIGIN && candidate.paths.length === FIXTURE_PATHS.length && candidate.paths.every((path, i) => path === FIXTURE_PATHS[i]);
    } catch {
        return false;
    }
}

function decodeBase64url(value: string): Uint8Array<ArrayBuffer> | null {
    if (!/^[A-Za-z0-9_-]+$/.test(value) || value.length > 512) return null;
    try {
        const raw = atob(value.replaceAll('-', '+').replaceAll('_', '/'));
        const canonical = btoa(raw).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
        return value === canonical ? Uint8Array.from(raw, char => char.charCodeAt(0)) : null;
    } catch {
        return null;
    }
}

// Fixed domain and field order are part of the offline signing protocol. Scope,
// rights limits, capabilities and UTC window are bound by the configuration hash.
export function fixtureOwnerSigningBytes(payload: OwnerApprovalPayload): Uint8Array<ArrayBuffer> {
    return encoder.encode(`TKS protected fixture Owner approval v1\n${JSON.stringify(proofFields.map(field => payload[field]))}\n`);
}

// Pure verification for the reviewed deployment boundary. Providing inputs to
// this predicate cannot stage a deployment, change pins or authorize a command.
export async function verifyFixtureOwnerApproval(input: unknown, trust: FixtureReleasePins, actualBuildManifestSha256: string,
    bytes: CandidateBytes, now: number): Promise<FixtureV2Inspection | null> {
    try {
        if (!record(input) || Object.keys(input).length !== 2 || !record(input.payload) || typeof input.signature !== 'string' ||
            Object.keys(input.payload).length !== proofFields.length || !proofFields.every(field => Object.hasOwn(input.payload as object, field)) ||
            !sha1Pattern.test(trust.reviewedImplementationSha) || !sha256Pattern.test(actualBuildManifestSha256) ||
            !await verifyIssuedCandidateIntegrity(bytes)) return null;
        const p = input.payload;
        if (p.schema !== 'tks.fixture-owner-decision.v1' || p.decision !== 'approve-fixture-rights' ||
            p.reviewedImplementationSha !== trust.reviewedImplementationSha || p.configurationSha256 !== FIXTURE_ISSUED_CANDIDATE_SHA256 ||
            p.buildManifestSha256 !== actualBuildManifestSha256 || p.rightsEvidenceSha256 !== FIXTURE_RIGHTS_EVIDENCE_SHA256 ||
            typeof p.ownerRightsDecisionSha256 !== 'string' || !sha256Pattern.test(p.ownerRightsDecisionSha256)) return null;
        const window = { notBefore: candidate.notBefore, expiresAt: candidate.expiresAt, revoked: false };
        if (!isCurrentFixtureWindow(window, now)) return null;
        const spki = decodeBase64url(trust.ownerPublicKeySpki), signature = decodeBase64url(input.signature);
        if (!spki || signature?.length !== 64) return null;
        const bytesToVerify = fixtureOwnerSigningBytes(p as OwnerApprovalPayload);
        const key = await crypto.subtle.importKey('spki', spki, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
        if (!await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, key, signature, bytesToVerify)) return null;
        return { stamp: `owned-fixtures-v2:2:2:${await sha256(bytesToVerify)}`, notBefore: window.notBefore, expiresAt: window.expiresAt };
    } catch {
        return null;
    }
}

// The receipt is outside this manifest. It can bind these seven exact deployed
// outputs without any build or approval hash referring to itself.
export async function fixtureBuildManifestSha256(read: ReadAsset): Promise<string> {
    const entries = await Promise.all(buildAssets.map(async file => [file, await sha256(await read(file))]));
    return sha256(encoder.encode(`${JSON.stringify(entries)}\n`));
}

export type BrokerFixtureAuthority = { mode: 'V1_INSPECT' } | { mode: 'V2_INSPECT'; grant: FixtureV2Inspection } | { mode: 'DENIED' };

export function makeFixtureAuthorityReader(read: ReadAsset): () => Promise<BrokerFixtureAuthority> {
    const trust = releasePins;
    let build: Promise<string> | undefined;
    return async () => {
        if (!trust) return { mode: 'V1_INSPECT' };
        try {
            // Pinning assumes the reviewed extension is installed read-only in
            // the Owner-controlled browser. The receipt is reread every time.
            const manifest = await (build ??= fixtureBuildManifestSha256(read));
            const raw = await read(FIXTURE_OWNER_RECEIPT_FILE);
            if (raw.byteLength > 4096) return { mode: 'DENIED' };
            const grant = await verifyFixtureOwnerApproval(JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(raw)), trust,
                manifest, encoder.encode(candidateText), Date.now());
            return grant && isCurrentFixtureWindow({ ...grant, revoked: false }, Date.now()) ? { mode: 'V2_INSPECT', grant } : { mode: 'DENIED' };
        } catch {
            // Missing, withdrawn, revoked or malformed receipt never falls back
            // to v1 in an Owner-provisioned deployment.
            return { mode: 'DENIED' };
        }
    };
}

export function isCurrentFixtureInspection(grant: unknown, url: string, now = Date.now()): grant is FixtureV2Inspection {
    return record(grant) && Object.keys(grant).length === 3 && typeof grant.stamp === 'string' &&
        isOwnedFixtureUrl(url) && /^owned-fixtures-v2:2:2:[0-9a-f]{64}$/.test(grant.stamp) &&
        grant.notBefore === candidate.notBefore && grant.expiresAt === candidate.expiresAt &&
        isCurrentFixtureWindow({ notBefore: candidate.notBefore, expiresAt: candidate.expiresAt, revoked: false }, now);
}
