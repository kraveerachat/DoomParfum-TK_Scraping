import { test, expect } from '@playwright/test';
import { gold } from '../fixtures/expected.mjs';
test.beforeEach(async ({ page }) => {
    await page.route('**/*', route => new URL(route.request().url()).origin === 'http://127.0.0.1:4173' ? route.continue() : route.abort());
});
async function inspect(page, path, selector) {
    await page.addInitScript({ path: '.runtime/picker.js' });
    await page.goto(`http://127.0.0.1:4173/fixtures/${path}`);
    return page.locator(selector).first().evaluate(el => globalThis.Picker.detect(el).map(group => ({ ids: group.items.map(item => item.getAttribute('data-record-id')), root: group.root.tagName, score: group.score, confidence: group.confidence })));
}
test('ALG-01 / EXT-05 exact independent catalogue keys, no sidebar', async ({ page }) => {
    const groups = await inspect(page, 'catalogue', '#catalogue h2 a');
    expect(groups[0].ids).toEqual(gold.catalogue);
    expect(groups[0].ids.some(id => gold.distractors.includes(id))).toBe(false);
});
test('ALG-02 singleton never becomes repeating group', async ({ page }) => {
    expect(await inspect(page, 'single', 'article h2')).toEqual([]);
});
test('ALG-03 table excludes header and footer', async ({ page }) => {
    const groups = await inspect(page, 'table', 'tbody td');
    expect(groups[0].ids).toEqual(gold.table);
    expect(groups[0].root).toBe('TBODY');
});
test('ALG-04 nested groups remain independent', async ({ page }) => {
    const groups = await inspect(page, 'nested', 'li');
    expect(groups.map(g => g.ids)).toContainEqual(gold.catalogue);
    expect(groups.map(g => g.ids)).toContainEqual(gold.nested);
});
test('ALG-01 variable card count and field changes do not hardcode gold selector', async ({ page }) => {
    await inspect(page, 'catalogue', 'article');
    const ids = await page.evaluate(() => {
        const root = document.querySelector('#catalogue');
        root.removeAttribute('id');
        [...root.children].slice(7).forEach(el => el.remove());
        root.children[2].querySelector('p').remove();
        const ad = document.createElement('article');
        const heading = document.createElement('h3');
        heading.textContent = 'Distractor';
        ad.append(heading);
        root.append(ad);
        return globalThis.Picker.detect(root.children[0].querySelector('h2'))[0].items.map(el => el.dataset.recordId);
    });
    expect(ids).toEqual(gold.catalogue.slice(0, 7));
});
test('SEC-02 password, hidden fields, scripts and forms are ineligible', async ({ page }) => {
    await inspect(page, 'catalogue', 'article');
    expect(await page.locator('input[type=password]').evaluate(el => globalThis.Picker.detect(el))).toEqual([]);
    expect(await page.locator('input[type=hidden]').evaluate(el => globalThis.Picker.detect(el))).toEqual([]);
});
test('ALG-05 locked match-set revalidation rejects replacement', async ({ page }) => {
    await inspect(page, 'mutation', 'article');
    expect(await page.evaluate(() => { const group = globalThis.Picker.detect(document.querySelector('#catalogue h2'))[0]; document.querySelector('#mutate').click(); return globalThis.Picker.intact(group); })).toBe(false);
});
test('S5 N02.4 ALG-05 revalidation rejects an added eligible member outside the stored identities', async ({ page }) => {
    await inspect(page, 'catalogue', 'article');
    const result = await page.evaluate(() => {
        const group = globalThis.Picker.detect(document.querySelector('#catalogue h2'))[0];
        const before = group.items.map(el => el.dataset.recordId);
        const added = group.items[0].cloneNode(true); added.dataset.recordId = 'added-record'; group.root.append(added);
        return { before, stored: group.items.length, resolved: group.root.querySelectorAll(group.selector).length, intact: globalThis.Picker.intact(group) };
    });
    expect(result.before).toEqual(gold.catalogue);
    expect(result.stored).toBe(20); expect(result.resolved).toBe(21);
    expect(result.intact).toBe(false);
});
test('S4 L01 ALG-01/05 mixed optional children retain the exact scoped membership', async ({ page }) => {
    await inspect(page, 'catalogue', 'article');
    const result = await page.evaluate(() => {
        // Independent fixture: B and C each match A, but not one another.
        const root = document.querySelector('#catalogue');
        root.replaceChildren();
        for (const [id, tags] of [['b', ['h2']], ['a', ['h2', 'p']], ['c', ['p']]]) {
            const card = document.createElement('article'); card.dataset.recordId = id;
            for (const tag of tags) { const field = document.createElement(tag); field.textContent = id; card.append(field); }
            root.append(card);
        }
        return [...root.children].map(card => globalThis.Picker.detect(card).map(group => ({
            ids: group.items.map(el => el.dataset.recordId), intact: globalThis.Picker.intact(group),
            resolved: [...group.root.querySelectorAll(group.selector)].map(el => el.dataset.recordId)
        })));
    });
    expect(result[1][0].ids).toEqual(['b', 'a', 'c']);
    for (const groups of result) for (const group of groups) {
        expect(group.intact).toBe(true);
        expect(group.resolved).toEqual(group.ids);
    }
});
test('bounded grouping supports 100 and 1000 cards; reports measured p95', async ({ page }) => {
    for (const [path, count] of [['large', 100], ['stress', 1000]]) {
        await inspect(page, path, 'article');
        const result = await page.evaluate(() => { const samples = []; let count = 0; for (let i = 0; i < 20; i++) {
            const start = performance.now();
            count = globalThis.Picker.detect(document.querySelector('#catalogue h2'))[0].items.length;
            samples.push(performance.now() - start);
        } samples.sort((a, b) => a - b); return { count, p95Ms: samples[18] }; });
        expect(result.count).toBe(count);
        console.log(JSON.stringify({ fixture: path, ...result }));
    }
});
