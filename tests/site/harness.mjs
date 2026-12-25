import { chromium, expect } from '@playwright/test';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

// Disposable profile and fictional pages only. Every .tks.test request is answered here; anything else is blocked and recorded.
const dist = path.resolve('apps/extension/dist-site');
export async function launch(pages) {
    const profile = await mkdtemp(path.join(os.tmpdir(), 'tks-site-'));
    const context = await chromium.launchPersistentContext(profile, { channel: 'chromium', headless: true, acceptDownloads: true, viewport: { width: 1100, height: 850 },
        args: [`--disable-extensions-except=${dist}`, `--load-extension=${dist}`, '--enable-unsafe-extension-debugging', '--host-resolver-rules=MAP * ~NOTFOUND'] });
    const external = [];
    await context.route('**/*', route => {
        const url = new URL(route.request().url());
        const local = url.protocol === 'https:' && url.hostname.endsWith('.tks.test');
        if (!local) { if (!/^(chrome-extension|blob|data):$/.test(url.protocol)) external.push(url.href); return url.protocol.startsWith('http') ? route.abort() : route.continue(); }
        const html = pages[url.hostname + url.pathname] ?? pages[url.pathname];
        return html ? route.fulfill({ contentType: 'text/html; charset=utf-8', body: html }) : route.fulfill({ status: 404, body: '' });
    });
    const worker = context.serviceWorkers()[0] ?? await context.waitForEvent('serviceworker');
    const id = worker.url().split('/')[2];
    const root = `chrome-extension://${id}/`;
    const browser = await context.browser().newBrowserCDPSession();
    const run = { context, worker, external, root, id };
    run.open = async url => { const page = await context.newPage(); await page.goto(url); return page; };
    run.toolbar = async page => {
        await page.bringToFront();
        const session = await context.newCDPSession(page);
        const { targetInfo } = await session.send('Target.getTargetInfo');
        await session.detach();
        const { targetInfos } = await browser.send('Target.getTargets', { filter: [{}] });
        const tab = targetInfos.find(t => t.type === 'tab' && t.url === targetInfo.url);
        await browser.send('Extensions.triggerAction', { id, targetId: tab.targetId });
    };
    /** The panel page in a small window, so that Playwright can drive it. The installed-Chrome check uses the real side panel. */
    run.panel = async page => {
        await page.bringToFront();
        const opened = context.waitForEvent('page');
        await worker.evaluate(async () => {
            await chrome.sidePanel.setOptions({ enabled: false });
            const [target] = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
            const win = await chrome.windows.create({ type: 'popup', url: chrome.runtime.getURL('sidepanel.html'), width: 460, height: 950 });
            await chrome.storage.session.set({ [`fallback:${win.id}`]: target.id });
        });
        const panel = await opened;
        await run.toolbar(page);
        return panel;
    };
    run.approve = async (panel, { path: prefix, keys = [], actions = {}, days = 90 } = {}) => {
        const opened = context.waitForEvent('page');
        await panel.locator('#review').click();
        const form = await opened;
        await form.waitForSelector('#questions');
        const host = await form.locator('#host').textContent();
        if (!host.endsWith('.tks.test')) throw Error('The harness approves fictional sites only.');
        if (prefix) await form.locator('#path').selectOption(prefix);
        for (const key of keys) await form.locator(`#key-list input[value="${key}"]`).check();
        for (const [name, on] of Object.entries(actions)) await form.locator(`#${name}`).setChecked(on);
        await form.locator('#terms').fill(`https://${host}/terms`);
        await form.locator('#read-on').fill(new Date().toLocaleDateString('en-CA'));
        await form.locator('#basis').selectOption('own-site');
        await form.locator('#days').fill(String(days));
        await form.locator('#typed-host').fill(host);
        await form.locator('button[type=submit]').click();
        await expect(form.locator('#status')).toContainText('Site approved');
        await form.close();
    };
    run.select = async (page, panel, target, count) => {
        await panel.locator('#start').click();
        await expect(panel.locator('#state')).toHaveText('Selecting');
        await page.locator(target).first().click();
        await expect(panel.locator('#state')).toHaveText('Locked');
        await expect(panel.locator('#count')).toHaveText(String(count));
        await panel.locator('#confirm').click();
        await expect(panel.locator('#state')).toHaveText('Confirmed');
    };
    /** Approves the page through the form, then clicks the toolbar again as the Owner must. */
    run.ready = async (page, options) => {
        const panel = await run.panel(page);
        await expect(panel.locator('#state')).toHaveText('Not approved');
        await run.approve(panel, options);
        await run.toolbar(page);
        await expect(panel.locator('#state')).toHaveText('Ready');
        return panel;
    };
    run.save = async panel => {
        await expect(panel.locator('#extract')).toBeEnabled();
        await panel.locator('#extract').click();
        await expect(panel.locator('#result')).toContainText('Saved');
    };
    run.workspace = () => run.open(`${root}workspace.html`);
    run.file = async (page, button) => {
        const event = page.waitForEvent('download');
        await page.locator(button).click();
        const download = await event;
        return { name: download.suggestedFilename(), text: await readFile(await download.path(), 'utf8') };
    };
    run.saved = () => worker.evaluate(() => new Promise((resolve, reject) => {
        const request = indexedDB.open('tks-owner-site-datasets', 1);
        request.onerror = () => reject(request.error);
        request.onupgradeneeded = () => { request.result.createObjectStore('headers', { keyPath: 'id' }); request.result.createObjectStore('datasets', { keyPath: 'id' }); };
        request.onsuccess = () => { const all = request.result.transaction('datasets').objectStore('datasets').getAll(); all.onsuccess = () => { request.result.close(); resolve(all.result); }; };
    }));
    run.close = async () => { await context.close(); await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }); };
    return run;
}
