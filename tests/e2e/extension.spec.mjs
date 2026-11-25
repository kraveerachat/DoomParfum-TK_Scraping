import { test as base, expect, chromium } from '@playwright/test';
import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
// Automation cannot click the real Chrome/Brave toolbar. A separate test copy
// receives ONLY the exact fixture host permission and simulated gesture lease.
// Production manifest stays activeTab-only; EXT-01/02 require Owner evidence.
const test = base.extend({
    workbench: async ({}, use, testInfo) => {
        const root = path.resolve(testInfo.outputPath('extension'));
        await mkdir(root, { recursive: true });
        await cp('apps/extension/dist', root, { recursive: true });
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
        const grant = async () => worker.evaluate(async (tabId) => { const tab = await chrome.tabs.get(tabId); await chrome.storage.session.set({ [`lease:${tabId}`]: { tabId, url: tab.url, documentId: '', generation: 0 } }); }, tabId);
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
    await w.source.locator('aside article').first().hover();
    await w.source.mouse.move(1279, 799);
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
test('S4 L05 same-document navigation revokes promptly in the host-permission harness', async ({ workbench: w }) => {
    await select(w);
    await w.source.evaluate(() => history.pushState({}, '', '/fixtures/table'));
    await expect(w.source.locator('[data-tks-overlay]')).toHaveCount(0, { timeout: 1200 });
    const lease = await w.worker.evaluate(async tabId => (await chrome.storage.session.get(`lease:${tabId}`))[`lease:${tabId}`], w.tabId);
    expect(lease).toBeUndefined();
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
    await w.worker.evaluate(async tabId => { const tab = await chrome.tabs.get(tabId); await chrome.storage.session.set({ [`lease:${tabId}`]: { tabId, url: tab.url, documentId: '', generation: 0 } }); }, tabB);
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
    const cdp = await w.context.newCDPSession(w.source);
    await cdp.send('ServiceWorker.enable');
    await cdp.send('ServiceWorker.stopAllWorkers');
    await expect(w.source.locator('[data-tks-overlay]')).toHaveCount(0, { timeout: 8000 });
    await expect(w.panel.locator('#message')).toContainText('toolbar', { timeout: 10000 });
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
