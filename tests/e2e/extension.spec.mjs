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
        const panel = await context.newPage();
        await panel.goto(`chrome-extension://${id}/sidepanel.html`);
        panel.on('pageerror', error => console.log('panel-error:', error.message));
        await source.bringToFront();
        const tabId = await worker.evaluate(async () => { const tabs = await chrome.tabs.query({}); return tabs.find(tab => tab.url === 'http://127.0.0.1:4173/fixtures/catalogue').id; });
        // STATUS has completed by now, including broker startup recovery.
        await expect(panel.locator('#message')).toContainText(/toolbar/i);
        const grant = async () => worker.evaluate(async (tabId) => { const tab = await chrome.tabs.get(tabId); await chrome.storage.session.set({ [`lease:${tabId}`]: { tabId, url: tab.url, documentId: '', generation: 0 } }); }, tabId);
        await grant();
        const action = async (name) => panel.locator(`#${name}`).evaluate(el => el.click());
        await use({ context, worker, source, panel, tabId, grant, action });
        await context.close();
    }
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
    await expect.poll(async () => { const a = await w.source.locator('#catalogue').boundingBox(); const b = await w.source.locator('[data-tks-overlay] .group').boundingBox(); return b && Math.abs(a.y - b.y) < 2 && Math.abs(a.width - b.width) < 2; }).toBe(true);
    await w.source.keyboard.press('Escape');
    await expect(w.source.locator('[data-tks-overlay]')).toHaveCount(0);
});
test('EXT-06/08 stable include/exclude, undo and reselect', async ({ workbench: w }) => {
    await select(w);
    await w.source.locator('#catalogue h2 a').first().click();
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
    const denied = await w.worker.evaluate(async () => chrome.runtime.sendMessage({ v: 1, requestId: 'invalid-sender', action: 'START', tabId: 1, documentId: '', generation: 0 }).catch(() => null));
    expect(denied == null).toBe(true);
});
test('EXT-12 keyboard lock/cancel and panel at narrow light/dark widths', async ({ workbench: w }) => {
    await w.action('start');
    await expect(w.panel.locator('#state')).toHaveText('selecting');
    await w.source.locator('#catalogue h2 a').first().focus();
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
    await expect.poll(() => w.source.locator('[data-tks-overlay] .item').count()).toBeGreaterThan(0);
    await w.source.locator('header h1').hover();
    await expect(w.panel.locator('#count')).toHaveText('0');
    await expect(w.source.locator('[data-tks-overlay] .item')).toHaveCount(0);
    await expect(w.source.locator('[data-tks-overlay] .group')).toHaveCount(0);
    await expect(w.source.locator('[data-tks-overlay] .hover')).toHaveCount(1);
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
    await expect(w.source.locator('[data-tks-overlay] .item')).toHaveCount(0);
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
