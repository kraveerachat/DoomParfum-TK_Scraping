import { test as base, expect } from '@playwright/test';
import { launch } from './harness.mjs';
import * as pages from './pages.mjs';

const site = 'https://shop.tks.test';
const test = base.extend({
    run: async ({}, use) => {
        const run = await launch({ '/shop': pages.shop, '/shop/more': pages.shop, '/shopping': pages.shop, '/query': pages.query, '/swap': pages.review.swap, '/hover': pages.review.hover, '/twoheads': pages.review.twoheads, '/brands-list': pages.review.brands, '/shifted': pages.review.shifted, '/lively': pages.lively, '/large': pages.large, '/thousand': pages.thousand, '/framed': pages.framed.replace('inner', 'shop') });
        await use(run);
        const external = [...run.external];
        await run.close();
        expect(external, 'no request left the fictional sites').toEqual([]);
    }
});
const parse = csv => { const rows = []; let row = [], cell = '', quoted = false;
    for (let i = 0; i < csv.length; i++) { const c = csv[i]; if (quoted) { if (c !== '"') cell += c; else if (csv[i + 1] === '"') { cell += '"'; i++; } else quoted = false; }
        else if (c === '"') quoted = true; else if (c === ',') { row.push(cell); cell = ''; } else if (c === '\n') { rows.push([...row, cell]); row = []; cell = ''; } else if (c !== '\r') cell += c; } return rows; };

test('SITE-01/07/08/09 full journey: approve, select, save, count values, export for DoomParfum', async ({ run }) => {
    const page = await run.open(`${site}/shop?page=2&token=PAGE-SECRET`);
    const panel = await run.panel(page);
    await expect(panel.locator('#state')).toHaveText('Not approved');
    await expect(panel.locator('#start')).toBeDisabled();
    await run.approve(panel, { keys: ['page'] });
    await expect(panel.locator('#site-reason')).toContainText('Click the toolbar button');
    await expect(panel.locator('#start')).toBeDisabled();
    await run.toolbar(page);
    await expect(panel.locator('#site-expiry')).toContainText('approval ends');
    await run.select(page, panel, '#list .brand', 8);
    await expect(panel.locator('#field-status')).toContainText('columns found');
    await expect(panel.getByLabel('Column name for Image')).toBeVisible();
    await expect(panel.locator('#field-preview thead')).not.toContainText('Image');
    await expect(panel.locator('#field-preview')).not.toContainText('SECRET');
    await panel.screenshot({ path: '.runtime/site-test-results/panel.png', fullPage: true });
    await run.save(panel);

    const [saved] = await run.saved();
    expect(saved.source).toBe(`${site}/shop?page=2`);
    expect(JSON.stringify(saved)).not.toMatch(/SECRET|HIDDEN|BUTTON/);

    const data = await run.workspace();
    await expect(data.locator('#dataset-counts')).toContainText('8 records');
    const csv = await run.file(data, '#csv');
    const rows = parse(csv.text.replace(/^\ufeff/, ''));
    expect(rows).toHaveLength(9);
    expect(rows[1]).toEqual(expect.arrayContaining(['Maison Aster', 'กลิ่นฝน', '2019', 'Woody']));
    expect(rows[4]).toContain('\'=Silver "Fern", No. 5');

    await data.getByRole('button', { name: 'Summary by column' }).click();
    await data.locator('#summary-field').selectOption({ label: 'Family' });
    await expect(data.locator('#summary-counts')).toContainText('4 different values in 8 records');
    await expect(data.locator('#summary tbody tr')).toHaveText(['Woody4', 'ดอกไม้2', 'Floral1', 'Green1']);
    await data.locator('#summary-field').selectOption({ label: 'Year' });
    await expect(data.locator('#summary tbody')).toContainText('(missing)');
    await data.screenshot({ path: '.runtime/site-test-results/summary.png', fullPage: true });
    expect((await run.file(data, '#summary-csv')).text).toContain('"","1","missing"');

    await data.getByRole('button', { name: 'DoomParfum CSV' }).click();
    await expect(data.locator('#mapping-result')).toContainText('0 of 8 rows are complete');
    await expect(data.locator('#incomplete li')).toHaveCount(1);
    await expect(data.locator('#incomplete')).toContainText('8 rows have no key of their own');
    await data.screenshot({ path: '.runtime/site-test-results/doomparfum.png', fullPage: true });
    const handoff = await run.file(data, '#doomparfum-csv');
    expect(handoff.name).toMatch(/^doomparfum-shop\.tks\.test-\d{4}-\d\d-\d\d-[a-f0-9]{8}\.csv$/);
    const [head, ...body] = parse(handoff.text);
    const record = i => Object.fromEntries(head.map((name, n) => [name, body[i][n]]));
    expect(record(0)).toMatchObject({ brand_name: 'Maison Aster', perfume_name: 'กลิ่นฝน', release_year: '2019', external_key: '', source_url: `${site}/shop?page=2`, terms_url: `${site}/terms`, row_status: 'missing external_key' });
    expect(record(3)).toMatchObject({ perfume_name: '\'=Silver "Fern", No. 5', release_year: '', formula_escaped: 'perfume_name' });
});
test('SITE-07/09 keeping a link query is a choice for one column, and gives each row its own key', async ({ run }) => {
    const page = await run.open(`${site}/query`);
    const panel = await run.ready(page);
    await run.select(page, panel, '#list h2', 3);
    await expect(panel.locator('#field-preview')).toContainText(`${site}/item`);
    await expect(panel.locator('#field-preview')).not.toContainText('?id=');
    await panel.getByLabel(/Keep the part after/).check();
    await expect(panel.locator('#field-preview')).toContainText('?id=1&sid=x');
    await run.save(panel);
    const data = await run.workspace();
    await data.getByRole('button', { name: 'DoomParfum CSV' }).click();
    await data.locator('#brand-text').fill('Maison Typed');
    await expect(data.locator('#map-link')).toHaveValue('');
    await data.locator('#map-link').selectOption({ index: 1 });
    await expect(data.locator('#mapping-result')).toContainText('3 of 3 rows are complete');
    expect((await run.file(data, '#doomparfum-csv')).text).toContain(`"${site}/item?id=3&sid=x"`);
});
test('SITE-02 path, address and frame limits', async ({ run }) => {
    const page = await run.open(`${site}/shop`);
    const panel = await run.ready(page, { path: '/shop' });
    await run.select(page, panel, '#list .brand', 8);
    await page.evaluate(() => history.pushState({}, '', '/shop?page=2'));
    await expect(panel.locator('#state')).toHaveText('Click toolbar');
    await expect(panel.locator('#extract')).toBeDisabled();
    await expect(page.locator('[data-tks-overlay]')).toHaveCount(0);
    for (const [address, state] of [['/shop/more', 'Ready'], ['/shopping', 'Not approved']]) {
        await page.goto(site + address);
        await run.toolbar(page);
        await expect(panel.locator('#state')).toHaveText(state);
    }
    await page.goto('https://outer.tks.test/framed');
    await run.toolbar(page);
    await expect(panel.locator('#state')).toHaveText('Not approved');
    await expect(panel.locator('#source')).toHaveText('https://outer.tks.test');
});
test('SITE-03 a blocked name shows the reason and no approval, and a forged record is ignored', async ({ run }) => {
    const page = await run.open('https://www-fragrantica-com.tks.test/shop');
    const panel = await run.panel(page);
    await expect(panel.locator('#site-reason')).toContainText('written permission');
    await expect(panel.locator('#review')).toBeHidden();
    await run.worker.evaluate(origin => chrome.storage.local.set({ 'tks-site-approvals': { revoked: {}, approvals: [{ schema: 1, id: crypto.randomUUID(), siteId: crypto.randomUUID(), revision: 1, origin, pathPrefix: '/',
        queryKeys: [], termsUrl: origin + '/t', termsReadOn: '2026-12-26', basis: 'own-site', reference: '', actions: { inspect: true, extract: true, store: true, export: true }, createdAt: Date.now() - 1000, expiresAt: Date.now() + 1e6 }] } }), 'https://www-fragrantica-com.tks.test');
    await run.toolbar(page);
    await expect(panel.locator('#state')).toHaveText('Not approved');
    await expect(panel.locator('#start')).toBeDisabled();
    const form = await run.open(`${run.root}approval.html#${encodeURIComponent('https://www-fragrantica-com.tks.test/shop')}`);
    await expect(form.locator('#blocked')).toContainText('written permission');
    await expect(form.locator('#questions')).toBeHidden();
});
for (const [name, end] of [
    ['revocation', async run => { const page = await run.open(`${run.root}approval.html`); await page.getByRole('button', { name: 'Revoke' }).click(); await expect(page.locator('#status')).toContainText('revoked'); await page.close(); }],
    ['expiry', run => run.worker.evaluate(async () => { const key = 'tks-site-approvals', state = (await chrome.storage.local.get(key))[key]; state.approvals[0].createdAt -= 2000; state.approvals[0].expiresAt = Date.now() - 1; await chrome.storage.local.set({ [key]: state }); })],
    ['a storage fault', run => run.worker.evaluate(() => { chrome.storage.local.get = () => Promise.reject(Error('disk')); })]
]) test(`SITE-04 ${name} stops saving and export, and keeps saved data`, async ({ run }) => {
    const page = await run.open(`${site}/shop`);
    const panel = await run.ready(page);
    await run.select(page, panel, '#list .brand', 8);
    await run.save(panel);
    const data = await run.workspace();
    await expect(data.locator('#csv')).toBeEnabled();
    await page.bringToFront();
    await run.toolbar(page);
    await run.select(page, panel, '#list .brand', 8);
    await expect(panel.locator('#extract')).toBeEnabled();
    await end(run);
    await panel.locator('#extract').click({ timeout: 1500 }).catch(() => undefined); // the panel may already have switched it off
    await expect(panel.locator('#state')).not.toHaveText('Confirmed');
    await expect(page.locator('[data-tks-overlay]')).toHaveCount(0);
    expect(await run.saved()).toHaveLength(1);
    let downloads = 0;
    data.on('download', () => { downloads++; });
    await data.locator('#csv').click({ timeout: 1500 }).catch(() => undefined); // still enabled if this tab has not refreshed
    await data.reload();
    await expect(data.locator('#dataset-counts')).toContainText('8 records');
    await expect(data.locator('#notice')).toBeVisible();
    await expect(data.locator('#csv')).toBeDisabled();
    expect(downloads).toBe(0);
});
test('SITE-05 page-side code cannot read approvals or create one', async ({ run }) => {
    const page = await run.open(`${site}/shop`);
    await run.ready(page);
    const outcome = await run.worker.evaluate(async () => {
        const [tab] = await chrome.tabs.query({ url: 'https://shop.tks.test/*' });
        const [{ result }] = await chrome.scripting.executeScript({ target: { tabId: tab.id }, func: async () => {
            const read = await Promise.resolve().then(() => chrome.storage.local.get(null)).then(() => 'read', () => 'refused');
            const form = { url: 'https://evil.tks.test/', pathPrefix: '/', typedHost: 'evil.tks.test', queryKeys: [], termsUrl: 'https://evil.tks.test/t', termsReadOn: '2026-12-26', basis: 'own-site', reference: '', days: 90, actions: { inspect: true, extract: true, store: true, export: true } };
            const answers = [];
            for (const channel of ['tks-site-approval', 'tks-site-panel', 'tks-site-workspace'])
                answers.push(await Promise.race([chrome.runtime.sendMessage({ channel, command: { op: 'create', form } }).then(a => a ?? 'none', () => 'none'), new Promise(r => setTimeout(() => r('none'), 500))]));
            return { read, answers };
        } });
        return { ...result, stored: (await chrome.storage.local.get('tks-site-approvals'))['tks-site-approvals'].approvals.length };
    });
    expect(outcome).toEqual({ read: 'refused', answers: ['none', 'none', 'none'], stored: 1 });
    expect(await page.evaluate(() => typeof globalThis.chrome?.runtime?.sendMessage)).toBe('undefined');
});
test('SITE-07 more than 1,000 records are refused, and replaced content ends the selection', async ({ run }) => {
    const page = await run.open(`${site}/large`);
    const panel = await run.ready(page, { path: '/' });
    await run.select(page, panel, '#list h2', 1001);
    await expect(panel.locator('#field-status')).toContainText('The limit is 1,000');
    await expect(panel.locator('#extract')).toBeDisabled();
    await page.goto(`${site}/shop`);
    await run.toolbar(page);
    await run.select(page, panel, '#list .brand', 8);
    await expect(panel.locator('#extract')).toBeEnabled();
    await page.evaluate(() => { document.querySelector('.brand').textContent = 'Changed'; });
    await expect(panel.locator('#state')).toHaveText('Stopped');
    await expect(panel.locator('#extract')).toBeDisabled();
});
test('SITE-07 1,000 records on one page are saved', async ({ run }) => {
    const page = await run.open(`${site}/thousand`);
    const panel = await run.ready(page);
    await run.select(page, panel, '#list h2', 1000);
    await run.save(panel);
    const [saved] = await run.saved();
    expect(saved.rows).toHaveLength(1000);
});
test('a page with a moving header and late images can still be collected', async ({ run }) => {
    const page = await run.open(`${site}/lively`);
    const panel = await run.ready(page);
    await run.select(page, panel, '#list h2', 24);
    await page.waitForTimeout(1500);
    await run.save(panel);
    await run.toolbar(page);
    await run.select(page, panel, '#list h2', 24);
    await page.evaluate(() => { document.querySelector('#list .card').style.display = 'none'; });
    await expect(panel.locator('#state')).toHaveText('Stopped');
});
test('SITE-01 a permission that was not given is refused', async ({ run }) => {
    const page = await run.open(`${site}/shop`);
    const panel = await run.ready(page, { actions: { store: false, export: false } });
    await run.select(page, panel, '#list .brand', 8);
    await panel.locator('#extract').click();
    await expect(panel.locator('#result')).toContainText('no permission to store');
    expect(await run.saved()).toHaveLength(0);
});
test('review 3: a class change that alters a previewed value ends the selection, and nothing different is saved', async ({ run }) => {
    const page = await run.open(`${site}/swap`);
    const panel = await run.ready(page);
    const swap = () => page.evaluate(() => { for (const el of document.querySelectorAll('.now,.was')) el.className = el.className === 'now' ? 'was' : 'now'; });
    await run.select(page, panel, '#list h2', 2);
    await expect(panel.locator('#extract')).toBeEnabled();
    await swap();
    await panel.locator('#extract').click();
    await expect(panel.locator('#state')).toHaveText('Stopped');
    expect(await run.saved()).toHaveLength(0);
    await run.toolbar(page);
    await run.select(page, panel, '#list h2', 2);
    await page.mouse.move(5, 5);
    await expect(panel.locator('#extract')).toBeEnabled();
    await swap();
    await expect(panel.locator('#state')).toHaveText('Stopped', { timeout: 8000 });
    await expect(panel.locator('#message')).toContainText('changed a value you had reviewed');
});
test('review 2: moving the mouse over a card that swaps its text does not end the selection', async ({ run }) => {
    const page = await run.open(`${site}/hover`);
    const panel = await run.ready(page);
    await run.select(page, panel, '#list h2', 3);
    await page.mouse.move(5, 5);
    await expect(panel.locator('#extract')).toBeEnabled();
    await panel.locator('#refresh-preview').click();
    await expect(panel.locator('#extract')).toBeEnabled();
    await page.locator('#list .price').first().hover();
    await page.waitForTimeout(4000);
    await expect(panel.locator('#state')).toHaveText('Confirmed');
    await page.mouse.move(5, 5);
    await run.save(panel);
    expect((await run.saved())[0].rows[0].cells.map(cell => cell.value)).toEqual(['V 1', '฿100']);
});
test('review 5: no link is chosen as the key for the Owner', async ({ run }) => {
    const page = await run.open(`${site}/brands-list`);
    const panel = await run.ready(page);
    await run.select(page, panel, '#list h2', 3);
    await run.save(panel);
    const data = await run.workspace();
    await data.getByRole('button', { name: 'DoomParfum CSV' }).click();
    await expect(data.locator('#map-link')).toHaveValue('');
    await expect(data.locator('#mapping-result')).toContainText('0 of 3 rows are complete');
    await expect(data.locator('#map-link')).toContainText('/brands/orr');
});
test('review 1: a doubtful column starts unticked and keeps its mark in every file', async ({ run }) => {
    const page = await run.open(`${site}/shifted`);
    const panel = await run.ready(page);
    await run.select(page, panel, '#list h2', 3);
    const card = panel.locator('.field-card', { hasText: 'Matched by position' }).nth(1);
    await expect(card.getByLabel('Include')).not.toBeChecked();
    await card.getByLabel('Include').check();
    await card.getByLabel(/^Column name/).fill('Year (check)');
    await run.save(panel);
    await expect(panel.locator('#result')).toContainText('need checking');
    const data = await run.workspace();
    expect((await run.file(data, '#csv')).text).toContain('(check)');
    await data.getByRole('button', { name: 'DoomParfum CSV' }).click();
    await expect(data.locator('#map-release_year')).toHaveValue('');
    await data.locator('#map-release_year').selectOption({ index: 2 });
    expect((await run.file(data, '#doomparfum-csv')).text).toContain('check release_year');
});
test('review 3: no perfume name is chosen when two columns could be it', async ({ run }) => {
    const page = await run.open(`${site}/twoheads`);
    const panel = await run.ready(page);
    await run.select(page, panel, '#list h3', 3);
    await run.save(panel);
    const data = await run.workspace();
    await data.getByRole('button', { name: 'DoomParfum CSV' }).click();
    await expect(data.locator('#map-perfume_name')).toContainText('Orr 1');
    await expect(data.locator('#map-perfume_name')).toHaveValue('');
});
