import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { authorize, FIXTURE_GRANT, FIXTURE_ORIGIN, FIXTURE_PATHS, FIXTURE_V1_IDENTITY } from '../../packages/source-policy/src/index.ts';
import { evaluateFixtureOperation, FIXTURE_V2_CANDIDATE, FIXTURE_V2_CONFIG_SHA256, hasOperationCapabilities,
    isCurrentFixtureWindow, verifyProtectedFixtureV2Integrity } from '../../packages/source-policy/src/protected-fixture.ts';

const now = Date.parse('2026-12-06T00:00:00Z');
const v1 = { ...FIXTURE_V1_IDENTITY, configSha256: null, url: `${FIXTURE_ORIGIN}/fixtures/catalogue`, tabId: 1,
    documentId: 'doc-a', sessionId: 'session-a', generation: 1, candidateRevision: 2 };
const v2 = { ...v1, policyVersion: 2, grantId: 'owned-fixtures-v2', grantRevision: 2, configSha256: FIXTURE_V2_CONFIG_SHA256 };
const live = binding => ({ active: true, revoked: false, binding });

test('AUTH-04 protected packaged configuration pins exact bytes, scope and the pending state', async () => {
    const bytes = await readFile(new URL('../../packages/source-policy/src/fixture-grant-v2.json', import.meta.url));
    assert.equal(await verifyProtectedFixtureV2Integrity(bytes), true);
    assert.equal(await verifyProtectedFixtureV2Integrity(), true);
    assert.equal(await verifyProtectedFixtureV2Integrity(Buffer.concat([bytes, Buffer.from(' ')])), false);
    assert.equal(FIXTURE_V2_CANDIDATE.origin, FIXTURE_ORIGIN);
    assert.deepEqual(FIXTURE_V2_CANDIDATE.paths, FIXTURE_PATHS);
    assert.equal(FIXTURE_V2_CANDIDATE.status, 'PROPOSED');
    assert.equal(FIXTURE_V2_CANDIDATE.approval, null);
    assert.equal(FIXTURE_V2_CANDIDATE.notBefore, null);
    assert.equal(FIXTURE_V2_CANDIDATE.expiresAt, null);
    assert.equal(FIXTURE_V2_CANDIDATE.expiresNoLaterThan, FIXTURE_GRANT.expiresAt);
    assert.throws(() => FIXTURE_V2_CANDIDATE.paths.push('/fixtures/unregistered'), TypeError);
    assert.equal(authorize(v1.url, { ...FIXTURE_GRANT }, now).allowed, false);
});

test('AUTH-01 exact v1 context permits only inspection; matched proposed v2 cannot authorize any operation', () => {
    assert.equal(evaluateFixtureOperation('inspect', v1, live(v1), now), 'INSPECT_ONLY');
    for (const operation of ['extract', 'store', 'export-fresh', 'export-stored'])
        assert.equal(evaluateFixtureOperation(operation, v1, live(v1), now), 'CAPABILITY_DENIED');
    for (const operation of ['inspect', 'extract', 'store', 'export-fresh', 'export-stored'])
        assert.equal(evaluateFixtureOperation(operation, v2, live(v2), now), 'V2_UNAPPROVED');
});

test('AUTH-01 operation rights do not imply other capabilities', () => {
    assert.equal(hasOperationCapabilities('extract', ['extract-fields']), false);
    assert.equal(hasOperationCapabilities('extract', ['inspect-structure', 'extract-fields']), true);
    assert.equal(hasOperationCapabilities('store', ['inspect-structure', 'extract-fields']), false);
    assert.equal(hasOperationCapabilities('export-fresh', ['export-records']), false);
    assert.equal(hasOperationCapabilities('export-stored', ['export-records']), true);
    assert.equal(hasOperationCapabilities('navigate', FIXTURE_V2_CANDIDATE.requestedCapabilities), false);
});

test('AUTH-03 validity requires canonical UTC bounds and denies expiry, revocation and invalid clocks', () => {
    const window = { notBefore: '2026-12-06T00:00:00Z', expiresAt: '2026-12-07T00:00:00Z', revoked: false };
    assert.equal(isCurrentFixtureWindow(window, now), true);
    assert.equal(isCurrentFixtureWindow(window, now - 1), false);
    assert.equal(isCurrentFixtureWindow(window, Date.parse(window.expiresAt)), false);
    for (const patch of [{ revoked: true }, { notBefore: null }, { expiresAt: null }, { notBefore: '2026-02-30T00:00:00Z' }, { expiresAt: '2028-01-01T00:00:00Z' }])
        assert.equal(isCurrentFixtureWindow({ ...window, ...patch }, now), false);
    assert.equal(isCurrentFixtureWindow(window, NaN), false);
    assert.equal(evaluateFixtureOperation('inspect', v1, live(v1), Date.parse(FIXTURE_GRANT.expiresAt)), 'SOURCE_DENIED');
});

test('AUTH-03/05 context checks deny missing or changed binding and off-scope URLs', () => {
    for (const patch of [{ tabId: 2 }, { documentId: 'doc-b' }, { sessionId: 'session-b' }, { generation: 3 }, { candidateRevision: 4 }, { grantRevision: 2 }])
        assert.equal(evaluateFixtureOperation('inspect', { ...v1, ...patch }, live(v1), now), 'INVALID_CONTEXT');
    assert.equal(evaluateFixtureOperation('inspect', v1, { ...live(v1), revoked: true }, now), 'INVALID_CONTEXT');
    assert.equal(evaluateFixtureOperation('inspect', v1, null, now), 'INVALID_CONTEXT');
    assert.equal(evaluateFixtureOperation('inspect', v1, { active: true, revoked: false }, now), 'INVALID_CONTEXT');
    assert.equal(evaluateFixtureOperation('inspect', v1, live({}), now), 'INVALID_CONTEXT');
    for (const url of ['https://example.invalid/', `${v1.url}?`, `${v1.url}#`, `${v1.url}/`, `${FIXTURE_ORIGIN}/fixtures/unregistered`]) {
        const offscope = { ...v1, url };
        assert.equal(evaluateFixtureOperation('inspect', offscope, live(offscope), now), 'SOURCE_DENIED');
    }
    const mismatch = { ...v2, configSha256: 'wrong-digest' };
    assert.equal(evaluateFixtureOperation('inspect', mismatch, live(mismatch), now), 'GRANT_MISMATCH');
});
