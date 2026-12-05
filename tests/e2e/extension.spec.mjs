import { test as base, expect, chromium } from '@playwright/test';
import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { FIXTURE_V1_STAMP } from '../../packages/source-policy/src/index.ts';
// Automation cannot click the real Chrome/Brave toolbar. A separate test copy
// receives ONLY the exact fixture host permission and simulated gesture lease.
// Production manifest stays activeTab-only; EXT-01/02 require Owner evidence.
const test = base.extend({
    workbench: async ({}, use, testInfo) => {
        const root = path.resolve(testInfo.outputPath('extension'));
        await mkdir(root, { recursive: true });
        await cp(process.env.TKS_TEST_DIST || 'apps/extension/dist', root, { recursive: true });
        const manifest = JSON.parse(await readFile(path.join(root, 'manifest.json'), 'utf8'));
        manifest.host_permissions = ['http://127.0.0.1:4173/*'];
        manifest.optional_permissions = ['alarms']; // Removable permission for onRemoved lifecycle test only.
        await writeFile(path.join(root, 'manifest.json'), JSON.stringify(manifest));
        const context = await chromium.launchPersistentContext(testInfo.outputPath('profile'), { channel: 'chromium', headless: true, args: [`--disable-extensions-except=${root}`, `--load-extension=${root}`] });
        await context.route('**/*', route => { const url = route.request().url(); return url.startsWith('http://127.0.0.1:4173/') || url.startsWith('chrome-extension://') ? route.continue() : route.abort(); });
        const worker = context.serviceWorkers()[0] || await context.waitForEvent('serviceworker');
        worker.on('console', msg => console.log('worker:', msg.text()));
        const id = new URL(worker.url()).host;
        const source = await context.newPage();
        await source.goto('http://127.0.0.1:4173/fixtures/catalogue');
        const tabId = await worker.evaluate(async () => { const tabs = await chrome.tabs.query({}); return tabs.find(tab => tab.url === 'http://127.0.0.1:4173/fixtures/catalogue').id; });
        // Explicit popup fallback models real pointer clicks without activating a
        // panel tab in the source window. It does not claim native Side Panel QA.
        const popup = await worker.evaluate(async ({ id, tabId }) => {
            const popup = await chrome.windows.create({ url: `chrome-extension://${id}/sidepanel.html`, type: 'popup' });
            await chrome.storage.session.set({ [`fallback:${popup.id}`]: tabId });
            return popup;
        }, { id, tabId });
        const panel = context.pages().find(page => page.url() === `chrome-extension://${id}/sidepanel.html`) || await context.waitForEvent('page');
        await panel.waitForLoadState();
        panel.on('pageerror', error => console.log('panel-error:', error.message));
        await source.bringToFront();
        // STATUS has completed by now, including broker startup recovery.
        await expect(panel.locator('#message')).toContainText(/toolbar/i);
        const grant = async () => worker.evaluate(async ({ tabId, grantStamp }) => { const tab = await chrome.tabs.get(tabId); await chrome.storage.session.set({ [`lease:${tabId}`]: { tabId, url: tab.url, documentId: '', generation: 0, grantStamp } }); }, { tabId, grantStamp: FIXTURE_V1_STAMP });
        await grant();
        const action = async (name) => panel.locator(`#${name}`).evaluate(el => el.click());
        await use({ context, worker, source, panel, tabId, grant, action, popup });
        await context.close();
    }
});
async function live(w, action = 'STATUS', patch = {}) {
    return w.panel.evaluate(async ({ tabId, action, patch }) => {
        const status = await chrome.runtime.sendMessage({ v: 1, requestId: crypto.randomUUID(), action: 'STATUS', tabId, documentId: '', generation: 0 });
        return action === 'STATUS' ? status : chrome.runtime.sendMessage({ v: 1, requestId: crypto.randomUUID(), action, tabId, documentId: status.view.documentId, generation: status.view.generation, candidateRevision: status.view.candidateRevision, ...patch });
    }, { tabId: w.tabId, action, patch });
}
// Read-only CDP inspection of the closed root keeps production isolation intact.
// No test bridge, open-root build or added message action ships in the extension.
async function overlay(page, selector) {
    const cdp = await page.context().newCDPSession(page);
    try {
        const { root } = await cdp.send('DOM.getDocument', { depth: -1, pierce: true });
        const find = node => {
            if (node.attributes?.includes('data-tks-overlay')) return node.shadowRoots?.[0];
            for (const child of [...(node.children || []), ...(node.shadowRoots || [])]) { const result = find(child); if (result) return result; }
        };
        const shadow = find(root);
        if (!shadow) return { count: 0, rects: [] };
        const { object } = await cdp.send('DOM.resolveNode', { nodeId: shadow.nodeId });
        const { result } = await cdp.send('Runtime.callFunctionOn', { objectId: object.objectId,
            functionDeclaration: 'function(selector) { const nodes = [...this.querySelectorAll(selector)]; return {count:nodes.length,rects:nodes.map(node=>{const r=node.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height};})}; }',
            arguments: [{ value: selector }], returnByValue: true });
        return result.value;
    } finally { await cdp.detach(); }
}
test('S4 M01 real pointer travel preserves a locked reviewed group and rejects stale revisions', async ({ workbench: w }) => {
    await select(w);
    const revision = (await live(w)).view.candidateRevision;
    await w.source.locator('aside article').first().hover();
    const stale = await live(w, 'CONFIRM', { candidateRevision: revision });
    expect(stale.ok).toBe(false);
    expect(stale.error.code).toBe('STALE_DOCUMENT');
    expect(stale.view.confirmed).toBe(false);
    await w.source.locator('#catalogue h2 a').first().click();
    await expect(w.panel.locator('#state')).toHaveText('locked');
    const lockedRevision = (await live(w)).view.candidateRevision;
    await w.source.locator('aside article').first().hover();
    await w.source.mouse.move(1279, 799);
    expect((await live(w)).view.candidateRevision).toBe(lockedRevision);
    await w.panel.locator('#confirm').click();
    await expect(w.panel.locator('#message')).toContainText('Selection confirmed');
    expect((await live(w)).view.recordIds).toEqual(Array.from({ length: 20 }, (_, i) => `p${String(i + 1).padStart(2, '0')}`));
});
test('S4 M01/L06 trusted singleton lock survives pointer travel and Manual clears prior history', async ({ workbench: w }) => {
    await w.source.goto('http://127.0.0.1:4173/fixtures/nested'); await w.grant();
    await w.action('start'); await expect(w.panel.locator('#state')).toHaveText('selecting');
    await w.source.locator('li').first().click(); await expect(w.panel.locator('#state')).toHaveText('locked');
    await w.action('child'); await expect(w.panel.locator('#count')).toHaveText('3');
    await w.action('parent'); await expect(w.panel.locator('#count')).toHaveText('20');
    await w.panel.locator('#record').evaluate(el => { el.value = 'p01'; }); await w.action('exclude');
    await expect(w.panel.locator('#count')).toHaveText('19');
    await w.panel.locator('#record').evaluate(el => { el.value = 'p02'; }); await w.action('exclude');
    await expect(w.panel.locator('#count')).toHaveText('18');
    await w.panel.locator('#manual').click(); await expect(w.panel.locator('#confidence')).toHaveText('manual');
    await w.action('undo');
    let state = (await live(w)).view;
    expect(state.count).toBe(1); expect(state.candidateIndex).toBe(0); expect(state.candidateTotal).toBe(1); expect(state.excludedIds).toEqual([]);
    await w.source.goto('http://127.0.0.1:4173/fixtures/single'); await w.grant();
    await w.action('start'); await expect(w.panel.locator('#state')).toHaveText('selecting');
    // Add a visible record padding target; child text would intentionally lock
    // that child as the singleton rather than its parent record.
    await w.source.locator('[data-record-id="only-record"]').evaluate(el => { el.style.padding = '20px'; });
    await w.source.locator('[data-record-id="only-record"]').click({ position: { x: 5, y: 5 } });
    await expect(w.panel.locator('#state')).toHaveText('locked');
    await w.source.locator('header h1').hover(); await w.source.mouse.move(1279, 799);
    await w.panel.locator('#manual').click(); await expect(w.panel.locator('#count')).toHaveText('1');
    state = (await live(w)).view;
    expect(state.recordIds).toEqual(['only-record']);
    await w.panel.locator('#confirm').click(); await expect(w.panel.locator('#message')).toContainText('Selection confirmed');
});
async function nestedChild(w, { focusable = false } = {}) {
    await w.source.goto('http://127.0.0.1:4173/fixtures/nested');
    if (focusable) await w.source.locator('li').evaluateAll(items => items.forEach(item => { item.tabIndex = 0; }));
    await w.grant(); await w.action('start');
    await expect(w.panel.locator('#state')).toHaveText('selecting');
    await w.source.locator('li').first().hover(); await expect(w.panel.locator('#count')).toHaveText('20');
    await w.action('child'); await expect(w.panel.locator('#count')).toHaveText('3');
}
async function syncPanel(w) {
    const view = (await live(w)).view;
    // Observe the app's next real polling reply, not a blind delay or a direct
    // command that leaves the rendered panel holding an older action snapshot.
    await w.panel.evaluate(view => new Promise((resolve, reject) => {
        const original = chrome.runtime.sendMessage;
        const timer = setTimeout(() => { chrome.runtime.sendMessage = original; reject(Error('Panel did not synchronize')); }, 5000);
        chrome.runtime.sendMessage = async request => {
            const reply = await original.call(chrome.runtime, request);
            if (request.action === 'STATUS' && reply.view?.generation === view.generation && reply.view?.candidateRevision === view.candidateRevision) {
                chrome.runtime.sendMessage = original; clearTimeout(timer);
                setTimeout(resolve, 0); // allow the app's promise continuation/render first
            }
            return reply;
        };
    }), view);
    return view;
}
async function steppedNested(w, origin) {
    await w.source.goto('http://127.0.0.1:4173/fixtures/nested'); await w.grant(); await w.action('start');
    await expect(w.panel.locator('#state')).toHaveText('selecting');
    const article = await w.source.locator('#catalogue article').first().boundingBox();
    const heading = await w.source.locator('#catalogue h2').first().boundingBox();
    const li = await w.source.locator('li').first().boundingBox();
    const start = origin === 'article' ? { x: article.x + 3, y: article.y + 3 }
        : origin === 'heading' ? { x: heading.x + 8, y: heading.y + 8 } : { x: 2, y: li.y + 12 };
    await w.source.mouse.move(start.x, start.y, { steps: 10 });
    await w.source.waitForTimeout(60);
    await w.source.mouse.move(li.x + 14, li.y + 12, { steps: 30 });
    await w.source.waitForTimeout(80); // deliver final pointer frame before observing broker state
    await expect(w.panel.locator('#count')).toHaveText('20');
    const before = await syncPanel(w);
    await expect.poll(() => w.panel.locator('#child').isEnabled()).toBe(before.candidateTotal > 1);
    return { before, point: { x: li.x + 14, y: li.y + 12 } };
}
for (const origin of ['article', 'heading', 'page']) test(`S6 D01 stepped ${origin} to li discovers Child and preserves its trusted lock`, async ({ workbench: w }) => {
    const { before, point } = await steppedNested(w, origin);
    const reply = await live(w, 'CHILD'); // exercise real boundary even when defective UI disables Child
    console.log('S6_POINTER_OBSERVATION ' + JSON.stringify({ origin, before: { total: before.candidateTotal, count: before.count, scope: before.scope, index: before.candidateIndex }, after: { total: reply.view.candidateTotal, count: reply.view.count, scope: reply.view.scope, index: reply.view.candidateIndex } }));
    expect(before.candidateTotal).toBe(2);
    expect(before.scope).toBe('section > article');
    await expect(w.panel.locator('#count')).toHaveText('3');
    expect(reply.view.scope).toBe('ul > li'); expect(reply.view.candidateIndex).toBe(1);
    expect(reply.view.recordIds).toEqual(['note-a', 'note-b', 'note-c']);
    // PLAN-004: pointer preview does not grant Enter authority.
    await w.source.mouse.click(point.x, point.y);
    await expect(w.panel.locator('#state')).toHaveText('locked');
    expect((await live(w)).view.count).toBe(3); expect((await live(w)).view.candidateTotal).toBe(2);
    await w.panel.locator('#confirm').click(); await expect(w.panel.locator('#message')).toContainText('Selection confirmed');
});
test('S6 D01 same-target and sibling-li motion preserve explicit Child and parent transitions', async ({ workbench: w }) => {
    const { point } = await steppedNested(w, 'article');
    await w.action('child'); await expect(w.panel.locator('#count')).toHaveText('3');
    const reviewed = (await live(w)).view;
    await w.source.mouse.move(point.x + 2, point.y + 2, { steps: 4 }); await w.source.waitForTimeout(60);
    expect((await live(w)).view.candidateRevision).toBe(reviewed.candidateRevision);
    const sibling = await w.source.locator('li').nth(1).boundingBox();
    await w.source.mouse.move(sibling.x + 14, sibling.y + 12, { steps: 12 }); await w.source.waitForTimeout(80);
    let current = (await live(w)).view;
    expect(current.count).toBe(3); expect(current.scope).toBe('ul > li'); expect(current.candidateIndex).toBe(1); expect(current.candidateTotal).toBe(2);
    await syncPanel(w);
    await w.action('parent'); await expect(w.panel.locator('#count')).toHaveText('20');
    await w.action('child'); await expect(w.panel.locator('#count')).toHaveText('3');
    await w.action('parent'); await expect(w.panel.locator('#count')).toHaveText('20');
    await w.source.mouse.click(sibling.x + 14, sibling.y + 12);
    await expect(w.panel.locator('#state')).toHaveText('locked');
    current = (await live(w)).view;
    expect(current.count).toBe(20); expect(current.candidateTotal).toBe(2); expect(current.candidateIndex).toBe(0);
    await w.panel.locator('#confirm').click(); await expect(w.panel.locator('#message')).toContainText('Selection confirmed');
});
test('S6 D01 refresh preserves valid exclusions and clears positional Undo history', async ({ workbench: w }) => {
    await steppedNested(w, 'heading');
    await live(w, 'EXCLUDE', { recordId: 'p01' }); await live(w, 'EXCLUDE', { recordId: 'p02' });
    await expect(w.panel.locator('#count')).toHaveText('18');
    const sibling = await w.source.locator('li').nth(1).boundingBox();
    await w.source.mouse.move(sibling.x + 14, sibling.y + 12, { steps: 12 }); await w.source.waitForTimeout(80);
    let current = (await live(w)).view;
    expect(current.count).toBe(18); expect(current.excludedIds).toEqual(['p01', 'p02']); expect(current.candidateTotal).toBe(2);
    await live(w, 'UNDO'); current = (await live(w)).view;
    expect(current.count).toBe(18); expect(current.excludedIds).toEqual(['p01', 'p02']); expect(current.candidateIndex).toBe(0);
    await w.source.locator('li').nth(1).click(); await expect(w.panel.locator('#state')).toHaveText('locked');
    await w.panel.locator('#confirm').click(); await expect(w.panel.locator('#message')).toContainText('Selection confirmed');
});
test('S6 D01 changed alternative identities cannot be restored by Undo after refresh', async ({ workbench: w }) => {
    await steppedNested(w, 'article');
    await w.action('child'); await expect(w.panel.locator('#count')).toHaveText('3');
    await live(w, 'EXCLUDE', { recordId: 'note-a' }); await live(w, 'EXCLUDE', { recordId: 'note-b' });
    await syncPanel(w);
    await w.action('parent'); await expect(w.panel.locator('#count')).toHaveText('20');
    const nextRecord = w.source.locator('#catalogue article').nth(1);
    const next = await nextRecord.locator('li').first().boundingBox();
    await w.source.mouse.move(next.x + 14, next.y + 12, { steps: 30 }); await w.source.waitForTimeout(80);
    await live(w, 'UNDO');
    const current = (await live(w)).view;
    expect(current.count).toBe(20); expect(current.candidateIndex).toBe(0); expect(current.candidateTotal).toBe(2); expect(current.excludedIds).toEqual([]);
    await syncPanel(w);
    await w.action('child'); await expect(w.panel.locator('#count')).toHaveText('3');
    const expected = await nextRecord.locator('ul').boundingBox();
    await expect.poll(async () => Math.abs((await overlay(w.source, '.group')).rects[0].x - expected.x)).toBeLessThan(2);
    await w.source.mouse.click(next.x + 14, next.y + 12); await expect(w.panel.locator('#state')).toHaveText('locked');
    await w.panel.locator('#confirm').click(); await expect(w.panel.locator('#message')).toContainText('Selection confirmed');
});
test('S6 D01 absent explicit scope stays reviewed until deliberate Parent or Reselect', async ({ workbench: w }) => {
    await steppedNested(w, 'article'); await w.action('child'); await expect(w.panel.locator('#count')).toHaveText('3');
    await live(w, 'EXCLUDE', { recordId: 'note-a' });
    const heading = await w.source.locator('#catalogue h2').first().boundingBox();
    await w.source.mouse.move(heading.x + 10, heading.y + 8, { steps: 25 }); await w.source.waitForTimeout(80);
    let current = (await live(w)).view;
    expect(current.count).toBe(2); expect(current.scope).toBe('ul > li'); expect(current.candidateTotal).toBe(2);
    expect(current.excludedIds).toEqual(['note-a']); expect(current.recordIds).toEqual(['note-b', 'note-c']);
    await w.source.keyboard.press('Enter');
    current = (await live(w)).view; expect(current.state).toBe('selecting'); expect(current.count).toBe(2); expect(current.confirmed).toBe(false);
    await syncPanel(w);
    await w.action('parent'); await expect(w.panel.locator('#count')).toHaveText('20');
    await w.source.locator('#catalogue h2 a').first().click(); await expect(w.panel.locator('#state')).toHaveText('locked');
    await w.panel.locator('#confirm').click(); await expect(w.panel.locator('#message')).toContainText('Selection confirmed');
});

test('S19 R02 R04 R05 R06 Selecting trace retains scope and rejects incompatible approval history', async ({ workbench: w }) => {
    await steppedNested(w, 'article');
    await w.panel.locator('#child').click();
    await expect(w.panel.locator('#count')).toHaveText('3');
    await expect(w.panel.locator('#state')).toHaveText('selecting');
    const first = w.source.locator('#catalogue article').first();
    const observations = [];
    const snapshot = async id => {
        const view = await syncPanel(w);
        observations.push({ id, state: view.state, count: view.count, scope: view.scope, recordIds: view.recordIds,
            excludedIds: view.excludedIds, revision: view.candidateRevision, confirmed: view.confirmed });
        return view;
    };
    for (let i = 0; i < 3; i++) {
        const li = await first.locator('li').nth(i).boundingBox();
        await w.source.mouse.move(li.x + 14, li.y + 12, { steps: 12 });
        await w.source.waitForTimeout(80); // deliver actual pointer frame before reading state
        const view = await snapshot(`R02-sibling-${i}`);
        expect(view.state).toBe('selecting'); expect(view.count).toBe(3); expect(view.scope).toBe('ul > li');
        expect(view.recordIds).toEqual(['note-a', 'note-b', 'note-c']); expect(view.confirmed).toBe(false);
    }
    await w.panel.locator('summary').click();
    await w.panel.locator('#record').selectOption('note-a');
    await w.panel.locator('#exclude').click();
    await expect(w.panel.locator('#count')).toHaveText('2');
    const leaf = await first.locator('li').first().boundingBox();
    await w.source.mouse.move(leaf.x + 14, leaf.y + 12, { steps: 12 });
    await w.source.waitForTimeout(80);
    const excluded = await snapshot('R05-excluded-travel');
    expect(excluded.state).toBe('selecting'); expect(excluded.scope).toBe('ul > li');
    expect(excluded.recordIds).toEqual(['note-b', 'note-c']); expect(excluded.excludedIds).toEqual(['note-a']);
    await w.source.bringToFront();
    expect(await w.source.evaluate(() => document.hasFocus() && !document.activeElement?.closest('button,input,textarea,select,form'))).toBe(true);
    const heading = await first.locator('h2').boundingBox();
    await w.source.mouse.move(heading.x + 10, heading.y + 8, { steps: 25 });
    await w.source.waitForTimeout(80);
    await expect(w.panel.locator('#state')).toHaveText('selecting');
    await w.source.evaluate(() => {
        window.s19Enter = null;
        window.addEventListener('keydown', event => {
            if (event.key === 'Enter') window.s19Enter = { trusted: event.isTrusted, focused: document.hasFocus(), target: event.target.tagName };
        }, { capture: true, once: true });
    });
    await w.source.keyboard.press('Enter');
    expect(await w.source.evaluate(() => window.s19Enter)).toMatchObject({ trusted: true, focused: true });
    const rejected = await snapshot('R04-outside-Enter');
    expect(rejected.state).toBe('selecting'); expect(rejected.count).toBe(2); expect(rejected.scope).toBe('ul > li');
    expect(rejected.confirmed).toBe(false); expect(rejected.message).toContain('Hover is preview only.');
    await expect(w.panel.locator('#confirm')).toBeDisabled();
    await expect(w.source).toHaveURL('http://127.0.0.1:4173/fixtures/nested');
    await w.panel.locator('#parent').click();
    await expect(w.panel.locator('#count')).toHaveText('20');
    const parent = await snapshot('R06-before-new-target');
    expect(parent.state).toBe('selecting');
    const next = w.source.locator('#catalogue article').nth(1);
    const nextLi = await next.locator('li').first().boundingBox();
    await w.source.mouse.move(nextLi.x + 14, nextLi.y + 12, { steps: 30 });
    await w.source.waitForTimeout(80);
    const refreshed = await snapshot('R06-new-target');
    expect(refreshed.candidateRevision).toBeGreaterThan(parent.candidateRevision);
    await w.panel.locator('#undo').click();
    const undone = await snapshot('R06-after-Undo');
    expect(undone.state).toBe('selecting'); expect(undone.count).toBe(20);
    expect(undone.excludedIds).toEqual([]); expect(undone.confirmed).toBe(false);
    await w.panel.locator('#child').click();
    const child = await snapshot('R06-new-Child');
    expect(child.state).toBe('selecting'); expect(child.count).toBe(3); expect(child.excludedIds).toEqual([]);
    const expected = await next.locator('ul').boundingBox();
    const actual = (await overlay(w.source, '.group')).rects[0];
    expect(Math.abs(actual.x - expected.x)).toBeLessThan(2); expect(Math.abs(actual.y - expected.y)).toBeLessThan(2);
    // A prior scope/revision must not approve this different root, even though its local note IDs coincide.
    const stale = await live(w, 'CONFIRM', { candidateRevision: excluded.candidateRevision });
    expect(stale.ok).toBe(false); expect(stale.error.code).toBe('STALE_DOCUMENT');
    expect(stale.view.confirmed).toBe(false); expect(stale.view.state).toBe('selecting');
    await expect(w.panel.locator('#confirm')).toBeDisabled();
    console.log('S19_SELECTING_TRACE ' + JSON.stringify(observations));
});

async function r04Setup(w, { focusable = false, control = false, embedded = null } = {}) {
    await w.source.goto('http://127.0.0.1:4173/fixtures/nested');
    if (focusable) await w.source.locator('#catalogue article li').evaluateAll(items => items.forEach(item => { item.tabIndex = 0; }));
    if (control) await w.source.locator('header').evaluate(header => {
        const button = document.createElement('button'); button.id = 'r04-control'; button.textContent = 'Synthetic page control'; header.append(button);
    });
    if (embedded) await w.source.evaluate(async tag => {
        const element = document.createElement(tag); element.id = 'r04-embedded';
        element.style.cssText = 'position:fixed;right:0;top:0;width:300px;height:300px;border:0;z-index:10;background:#fdd';
        const ready = tag === 'iframe' ? new Promise(resolve => element.addEventListener('load', resolve, { once: true })) : Promise.resolve();
        if (tag === 'iframe') element.srcdoc = '<body style="margin:0;background:#fdd">Owned same-origin synthetic frame</body>';
        document.body.append(element); await ready;
    }, embedded);
    await w.grant(); await w.action('start');
    await expect(w.panel.locator('#state')).toHaveText('selecting');
    await w.source.locator('#catalogue article li').first().hover();
    await expect(w.panel.locator('#count')).toHaveText('20');
    await w.panel.locator('#child').click();
    if (!await w.panel.locator('details').evaluate(el => el.open)) await w.panel.locator('summary').click();
    await w.panel.locator('#record').selectOption('note-a'); await w.panel.locator('#exclude').click();
    await expect(w.panel.locator('#count')).toHaveText('2');
    await w.source.bringToFront(); await w.source.locator('#catalogue article li').first().hover();
    const view = await syncPanel(w); // settle setup, never insert a wait between the race inputs
    expect(view.state).toBe('selecting'); expect(view.excludedIds).toEqual(['note-a']);
    await w.source.evaluate(() => {
        window.r04Input = [];
        for (const type of ['pointermove', 'pointerout', 'pointerover', 'keydown']) window.addEventListener(type, event => {
            window.r04Input.push({ type, key: event.key || null, trusted: event.isTrusted,
                tag: event.target?.tagName || null, record: event.target instanceof Element ? event.target.closest('[data-record-id]')?.getAttribute('data-record-id') || null : null,
                related: event.relatedTarget?.tagName || null, x: event.clientX ?? null, y: event.clientY ?? null,
                outsideDocument: type === 'pointerout' && event.relatedTarget === null });
        }, { capture: true });
    });
    return view;
}
async function r04RapidKey(w, point, key = 'Enter') {
    const cdp = await w.context.newCDPSession(w.source);
    try {
        // Ordered packets, no intervening inspection/frame wait, virtual-time control or runtime patch.
        await Promise.all([
            cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', ...point }),
            cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', key, code: key, windowsVirtualKeyCode: key === 'Enter' ? 13 : 27 })
        ]);
        await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key, code: key, windowsVirtualKeyCode: key === 'Enter' ? 13 : 27 });
    } finally { await cdp.detach(); }
}
for (const destination of ['heading', 'other-group']) test(`S21 R04 rapid ${destination} Enter rejects stale Child authority`, async ({ workbench: w }) => {
    const observations = [];
    for (let attempt = 0; attempt < 3; attempt++) {
        const before = await r04Setup(w);
        const target = destination === 'heading' ? w.source.locator('#catalogue h2').first() : w.source.locator('#catalogue article').nth(1).locator('li').first();
        const box = await target.boundingBox();
        await r04RapidKey(w, { x: box.x + 10, y: box.y + 8 });
        const after = (await live(w)).view;
        const events = await w.source.evaluate(() => window.r04Input);
        observations.push({ attempt, before: { state: before.state, revision: before.candidateRevision }, after, events });
        console.log('S21_R04_RACE ' + JSON.stringify({ destination, ...observations.at(-1) }));
    }
    // Preserve the original negative assertion; never accept Locked as a diagnostic "PASS".
    for (const { after, events } of observations) {
        expect(events.some(event => event.type === 'pointermove' && event.trusted)).toBe(true);
        expect(events.some(event => event.key === 'Enter' && event.trusted)).toBe(true);
        expect(after.state).toBe('selecting'); expect(after.count).toBe(2); expect(after.scope).toBe('ul > li');
        expect(after.excludedIds).toEqual(['note-a']); expect(after.recordIds).toEqual(['note-b', 'note-c']); expect(after.confirmed).toBe(false);
    }
    await syncPanel(w); await expect(w.panel.locator('#confirm')).toBeDisabled();
    // Local note IDs repeat in every card: verify the actual retained root, not counts/IDs alone.
    const retained = await w.source.locator('#catalogue article').first().locator('ul').boundingBox();
    await expect.poll(async () => {
        const actual = (await overlay(w.source, '.group')).rects[0];
        return !!actual && Math.abs(actual.x - retained.x) < 2 && Math.abs(actual.y - retained.y) < 2;
    }).toBe(true);
    await expect(w.source).toHaveURL('http://127.0.0.1:4173/fixtures/nested');
});
for (const destination of ['document-exit', 'page-control']) test(`S21 R04 ${destination} Enter has no stale target`, async ({ workbench: w }) => {
    await r04Setup(w, { control: destination === 'page-control' });
    const box = await w.source.locator(destination === 'page-control' ? '#r04-control' : '#catalogue h2').first().boundingBox();
    await r04RapidKey(w, { x: destination === 'document-exit' ? -10 : box.x + 10, y: box.y + 8 });
    const after = (await live(w)).view;
    const events = await w.source.evaluate(() => window.r04Input);
    console.log('S21_R04_INVALID ' + JSON.stringify({ destination, after, events }));
    if (destination === 'document-exit') expect(events.some(event => event.outsideDocument && event.trusted)).toBe(true);
    expect(after.state).toBe('selecting'); expect(after.count).toBe(2); expect(after.confirmed).toBe(false);
    await syncPanel(w); await expect(w.panel.locator('#confirm')).toBeDisabled();
});
test('S21 R04 rapid inside-scope hover Enter rejects; mouse lock retains exact Child filters', async ({ workbench: w }) => {
    await r04Setup(w);
    const box = await w.source.locator('#catalogue article li').nth(1).boundingBox();
    await r04RapidKey(w, { x: box.x + 10, y: box.y + 8 });
    let view = (await live(w)).view;
    expect(view.state).toBe('selecting'); expect(view.count).toBe(2); expect(view.recordIds).toEqual(['note-b', 'note-c']);
    await syncPanel(w); await expect(w.panel.locator('#confirm')).toBeDisabled();
    await w.source.locator('#catalogue article li').nth(1).click();
    expect((await live(w)).view.state).toBe('locked');
    await w.action('reselect'); await w.source.locator('#catalogue article li').first().hover();
    await w.panel.locator('#child').click();
    await w.source.locator('#catalogue article li').nth(1).click();
    view = (await live(w)).view;
    expect(view.state).toBe('locked'); expect(view.count).toBe(3); expect(view.scope).toBe('ul > li');
});
for (const redirect of [false, true]) test(`S21 R04 trusted keyboard scope ${redirect ? 'rejects redirected focus' : 'wins over outside pointer'}`, async ({ workbench: w }) => {
    await r04Setup(w, { focusable: true });
    await w.source.locator('#catalogue h2 a').first().hover();
    const selector = '#catalogue article:first-child li:nth-child(2)';
    let reached = false;
    for (let step = 0; step < 20; step++) {
        await w.source.keyboard.press('Tab');
        if (await w.source.evaluate(selector => document.activeElement.matches(selector), selector)) { reached = true; break; }
    }
    expect(reached).toBe(true);
    if (redirect) await w.source.locator('#catalogue h2 a').first().focus(); // page focus alone cannot grant a new target
    await w.source.keyboard.press('Enter');
    const view = (await live(w)).view;
    expect(view.state).toBe(redirect ? 'selecting' : 'locked'); expect(view.count).toBe(2);
    expect(view.excludedIds).toEqual(['note-a']); expect(view.confirmed).toBe(false);
    console.log('S21_R04_KEYBOARD ' + JSON.stringify({ redirect, view }));
});
for (const mutation of ['remove', 'hide']) test(`S21 R04 ${mutation} during pending input invalidates without stale lock`, async ({ workbench: w }) => {
    await r04Setup(w);
    const box = await w.source.locator('#catalogue article li').nth(1).boundingBox();
    await w.source.evaluate(mutation => document.addEventListener('pointermove', event => {
        const item = event.target.closest('li');
        if (event.isTrusted && item) { if (mutation === 'remove') item.remove(); else item.hidden = true; }
    }, { capture: true, once: true }), mutation);
    await r04RapidKey(w, { x: box.x + 10, y: box.y + 8 });
    const view = (await live(w)).view;
    expect(view.state).toBe('error'); expect(view.count).toBe(0); expect(view.confirmed).toBe(false);
    await expect(w.source.locator('[data-tks-overlay]')).toHaveCount(0);
    await w.source.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    expect((await live(w)).view.state).toBe('error');
});
test('S21 R04 Escape clears pending authority and fresh Enter cannot resurrect it', async ({ workbench: w }) => {
    await r04Setup(w);
    const box = await w.source.locator('#catalogue h2').first().boundingBox();
    await r04RapidKey(w, { x: box.x + 10, y: box.y + 8 }, 'Escape');
    await expect(w.source.locator('[data-tks-overlay]')).toHaveCount(0);
    await w.source.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    let view = (await live(w)).view;
    expect(view.state).toBe('idle'); expect(view.count).toBe(0);
    await w.action('start'); await w.source.bringToFront(); await w.source.keyboard.press('Enter');
    view = (await live(w)).view;
    expect(view.state).toBe('selecting'); expect(view.count).toBe(0); expect(view.confirmed).toBe(false);
});
test('S21 R04 document exit preserves same-target Undo history', async ({ workbench: w }) => {
    await r04Setup(w);
    await live(w, 'INCLUDE', { recordId: 'note-a' });
    await live(w, 'EXCLUDE', { recordId: 'note-a' });
    const box = await w.source.locator('#catalogue article li').first().boundingBox();
    await w.source.mouse.move(-10, box.y + 8);
    await w.source.mouse.move(box.x + 10, box.y + 8);
    await w.source.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    await live(w, 'UNDO');
    const view = (await live(w)).view;
    expect(view.state).toBe('selecting'); expect(view.count).toBe(3); expect(view.excludedIds).toEqual([]);
    expect(view.scope).toBe('ul > li'); expect(view.confirmed).toBe(false);
});

const r22Frames = page => page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
async function r22FramePoint(w) {
    const box = await w.source.locator('#r04-embedded').boundingBox();
    expect(box, 'owned embedded fixture must expose a real hit-test surface').not.toBeNull();
    return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
}
async function r22Retained(w, label) {
    const view = (await live(w)).view;
    const events = await w.source.evaluate(() => window.r04Input);
    console.log('S22_F1 ' + JSON.stringify({ label, view, events }));
    expect(view.state).toBe('selecting'); expect(view.count).toBe(2); expect(view.scope).toBe('ul > li');
    expect(view.recordIds).toEqual(['note-b', 'note-c']); expect(view.excludedIds).toEqual(['note-a']); expect(view.confirmed).toBe(false);
    await syncPanel(w); await expect(w.panel.locator('#confirm')).toBeDisabled();
    await expect(w.source).toHaveURL('http://127.0.0.1:4173/fixtures/nested');
    const retained = await w.source.locator('#catalogue article').first().locator('ul').boundingBox();
    await expect.poll(async () => {
        const actual = (await overlay(w.source, '.group')).rects[0];
        return !!actual && Math.abs(actual.x - retained.x) < 2 && Math.abs(actual.y - retained.y) < 2;
    }).toBe(true);
    return view;
}
for (const mode of ['rapid', 'rested']) test(`S22 F1 same-origin iframe ${mode} entry rejects stale Enter`, async ({ workbench: w }) => {
    await r04Setup(w, { embedded: 'iframe' });
    await w.source.locator('#catalogue article li').nth(1).hover(); await r22Frames(w.source);
    const point = await r22FramePoint(w);
    if (mode === 'rapid') await r04RapidKey(w, point);
    else {
        await w.source.mouse.move(point.x, point.y);
        await w.source.waitForTimeout(300); await r22Frames(w.source); // explicit rested negative, not a runtime fix
        await w.source.keyboard.press('Enter');
    }
    expect(await w.source.evaluate(({ x, y }) => document.elementFromPoint(x, y)?.id, point)).toBe('r04-embedded');
    const events = await w.source.evaluate(() => window.r04Input);
    expect(events.some(event => event.trusted && (event.tag === 'IFRAME' || event.related === 'IFRAME'))).toBe(true);
    await r22Retained(w, `iframe-${mode}`);
});
test('S22 F1 return from iframe to valid LI permits a fresh legitimate lock', async ({ workbench: w }) => {
    await r04Setup(w, { embedded: 'iframe' });
    const point = await r22FramePoint(w);
    await w.source.mouse.move(point.x, point.y); await r22Frames(w.source); await w.source.keyboard.press('Enter');
    await r22Retained(w, 'before-return');
    const item = await w.source.locator('#catalogue article li').nth(1).boundingBox();
    await r04RapidKey(w, { x: item.x + 10, y: item.y + 8 });
    await r22Retained(w, 'return-hover-no-authority');
    await w.source.mouse.click(item.x + 10, item.y + 8);
    const view = (await live(w)).view;
    expect(view.state).toBe('locked'); expect(view.count).toBe(2); expect(view.scope).toBe('ul > li');
    expect(view.excludedIds).toEqual(['note-a']); expect(view.confirmed).toBe(false);
    await syncPanel(w); await expect(w.panel.locator('#confirm')).toBeEnabled();
});
for (const order of ['keyboard-before-frame', 'keyboard-after-frame']) test(`S22 F1 ${order} respects latest trusted modality`, async ({ workbench: w }) => {
    await r04Setup(w, { focusable: true, embedded: 'iframe' });
    const point = await r22FramePoint(w);
    if (order === 'keyboard-after-frame') { await w.source.mouse.move(point.x, point.y); await r22Frames(w.source); }
    const selector = '#catalogue article:first-child li:nth-child(2)';
    let reached = false;
    for (let step = 0; step < 20; step++) {
        await w.source.keyboard.press('Tab');
        if (await w.source.evaluate(selector => document.activeElement.matches(selector), selector)) { reached = true; break; }
    }
    expect(reached).toBe(true);
    if (order === 'keyboard-before-frame') {
        await r04RapidKey(w, point);
        await r22Retained(w, order);
    } else {
        await w.source.keyboard.press('Enter');
        const view = (await live(w)).view;
        expect(view.state).toBe('locked'); expect(view.count).toBe(2); expect(view.excludedIds).toEqual(['note-a']);
    }
});
test('S22 F1 iframe boundary cleanup cannot restore old authority after Escape', async ({ workbench: w }) => {
    await r04Setup(w, { embedded: 'iframe' });
    await r04RapidKey(w, await r22FramePoint(w), 'Escape');
    await r22Frames(w.source);
    expect((await live(w)).view.state).toBe('idle'); await expect(w.source.locator('[data-tks-overlay]')).toHaveCount(0);
    await w.action('start'); await w.source.bringToFront(); await w.source.keyboard.press('Enter');
    const view = (await live(w)).view;
    expect(view.state).toBe('selecting'); expect(view.count).toBe(0); expect(view.excludedIds).toEqual([]); expect(view.confirmed).toBe(false);
});
test('S22 F1 unloaded object surface fails closed without child access', async ({ workbench: w }) => {
    await r04Setup(w, { embedded: 'object' }); // no data/src, loaded plug-in or external origin
    const point = await r22FramePoint(w);
    await r04RapidKey(w, point);
    expect(await w.source.evaluate(({ x, y }) => document.elementFromPoint(x, y)?.closest('object')?.tagName, point)).toBe('OBJECT');
    await r22Retained(w, 'object');
});
test('S6 D01 discovery refresh rejects old revision instead of confirming another scope', async ({ workbench: w }) => {
    await w.source.goto('http://127.0.0.1:4173/fixtures/nested'); await w.grant(); await w.action('start');
    await expect(w.panel.locator('#state')).toHaveText('selecting');
    const article = await w.source.locator('#catalogue article').first().boundingBox();
    await w.source.mouse.move(article.x + 3, article.y + 3, { steps: 10 }); await w.source.waitForTimeout(80);
    const before = (await live(w)).view; expect(before.candidateTotal).toBe(1);
    const li = await w.source.locator('li').first().boundingBox();
    await w.source.mouse.move(li.x + 14, li.y + 12, { steps: 30 }); await w.source.waitForTimeout(80);
    expect((await live(w)).view.candidateTotal).toBe(2);
    await live(w, 'CHILD'); await expect(w.panel.locator('#count')).toHaveText('3');
    await w.source.locator('li').first().click(); await expect(w.panel.locator('#state')).toHaveText('locked');
    const stale = await live(w, 'CONFIRM', { candidateRevision: before.candidateRevision });
    expect(stale.ok).toBe(false); expect(stale.error.code).toBe('STALE_DOCUMENT'); expect(stale.view.count).toBe(3); expect(stale.view.confirmed).toBe(false);
    await w.panel.locator('#confirm').click(); await expect(w.panel.locator('#message')).toContainText('Selection confirmed');
});
test('S6 D01 refreshed candidate membership still invalidates replaced items', async ({ workbench: w }) => {
    await steppedNested(w, 'page'); await w.action('child'); await expect(w.panel.locator('#count')).toHaveText('3');
    await w.source.locator('li').first().evaluate(el => el.replaceWith(el.cloneNode(true)));
    const reply = await live(w, 'CONFIRM');
    expect(reply.ok).toBe(false); expect(reply.view.confirmed).toBe(false); expect(reply.view.state).toBe('error'); expect(reply.view.count).toBe(0);
    await expect(w.source.locator('[data-tks-overlay]')).toHaveCount(0);
});
test('S6 D01 locking after stepped travel preserves reachable Child and Parent alternatives', async ({ workbench: w }) => {
    const { point } = await steppedNested(w, 'page');
    await w.source.mouse.click(point.x, point.y); await expect(w.panel.locator('#state')).toHaveText('locked');
    expect((await live(w)).view.candidateTotal).toBe(2); expect((await live(w)).view.count).toBe(20);
    await w.panel.locator('#child').click(); await expect(w.panel.locator('#count')).toHaveText('3');
    await w.panel.locator('#parent').click(); await expect(w.panel.locator('#count')).toHaveText('20');
    await w.panel.locator('#child').click(); await expect(w.panel.locator('#count')).toHaveText('3');
    expect((await live(w)).view.scope).toBe('ul > li'); expect((await live(w)).view.candidateTotal).toBe(2);
    await w.panel.locator('#confirm').click(); await expect(w.panel.locator('#message')).toContainText('Selection confirmed');
});
for (const method of ['click', 'Enter']) test(`S5 N01 reviewed child scope survives ${method} and same-target pointer movement`, async ({ workbench: w }) => {
    await nestedChild(w, { focusable: method === 'Enter' });
    const before = (await live(w)).view;
    const rect = await w.source.locator('li').first().boundingBox();
    await w.source.mouse.move(rect.x + 12, rect.y + 12);
    await w.source.waitForTimeout(80);
    expect((await live(w)).view.candidateRevision).toBe(before.candidateRevision);
    expect((await live(w)).view.recordIds).toEqual(['note-a', 'note-b', 'note-c']);
    if (method === 'click') await w.source.locator('li').first().click();
    else { await s23TabTo(w, '#catalogue article:first-child li:first-child'); await w.source.keyboard.press('Enter'); }
    await expect(w.panel.locator('#state')).toHaveText('locked');
    expect((await live(w)).view.recordIds).toEqual(['note-a', 'note-b', 'note-c']);
    await w.panel.locator('#confirm').click(); await expect(w.panel.locator('#message')).toContainText('Selection confirmed');
});
test('S5 N01 deliberate parent remains twenty and invalidated child fails closed', async ({ workbench: w }) => {
    await nestedChild(w); await w.action('parent'); await expect(w.panel.locator('#count')).toHaveText('20');
    await w.source.locator('li').first().click(); await expect(w.panel.locator('#state')).toHaveText('locked');
    expect((await live(w)).view.count).toBe(20);
    await w.action('reselect'); await expect(w.panel.locator('#state')).toHaveText('selecting');
    await w.source.locator('li').first().hover(); await expect(w.panel.locator('#count')).toHaveText('20');
    await w.action('child'); await expect(w.panel.locator('#count')).toHaveText('3');
    await w.source.locator('li').nth(2).evaluate(el => el.remove());
    await w.source.locator('li').first().click();
    const reply = await live(w, 'CONFIRM');
    expect(reply.ok).toBe(false); expect(reply.view.confirmed).toBe(false); expect(reply.view.state).toBe('error');
});
for (const focus of ['body', 'nav']) test(`S5 N01b pointer-hover Enter rejects unrelated ${focus} focus`, async ({ workbench: w }) => {
    await select(w);
    if (focus === 'nav') await w.source.locator('nav a').first().focus();
    expect(await w.source.evaluate(() => document.activeElement.tagName)).toBe(focus === 'nav' ? 'A' : 'BODY');
    expect((await live(w)).view.count).toBe(20);
    await w.source.keyboard.press('Enter');
    await expect(w.panel.locator('#state')).toHaveText('selecting');
    expect((await live(w)).view.confirmed).toBe(false);
    await syncPanel(w); await expect(w.panel.locator('#confirm')).toBeDisabled();
    await expect(w.source).toHaveURL('http://127.0.0.1:4173/fixtures/catalogue');
    expect((await live(w)).view.recordIds).toHaveLength(20);
});
for (const mode of ['icon', 'Control', 'middle']) test(`S5 M02-R eligible nested link ${mode} cannot navigate or open a tab`, async ({ workbench: w }) => {
    await w.source.goto('http://127.0.0.1:4173/fixtures/navigation'); await w.grant();
    await w.source.locator('#next').evaluate(el => { const icon = document.createElement('span'); icon.id = 'link-icon'; icon.setAttribute('aria-hidden', 'true'); icon.textContent = ' [icon] '; el.append(icon); });
    await w.action('start'); await expect(w.panel.locator('#state')).toHaveText('selecting');
    const pages = w.context.pages().length;
    await w.source.locator('#link-icon').click(mode === 'Control' ? { modifiers: ['Control'] } : mode === 'middle' ? { button: 'middle' } : {});
    await w.source.waitForTimeout(200);
    await expect(w.source).toHaveURL(/navigation$/); expect(w.context.pages()).toHaveLength(pages);
    await w.action('cancel'); await expect(w.source.locator('[data-tks-overlay]')).toHaveCount(0);
    await w.source.locator('#link-icon').click(); await expect(w.source).toHaveURL(/catalogue$/);
});
test('S5 L04-R relocated overlay cannot survive or confirm inside a hidden container', async ({ workbench: w }) => {
    await w.source.evaluate(() => { const hidden = document.createElement('div'); hidden.id = 'hidden-overlay-target'; hidden.style.display = 'none'; document.body.append(hidden); });
    await select(w); await w.source.locator('#catalogue h2 a').first().click(); await expect(w.panel.locator('#state')).toHaveText('locked');
    await w.source.evaluate(() => document.querySelector('#hidden-overlay-target').append(document.querySelector('[data-tks-overlay]')));
    const reply = await live(w, 'CONFIRM');
    expect(reply.ok).toBe(false); expect(reply.view.confirmed).toBe(false);
    await expect(w.source.locator('[data-tks-overlay]')).toHaveCount(0);
});
test('S5 N02.2 CONFIRM without lock is explicitly rejected by content boundary', async ({ workbench: w }) => {
    await select(w);
    const reply = await live(w, 'CONFIRM');
    expect(reply.ok).toBe(false); expect(reply.error.code).toBe('INVALID_SELECTION');
    expect(reply.view.confirmed).toBe(false);
});
test('S5 N02.3 queued panel action retains reviewed snapshot across delayed STATUS', async ({ workbench: w }) => {
    await nestedChild(w); await w.source.locator('li').first().click(); await expect(w.panel.locator('#state')).toHaveText('locked');
    await expect(w.panel.locator('#count')).toHaveText('3');
    const reviewed = (await live(w)).view;
    await w.panel.evaluate(() => {
        const original = chrome.runtime.sendMessage.bind(chrome.runtime);
        globalThis.delayedStatus = { held: false, released: false, confirm: null };
        chrome.runtime.sendMessage = async request => {
            if (request.action === 'STATUS' && !globalThis.delayedStatus.held) {
                globalThis.delayedStatus.held = true;
                await new Promise(resolve => { globalThis.releaseStatus = () => { globalThis.delayedStatus.released = true; resolve(); }; });
            }
            const reply = await original(request);
            if (request.action === 'CONFIRM') globalThis.delayedStatus.confirm = { request, reply };
            return reply;
        };
    });
    await expect.poll(() => w.panel.evaluate(() => globalThis.delayedStatus.held)).toBe(true);
    await w.panel.locator('#confirm').click(); // queues while STATUS holds the broker round-trip
    await w.source.bringToFront(); await w.source.keyboard.press('Alt+ArrowUp');
    expect((await live(w)).view.count).toBe(20);
    await w.panel.evaluate(() => globalThis.releaseStatus());
    await expect.poll(() => w.panel.evaluate(() => globalThis.delayedStatus.confirm?.reply.ok)).toBe(false);
    const result = await w.panel.evaluate(() => globalThis.delayedStatus.confirm);
    expect(result.request.candidateRevision).toBe(reviewed.candidateRevision);
    expect(result.reply.error.code).toBe('STALE_DOCUMENT'); expect(result.reply.view.confirmed).toBe(false);
});
test('S5 focus steering during real Tab cannot replace the reviewed preview', async ({ workbench: w }) => {
    await select(w);
    await w.source.locator('#catalogue h2 a').first().focus();
    await w.source.evaluate(() => document.addEventListener('keydown', event => {
        if (event.key === 'Tab') document.querySelector('nav a').focus();
    }, { once: true }));
    await w.source.keyboard.press('Tab');
    expect((await live(w)).view.count).toBe(20);
    await w.source.keyboard.press('Enter');
    expect((await live(w)).view.count).toBe(20); expect((await live(w)).view.state).toBe('selecting');
    expect((await live(w)).view.confirmed).toBe(false);
    await syncPanel(w); await expect(w.panel.locator('#confirm')).toBeDisabled();
    await expect(w.source).toHaveURL('http://127.0.0.1:4173/fixtures/catalogue');
});
test('S5 M01 focus gate rejects script focus after the genuine Tab window expires', async ({ workbench: w }) => {
    await select(w);
    await w.source.locator('#catalogue h2 a').first().focus(); await w.source.keyboard.press('Tab');
    await w.source.locator('aside article').first().hover(); await expect(w.panel.locator('#count')).toHaveText('3');
    const before = (await live(w)).view;
    await w.source.locator('nav a').first().focus(); // move away so the next focus emits an actual event
    await w.source.locator('#catalogue h2 a').nth(1).focus();
    await w.source.waitForTimeout(60);
    expect((await live(w)).view.candidateRevision).toBe(before.candidateRevision);
    expect((await live(w)).view.count).toBe(3);
});
for (const name of ['table', 'single']) test(`S5 EXT-12 keyboard-only ${name} fixture record is reachable`, async ({ workbench: w }) => {
    await w.source.goto(`http://127.0.0.1:4173/fixtures/${name}`); await w.grant(); await w.action('start');
    await expect(w.panel.locator('#state')).toHaveText('selecting');
    const selector = name === 'table' ? 'tbody tr' : '#single article';
    let reached = false;
    for (let step = 0; step < 20; step++) {
        await w.source.keyboard.press('Tab');
        reached = await w.source.evaluate(selector => document.activeElement.matches(selector), selector);
        if (reached) break;
    }
    expect(reached).toBe(true);
    await w.source.keyboard.press('Enter'); await expect(w.panel.locator('#state')).toHaveText('locked');
    if (name === 'single') await w.panel.locator('#manual').click();
    await expect(w.panel.locator('#count')).toHaveText(name === 'table' ? '4' : '1');
    await w.panel.locator('#confirm').click(); await expect(w.panel.locator('#message')).toContainText('Selection confirmed');
});
test('S5 L04 overlay host attribute tampering cleans in the mutation microtask', async ({ workbench: w }) => {
    await select(w);
    const removed = await w.source.evaluate(async () => {
        document.querySelector('[data-tks-overlay]').style.display = 'none';
        await Promise.resolve(); // observer delivery; no heartbeat/STATUS fallback can mask this check
        return !document.querySelector('[data-tks-overlay]');
    });
    expect(removed).toBe(true);
});
test('S5 alternative scope is revalidated before exposing a stale count', async ({ workbench: w }) => {
    await nestedChild(w);
    await w.source.locator('#catalogue article').last().evaluate(el => el.remove());
    expect((await live(w)).view.count).toBe(3); // inner UL remains intact
    await w.action('parent');
    await expect(w.panel.locator('#state')).toHaveText('error');
    expect((await live(w)).view.count).toBe(0);
});
test('S5 eligible link pointerdown handlers cannot navigate before picker capture', async ({ workbench: w }) => {
    await w.source.locator('#catalogue h2 a').first().evaluate(el => el.addEventListener('pointerdown', () => { document.body.dataset.pointerHandlerRan = 'yes'; }));
    await select(w); await w.source.locator('#catalogue h2 a').first().click();
    await expect(w.panel.locator('#state')).toHaveText('locked');
    expect(await w.source.locator('body').getAttribute('data-pointer-handler-ran')).toBeNull();
    await expect(w.source).toHaveURL(/catalogue$/);
});
test('S5 CSSOM root hiding prevents confirmation even without an attribute mutation', async ({ workbench: w }) => {
    await select(w); await w.source.locator('#catalogue h2 a').first().click(); await expect(w.panel.locator('#state')).toHaveText('locked');
    await w.source.evaluate(() => document.styleSheets[0].insertRule('html { opacity: 0 !important; }'));
    const reply = await live(w, 'CONFIRM');
    expect(reply.ok).toBe(false); expect(reply.view.confirmed).toBe(false);
    await expect(w.source.locator('[data-tks-overlay]')).toHaveCount(0);
});
test('S5 L04 valid overlay with reserved scrollbar gutter remains selectable and confirmable', async ({ workbench: w }) => {
    await w.source.evaluate(() => { document.documentElement.style.scrollbarGutter = 'stable'; });
    await select(w);
    await w.source.locator('#catalogue h2 a').first().click(); await expect(w.panel.locator('#state')).toHaveText('locked');
    const geometry = await w.source.locator('[data-tks-overlay]').evaluate(el => ({ width: el.getBoundingClientRect().width, gutter: innerWidth - el.getBoundingClientRect().right }));
    expect(geometry.width).toBeGreaterThan(0); expect(geometry.gutter).toBeGreaterThanOrEqual(0);
    await w.panel.locator('#confirm').click(); await expect(w.panel.locator('#message')).toContainText('Selection confirmed');
    expect((await live(w)).view.count).toBe(20);
});
test('S5 popup mapping delay fails closed and recovers only its explicit source target', async ({ workbench: w }) => {
    await w.worker.evaluate(async windowId => chrome.storage.session.remove(`fallback:${windowId}`), w.popup.id);
    await w.panel.reload(); await expect(w.panel.locator('#message')).toContainText('Connection unavailable');
    await expect(w.panel.locator('#start')).toBeDisabled(); await expect(w.source.locator('[data-tks-overlay]')).toHaveCount(0);
    await w.worker.evaluate(async ({ windowId, tabId }) => chrome.storage.session.set({ [`fallback:${windowId}`]: tabId }), { windowId: w.popup.id, tabId: w.tabId });
    await expect(w.panel.locator('#message')).toContainText('Fixture authorized');
    await select(w); expect((await live(w)).view.tabId).toBe(w.tabId);
});
test('S4 M01 synthetic pointer and programmatic focus cannot steer the preview', async ({ workbench: w }) => {
    await select(w);
    const before = (await live(w)).view;
    await w.source.evaluate(() => {
        const aside = document.querySelector('aside article'); const rect = aside.getBoundingClientRect();
        document.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: rect.x + 3, clientY: rect.y + 3 }));
        const link = document.querySelector('nav a'); link.focus();
        link.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
    });
    await w.source.waitForTimeout(80);
    const after = (await live(w)).view;
    expect(after.candidateRevision).toBe(before.candidateRevision);
    expect(after.recordIds).toEqual(before.recordIds);
    expect(after.state).toBe('selecting');
});
test('S4 M02 singleton link locks without navigation; cancellation restores normal link behavior', async ({ workbench: w }) => {
    await w.source.goto('http://127.0.0.1:4173/fixtures/navigation'); await w.grant();
    await w.action('start'); await expect(w.panel.locator('#state')).toHaveText('selecting');
    await w.source.locator('#next').click();
    await expect(w.source).toHaveURL(/navigation$/);
    await expect(w.panel.locator('#state')).toHaveText('locked');
    await w.source.locator('#next').click();
    await expect(w.source).toHaveURL(/navigation$/);
    await w.panel.locator('#manual').click(); await expect(w.panel.locator('#count')).toHaveText('1');
    await w.action('cancel'); await expect(w.source.locator('[data-tks-overlay]')).toHaveCount(0);
    await w.source.locator('#next').click(); await expect(w.source).toHaveURL(/catalogue$/);
});
test('S4 L03 SEC-01 actual content-script message reaches and is rejected by the broker sender boundary', async ({ workbench: w }) => {
    const requestId = crypto.randomUUID();
    await w.worker.evaluate(requestId => {
        globalThis.senderObservation = null;
        chrome.runtime.onMessage.addListener((raw, sender) => {
            if (raw?.requestId === requestId)
                globalThis.senderObservation = { id: sender.id, url: sender.url, tabId: sender.tab?.id, documentId: sender.documentId };
            return false; // observer never responds; production listener handles the boundary
        });
    }, requestId);
    const result = await w.worker.evaluate(async ({ tabId, requestId }) => chrome.scripting.executeScript({
        target: { tabId }, world: 'ISOLATED',
        func: async (tabId, requestId) => {
            try {
                const reply = await chrome.runtime.sendMessage({ v: 1, requestId, action: 'START', tabId, documentId: '', generation: 0 });
                return { replied: !!reply };
            } catch { return { replied: false }; }
        }, args: [tabId, requestId]
    }), { tabId: w.tabId, requestId });
    expect(result[0].result.replied).toBe(false);
    const seen = await w.worker.evaluate(() => globalThis.senderObservation);
    expect(seen.tabId).toBe(w.tabId);
    expect(seen.url).toBe('http://127.0.0.1:4173/fixtures/catalogue');
    expect(seen.documentId).toBeTruthy();
    const lease = await w.worker.evaluate(async tabId => (await chrome.storage.session.get(`lease:${tabId}`))[`lease:${tabId}`], w.tabId);
    expect(lease.documentId).toBe(''); // unauthorized START never injected the production picker
    await expect(w.source.locator('[data-tks-overlay]')).toHaveCount(0);
});
test('S4 L04 overlay is closed and host hiding/removal invalidates safely', async ({ workbench: w }) => {
    for (const tamper of ['hide', 'remove']) {
        await select(w);
        expect(await w.source.locator('[data-tks-overlay]').evaluate(el => el.shadowRoot)).toBeNull();
        await w.source.locator('[data-tks-overlay]').evaluate((el, tamper) => { if (tamper === 'hide') el.style.display = 'none'; else el.remove(); }, tamper);
        await expect(w.source.locator('[data-tks-overlay]')).toHaveCount(0, { timeout: 1200 });
        const view = (await live(w)).view;
        expect(view.state).toBe('error'); expect(view.message).toContain('Overlay changed'); expect(view.count).toBe(0);
    }
});
test('S4 L04 ALG-05 unrelated mutation preserves selection; selected subtree mutation invalidates', async ({ workbench: w }) => {
    await select(w); await w.source.locator('#catalogue h2 a').first().click();
    const before = (await live(w)).view;
    await w.source.locator('aside').evaluate(el => { const note = document.createElement('p'); note.textContent = 'Unrelated synthetic update'; el.append(note); });
    await w.source.evaluate(() => scrollTo(0, 180));
    await w.source.setViewportSize({ width: 1060, height: 740 });
    let view = (await live(w)).view;
    expect(view.state).toBe('locked'); expect(view.recordIds).toEqual(before.recordIds);
    await expect.poll(async () => { const a = await w.source.locator('#catalogue').boundingBox(); const b = (await overlay(w.source, '.group')).rects[0]; return !!b && Math.abs(a.y - b.y) < 2; }).toBe(true);
    await w.source.locator('#catalogue article h2').first().evaluate(el => { el.textContent = 'Changed selected record'; });
    await expect(w.source.locator('[data-tks-overlay]')).toHaveCount(0, { timeout: 1200 });
    view = (await live(w)).view; expect(view.state).toBe('error'); expect(view.message).toContain('DOM changed');
    await w.source.evaluate(() => scrollTo(0, 0)); await w.source.setViewportSize({ width: 1280, height: 800 });
    await w.action('cancel'); await select(w); await w.action('cancel');
    await expect(w.source.locator('[data-tks-overlay]')).toHaveCount(0);
});
test('S19 R08 visible same-document control revokes locked unconfirmed authority', async ({ workbench: w }) => {
    await select(w);
    await w.source.locator('#catalogue h2 a').first().click();
    await expect(w.panel.locator('#state')).toHaveText('locked');
    const before = await syncPanel(w);
    expect(before.count).toBe(20); expect(before.confirmed).toBe(false);
    await expect(w.panel.locator('#confirm')).toBeEnabled();
    const documentMarker = await w.source.evaluate(() => {
        window.s19DocumentMarker = crypto.randomUUID();
        return { marker: window.s19DocumentMarker, timeOrigin: performance.timeOrigin, historyLength: history.length };
    });
    const documentRequests = [];
    w.source.on('request', request => { if (request.resourceType() === 'document') documentRequests.push(request.url()); });
    // Ordinary trusted click, with no Console, page-to-extension bridge or internal navigation command.
    await w.source.getByRole('button', { name: 'Same-document navigation to alternate', exact: true }).click();
    await expect(w.source).toHaveURL('http://127.0.0.1:4173/fixtures/alternate');
    expect(await w.source.evaluate(() => ({ marker: window.s19DocumentMarker, timeOrigin: performance.timeOrigin, historyLength: history.length })))
        .toEqual({ ...documentMarker, historyLength: documentMarker.historyLength + 1 });
    expect(documentRequests).toEqual([]);
    await expect(w.source.locator('#catalogue article')).toHaveCount(20); // original document survived
    await expect(w.source.locator('[data-tks-overlay]')).toHaveCount(0, { timeout: 1200 });
    await expect.poll(() => w.worker.evaluate(async tabId => (await chrome.storage.session.get(`lease:${tabId}`))[`lease:${tabId}`], w.tabId)).toBeUndefined();
    // A replay from the extension panel uses the exact pre-navigation identity, not a refreshed STATUS.
    const stale = await w.panel.evaluate(({ tabId, before }) => chrome.runtime.sendMessage({
        v: 1, requestId: crypto.randomUUID(), action: 'CONFIRM', tabId,
        documentId: before.documentId, generation: before.generation, candidateRevision: before.candidateRevision
    }), { tabId: w.tabId, before });
    expect(stale.ok).toBe(false); expect(stale.error.code).toBe('DENIED');
    await expect(w.panel.locator('#confirm')).toBeDisabled();
    await expect(w.panel.locator('#count')).toHaveText('0');
    await expect(w.panel.locator('#message')).toContainText('toolbar');
    console.log('S19_R08 ' + JSON.stringify({ before: { state: before.state, count: before.count, confirmed: before.confirmed }, url: w.source.url(), documentReloaded: false, staleError: stale.error.code }));
});
test('S4 L02 two host windows keep independent panel targets across focus changes', async ({ workbench: w }) => {
    await w.panel.close(); // no fallback heartbeat can mask a redirected native-window panel
    async function panelIn(windowId) {
        const created = w.context.waitForEvent('page');
        await w.worker.evaluate(async ({ windowId, url }) => chrome.tabs.create({ windowId, url, active: false }), { windowId, url: `chrome-extension://${new URL(w.worker.url()).host}/sidepanel.html` });
        const panel = await created; await panel.waitForLoadState(); return panel;
    }
    const firstWindow = await w.worker.evaluate(async tabId => (await chrome.tabs.get(tabId)).windowId, w.tabId);
    const panelA = await panelIn(firstWindow);
    const a = { ...w, panel: panelA, action: name => panelA.locator(`#${name}`).evaluate(el => el.click()) };
    await w.source.bringToFront(); await w.grant(); await select(a);
    await w.source.locator('#catalogue h2 a').first().click(); await expect(panelA.locator('#state')).toHaveText('locked');
    const created = w.context.waitForEvent('page');
    const second = await w.worker.evaluate(async () => chrome.windows.create({ url: 'http://127.0.0.1:4173/fixtures/table', type: 'normal' }));
    const sourceB = await created; await sourceB.waitForLoadState();
    const tabB = second.tabs[0].id;
    const panelB = await panelIn(second.id);
    await sourceB.bringToFront();
    await w.worker.evaluate(async ({ tabId, grantStamp }) => { const tab = await chrome.tabs.get(tabId); await chrome.storage.session.set({ [`lease:${tabId}`]: { tabId, url: tab.url, documentId: '', generation: 0, grantStamp } }); }, { tabId: tabB, grantStamp: FIXTURE_V1_STAMP });
    await panelB.locator('#start').evaluate(el => el.click()); await expect(panelB.locator('#state')).toHaveText('selecting');
    await sourceB.locator('tbody td').first().click(); await expect(panelB.locator('#count')).toHaveText('4');
    await sourceB.waitForTimeout(5600); // longer than watchdog; both panels must heartbeat their own source
    expect((await live(a)).view.recordIds).toHaveLength(20);
    expect((await live({ ...w, panel: panelB, tabId: tabB })).view.recordIds).toEqual(['row-a', 'row-b', 'row-c', 'row-d']);
    await w.worker.evaluate(async windowId => chrome.windows.update(windowId, { focused: true }), firstWindow);
    await expect(panelA.locator('#count')).toHaveText('20'); await expect(panelB.locator('#count')).toHaveText('4');
    expect((await live({ ...w, panel: panelB, tabId: tabB })).view.state).toBe('locked');
});
async function select(w) { await w.action('start'); try {
    await expect(w.panel.locator('#state')).toHaveText('selecting');
}
catch (error) {
    console.log('Selection failure:', await w.panel.locator('#message').textContent(), await w.worker.evaluate(() => chrome.storage.session.get(null)));
    throw error;
} await w.source.locator('#catalogue h2 a').first().hover(); await expect(w.panel.locator('#count')).toHaveText('20'); }
test('EXT-03/05/07/08/SEC-24 shell, confirm, cancel, no duplicate overlay', async ({ workbench: w }) => {
    await expect(w.panel.getByText('Local only · Daemon and AI not implemented')).toBeVisible();
    for (let i = 0; i < 3; i++) {
        await select(w);
        expect(await w.source.locator('[data-tks-overlay]').count()).toBe(1);
        await w.source.locator('#catalogue h2 a').first().click();
        await expect(w.panel.locator('#state')).toHaveText('locked');
        await w.action('confirm');
        await expect(w.panel.locator('#message')).toContainText('Extraction is not implemented');
        await w.action('cancel');
        await expect(w.source.locator('[data-tks-overlay]')).toHaveCount(0);
    }
    await w.source.locator('#catalogue h2 a').first().click();
    await expect(w.source).toHaveURL(/single$/);
});
test('EXT-04 overlays track scroll/resize without layout shift', async ({ workbench: w }) => {
    const before = await w.source.locator('#catalogue').boundingBox();
    await select(w);
    expect(await w.source.locator('#catalogue').boundingBox()).toEqual(before);
    await w.source.locator('#catalogue h2 a').first().click();
    await w.source.evaluate(() => scrollTo(0, 220));
    await w.source.setViewportSize({ width: 1050, height: 720 });
    await expect.poll(async () => { const a = await w.source.locator('#catalogue').boundingBox(); const b = (await overlay(w.source, '.group')).rects[0]; return b && Math.abs(a.y - b.y) < 2 && Math.abs(a.width - b.width) < 2; }).toBe(true);
    await w.source.keyboard.press('Escape');
    await expect(w.source.locator('[data-tks-overlay]')).toHaveCount(0);
});
test('EXT-06/08 stable include/exclude, undo and reselect', async ({ workbench: w }) => {
    await select(w);
    await w.source.locator('#catalogue h2 a').first().click();
    await expect(w.panel.locator('#state')).toHaveText('locked');
    await w.panel.locator('#record').evaluate(el => { el.value = 'p01'; });
    await w.action('exclude');
    await expect(w.panel.locator('#count')).toHaveText('19');
    await w.action('undo');
    await expect(w.panel.locator('#count')).toHaveText('20');
    await w.action('reselect');
    await expect(w.panel.locator('#state')).toHaveText('selecting');
    await expect(w.panel.locator('#count')).toHaveText('0');
});
test('EXT-09 navigation revokes consent and rejects stale commands', async ({ workbench: w }) => {
    await select(w);
    await w.source.reload();
    await expect(w.source.locator('[data-tks-overlay]')).toHaveCount(0);
    await w.action('start');
    await expect(w.panel.locator('#message')).toContainText('toolbar');
    expect(await w.worker.evaluate(async (tabId) => (await chrome.storage.session.get(`lease:${tabId}`))[`lease:${tabId}`], w.tabId)).toBeUndefined();
});
test('EXT-09 tab switch cleans old selection and never injects next tab', async ({ workbench: w }) => {
    await select(w);
    const other = await w.context.newPage();
    await other.goto('http://127.0.0.1:4173/fixtures/single');
    await other.bringToFront();
    await expect(w.source.locator('[data-tks-overlay]')).toHaveCount(0);
    await expect(other.locator('[data-tks-overlay]')).toHaveCount(0);
});
test('EXT-10 panel close watchdog cleans; reopen retains safe idle', async ({ workbench: w }) => {
    await select(w);
    await w.panel.close();
    await expect(w.source.locator('[data-tks-overlay]')).toHaveCount(0, { timeout: 8000 });
    const panel = await w.context.newPage();
    await panel.goto(`chrome-extension://${new URL(w.worker.url()).host}/sidepanel.html`);
    await w.source.bringToFront();
    await expect(panel.locator('#count')).toHaveText('0');
});
test('ALG-05 DOM mutation invalidates selected scope', async ({ workbench: w }) => {
    await select(w);
    await w.source.evaluate(() => document.querySelector('#catalogue article').remove());
    await expect(w.panel.locator('#message')).toContainText('DOM changed');
    await expect(w.source.locator('[data-tks-overlay]')).toHaveCount(0);
});
test('SEC-01/04 page messages cannot activate picker or UI script', async ({ workbench: w }) => {
    await w.source.evaluate(() => window.postMessage({ action: 'START', html: '<img src=x onerror=alert(1)>' }, '*'));
    await expect(w.source.locator('[data-tks-overlay]')).toHaveCount(0);
});
test('EXT-12 keyboard lock/cancel and panel at narrow light/dark widths', async ({ workbench: w }) => {
    await w.action('start');
    await expect(w.panel.locator('#state')).toHaveText('selecting');
    await w.source.locator('#catalogue h2 a').first().focus(); // setup alone must not steer
    await w.source.keyboard.press('Tab');
    await expect(w.source.locator('#catalogue h2 a').nth(1)).toBeFocused();
    await expect(w.panel.locator('#count')).toHaveText('20');
    await w.source.keyboard.press('Enter');
    await expect(w.panel.locator('#state')).toHaveText('locked');
    await w.source.keyboard.press('Escape');
    await expect(w.source.locator('[data-tks-overlay]')).toHaveCount(0);
    for (const colorScheme of ['light', 'dark']) {
        await w.panel.emulateMedia({ colorScheme });
        await w.panel.setViewportSize({ width: 280, height: 900 });
        expect(await w.panel.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
    await w.panel.screenshot({ path: '.runtime/panel-dark.png', fullPage: true });
});
test('EXT-06 parent/child candidates and manual singleton', async ({ workbench: w }) => {
    await w.source.goto('http://127.0.0.1:4173/fixtures/nested');
    await w.grant();
    await w.action('start');
    await expect(w.panel.locator('#state')).toHaveText('selecting');
    await w.source.locator('li').first().hover();
    await expect(w.panel.locator('#count')).toHaveText('20');
    await w.source.locator('li').first().click();
    await expect(w.panel.locator('#state')).toHaveText('locked');
    await w.action('child');
    await expect(w.panel.locator('#count')).toHaveText('3');
    await w.action('parent');
    await expect(w.panel.locator('#count')).toHaveText('20');
    await w.source.goto('http://127.0.0.1:4173/fixtures/single');
    await w.grant();
    await w.action('start');
    await expect(w.panel.locator('#state')).toHaveText('selecting');
    await w.source.locator('article h2').hover();
    await expect(w.panel.locator('#count')).toHaveText('0');
    await w.source.locator('article h2').click();
    await expect(w.panel.locator('#state')).toHaveText('locked');
    await w.action('manual');
    await expect(w.panel.locator('#count')).toHaveText('1');
    await expect(w.panel.locator('#confidence')).toHaveText('manual');
});
test('EXT-10 worker stop recovers by revoking old lease', async ({ workbench: w }) => {
    await select(w);
    await w.source.locator('#catalogue h2 a').first().click();
    const before = await syncPanel(w);
    expect(before.state).toBe('locked'); expect(before.count).toBe(20); expect(before.confirmed).toBe(false);
    expect(await w.panel.evaluate(async tabId => !!(await chrome.storage.session.get(`lease:${tabId}`))[`lease:${tabId}`], w.tabId)).toBe(true);
    expect(await w.panel.evaluate(async tabId => (await chrome.tabs.get(tabId)).active, w.tabId)).toBe(true);
    // Stop only the isolated test context's workers. Do not activate an inspector tab, which would revoke first.
    const cdp = await w.context.newCDPSession(w.source);
    await cdp.send('ServiceWorker.enable');
    await cdp.send('ServiceWorker.stopAllWorkers');
    await expect(w.source.locator('[data-tks-overlay]')).toHaveCount(0, { timeout: 8000 });
    await expect(w.panel.locator('#message')).toContainText('toolbar', { timeout: 10000 });
    const stale = await w.panel.evaluate(({ tabId, before }) => chrome.runtime.sendMessage({
        v: 1, requestId: crypto.randomUUID(), action: 'CONFIRM', tabId,
        documentId: before.documentId, generation: before.generation, candidateRevision: before.candidateRevision
    }), { tabId: w.tabId, before });
    expect(stale.ok).toBe(false); expect(stale.error.code).toBe('DENIED');
    expect(await w.panel.evaluate(async tabId => (await chrome.storage.session.get(`lease:${tabId}`))[`lease:${tabId}`], w.tabId)).toBeUndefined();
    expect(await w.panel.evaluate(async tabId => (await chrome.tabs.get(tabId)).active, w.tabId)).toBe(true);
    await expect(w.source).toHaveURL('http://127.0.0.1:4173/fixtures/catalogue');
    await expect(w.panel.locator('#count')).toHaveText('0');
    await expect(w.panel.locator('#confirm')).toBeDisabled();
    console.log('S19_R09_AUTOMATED ' + JSON.stringify({ before: { state: before.state, count: before.count, confirmed: before.confirmed }, sourceStayedActive: true, sourceUrlUnchanged: true, staleError: stale.error.code }));
    await cdp.detach();
});
test('EXT-11/SEC-18 permission removal cancels; no automatic reactivation', async ({ workbench: w }) => {
    // Browser grants the optional test capability through an explicit extension-page gesture.
    await w.panel.evaluate(() => new Promise(resolve => {
        const button = document.createElement('button'); button.id = 'test-permission'; button.textContent = 'Grant test permission';
        button.onclick = async () => { await chrome.permissions.request({ permissions: ['alarms'] }); resolve(true); };
        document.body.append(button); resolve(true);
    }));
    await w.panel.locator('#test-permission').click();
    await w.source.bringToFront();
    await w.grant();
    await select(w);
    await w.worker.evaluate(() => chrome.permissions.remove({ permissions: ['alarms'] }));
    await expect(w.source.locator('[data-tks-overlay]')).toHaveCount(0, { timeout: 8000 });
    await w.action('start');
    await expect(w.source.locator('[data-tks-overlay]')).toHaveCount(0);
});
test('EXT-11/SEC-18 unauthorized local path denied before injection', async ({ workbench: w }) => {
    await w.source.goto('http://127.0.0.1:4173/not-authorized');
    await w.grant();
    await w.action('start');
    await expect(w.panel.locator('#message')).toContainText('denied');
    await expect(w.source.locator('[data-tks-overlay]')).toHaveCount(0);
    expect(await w.worker.evaluate(async (tabId) => (await chrome.storage.session.get(`lease:${tabId}`))[`lease:${tabId}`], w.tabId)).toBeUndefined();
});

test('EXT-04 hovering a singleton clears old group outlines and outlines the hovered element', async ({ workbench: w }) => {
    await select(w);
    await expect.poll(async () => (await overlay(w.source, '.item')).count).toBeGreaterThan(0);
    await w.source.locator('header h1').hover();
    await expect(w.panel.locator('#count')).toHaveText('0');
    expect((await overlay(w.source, '.item')).count).toBe(0);
    expect((await overlay(w.source, '.group')).count).toBe(0);
    expect((await overlay(w.source, '.hover')).count).toBe(1);
});

test('EXT-07/SEC-02 hovering a page control clears the old candidate and preserves its normal click', async ({ workbench: w }) => {
    await w.source.evaluate(() => {
        const button = document.createElement('button');
        button.id = 'normal-control';
        button.textContent = 'Normal fixture control';
        button.addEventListener('click', () => { document.body.dataset.normalControlClicked = 'yes'; });
        document.querySelector('header').append(button);
    });
    await select(w);
    await w.source.locator('#normal-control').hover();
    await expect(w.panel.locator('#count')).toHaveText('0');
    expect((await overlay(w.source, '.item')).count).toBe(0);
    await w.source.locator('#normal-control').click();
    await expect(w.source.locator('body')).toHaveAttribute('data-normal-control-clicked', 'yes');
    await expect(w.panel.locator('#state')).toHaveText('selecting');
});

test('SEC-01 page-dispatched input cannot lock a group on behalf of the user', async ({ workbench: w }) => {
    await select(w);
    for (const kind of ['click', 'keydown']) {
        const accepted = await w.source.evaluate(kind => {
            const event = kind === 'click'
                ? new MouseEvent('click', { bubbles: true, cancelable: true })
                : new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true });
            return document.querySelector('#catalogue article').dispatchEvent(event);
        }, kind);
        expect(accepted, kind).toBe(true);
        const state = await w.panel.evaluate(async (tabId) => {
            const reply = await chrome.runtime.sendMessage({ v: 1, requestId: crypto.randomUUID(), action: 'STATUS', tabId, documentId: '', generation: 0 });
            return reply.view?.state;
        }, w.tabId);
        expect(state, kind).toBe('selecting');
    }
});

// PLAN-004 / EXT-06/12: real browser input packets, no runtime hooks or source grants.
// Only copied harness responses relax CSP for embedded negative controls; the
// production fixture server, manifest and top-frame-only injection remain intact.
async function s23Trace(w) {
    await w.source.addInitScript(() => {
        window.s23Input = [];
        for (const type of ['pointerdown', 'pointerup', 'pointercancel', 'pointermove', 'pointerout', 'pointerover', 'click', 'auxclick', 'keydown', 'keyup', 'focusin'])
            window.addEventListener(type, event => {
                window.s23Input.push({ type, trusted: event.isTrusted, key: event.key ?? null,
                    pointerId: event.pointerId ?? null, pointerType: event.pointerType ?? null,
                    screenX: event.screenX ?? null, screenY: event.screenY ?? null,
                    movementX: event.movementX ?? null, movementY: event.movementY ?? null,
                    button: event.button ?? null, buttons: event.buttons ?? null, detail: event.detail ?? null,
                    stamp: event.timeStamp, target: event.target instanceof Element ? event.target.tagName : null,
                    id: event.target instanceof Element ? event.target.id : null,
                    record: event.target instanceof Element ? event.target.closest('[data-record-id]')?.getAttribute('data-record-id') : null });
            }, true);
        window.addEventListener('keydown', event => {
            if (window.s23InterceptEnter && event.key === 'Enter') event.stopImmediatePropagation();
        }, true);
    });
}
async function s23TabTo(w, selector) {
    let reached = false;
    for (let step = 0; step < 35; step++) {
        await w.source.keyboard.press('Tab');
        if (await w.source.evaluate(s => document.activeElement.matches(s), selector)) { reached = true; break; }
    }
    expect(reached, 'a real Tab default action must establish the expected focus').toBe(true);
}
async function s23Frame(w, kind) {
    await s23Trace(w);
    await w.context.route('http://127.0.0.1:4173/fixtures/nested', async route => {
        const response = await route.fetch(); const headers = response.headers(); delete headers['content-security-policy'];
        await route.fulfill({ response, headers }); // isolated response only; never a server/CSP source edit
    });
    const frameUrl = kind === 'oopif' ? 'http://tks-oopif.test/frame' : 'http://127.0.0.1:4173/s23-frame';
    await w.context.route(frameUrl, route => route.fulfill({ contentType: 'text/html', body: '<!doctype html><body><p id="owned-frame">Owned synthetic frame only</p></body>' }));
    await r04Setup(w, { focusable: true });
    await w.source.evaluate(({ kind, frameUrl }) => {
        const host = document.createElement('div'); host.id = 's23-frame-host';
        host.style.cssText = 'position:fixed;right:0;top:0;width:280px;height:240px;z-index:100';
        const root = kind.startsWith('shadow-') ? host.attachShadow({ mode: kind.slice(7) }) : host;
        const tag = ['object', 'embed'].includes(kind) ? kind : 'iframe';
        const frame = document.createElement(tag); frame.id = 's23-frame';
        frame.style.cssText = 'display:block;width:280px;height:240px;border:0';
        if (tag === 'object') { frame.type = 'text/html'; frame.data = frameUrl; }
        else { if (tag === 'embed') frame.type = 'text/html'; frame.src = frameUrl; }
        root.append(frame); document.body.append(host);
    }, { kind, frameUrl });
    await expect.poll(() => w.source.frames().some(frame => frame.url() === frameUrl)).toBe(true);
    const child = w.source.frames().find(frame => frame.url() === frameUrl);
    await expect(child.locator('#owned-frame')).toHaveText('Owned synthetic frame only');
    if (kind === 'oopif') {
        const cdp = await w.context.newCDPSession(w.source);
        const targets = await cdp.send('Target.getTargets'); await cdp.detach();
        expect(targets.targetInfos.some(t => t.type === 'iframe' && t.url === frameUrl), 'actual synthetic out-of-process frame').toBe(true);
    }
    await w.source.locator('#catalogue article li').nth(1).hover(); await r22Frames(w.source);
    const rect = await w.source.locator('#s23-frame-host').boundingBox();
    return { x: rect.x + 140, y: rect.y + 120 };
}
async function s23Retained(w, label) {
    const view = await r22Retained(w, label);
    console.log('S23_AUTH ' + JSON.stringify({ label, view, events: await w.source.evaluate(() => window.s23Input) }));
    return view;
}
for (const kind of ['shadow-open', 'shadow-closed', 'oopif', 'object', 'embed'])
    for (const mode of (kind === 'oopif' ? ['rapid', 'rested', 'stepped'] : ['rapid', 'rested']))
        test(`S23 F1/F2 ${kind} ${mode} pointer Enter has no lock authority`, async ({ workbench: w }) => {
            const point = await s23Frame(w, kind);
            await w.source.evaluate(() => { window.s23Input = []; window.r04Input = []; });
            if (mode === 'rapid') await r04RapidKey(w, point);
            else {
                await w.source.mouse.move(point.x, point.y, { steps: mode === 'stepped' ? 30 : 1 });
                if (mode === 'rested') await w.source.waitForTimeout(300); // explicit rested stimulus, not a runtime workaround
                await w.source.keyboard.press('Enter');
            }
            await s23Retained(w, `${kind}-${mode}`);
        });
for (const kind of ['shadow-closed', 'oopif']) test(`S23 F1/F2 ${kind} return requires fresh pointer activation`, async ({ workbench: w }) => {
    const point = await s23Frame(w, kind); await r04RapidKey(w, point);
    await s23Retained(w, `${kind}-before-return`);
    const target = w.source.locator('#catalogue article li').nth(1);
    await target.hover(); await w.source.keyboard.press('Enter'); await s23Retained(w, `${kind}-return-hover`);
    await target.click(); const view = (await live(w)).view;
    expect(view.state).toBe('locked'); expect(view.count).toBe(2); expect(view.recordIds).toEqual(['note-b', 'note-c']);
    expect(view.excludedIds).toEqual(['note-a']); expect(view.confirmed).toBe(false);
    await syncPanel(w); await w.action('confirm');
    await expect(w.panel.locator('#message')).toContainText('Selection confirmed');
    expect((await live(w)).view.confirmed).toBe(true);
});
for (const focus of ['script', 'redirected', 'verified']) test(`S23 A1 ${focus} focus intercepted Enter generated click`, async ({ workbench: w }) => {
    await s23Trace(w); await w.source.reload(); await w.grant(); await select(w);
    await w.source.mouse.move(5, 790); await r22Frames(w.source);
    if (focus !== 'script') await s23TabTo(w, '#catalogue article:first-child h2 a');
    if (focus === 'script') await w.source.locator('#catalogue h2 a').first().focus();
    if (focus === 'redirected') await w.source.locator('#catalogue h2 a').nth(1).focus();
    await w.source.evaluate(() => { window.s23Input = []; window.s23InterceptEnter = true; });
    const before = (await live(w)).view;
    await w.source.keyboard.press('Enter'); const view = (await live(w)).view;
    const events = await w.source.evaluate(() => window.s23Input);
    expect(events.some(e => e.type === 'click' && e.trusted && e.detail === 0), 'Chrome must actually deliver the trusted keyboard activation').toBe(true);
    console.log('S23_A1 ' + JSON.stringify({ focus, before, view, events }));
    expect(view.state).toBe(focus === 'verified' ? 'locked' : 'selecting'); expect(view.confirmed).toBe(false);
    if (focus !== 'verified') {
        expect(view.count).toBe(before.count); expect(view.recordIds).toEqual(before.recordIds);
        await syncPanel(w); await expect(w.panel.locator('#confirm')).toBeDisabled();
    } else { expect(view.recordIds).toEqual(Array.from({ length: 20 }, (_, i) => `p${String(i + 1).padStart(2, '0')}`)); }
    await expect(w.source).toHaveURL('http://127.0.0.1:4173/fixtures/catalogue');
});
test('S23 A1 script focus without interceptor remains denied', async ({ workbench: w }) => {
    await s23Trace(w); await w.source.reload(); await w.grant(); await select(w);
    await w.source.mouse.move(5, 790); await r22Frames(w.source);
    await w.source.locator('#catalogue h2 a').first().focus(); const before = (await live(w)).view;
    await w.source.keyboard.press('Enter'); const view = (await live(w)).view;
    expect(view.state).toBe('selecting'); expect(view.count).toBe(before.count); expect(view.confirmed).toBe(false);
    await syncPanel(w); await expect(w.panel.locator('#confirm')).toBeDisabled();
});
test('S23 keyboard direct Enter and generated click consume one compatible activation', async ({ workbench: w }) => {
    await s23Trace(w); await w.source.reload(); await w.grant(); await select(w);
    await w.source.mouse.move(5, 790); await s23TabTo(w, '#catalogue article:first-child h2 a');
    const before = (await live(w)).view; await w.source.evaluate(() => { window.s23Input = []; });
    await w.source.keyboard.press('Enter'); const after = (await live(w)).view;
    const events = await w.source.evaluate(() => window.s23Input);
    expect(events.some(e => e.type === 'click' && e.trusted && e.detail === 0)).toBe(true);
    expect(after.state).toBe('locked'); expect(after.candidateRevision).toBe(before.candidateRevision + 1); expect(after.confirmed).toBe(false);
    await w.source.keyboard.press('Enter'); expect((await live(w)).view.candidateRevision).toBe(after.candidateRevision);
    await expect(w.source).toHaveURL('http://127.0.0.1:4173/fixtures/catalogue');
});
test('S23 keyboard minor pointer movement invalidates and fresh Tab restores authority', async ({ workbench: w }) => {
    await s23Trace(w); await r04Setup(w, { focusable: true });
    const point = await w.source.locator('#catalogue article li').nth(1).boundingBox();
    await w.source.mouse.move(point.x + 12, point.y + 8);
    await s23TabTo(w, '#catalogue article:first-child li:nth-child(2)');
    const previous = await w.source.evaluate(() => window.s23Input.findLast(e => e.type === 'pointermove'));
    await w.source.mouse.move(point.x + 13, point.y + 8); await w.source.keyboard.press('Enter');
    const next = await w.source.evaluate(() => window.s23Input.findLast(e => e.type === 'pointermove'));
    expect(next.trusted).toBe(true);
    expect([next.screenX - previous.screenX, next.screenY - previous.screenY]).toEqual([1, 0]);
    console.log('S24_MOTION ' + JSON.stringify({ previous, next }));
    await s23Retained(w, 'minor-motion');
    await w.source.keyboard.press('Tab'); await w.source.keyboard.press('Shift+Tab');
    await expect(w.source.locator('#catalogue article li').nth(1)).toBeFocused();
    await w.source.keyboard.press('Enter'); expect((await live(w)).view.state).toBe('locked');
});
for (const [key, park] of [['Shift+Tab', 'content'], ['Tab', 'content'], ['Shift+Tab', 'margin']]) {
    test(`S24 M1 ${key} scroll with cursor over ${park} preserves keyboard lock`, async ({ workbench: w }) => {
        await s23Trace(w); await w.source.reload(); await w.grant(); await select(w);
        const links = w.source.locator('#catalogue article h2 a');
        const target = links.nth(19);
        await w.source.mouse.move(park === 'content' ? 640 : 5, park === 'content' ? 400 : 790);
        await r22Frames(w.source);
        const lastMove = await w.source.evaluate(() => window.s23Input.findLast(e => e.type === 'pointermove'));
        expect(lastMove.trusted).toBe(true);
        if (key === 'Tab') await links.nth(18).evaluate(el => el.focus({ preventScroll: true }));
        else await w.source.evaluate(() => document.activeElement.blur());
        const startY = await w.source.evaluate(() => { window.s23Input = []; return scrollY; });
        await w.source.keyboard.press(key);
        await expect(target).toBeFocused();
        await expect.poll(() => w.source.evaluate(() => scrollY)).toBeGreaterThan(startY);
        if (park === 'content') await w.source.waitForFunction(() =>
            window.s23Input.some(e => e.type === 'pointerover' && e.trusted));
        await r22Frames(w.source);
        const scroll = await w.source.evaluate(() => ({ y: scrollY, events: window.s23Input }));
        const boundaries = scroll.events.filter(e => e.trusted && ['pointerover', 'pointerout'].includes(e.type));
        expect(scroll.events.filter(e => e.type === 'pointermove')).toEqual([]);
        if (park === 'content') expect(boundaries.map(e => e.type)).toEqual(expect.arrayContaining(['pointerout', 'pointerover']));
        for (const event of boundaries) {
            expect([event.pointerId, event.pointerType, event.screenX, event.screenY]).toEqual([
                lastMove.pointerId, lastMove.pointerType, lastMove.screenX, lastMove.screenY
            ]);
            expect([event.movementX, event.movementY]).toEqual([0, 0]);
        }
        const before = (await live(w)).view;
        await w.source.keyboard.press('Enter');
        const after = (await live(w)).view;
        const activation = await w.source.evaluate(() => window.s23Input.filter(e => e.type === 'click'));
        console.log('S24_M1 ' + JSON.stringify({ key, park, startY, endY: scroll.y, lastMove, boundaries, activation, state: after.state,
            recordIds: after.recordIds, confirmed: after.confirmed, revisionDelta: after.candidateRevision - before.candidateRevision }));
        expect(after.state).toBe('locked');
        expect(after.scope).toBe('section > article');
        expect(after.recordIds).toEqual(Array.from({ length: 20 }, (_, i) => `p${String(i + 1).padStart(2, '0')}`));
        expect(after.candidateRevision).toBe(before.candidateRevision + 1);
        expect(after.confirmed).toBe(false);
        expect(activation).toEqual([expect.objectContaining({ trusted: true, record: 'p20', detail: 0 })]);
        await w.source.keyboard.press('Enter');
        expect((await live(w)).view.candidateRevision).toBe(after.candidateRevision);
        await expect(w.source).toHaveURL('http://127.0.0.1:4173/fixtures/catalogue');
        await syncPanel(w); await expect(w.panel.locator('#confirm')).toBeEnabled();
        await w.panel.locator('#confirm').click();
        await expect(w.panel.locator('#message')).toContainText('Selection confirmed');
    });
}
test('S24 M1 single pointer packet into owned frame invalidates keyboard lock', async ({ workbench: w }) => {
    await s23Trace(w); await r04Setup(w, { focusable: true, embedded: 'iframe' });
    const edge = await w.source.locator('#r04-embedded').boundingBox();
    const y = edge.y + edge.height / 2;
    await w.source.mouse.move(edge.x - 1, y);
    await s23TabTo(w, '#catalogue article:first-child li:nth-child(2)');
    const previous = await w.source.evaluate(() => {
        const move = window.s23Input.findLast(e => e.type === 'pointermove'); window.s23Input = []; return move;
    });
    await w.source.mouse.move(edge.x + 1, y);
    await w.source.waitForFunction(() => window.s23Input.some(e => e.trusted && ['pointerout', 'pointerover', 'pointermove'].includes(e.type)));
    const events = await w.source.evaluate(() => window.s23Input);
    const boundary = events.find(e => e.trusted && ['pointerout', 'pointerover'].includes(e.type) &&
        e.pointerId === previous.pointerId && (e.screenX !== previous.screenX || e.screenY !== previous.screenY));
    expect(boundary).toBeDefined();
    console.log('S24_FRAME ' + JSON.stringify({ previous, events }));
    await expect(w.source.locator('#catalogue article:first-child li:nth-child(2)')).toBeFocused();
    await w.source.keyboard.press('Enter'); await s23Retained(w, 'frame-packet-motion');
});
for (const pointerType of ['mouse', 'pen', 'touch']) test(`S23 pointer ${pointerType} matched press activation locks exact filtered scope`, async ({ workbench: w }) => {
    await s23Trace(w); await r04Setup(w);
    const rect = await w.source.locator('#catalogue article li').nth(1).boundingBox();
    const x = rect.x + 12, y = rect.y + 8; const cdp = await w.context.newCDPSession(w.source);
    try {
        if (pointerType === 'touch') {
            await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 1 });
            await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y, id: 4 }] });
            await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
        } else {
            // A direct pen press moves its contact in the same packet. Keep it
            // held through a paint so Chromium delivers pending mouse-compatibility
            // boundaries before release; no runtime delay or weakened assertion.
            if (pointerType === 'mouse') await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y, pointerType });
            await cdp.send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', buttons: 1, clickCount: 1, pointerType });
            if (pointerType === 'pen') await r22Frames(w.source);
            await cdp.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', buttons: 0, clickCount: 1, pointerType });
        }
    } finally { await cdp.detach(); }
    const view = (await live(w)).view; const events = await w.source.evaluate(() => window.s23Input);
    console.log('S23_DEVICE ' + JSON.stringify({ pointerType, view, events }));
    expect(events.some(e => e.type === 'pointerdown' && e.trusted && e.pointerType === pointerType)).toBe(true);
    expect(events.some(e => e.type === 'pointerup' && e.trusted && e.pointerType === pointerType)).toBe(true);
    expect(events.some(e => e.type === 'click' && e.trusted && e.pointerType === pointerType)).toBe(true);
    if (pointerType === 'pen') {
        const down = events.findIndex(e => e.type === 'pointerdown' && e.pointerType === 'pen');
        const up = events.findIndex(e => e.type === 'pointerup' && e.pointerType === 'pen');
        expect(events.slice(down + 1, up).some(e => ['pointerout', 'pointerover'].includes(e.type) && e.pointerType === 'mouse'), 'real compatibility boundary during held pen press').toBe(true);
    }
    expect(view.state).toBe('locked'); expect(view.count).toBe(2); expect(view.recordIds).toEqual(['note-b', 'note-c']);
    expect(view.excludedIds).toEqual(['note-a']); expect(view.confirmed).toBe(false);
});
for (const mode of ['mismatched', 'incomplete', 'reset', 'detached', 'escape', 'cancel', 'navigate', 'denied']) test(`S23 pointer ${mode} press cannot authorize activation`, async ({ workbench: w }) => {
    await s23Trace(w); await r04Setup(w);
    const a = await w.source.locator('#catalogue article li').nth(1).boundingBox();
    const b = await w.source.locator('#catalogue article li').nth(2).boundingBox();
    await w.source.mouse.move(a.x + 12, a.y + 8); await w.source.mouse.down();
    if (mode === 'mismatched') await w.source.mouse.move(b.x + 12, b.y + 8);
    if (mode === 'reset') { await live(w, 'RESELECT'); }
    if (mode === 'detached') await w.source.locator('#catalogue article li').nth(1).evaluate(el => el.remove());
    if (mode === 'escape') await w.source.keyboard.press('Escape');
    if (mode === 'cancel') await live(w, 'CANCEL');
    if (mode === 'navigate' || mode === 'denied') await w.source.evaluate(mode => history.pushState({}, '', mode === 'navigate' ? '/fixtures/catalogue/alternate' : '/not-authorized'), mode);
    if (mode === 'incomplete') {
        await w.source.evaluate(() => { window.addEventListener('pointerup', e => e.stopImmediatePropagation(), { capture: true, once: true }); });
    }
    await w.source.mouse.up();
    const reply = await live(w);
    if (mode === 'navigate' || mode === 'denied') {
        console.log('S23_REVOKED_PRESS ' + JSON.stringify({ mode, reply }));
        expect(reply.ok).toBe(false); expect(reply.error.code).toBe('DENIED');
        await expect(w.panel.locator('#count')).toHaveText('0');
        await expect(w.panel.locator('#confirm')).toBeDisabled();
        await expect(w.source.locator('[data-tks-overlay]')).toHaveCount(0);
        return;
    }
    const view = reply.view;
    console.log('S23_BAD_PRESS ' + JSON.stringify({ mode, view, events: await w.source.evaluate(() => window.s23Input) }));
    expect(view.state).not.toBe('locked'); expect(view.confirmed).toBe(false);
    if (mode === 'mismatched' || mode === 'incomplete') await s23Retained(w, mode);
    if (mode === 'reset') { expect(view.state).toBe('selecting'); expect(view.count).toBe(0); }
    if (mode === 'detached') { expect(view.state).toBe('error'); expect(view.count).toBe(0); }
    if (['escape', 'cancel'].includes(mode)) { expect(view.count).toBe(0); await expect(w.source.locator('[data-tks-overlay]')).toHaveCount(0); }
});
test('S23 pointer cancelled touch and stale press cannot authorize later keyboard click', async ({ workbench: w }) => {
    await s23Trace(w); await r04Setup(w);
    const a = await w.source.locator('#catalogue article li').nth(1).boundingBox(); const cdp = await w.context.newCDPSession(w.source);
    await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 1 });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: a.x + 12, y: a.y + 8, id: 3 }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchCancel', touchPoints: [] }); await cdp.detach();
    expect((await w.source.evaluate(() => window.s23Input)).some(e => e.type === 'pointercancel' && e.trusted)).toBe(true);
    await w.source.keyboard.press('Enter'); await s23Retained(w, 'cancelled-touch');
});
for (const prior of ['none', 'unconsumed', 'consumed']) test(`S23 pointer ${prior} proof cannot authorize a masked new interaction`, async ({ workbench: w }) => {
    await s23Trace(w); await r04Setup(w);
    await w.source.evaluate(() => {
        window.s23HideClick = false; window.s23HidePress = false;
        window.addEventListener('click', event => { if (window.s23HideClick) event.stopImmediatePropagation(); }, true);
        for (const type of ['pointerdown', 'pointerup']) window.addEventListener(type, event => { if (window.s23HidePress) event.stopImmediatePropagation(); }, true);
    });
    const item = w.source.locator('#catalogue article li').nth(1);
    if (prior === 'unconsumed') {
        await w.source.evaluate(() => { window.s23HideClick = true; });
        await item.click(); await s23Retained(w, 'release-with-hidden-click');
    }
    if (prior === 'consumed') {
        await item.click(); expect((await live(w)).view.state).toBe('locked');
        await live(w, 'RESELECT');
        // Reselect legitimately queues a fresh hover preview. Settle that work
        // before comparing retained preview identity across the masked click;
        // preview changes are not pointer activation or approval authority.
        const rect = await item.boundingBox();
        await w.source.mouse.move(rect.x + rect.width / 2, rect.y + rect.height / 2);
        await r22Frames(w.source);
    }
    const before = (await live(w)).view;
    await w.source.evaluate(() => { window.s23HideClick = false; window.s23HidePress = true; window.s23Input = []; });
    await item.click(); const view = (await live(w)).view; const events = await w.source.evaluate(() => window.s23Input);
    expect(events.some(e => e.type === 'click' && e.trusted && e.pointerType === 'mouse')).toBe(true);
    expect(view.state).toBe('selecting'); expect(view.count).toBe(before.count); expect(view.recordIds).toEqual(before.recordIds);
    expect(view.excludedIds).toEqual(before.excludedIds); expect(view.confirmed).toBe(false);
    await syncPanel(w); await expect(w.panel.locator('#confirm')).toBeDisabled();
    console.log('S23_MASKED_PRESS ' + JSON.stringify({ prior, before, view, events }));
});
test('S23 pointer actual outside-retained-scope activation rejects without losing exclusions', async ({ workbench: w }) => {
    await s23Trace(w); await r04Setup(w);
    await w.source.locator('#catalogue h2 a').first().click(); await s23Retained(w, 'outside-pointer-activation');
    await w.source.locator('#catalogue article li').nth(1).click();
    const view = (await live(w)).view; expect(view.state).toBe('locked'); expect(view.count).toBe(2);
    expect(view.excludedIds).toEqual(['note-a']); expect(view.confirmed).toBe(false);
});
test('S23 keyboard script-controlled Tab focus cannot establish authority', async ({ workbench: w }) => {
    await s23Trace(w); await w.source.reload(); await w.grant(); await select(w);
    await w.source.evaluate(() => {
        window.addEventListener('keydown', event => {
            if (event.key === 'Tab') { event.preventDefault(); document.querySelector('#catalogue h2 a').focus(); }
        }, true);
    });
    await w.source.keyboard.press('Tab'); await expect(w.source.locator('#catalogue h2 a').first()).toBeFocused();
    const before = (await live(w)).view;
    await w.source.evaluate(() => { window.s23InterceptEnter = true; window.s23Input = []; });
    await w.source.keyboard.press('Enter'); const view = (await live(w)).view;
    expect((await w.source.evaluate(() => window.s23Input)).some(e => e.type === 'click' && e.trusted)).toBe(true);
    expect(view.state).toBe('selecting'); expect(view.count).toBe(before.count); expect(view.confirmed).toBe(false);
    await syncPanel(w); await expect(w.panel.locator('#confirm')).toBeDisabled();
});
test('S23 F2 independently verified keyboard focus needs no unobservable frame-entry event', async ({ workbench: w }) => {
    const point = await s23Frame(w, 'oopif');
    await s23TabTo(w, '#catalogue article:first-child li:nth-child(2)');
    await w.source.evaluate(() => { window.s23Input = []; });
    await w.source.mouse.move(point.x, point.y);
    const events = await w.source.evaluate(() => window.s23Input);
    expect(events.filter(e => e.type.startsWith('pointer')), 'this positive specifically requires no parent pointer event').toHaveLength(0);
    await w.source.keyboard.press('Enter');
    const view = (await live(w)).view; expect(view.state).toBe('locked'); expect(view.count).toBe(2);
    expect(view.recordIds).toEqual(['note-b', 'note-c']); expect(view.excludedIds).toEqual(['note-a']); expect(view.confirmed).toBe(false);
    console.log('S23_INDEPENDENT_FOCUS ' + JSON.stringify({ view, events }));
});
test('S23 keyboard pointer press without movement revokes focus authority until fresh Tab', async ({ workbench: w }) => {
    await s23Trace(w); await r04Setup(w, { focusable: true });
    const rect = await w.source.locator('#catalogue article li').nth(1).boundingBox();
    await w.source.mouse.move(rect.x + 12, rect.y + 8);
    await s23TabTo(w, '#catalogue article:first-child li:nth-child(2)');
    await w.source.evaluate(() => {
        window.s23Input = [];
        window.addEventListener('click', e => e.stopImmediatePropagation(), { capture: true, once: true });
    });
    await w.source.mouse.down(); await w.source.mouse.up();
    await expect(w.source.locator('#catalogue article li').nth(1)).toBeFocused();
    await w.source.keyboard.press('Enter'); await s23Retained(w, 'press-only-invalidates-keyboard');
    const events = await w.source.evaluate(() => window.s23Input);
    expect(events.some(e => e.type === 'pointerdown' && e.trusted)).toBe(true);
    expect(events.some(e => e.type === 'pointermove')).toBe(false);
    await w.source.keyboard.press('Tab'); await w.source.keyboard.press('Shift+Tab');
    await w.source.keyboard.press('Enter'); expect((await live(w)).view.state).toBe('locked');
});
