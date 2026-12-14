import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash, randomUUID } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import { Dataset, Recipe, WorkspaceRequest } from '../../apps/extension/src/development/contracts.ts';
import { serializeDataset } from '../../apps/extension/src/development/export.ts';
import { normalize } from '../../apps/extension/src/development/fields.ts';
import { approvedTime, bytes, EXPIRES, fixturePath, LIMITS, ORIGIN, OWNER_DECISION_SHA256, PATHS, PROFILE,
    SCOPE_REVISION, validSession } from '../../apps/extension/src/development/scope.ts';
import { approvedResponses } from '../../scripts/synthetic-runner.mjs';

const activation = Date.parse('2026-12-14T11:00:00Z');
const session = { profile: PROFILE, scopeRevision: SCOPE_REVISION, ownerDecisionSha256: OWNER_DECISION_SHA256,
    sessionId: randomUUID(), serverPid: 123, verifiedAt: activation, revoked: false };
const sha = data => createHash('sha256').update(data).digest('hex');

test('AUTH-01/03/04 Synthetic development binds the exact approval and checks an exclusive UTC window', async () => {
    const decision = await readFile('apps/extension/src/development/owner-decision.json');
    assert.equal(sha(decision), OWNER_DECISION_SHA256);
    assert.equal(approvedTime(activation - 1), false);
    assert.equal(approvedTime(activation), true);
    assert.equal(approvedTime(EXPIRES - 1), true);
    assert.equal(approvedTime(EXPIRES), false);
    assert.equal(validSession(session, activation), true);
    assert.equal(validSession(session, activation + LIMITS.heartbeat), false);
    assert.equal(validSession(null, activation), false);
    for (const patch of [{ revoked: true }, { scopeRevision: 2 }, { ownerDecisionSha256: '0'.repeat(64) },
        { profile: 'PROTECTED_RELEASE' }, { verifiedAt: activation + 1 }, { serverPid: 0 }, { renewal: true }])
        assert.equal(validSession({ ...session, ...patch }, activation), false);
});
test('AUTH-02/05 Allow exact fixture paths and never authorize a resource path as a document', () => {
    assert.equal(PATHS.length, 9);
    assert.equal(approvedResponses().size, 11);
    for (const path of PATHS) assert.equal(fixturePath(ORIGIN + path), path);
    for (const url of [ORIGIN + '/fixture.css', ORIGIN + '/fixtures/catalogue?', ORIGIN + '/fixtures/catalogue#',
        ORIGIN + '/fixtures/catalogue/', 'http://localhost:4173/fixtures/catalogue', 'about:blank',
        'http://127.0.0.1:4174/fixtures/catalogue', 'http://user@127.0.0.1:4173/fixtures/catalogue',
        ORIGIN + '/fixtures/%63atalogue', ORIGIN + '/fixtures/private']) assert.equal(fixturePath(url), undefined);
});
test('AUTH-04 Production build excludes all development authority and both outputs have no host permissions', async () => {
    const protectedDir = 'apps/extension/dist';
    const dev = 'apps/extension/dist-development';
    for (const file of await readdir(protectedDir)) {
        const raw = await readFile(`${protectedDir}/${file}`, 'utf8');
        assert.doesNotMatch(raw, /SYNTHETIC_DEVELOPMENT|development-session\.json|tks-development-document|tks-development-fixture-datasets/);
    }
    const left = JSON.parse(await readFile(`${protectedDir}/manifest.json`));
    const right = JSON.parse(await readFile(`${dev}/manifest.json`));
    assert.notEqual(left.name, right.name);
    assert.equal(left.host_permissions, undefined);
    assert.equal(right.host_permissions, undefined);
    assert.deepEqual(right.permissions, left.permissions);
    const devFiles = await readdir(dev);
    assert.equal(devFiles.some(name => name === 'development-session.json'), false);
    assert.equal(devFiles.some(name => name === 'fixture-v2-owner-approval.json'), false);
});

function sample(labels, values) {
    const fields = labels.map((label, i) => ({ id: `f-${i}`, sourceId: `f-${i}`, label, included: true, required: false, type: 'text' }));
    return { schema: 1, id: randomUUID(), name: 'Synthetic Unicode sample', createdAt: activation,
        expiresAt: activation + LIMITS.retention, profile: PROFILE, scopeRevision: SCOPE_REVISION, ownerDecisionSha256: OWNER_DECISION_SHA256,
        modality: 'isolated-memory-integration', selection: { id: randomUUID(), sessionId: session.sessionId, tabId: 1, source: 'memory:repository-authored', documentId: 'a',
            generation: 1, candidateRevision: 2, count: 1 },
        recipe: { id: randomUUID(), revision: 1, fields },
        fieldEvidence: fields.map((f, index) => ({ id: f.id, label: f.label, path: `memory field ${index}`,
            type: f.type, available: 1, missing: 0, ambiguous: 0, cardinality: { min: 1, max: 1 } })),
        rows: [{ id: randomUUID(), sourceRecordId: null, cells: values.map(value => normalize(value, 'text', false)) }], status: 'complete' };
}

test('DATA-01 SEC-14/15 Thai, quotes, delimiters, embedded newline and formulas round trip in memory', () => {
    const data = Dataset.parse(sample(['Thai', 'Quote', '=header', 'Unicode'], ['สวัสดี,โลก', 'a"b\nnext', '=1+2', '雪 🌿']));
    const csv = serializeDataset(data, 'csv');
    assert.equal(csv, '"Thai","Quote","\'=header","Unicode"\r\n"สวัสดี,โลก","a""b\nnext","\'=1+2","雪 🌿"\r\n');
    assert.deepEqual(JSON.parse(serializeDataset(data, 'json')).rows, data.rows);
    assert.throws(() => serializeDataset(data, 'csv', [randomUUID()]), /changed/);
    const selected = [data.rows[0].id];
    assert.equal(serializeDataset(data, 'csv', selected), csv);
    const invalid = sample(['One', 'Two'], ['ok', 'other']);
    invalid.rows[0].cells.pop();
    assert.equal(Dataset.safeParse(invalid).success, false);
});
test('ALG-07/10, AUTH-04 Invalid fields and ambiguous column labels do not silently acquire provenance', () => {
    assert.deepEqual(normalize('  ภูเขา  ', 'text', false), { raw: '  ภูเขา  ', value: 'ภูเขา', state: 'ok' });
    assert.equal(normalize('', 'text', true).state, 'missing');
    assert.equal(normalize('3.4', 'number', true).value, 3.4);
    assert.equal(normalize('not-number', 'number', true).state, 'invalid');
    assert.equal(normalize(ORIGIN + '/fixtures/table?x=1', 'link', true).state, 'invalid');
    assert.ok(bytes('ก'.repeat(1400)) > LIMITS.fieldBytes);
    assert.equal(normalize('ก'.repeat(1400), 'text', true).state, 'invalid');
    assert.equal(Recipe.safeParse(sample(['One', 'one'], ['a', 'b']).recipe).success, false);
    assert.equal(Dataset.safeParse({ ...sample(['a'], ['b']), profile: 'PROTECTED_RELEASE' }).success, false);
    assert.equal(WorkspaceRequest.safeParse({ op: 'export', id: randomUUID(), format: 'csv', target: 'some-other-directory' }).success, false);
});
