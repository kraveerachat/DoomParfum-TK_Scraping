import { z } from 'zod';
import { readSession, EXPIRES, LIMITS, PROFILE, SCOPE_REVISION, OWNER_DECISION_SHA256 } from '../../apps/extension/src/development/scope.ts';
import { discover, materialize, normalize } from '../../apps/extension/src/development/fields.ts';
import { serializeDataset } from '../../apps/extension/src/development/export.ts';
import { storeDataset, loadDataset, reserveDownload } from '../../apps/extension/src/development/store.ts';
import { Dataset } from '../../apps/extension/src/development/contracts.ts';

// Only bundled into the disposable integration test copy. It runs entirely against repository-authored memory values.
const output = document.querySelector('pre')!;
const fixed = ['กุหลาบ,ไทย', 'a"b\nบรรทัด', '=1+2', '雪 🌿', ''];
function structuralProbe() {
    const owned = document.createElement('section');
    const make = (tag: string, text: string) => {
        const node = document.createElement(tag);
        node.textContent = text;
        return node;
    };
    const first = make('article', '');
    const second = make('article', '');
    const hidden = make('p', 'Rejected hidden sentinel');
    hidden.hidden = true;
    first.append(make('h2', 'หนึ่ง'), make('p', 'Optional text'), hidden);
    second.append(make('h2', 'สอง'), make('h2', 'Ambiguous alternative'));
    owned.append(first, second);
    document.body.append(owned);
    try {
        const deadline = Date.now() + 1000;
        const plan = discover([first, second], deadline);
        const recipe = { id: crypto.randomUUID(), revision: 0, fields: plan.map(field => ({
            id: field.id, sourceId: field.id, label: field.label, type: field.type, required: true, included: true
        })) };
        const rows = materialize([first, second], plan, recipe, () => crypto.randomUUID(), deadline, () => true);
        return { optional: plan.some(field => field.path === 'p' && field.available === 1 && field.missing === 1),
            ambiguous: plan.some(field => field.path === 'h2' && field.ambiguous === 1 && field.cardinality.max === 2),
            missingRequired: rows[1]?.cells.some(cell => cell.state === 'missing'),
            hiddenDenied: !JSON.stringify(rows).includes('Rejected hidden sentinel') };
    } finally { owned.remove(); }
}
async function run() {
    const session = await readSession();
    const createdAt = Date.now();
    const fields = fixed.map((_, i) => ({ id: `field-${i}`, sourceId: `field-${i}`,
        label: i === 2 ? '=header' : `Column ${i + 1}`, type: 'text', required: i === 4, included: true }));
    const dataset = Dataset.parse({ schema: 1, id: crypto.randomUUID(), name: 'In-memory integration probe', profile: PROFILE,
        scopeRevision: SCOPE_REVISION, ownerDecisionSha256: OWNER_DECISION_SHA256, modality: 'isolated-memory-integration', selection: { id: crypto.randomUUID(),
            source: 'memory:repository-authored', tabId: 0, documentId: 'synthetic-memory-probe', sessionId: session.sessionId,
            generation: 0, candidateRevision: 0, count: 1 }, recipe: { id: crypto.randomUUID(), revision: 1, fields },
        fieldEvidence: fields.map((f, index) => ({ id: f.sourceId, label: f.label, path: `memory field ${index}`,
            type: f.type, available: 1, missing: 0, ambiguous: 0, cardinality: { min: 1, max: 1 } })),
        createdAt, expiresAt: Math.min(EXPIRES, createdAt + LIMITS.retention), status: 'partial',
        rows: [{ id: crypto.randomUUID(), sourceRecordId: null, cells: fixed.map(v => normalize(v, 'text', false)) }]
    });
    await storeDataset(dataset, readSession, () => true);
    let rollback = false;
    const changed = Dataset.parse({ ...dataset, name: 'Duplicate transaction' });
    try { await storeDataset(changed, readSession, () => true); }
    catch { rollback = (await loadDataset(dataset.id, readSession)).name === dataset.name; }
    let budget = false;
    try { await reserveDownload(dataset.id, LIMITS.itemBytes + 1, readSession); }
    catch { budget = true; }
    const restored = await loadDataset(dataset.id, readSession);
    const csv = serializeDataset(restored, 'csv');
    const json = serializeDataset(restored, 'json');
    const admitted = z.object({ profile: z.literal('SYNTHETIC_DEVELOPMENT') }).parse(await readSession());
    output.textContent = JSON.stringify({ ...admitted, rollback, budget, csv, json, ...structuralProbe(), ids: restored.rows.map(r => r.id) });
    output.dataset.ready = 'true';
}
void run().catch(error => { output.textContent = String(error); output.dataset.ready = 'error'; });
