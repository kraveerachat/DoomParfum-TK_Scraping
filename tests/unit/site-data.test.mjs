import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { serialize } from '../../apps/extension/src/site/export.ts';
import { summarize } from '../../apps/extension/src/site/summary.ts';
import { COLUMNS, doomParfum } from '../../apps/extension/src/site/doomparfum.ts';
import { Dataset } from '../../apps/extension/src/site/contracts.ts';

const ok = value => ({ raw: String(value), value, state: 'ok', trimmed: false });
const link = (value, trimmed = false) => ({ raw: value, value, state: 'ok', trimmed });
const none = state => ({ raw: null, value: null, state, trimmed: false });
const field = (id, label, type = 'text', over = {}) => ({ id, sourceId: id, label, type, required: false, included: true, keepQuery: false, uncertain: false, ...over });
function dataset(fields, rows, sourceIds = []) {
    return Dataset.parse({ schema: 1, id: randomUUID(), name: 'shop.tks.test · brands', createdAt: Date.parse('2026-12-26T01:02:03.004Z'), profile: 'OWNER_SITE',
        approval: { id: randomUUID(), siteId: randomUUID(), revision: 1, origin: 'https://shop.tks.test', termsUrl: 'https://shop.tks.test/terms', basis: 'own-site' },
        source: 'https://shop.tks.test/brands?page=2', recipe: { id: randomUUID(), revision: 0, fields },
        rows: rows.map((cells, i) => ({ id: randomUUID(), sourceRecordId: sourceIds[i] ?? null, cells })), status: 'complete' });
}
const parse = csv => { // independent RFC 4180 reader
    const rows = []; let row = [], cell = '', quoted = false;
    for (let i = 0; i < csv.length; i++) { const c = csv[i];
        if (quoted) { if (c === '"' && csv[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') quoted = false; else cell += c; }
        else if (c === '"') quoted = true; else if (c === ',') { row.push(cell); cell = ''; } else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; } else if (c !== '\r') cell += c; }
    assert.equal(quoted, false); assert.equal(cell, ''); return rows;
};
const objects = csv => { const [head, ...body] = parse(csv); return body.map(r => { assert.equal(r.length, head.length); return Object.fromEntries(head.map((h, i) => [h, r[i]])); }); };

test('SITE-08 value counts match gold data with Thai, missing, duplicate and formula-like values', () => {
    const data = dataset([field('f1', 'Family')], [[ok('กลิ่นดอกไม้')], [ok('Woody')], [ok('กลิ่นดอกไม้')], [none('missing')], [ok('=1+1')], [none('ambiguous')], [ok('(missing)')], [ok('Woody')], [ok('กลิ่นดอกไม้')]]);
    const rows = summarize(data, 0);
    assert.deepEqual(rows.slice(0, 2), [{ value: 'กลิ่นดอกไม้', state: 'ok', count: 3 }, { value: 'Woody', state: 'ok', count: 2 }]);
    assert.equal(rows.reduce((n, r) => n + r.count, 0), 9);
    assert.deepEqual(rows.filter(r => r.state !== 'ok').map(r => [r.state, r.count]).sort(), [['ambiguous', 1], ['missing', 1]]);
    assert.equal(rows.filter(r => r.state === 'ok' && r.value === '(missing)').length, 1, 'literal text is not the missing row');
    const csv = serialize(data, { format: 'summary', field: 0 });
    assert(csv.startsWith('\ufeff'));
    const table = parse(csv.slice(1));
    assert.deepEqual(table[0], ['Family', 'Records', 'State']);
    assert(table.some(r => r[0] === "'=1+1" && r[1] === '1'));
    assert.throws(() => summarize(data, 1));
});
test('DATA-08 the general CSV keeps Thai text, quotes and line breaks and neutralizes formulas', () => {
    const data = dataset([field('f1', 'Name'), field('f2', 'Price', 'number')], [[ok('น้ำหอม "A", รุ่น\nใหม่'), ok(-5)], [ok('  +cmd'), none('missing')]]);
    const table = parse(serialize(data, { format: 'csv' }).slice(1));
    assert.deepEqual(table, [['Name', 'Price'], ['น้ำหอม "A", รุ่น\nใหม่', '-5'], ["'  +cmd", '']]);
    assert.equal(parse(serialize(data, { format: 'csv', selected: [data.rows[1].id] }).slice(1)).length, 2);
    assert.throws(() => serialize(data, { format: 'csv', selected: [randomUUID()] }));
});

const map = over => ({ brand_name: null, perfume_name: null, edition_label: null, concentration_code: null, gender_label: null, release_year: null, external_key: null, link: null, brandText: '', ...over });
const fields = [field('f1', 'Name'), field('f2', 'Brand'), field('f3', 'Year'), field('f4', 'Link', 'link'), field('f5', 'Family')];
test('SITE-09 the DoomParfum CSV matches gold columns and keeps unmapped values', () => {
    const data = dataset(fields, [
        [ok('Amber Kite'), ok('Maison Test'), ok('2019'), link('https://shop.tks.test/p/amber'), ok('ไม้')],
        [ok('-Zero-'), ok('Maison Test'), ok('c. 2020'), link('https://shop.tks.test/p/zero'), ok('=x')],
        [ok('No Brand'), none('missing'), ok('2021'), link('https://shop.tks.test/p/none'), none('missing')]]);
    const out = doomParfum(data, map({ perfume_name: 0, brand_name: 1, release_year: 2, link: 3 }));
    const rows = objects(out.csv);
    assert(!out.csv.startsWith('\ufeff'));
    assert.deepEqual(parse(out.csv)[0], [...COLUMNS, 'raw_Year', 'raw_Family', 'formula_escaped']);
    assert.deepEqual(rows[0], { brand_name: 'Maison Test', perfume_name: 'Amber Kite', edition_label: '', concentration_code: '', gender_label: '', release_year: '2019',
        external_key: 'https://shop.tks.test/p/amber', source_url: 'https://shop.tks.test/brands?page=2', retrieved_at: '2026-12-26T01:02:03.004Z',
        terms_url: 'https://shop.tks.test/terms', brand_source: 'page', row_status: 'complete', raw_Year: '2019', raw_Family: 'ไม้', formula_escaped: '' });
    assert.equal(rows[1].release_year, '', 'an unclear year is not guessed');
    assert.equal(rows[1].raw_Year, 'c. 2020', 'the unclear year stays visible');
    assert.equal(rows[1].perfume_name, "'-Zero-");
    assert.equal(rows[1].formula_escaped, 'perfume_name;raw_Family');
    for (const row of rows) for (const name of row.formula_escaped.split(';').filter(Boolean)) { assert.equal(row[name][0], "'"); }
    assert.equal(rows[1].perfume_name.slice(1), '-Zero-', 'the importer can restore the exact value');
    assert.equal(rows[2].brand_name, '');
    assert.equal(rows[2].row_status, 'missing brand_name');
    assert.equal(out.incomplete.length, 1);
    assert.equal(out.unclearYears, 1);
});
test('SITE-09 a brand typed by the Owner is marked as such and never overrides the page', () => {
    const data = dataset(fields.slice(0, 2), [[ok('A'), none('missing')], [ok('B'), ok('Shown')]], ['a1', 'b1']);
    const rows = objects(doomParfum(data, map({ perfume_name: 0, brand_name: 1, brandText: 'Maison Typed' })).csv);
    assert.deepEqual(rows.map(r => [r.brand_name, r.brand_source, r.external_key, r.row_status]), [['Maison Typed', 'owner', 'a1', 'complete'], ['Shown', 'page', 'b1', 'complete']]);
});
test('SITE-09 keys are never derived from trimmed, shared or absent links, even in separate files', () => {
    const one = name => doomParfum(dataset([fields[0], fields[3]], [[ok(name), link('https://shop.tks.test/product', true)]]), map({ perfume_name: 0, link: 1, brandText: 'M' }));
    for (const out of [one('A'), one('B')]) { assert.equal(objects(out.csv)[0].external_key, ''); assert.equal(objects(out.csv)[0].row_status, 'missing external_key'); }
    const shared = doomParfum(dataset([fields[0], fields[3]], [[ok('A'), link('https://shop.tks.test/p')], [ok('B'), link('https://shop.tks.test/p')], [ok('C'), none('missing')]]), map({ perfume_name: 0, link: 1, brandText: 'M' }));
    assert.deepEqual(objects(shared.csv).map(r => r.external_key), ['', '', '']);
    const ids = doomParfum(dataset([fields[0], field('f6', 'SKU')], [[ok('A'), ok('x1')], [ok('B'), ok('x2')], [ok('C'), ok('x2')]]), map({ perfume_name: 0, external_key: 1, brandText: 'M' }));
    assert.deepEqual(objects(ids.csv).map(r => r.external_key), ['x1', '', '']);
    const kept = doomParfum(dataset([fields[0], field('f4', 'Link', 'link', { keepQuery: true })], [[ok('A'), link('https://shop.tks.test/product?id=1')]]), map({ perfume_name: 0, link: 1, brandText: 'M' }));
    assert.equal(objects(kept.csv)[0].external_key, 'https://shop.tks.test/product?id=1');
});
test('SITE-09 repeated or reserved column labels cannot replace fixed columns', () => {
    const data = dataset([field('f1', 'Name'), field('f2', 'brand_name'), field('f3', 'formula_escaped')], [[ok('A'), ok('x'), ok('y')]], ['a']);
    const head = parse(doomParfum(data, map({ perfume_name: 0 })).csv)[0];
    assert.equal(new Set(head).size, head.length);
    assert(head.includes('raw_brand_name') && head.includes('raw_formula_escaped'));
    assert.throws(() => doomParfum(data, map({ perfume_name: 9 })));
});
test('DATA-08/SITE-09 values that could not be read are named in the files, not left as plain blanks', () => {
    const data = dataset([field('f1', 'Name'), field('f2', 'Notes'), field('f3', 'Year', 'text', { uncertain: true })], [[ok('A'), none('ambiguous'), ok('2019')], [ok('B'), ok('x'), none('missing')]], ['a', 'b']);
    assert.deepEqual(parse(serialize(data, { format: 'csv' }).slice(1)), [['Name', 'Notes', 'Year', 'Needs checking'], ['A', '', '2019', 'Notes'], ['B', 'x', '', '']]);
    const rows = objects(doomParfum(data, map({ perfume_name: 0, release_year: 2, brandText: 'M' })).csv);
    assert.deepEqual(rows.map(r => r.row_status), ['check release_year raw_Notes', 'complete']);
});
