import { test, expect } from '@playwright/test';
import { build } from 'esbuild';
import { even, holdout, plain, query, review, shop, table, thousand } from './pages.mjs';

const bundle = (await build({ stdin: { contents: `import * as f from './apps/extension/src/site/fields.ts';
globalThis.read = (selector, over = {}) => { const nodes = [...document.querySelectorAll(selector)], end = Date.now() + 4000, { plan, dropped } = f.discover(nodes, end);
  const recipe = { id: crypto.randomUUID(), revision: 0, fields: plan.map(p => ({ id: p.id, sourceId: p.id, label: p.label, type: p.type, required: false, included: true, keepQuery: false, uncertain: !!p.doubt, ...over[p.label] })) };
  return { dropped, plan: plan.map(({ locator, ...p }) => p), rows: f.materialize(nodes, plan, recipe, () => crypto.randomUUID(), end, () => true) }; };`, resolveDir: process.cwd(), loader: 'ts' },
    bundle: true, format: 'iife', write: false })).outputFiles[0].text;
async function read(page, html, selector, over) {
    await page.route('**/*', route => route.request().resourceType() === 'document' ? route.fulfill({ contentType: 'text/html', body: html }) : route.abort());
    await page.goto('https://shop.tks.test/');
    await page.evaluate(bundle);
    const { plan, rows, dropped } = await page.evaluate(([s, o]) => globalThis.read(s, o), [selector, over]);
    return { plan, rows, dropped, column: label => { const i = plan.findIndex(p => p.label === label); if (i < 0) throw Error(`No ${label} in ${plan.map(p => p.label)}`); return rows.map(r => r.cells[i]); } };
}
const values = cells => cells.map(cell => cell.state === 'ok' ? cell.value : cell.state);

test('SITE-07 EXT cards give named columns, honest gaps, trimmed links and no hidden or form text', async ({ page }) => {
    const out = await read(page, shop, '#list > .card');
    expect(values(out.column('Brand')).slice(0, 3)).toEqual(['Maison Aster', 'Maison Aster', 'Studio Brine']);
    expect(values(out.column('Name'))[3]).toBe('=Silver "Fern", No. 5');
    expect(values(out.column('Year'))).toEqual([2019, 2020, 2018, 'missing', 2021, 2022, 2017, 2016]);
    expect(out.column('Link')[0]).toEqual({ raw: 'https://shop.tks.test/perfume/p1', value: 'https://shop.tks.test/perfume/p1', state: 'ok', trimmed: true });
    expect(out.plan.find(p => p.label === 'Link').trimmed).toBe(8);
    expect(out.plan.find(p => p.image)?.type).toBe('link');
    expect(JSON.stringify(out)).not.toMatch(/SECRET|HIDDEN|BUTTON/);
    const text = out.plan.filter(p => !p.image && p.type !== 'link').length;
    expect(text, 'no duplicate columns').toBe(4);
});
test('EXT repeated tags without a class are split only when every record has the same number', async ({ page }) => {
    const uneven = await read(page, plain, '#list > li');
    const cells = uneven.rows.flatMap(r => r.cells.filter(c => c.state === 'ok').map(c => c.value));
    expect(uneven.rows[2].cells.some(c => c.value === 'C3'), 'C3 must not slide into the second column').toBe(false);
    expect(cells).toContain('A3');
    const same = await read(page, even, '#list > li');
    expect(same.rows[1].cells.map(c => c.value)).toEqual(['Brand 2', 'Name 2']);
    expect(same.plan.map(p => p.doubt)).toEqual(['position', 'position']);
});
test('EXT table columns use their headings and keep leading zeros', async ({ page }) => {
    const out = await read(page, table, '#list > tr');
    expect(out.plan.map(p => p.label)).toEqual(['Name', 'Maker', 'Code']);
    expect(values(out.column('Code'))).toEqual(['001', '002', '003']);
});
test('SITE-07 a link query is kept only when that column asks for it', async ({ page }) => {
    const kept = await read(page, query, '#list > article', { Link: { keepQuery: true } });
    expect(kept.column('Link')[1]).toEqual({ raw: 'https://shop.tks.test/item?id=2&sid=x', value: 'https://shop.tks.test/item?id=2&sid=x', state: 'ok', trimmed: false });
    const removed = await read(page, query, '#list > article');
    expect(new Set(values(removed.column('Link')))).toEqual(new Set(['https://shop.tks.test/item']));
});
for (const [name, sample] of Object.entries(holdout)) test(`IMP-002.13 holdout layout ${name}`, async ({ page }) => {
    const out = await read(page, sample.html, sample.item);
    expect(out.rows).toHaveLength(sample.count);
    const first = out.rows[0].cells.filter(c => c.state === 'ok').map(c => String(c.value));
    for (const value of sample.values) expect(first).toContain(value);
});
test('SITE-07 1,000 records are read within the time limit', async ({ page }) => {
    const out = await read(page, thousand, '#list > article');
    expect(out.rows).toHaveLength(1000);
    expect(values(out.column('Name'))[999]).toBe('Row 1000');
});

const doubt = (out, value) => out.plan.filter((_, i) => out.rows.some(row => row.cells[i].value === value || String(row.cells[i].value) === value)).map(p => p.doubt);
test('review 1: values that may belong to different columns are always marked', async ({ page }) => {
    for (const [name, value, kind] of [['shifted', 'Women', 'position'], ['lookalike', '2022', 'repeated'], ['optional', 'Women', 'optional'], ['mixed', 'Women', 'mixed']]) {
        const out = await read(page, review[name], '#list > article');
        expect(doubt(out, value), name).toEqual([kind]);
        expect(out.plan.filter(p => p.doubt).every(p => p.label.endsWith('(check)')), name).toBe(true);
        expect(out.plan.find(p => p.label === 'Name').doubt).toBe('');
    }
});
test('review 1: named pairs are read by their name, in any order', async ({ page }) => {
    const list = await read(page, review.terms, '#list > article');
    expect(values(list.column('Brand'))).toEqual(['Orr', 'missing', 'Vale']);
    expect(values(list.column('Year'))).toEqual([2018, 2020, 'missing']);
    expect(values(list.column('Gender'))).toEqual(['missing', 'Women', 'Men']);
    expect(list.plan.every(p => !p.doubt)).toBe(true);
    const rows = await read(page, review.rows, '#list > article');
    expect(values(rows.column('Brand'))).toEqual(['Orr', 'Vale']);
    expect(values(rows.column('Year'))).toEqual([2018, 2020]);
});
test('review 2: line breaks, blocks and spaced parts stay separate words', async ({ page }) => {
    const out = await read(page, review.glued, '#list > article');
    expect(values(out.column('Name'))).toEqual(['Hollow Oak Eau de Parfum', 'Low Tide']);
    expect(out.rows.map(row => row.cells[1].value)).toEqual(['Notes ฿3,400 ฿2,720', 'x y z']);
});
test('review 4: text that is not shown is not read, and scrolled content is', async ({ page }) => {
    const out = await read(page, review.hidden, '#list > article');
    expect(JSON.stringify(out)).not.toContain('HIDDEN');
    expect(JSON.stringify(out.rows[0])).toMatch(/"Shown".*"Reset"/);
    expect(values((await read(page, review.scroller, '#list > article')).column('Name'))).toHaveLength(30);
    expect(values((await read(page, review.scroller, '#list > article')).column('Name'))[29]).toBe('S 29');
});
test('review: late columns are found, and columns over the limit are counted', async ({ page }) => {
    const late = await read(page, review.late, '#list > article');
    expect(values(late.column('Award')).filter(v => v !== 'missing')).toEqual(['Prize']);
    const wide = await read(page, review.wide, '#list > article');
    expect(wide.plan).toHaveLength(16);
    expect(wide.dropped).toBe(4);
});
