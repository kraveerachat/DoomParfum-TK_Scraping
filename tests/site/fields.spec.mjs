import { test, expect } from '@playwright/test';
import { build } from 'esbuild';
import { cards as page_, even, holdout, offpage, plain, query, review, shop, styledLine, table, thousand } from './pages.mjs';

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

test('review 2.1: specification tables are read by their labels or marked', async ({ page }) => {
    const spec = await read(page, review.spec, '#list > article');
    expect(values(spec.column('Year'))).toEqual([2018, 'missing', 2011]);
    expect(values(spec.column('Brand'))).toEqual(['Orr', 'Vale', 'missing']);
    expect(values(spec.column('Gender'))).toEqual(['missing', 'Women', 'Men']);
    expect(spec.plan.every(p => !p.doubt)).toBe(true);
    const pairs = await read(page, review.pairs, '#list > article');
    for (const [name, want] of Object.entries({ Brand: ['Orr', 'Vale'], Year: [2018, 2011], Size: ['50 ml', 'missing'], Nose: ['J. Vale', 'A. Orr'], Gender: ['missing', 'Women'] })) expect(values(pairs.column(name)), name).toEqual(want);
    expect(pairs.plan).toHaveLength(6);
    const bare = await read(page, review.unlabelled, '#list > article');
    expect(doubt(bare, 'Women')).toEqual(['position']);
    expect(values((await read(page, review.shared, '#list > article')).column('Brand / House'))).toEqual(['Orr 1', 'Orr 2']);
});
test('review 2.2: values in touching elements stay separate, and split prices stay whole', async ({ page }) => {
    const out = await read(page, review.prices, '#list > article');
    expect(values(out.column('Price'))).toEqual(['฿3,400 ฿2,720', '3,400 ฿ 2,720 ฿', '฿2,720.50', '฿10 ฿8']);
    expect(values(out.column('Name'))[3]).toBe('Hollow Oak Eau de Parfum 50ml');
});
test('review 2.3: off-page text is skipped whatever the page scrolls', async ({ page }) => {
    for (const style of ['', 'html{overflow-y:scroll}', 'body{overflow-x:hidden}', 'html,body{height:100%;overflow:auto}', '#list{overflow:auto;height:300px}']) {
        const out = await read(page, offpage(style), '#list > article');
        expect(JSON.stringify(out), style).not.toContain('HIDDEN');
        expect(values(out.column('Year')), style).toEqual([2001, 'missing']);
    }
});
test('review 2: named parts are trusted only when they are unique, and a mark cannot be removed', async ({ page }) => {
    expect((await read(page, review.anchors, '#list > article')).plan.map(p => p.doubt)).toEqual(['position', 'position']);
    const micro = await read(page, review.microdata, '#list > article');
    expect(micro.plan.map(p => [p.label, p.doubt])).toEqual([['Name', ''], ['Brand', ''], ['Price', '']]);
    expect(doubt(await read(page, review.captions, '#list > article'), '2016')).toEqual(['optional']);
    await expect(read(page, review.anchors, '#list > article', { 'Name (check)': { uncertain: false } })).rejects.toThrow(/no longer matches/);
});
test('review 2: ordinary shop prices, styled words and slides outside the window are read', async ({ page }) => {
    const sale = await read(page, review.sale, '#list > article');
    expect(sale.plan.map(p => [p.label, p.doubt])).toEqual([['Name', ''], ['Price amount', ''], ['Price amount (old)', ''], ['Price amount (new)', '']]);
    expect(sale.rows.map(row => row.cells.slice(1).map(c => c.value))).toEqual([['฿900', null, null], [null, '฿3,400', '฿2,720']]);
    expect(values((await read(page, review.styled, '#list > article')).column('Name'))).toEqual(['McQueen No5', 'Low', 'Kite']);
    expect(values((await read(page, review.slides, '#list > article')).column('Name'))).toEqual(Array.from({ length: 12 }, (_, i) => `Slide ${i}`));
});

test('review 3.1: raised cents and struck words never join the number or word before them', async ({ page }) => {
    const out = await read(page, review.raised, '#list > article');
    expect(values(out.column('Price'))).toEqual(['$29 99', '$1,145.50', 'now then']);
    expect(values(out.column('Name'))[2]).toBe('H2O');
});
test('review 3.2: lines inside a table cell are marked like lines anywhere else', async ({ page }) => {
    const out = await read(page, review.stacked, '#list > tr');
    expect(doubt(out, '2020')).toEqual(['repeated']);
    expect(doubt(out, 'x1')).toEqual(['position']);
    expect(out.plan[0]).toMatchObject({ label: 'Name', doubt: '' });
    expect((await read(page, review.holes, '#list > tr')).plan.map(p => [p.label, p.doubt, p.missing])).toEqual([['Name', '', 0], ['Year', '', 1]]);
    expect(doubt(await read(page, review.onerow, '#list > article'), 'Women')).toEqual(['position']);
});
test('review 3.3: schema.org names keep the meaning of the part they belong to', async ({ page }) => {
    const props = await read(page, review.properties, '#list > article');
    expect(props.plan.map(p => p.label)).toEqual(['Name', 'Year', 'Gender']);
    expect(values(props.column('Year'))).toEqual([2018, 'missing', 2020]);
    const unnamed = await read(page, review.properties.replaceAll('<span itemprop="name">', '<span>'), '#list > article');
    expect(doubt(unnamed, 'Women')).toEqual(['mixed']);
    const wordy = await read(page, review.wordy, '#list > article');
    expect([doubt(wordy, 'Woody'), doubt(wordy, 'w1')]).toEqual([['mixed'], ['optional']]);
    const schema = await read(page, review.schema, '#list > article');
    expect(schema.plan.map(p => [p.label, p.doubt])).toEqual([['Brand', ''], ['Name', ''], ['Price', '']]);
    expect((await read(page, review.headings, '#list > article')).plan.map(p => p.label)).toEqual(['Brand', 'Name']);
});
test('review 3.4: only words that are labels name a table row', async ({ page }) => {
    const out = await read(page, review.values, '#list > article');
    expect(out.rows.map(row => row.cells.map(c => c.value))).toEqual([['Orr', 'Kite', 'EDP', '50 ml'], ['Orr', 'Vane', 'EDP', '50 ml'], ['Wen', 'Plait', 'EDP', '50 ml'], ['Wen', 'Moss', 'EDP', '50 ml']]);
    expect(out.plan.every(p => p.doubt === 'position')).toBe(true);
    const titled = await read(page, review.titled, '#list > article');
    expect(doubt(titled, 'Kite 1')).toEqual(['position']);
    expect(doubt(titled, 'Year')).toEqual(['position']);
    expect((await read(page, review.boxed, '#list > article')).plan.map(p => [p.label, p.doubt])).toEqual([['Name', ''], ['Brand', ''], ['Year', '']]);
    expect((await read(page, review.twice, '#list > article')).plan.map(p => p.doubt)).toEqual(['', 'position', 'position']);
});
test('review 3: text before the start of a scrolling box or far beside its record is skipped', async ({ page }) => {
    const moved = left => `<h2>Seen</h2><p style="position:absolute;left:${left}px">HIDDEN</p>`;
    for (const [left, style] of [[-300, '#list{overflow:auto;position:relative;margin-left:600px}'], [5000, 'body{overflow-x:hidden}']])
        expect(JSON.stringify(await read(page, page_([moved(left), moved(left)], style), '#list > article')), style).not.toContain('HIDDEN');
});

test('review 4.1: classes that describe only the look never vouch for a value', async ({ page }) => {
    for (const cls of ['ml-2 small', 'ml-auto', 'is-size-6', 'size-4', 'a-size-base', 'u-type-small', 'link-dark', 'img-caption', 'badge-sale', 'info-title', 'text-title', 'mt-2', 'ml2', 'size14', 'fontSize14', 'text_size_sm', 'Text_sizeSmall__x1', 'Text_size-small__x1', 'Card_fontSize__x1', 'Typography_type_body__x1', 'origin-top', 'is-family-code', 'has-date'])
        expect(doubt(await read(page, styledLine(cls), '#list > article'), '2016'), cls).toEqual(['optional']);
    for (const cls of ['size', 'bottle-size', 'product__year', 'tile_brand__a1', 'releaseYear', 'link-dark year', 'year link-dark', 'product-title', 'tile_size__4a']) expect(doubt(await read(page, styledLine(cls), '#list > article'), '2016'), cls).toEqual(['']);
});
test('review 4.2: a value that is also a label word is read, or its column is marked', async ({ page }) => {
    const heads = await read(page, review.typed('th'), '#list > article');
    expect(values(heads.column('Type'))).toEqual(['Perfume', 'Body mist', 'Year', 'Hair mist']);
    const plain = await read(page, review.typed('td', 'Fragrance'), '#list > article');
    expect(values(plain.column('Type (check)'))).toEqual(['Perfume', 'Body mist', 'Fragrance', 'Hair mist']);
    // A stronger label word may be a row of headings, so every value stays in a marked column without a name.
    const strong = await read(page, review.typed('td'), '#list > article');
    expect(values(strong.column('Column 2 (check)'))).toEqual(['Perfume', 'Body mist', 'Year', 'Hair mist']);
    expect(plain.plan.find(p => p.label === 'Brand').doubt).toBe('');
    const colons = await read(page, review.colons, '#list > article');
    expect(values(colons.column('Sold by'))).toEqual(['Shop 1', 'Shop 2']);
    expect(values(colons.column('Edition'))).toEqual(['Year', 'Year']);
});
test('review 4: currencies stay with their number, and invisible characters and icon names are dropped', async ({ page }) => {
    const out = await read(page, review.currencies, '#list > article');
    expect(values(out.column('Price'))).toEqual(['$29', '€31', '฿900']);
    expect(values(out.column('Note'))).toEqual(['x0 2020 softly', 'x1 2020 softly', 'x2 2020 softly']);
    const splits = await read(page, review.splits, '#list > article');
    expect(values(splits.column('Price'))).toEqual(['฿2,900.00', '$29 99', '1,200 ฿', '฿3,400 ฿2,720', '$29 35']);
    expect(values(splits.column('Price (new)'))[3]).toBe('฿2,720');
    expect(values(splits.column('Price (old)')).slice(3)).toEqual(['฿3,400', '35']);
    const reduced = await read(page, review.reduced, '#list > article');
    expect(reduced.plan.map(p => [p.label, p.doubt])).toEqual([['Name', ''], ['Price', ''], ['Price (old)', ''], ['Price 2', ''], ['Cost (new)', '']]);
    const uneven = await read(page, review.uneven, '#list > tr');
    expect(uneven.plan.filter(p => !p.doubt).map(p => p.label)).toEqual(['Name', 'Kind', 'Year']);
    expect(values(uneven.column('Kind'))).toEqual(['EDP', 'missing', 'ambiguous', 'EDT']);
    expect(doubt(uneven, '2020')).toEqual(['position']);
});

test('review 5: a price is never joined with another number beside it', async ({ page }) => {
    for (const [left, right] of [
        [['price', '$29', '$145', '$89'], ['reviews', '12', '50', '31']], [['rating', '4.5', '3.9', '4.1'], ['price', '12 €', '18 €', '31 €']],
        [['price', '฿1,900', '฿900', '฿700'], ['stock', '11', '51', '10']], [['a', '฿1,900', '฿900', '฿700'], ['b', '11', '51', '10']],
    ]) {
        const out = await read(page, review.beside(left, right), '#list > article');
        const columns = out.rows[0].cells.map((_, i) => out.rows.map(row => String(row.cells[i].value)));
        expect(columns).toContainEqual(left.slice(1));
        expect(columns).toContainEqual(right.slice(1));
        expect(columns).toHaveLength(3);
    }
    const cents = await read(page, review.cents, '#list > article');
    expect(cents.plan.map(p => p.label)).toEqual(['Name', 'Price']);
    expect(values(cents.column('Price'))).toEqual(['$29 99', '$145 50', '89 31 €']);
    const trailing = await read(page, review.trailing, '#list > article');
    expect(JSON.stringify(trailing.rows)).not.toContain('฿50');
    expect(values(trailing.column('Brand'))).toEqual(['Orr 0', 'Orr 1']);
    const headrow = await read(page, review.headrow, '#list > article');
    expect([doubt(headrow, 'Kite 1'), doubt(headrow, 'Year:')]).toEqual([['position'], ['position']]);
});
