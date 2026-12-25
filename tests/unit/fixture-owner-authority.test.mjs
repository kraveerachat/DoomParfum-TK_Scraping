import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { FIXTURE_ISSUED_CANDIDATE_SHA256, FIXTURE_RIGHTS_EVIDENCE_SHA256, FIXTURE_OWNER_RECEIPT_FILE,
    fixtureBuildManifestSha256, fixtureOwnerSigningBytes, isCurrentFixtureInspection, makeFixtureAuthorityReader,
    verifyFixtureOwnerApproval, verifyIssuedCandidateIntegrity } from '../../packages/source-policy/src/fixture-owner-authority.ts';

const now = Date.parse('2026-12-06T00:00:00Z');
const expiry = Date.parse('2027-11-25T00:00:00Z');
const fixture = 'http://127.0.0.1:4173/fixtures/catalogue';
const config = await readFile(new URL('../../packages/source-policy/src/fixture-grant-v2-issued-candidate.json', import.meta.url));
const build = 'b'.repeat(64);
const payload = {
    schema: 'tks.fixture-owner-decision.v1',
    decision: 'approve-fixture-rights',
    reviewedImplementationSha: 'a'.repeat(40),
    configurationSha256: FIXTURE_ISSUED_CANDIDATE_SHA256,
    buildManifestSha256: build,
    rightsEvidenceSha256: FIXTURE_RIGHTS_EVIDENCE_SHA256,
    ownerRightsDecisionSha256: 'c'.repeat(64)
};
const keyOptions = { name: 'ECDSA', namedCurve: 'P-256' };
const signatureOptions = { name: 'ECDSA', hash: 'SHA-256' };

async function authority() {
    // Synthetic keys exist in memory for this test and have no release authority.
    const { publicKey, privateKey } = await crypto.subtle.generateKey(keyOptions, true, ['sign', 'verify']);
    const ownerPublicKeySpki = Buffer.from(await crypto.subtle.exportKey('spki', publicKey)).toString('base64url');
    return {
        trust: { ownerPublicKeySpki, reviewedImplementationSha: payload.reviewedImplementationSha },
        sign: async proof => ({
            payload: proof,
            signature: Buffer.from(await crypto.subtle.sign(signatureOptions, privateKey, fixtureOwnerSigningBytes(proof))).toString('base64url')
        })
    };
}

test('AUTH-04 packaged candidate and source-rights evidence match their exact pinned bytes', async () => {
    assert.equal(await verifyIssuedCandidateIntegrity(config), true);
    assert.equal(await verifyIssuedCandidateIntegrity(), true);
    for (const modified of [
        Buffer.concat([config, Buffer.from(' ')]),
        Buffer.from(config.toString().replace('"grantRevision":2', '"grantRevision":3')),
        Buffer.from(config.toString().replace('/fixtures/catalogue', '/fixtures/unregistered'))
    ]) assert.equal(await verifyIssuedCandidateIntegrity(modified), false);
    const registry = await readFile(new URL('../../Structure%20DB%20Obsidian/03_Data/Source_Registry.md', import.meta.url), 'utf8');
    // TKS-PLAN-007 appended a section after this pin. The pinned evidence is every byte before it, with the LF endings stored in Git.
    const pinned = Buffer.from(registry.replaceAll('\r\n', '\n').split('\n## PLAN-007 ')[0]);
    assert.equal(Buffer.from(await crypto.subtle.digest('SHA-256', pinned)).toString('hex'), FIXTURE_RIGHTS_EVIDENCE_SHA256);
});

test('AUTH-04/10 only the pinned signing key can verify the exact reviewed context', async () => {
    const { trust, sign } = await authority();
    const receipt = await sign(payload);
    const verified = await verifyFixtureOwnerApproval(receipt, trust, build, config, now);
    assert.ok(verified);
    assert.equal(isCurrentFixtureInspection(verified, fixture, now), true);
    assert.equal(isCurrentFixtureInspection(verified, fixture + '?x=1', now), false);
    assert.equal(isCurrentFixtureInspection(verified, fixture, expiry), false);
    assert.equal(isCurrentFixtureInspection({ ...verified, stamp: 'owned-fixtures-v2:3:2:' + 'f'.repeat(64) }, fixture, now), false);
    assert.equal(isCurrentFixtureInspection({ ...verified, expiresAt: null }, fixture, now), false);
    assert.equal(isCurrentFixtureInspection(null, fixture, now), false);
    const other = await authority();
    const wrongSigner = await other.sign(payload);
    for (const input of [null, {}, wrongSigner, { ...receipt, signature: 'invalid' }, { ...receipt, key: other.trust.ownerPublicKeySpki },
        { ...receipt, payload: { ...payload, ownerRightsDecisionSha256: 'd'.repeat(64) } }]) {
        assert.equal(await verifyFixtureOwnerApproval(input, trust, build, config, now), null);
    }
    const secondApproval = await sign({ ...payload, ownerRightsDecisionSha256: 'd'.repeat(64) });
    assert.notEqual((await verifyFixtureOwnerApproval(secondApproval, trust, build, config, now))?.stamp, verified.stamp);
});

test('AUTH-03/04 approval with a valid test signature still requires correct bindings and an active UTC window', async () => {
    const { trust, sign } = await authority();
    const receipt = await sign(payload);
    for (const patch of [{ reviewedImplementationSha: 'd'.repeat(40) }, { configurationSha256: 'd'.repeat(64) },
        { buildManifestSha256: 'd'.repeat(64) }, { rightsEvidenceSha256: 'd'.repeat(64) },
        { decision: 'revoke-fixture-rights' }, { ownerRightsDecisionSha256: null }, { scope: '/fixtures/unregistered' }]) {
        assert.equal(await verifyFixtureOwnerApproval(await sign({ ...payload, ...patch }), trust, build, config, now), null);
    }
    assert.equal(await verifyFixtureOwnerApproval(receipt, trust, 'e'.repeat(64), config, now), null);
    assert.equal(await verifyFixtureOwnerApproval(receipt, trust, build, Buffer.concat([config, Buffer.from(' ')]), now), null);
    for (const invalidTime of [now - 1, expiry, NaN])
        assert.equal(await verifyFixtureOwnerApproval(receipt, trust, build, config, invalidTime), null);
});

test('AUTH-04 build binding covers the seven deployed artifacts and excludes the detached receipt', async () => {
    const readNames = [];
    const read = async name => { readNames.push(name); return new TextEncoder().encode(name); };
    const original = await fixtureBuildManifestSha256(read);
    assert.deepEqual(readNames, ['THIRD_PARTY_NOTICES.txt', 'background.js', 'content.js', 'manifest.json',
        'sidepanel.css', 'sidepanel.html', 'sidepanel.js']);
    assert.equal(readNames.includes(FIXTURE_OWNER_RECEIPT_FILE), false);
    assert.notEqual(await fixtureBuildManifestSha256(async name => new TextEncoder().encode(name === 'background.js' ? 'changed' : name)), original);
});

test('AUTH-10 unprovisioned production reader stays v1 inspection-only and reads no approval input', async () => {
    const read = makeFixtureAuthorityReader(async () => assert.fail('unprovisioned reader must never read a receipt'));
    assert.deepEqual(await read(), { mode: 'V1_INSPECT' });
});
