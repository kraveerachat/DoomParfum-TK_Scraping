import { test, expect } from '@playwright/test';
import { build } from 'esbuild';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { join } from 'node:path';
import { readFile, stat, writeFile } from 'node:fs/promises';
import { launchSynthetic, revokeRun } from '../../scripts/synthetic-runner.mjs';
import { ORIGIN, PROFILE } from '../../apps/extension/src/development/scope.ts';
import { gold } from '../fixtures/expected.mjs';

const invoke = promisify(execFile);
const installProbe = async extension => {
    await build({ entryPoints: ['tests/development/local-data-probe.ts'], outfile: join(extension, 'local-data-probe.js'),
        bundle: true, format: 'esm', platform: 'browser', target: 'chrome116' });
    await writeFile(join(extension, 'local-data-probe.html'),
        '<!doctype html><title>DEVELOPMENT / FIXTURE ONLY · in-memory integration probe</title><pre></pre><script type="module" src="local-data-probe.js"></script>');
};
const windowsToolbar = await readFile(new URL('./toolbar.ps1', import.meta.url), 'utf8');
const command = Buffer.from(windowsToolbar, 'utf16le').toString('base64');
const workspacePath = run => run.worker.url().replace(/background\.js$/, 'workspace.html');
const catalogueNames = ['Amber Kite', 'Quiet Orbit', 'Paper Moon', 'Cedar Echo', 'Silver Fern', 'Moss Postcard', 'Velvet Tide', 'Copper Cloud',
    'Blue Lantern', 'Linen Trail', 'Saffron Rain', 'Glass Garden', 'Juniper Map', 'Ivory Dawn', 'Tea Horizon', 'Olive Comet', 'Indigo Field',
    'Coral Night', 'Birch Letter', 'Golden Still'];

async function panelFor(run, source) {
    await source.bringToFront();
    const marker = `TKS-S3-${run.sessionId}`;
    await source.evaluate(value => { document.title = value; }, marker);
    const popup = run.context.waitForEvent('page');
    await run.worker.evaluate(async () => {
        // The popup stands in for the Side Panel. Without this the toolbar also opens the real one,
        // and its automatic preview replaces the preview under test about a second later.
        await chrome.sidePanel.setOptions({ enabled: false });
        const [target] = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
        if (!target || target.id === undefined) throw Error('Missing actual fixture test tab.');
        const win = await chrome.windows.create({ type: 'popup', url: chrome.runtime.getURL('sidepanel.html'), width: 520, height: 950 });
        await chrome.storage.session.set({ [`fallback:${win.id}`]: target.id });
    });
    const panel = await popup;
    await panel.waitForLoadState('domcontentloaded');
    await source.bringToFront();
    await invoke('powershell.exe', ['-NoProfile', '-EncodedCommand', command], {
        env: { ...process.env, TKS_S3_TEST_PROFILE: run.profile, TKS_S3_TEST_WINDOW: marker }, windowsHide: true, timeout: 10_000
    });
    await expect(panel.locator('#state')).toHaveText('Idle', { timeout: 15_000 });
    return panel;
}
async function confirmGroup(source, panel, selector, count) {
    await panel.locator('#start').click();
    await expect(panel.locator('#state')).toHaveText('Selecting');
    await source.locator(selector).first().click();
    await expect(panel.locator('#state')).toHaveText('Locked');
    await expect(panel.locator('#count')).toHaveText(String(count));
    await panel.locator('#confirm').click();
    await expect(panel.locator('#state')).toHaveText('Confirmed');
    await expect(panel.locator('#extract')).toBeEnabled();
}
async function file(run, page, id) {
    const event = page.waitForEvent('download');
    await page.locator(id).click();
    const download = await event;
    const expected = download.suggestedFilename();
    await expect.poll(() => run.receipts.find(r => r.name === expected)?.size).toBeGreaterThan(0);
    const entry = run.receipts.find(r => r.name === expected);
    const data = await readFile(entry.path, 'utf8');
    console.log('S3_FILE', JSON.stringify({ profile: PROFILE, filename: entry.name, bytes: entry.size, sha256: entry.sha256 }));
    return data;
}
test('S3 AUTH-05 ALG-06 EXT-13–16 DATA-01 real catalogue selection, automatic fields, browser storage and file downloads', async () => {
    const run = await launchSynthetic();
    try {
        const source = run.context.pages()[0];
        const panel = await panelFor(run, source);
        await confirmGroup(source, panel, '#catalogue article h2 a', 20);
        await expect(panel.locator('#field-preview thead')).toContainText('Name');
        await expect(panel.locator('#field-preview thead')).toContainText('Description');
        await expect(panel.locator('#field-preview')).toContainText('Amber Kite');
        const labels = panel.getByRole('textbox', { name: 'Column name' });
        await labels.first().fill('Product');
        await panel.locator('#extract').click();
        await expect(panel.locator('#result')).toContainText('Saved 20 records (complete)');
        const opened = run.context.waitForEvent('page');
        await panel.locator('#open-workspace').click();
        const workspace = await opened;
        await expect(workspace).toHaveURL(workspacePath(run));
        await expect(workspace.locator('#dataset-counts')).toContainText('20 records · 3 columns');
        await expect(workspace.locator('#records tbody tr')).toHaveCount(20);
        await expect(workspace.locator('#records thead')).toContainText('Product');
        await workspace.getByRole('button', { name: 'Inspect' }).first().click();
        await expect(workspace.locator('#detail-fields')).toContainText('Amber Kite');
        await workspace.getByRole('button', { name: 'Close record detail' }).click();
        await workspace.locator('#search').fill('Quiet Orbit');
        await expect(workspace.locator('#records tbody tr')).toHaveCount(1);
        await workspace.locator('#search').clear();
        await workspace.getByRole('button', { name: 'Product' }).click();
        await expect(workspace.locator('[aria-sort="ascending"]')).toHaveCount(1);
        const csv = await file(run, workspace, '#csv');
        const data = JSON.parse(await file(run, workspace, '#json'));
        expect(data.schema).toBe('tks.synthetic-export.v1');
        expect(data.dataset.profile).toBe(PROFILE);
        const goldValues = catalogueNames.map((name, index) => [name, `Fictional study ${index + 1}`, ORIGIN + '/fixtures/single']);
        expect(data.rows.map(row => row.sourceRecordId)).toEqual(gold.catalogue);
        expect(data.rows.map(row => row.cells.map(cell => cell.value))).toEqual(goldValues);
        expect(csv.split('\r\n')).toEqual(['"Product","Description","Fixture link"',
            ...goldValues.map(row => row.map(value => `"${value}"`).join(',')), '']);
        await workspace.getByRole('checkbox', { name: 'Select record p02' }).check();
        await workspace.locator('#filter').selectOption('selected');
        await expect(workspace.locator('#records tbody tr')).toHaveCount(1);
        await workspace.locator('#export-scope').selectOption('selected');
        const subset = JSON.parse(await file(run, workspace, '#json'));
        expect(subset.exportedRowCount).toBe(1);
        expect(subset.rows[0].cells[0].value).toBe('Quiet Orbit');
        await source.close();
        await workspace.reload();
        await expect(workspace.locator('#records tbody tr')).toHaveCount(20);
        await workspace.locator('#delete').click();
        await workspace.locator('#confirm-deletion').getByRole('button', { name: 'Delete dataset' }).click();
        await expect(workspace.locator('#workspace-status')).toHaveText('Dataset deleted.');
        await expect(workspace.locator('#datasets')).toHaveText('No datasets yet');
        console.log('S3_WORKFLOW', JSON.stringify({ profile: PROFILE, count: 20, columns: 3, fileCount: run.receipts.length,
            reopened: true, deletion: true, toolbar: 'real Chromium shortcut', panel: 'extension popup for automation' }));
    } finally { await run.stop(); }
});

test('S3 AUTH-02/03/05, COMP identity: table body, stale DOM, denied path and revoked runner', async () => {
    const run = await launchSynthetic();
    try {
        await expect(launchSynthetic({ headless: true })).rejects.toThrow('Port 4173 is occupied');
        const source = run.context.pages()[0];
        await source.goto(ORIGIN + '/fixtures/table');
        const panel = await panelFor(run, source);
        await confirmGroup(source, panel, 'tbody tr td', 4);
        await expect(panel.locator('#field-preview')).toContainText('Fiction a');
        await panel.locator('#extract').click();
        await expect(panel.locator('#result')).toContainText('Saved 4 records');
        const opened = run.context.waitForEvent('page');
        await panel.locator('#open-workspace').click();
        const workspace = await opened;
        await expect(workspace.locator('#records tbody tr')).toHaveCount(4);
        const tableData = JSON.parse(await file(run, workspace, '#json'));
        expect(tableData.rows.map(row => row.sourceRecordId)).toEqual(gold.table);
        expect(tableData.rows.map(row => row.cells.map(cell => cell.value))).toEqual(['a','b','c','d'].map(letter => [`Fiction ${letter}`, 'Study']));
        await workspace.close();
        await panel.close();
        await source.goto(ORIGIN + '/fixtures/nested');
        const nested = await panelFor(run, source);
        await nested.locator('#start').click();
        await source.locator('#catalogue article li').first().click();
        await expect(nested.locator('#count')).toHaveText('20');
        await nested.locator('#child').click();
        await expect(nested.locator('#count')).toHaveText('3');
        await nested.locator('details').first().locator('summary').click();
        await nested.locator('#exclude').click();
        await expect(nested.locator('#count')).toHaveText('2');
        await nested.locator('#undo').click();
        await expect(nested.locator('#count')).toHaveText('3');
        await nested.locator('#parent').click();
        await expect(nested.locator('#count')).toHaveText('20');
        await nested.close();
        await source.goto(ORIGIN + '/fixtures/mutation');
        const next = await panelFor(run, source);
        await confirmGroup(source, next, '#catalogue article h2 a', 20);
        await source.locator('#mutate').evaluate(el => el.click());
        await expect(next.locator('#extract')).toBeDisabled();
        await expect(next.locator('#state')).not.toHaveText('Confirmed');
        await source.goto(ORIGIN + '/fixtures/catalogue?denied=1');
        await expect(source.locator('body')).toContainText('Development fixture boundary');
        await expect(next.locator('#start')).toBeDisabled();
        await revokeRun(run.sessionId);
        await expect(run.done).resolves.toMatch(/revoked|scope ended/i);
        await expect(stat(run.exportsDir)).rejects.toHaveProperty('code','ENOENT');
        console.log('S3_CONTAINMENT', JSON.stringify({ profile: PROFILE, tableRows: 4, nestedLiveScopeAndUndo: true, portConflictDenied: true, staleDOM: true,
            queryDeniedBeforeFixtureResponse: true, revoked: true, exportRootRemoved: true }));
    } finally { await run.stop(); }
});

test('S3 DATA-01 SEC-14/15 in-memory integration with real rollback and Unicode files validated separately', async () => {
    const run = await launchSynthetic({ headless: true, startPage: false, installTestPage: installProbe });
    try {
        const page = run.context.pages()[0];
        await page.goto(run.worker.url().replace(/background\.js$/, 'local-data-probe.html'));
        await expect(page.locator('pre')).toHaveAttribute('data-ready', 'true');
        const result = JSON.parse(await page.locator('pre').textContent());
        expect(result.profile).toBe(PROFILE);
        expect(result.rollback).toBe(true);
        expect(result.budget).toBe(true);
        expect(result.optional).toBe(true);
        expect(result.ambiguous).toBe(true);
        expect(result.missingRequired).toBe(true);
        expect(result.hiddenDenied).toBe(true);
        expect(result.csv).toContain('"กุหลาบ,ไทย","a""b\nบรรทัด","\'=1+2","雪 🌿",""');
        expect(JSON.parse(result.json).rows[0].cells[0].value).toBe('กุหลาบ,ไทย');
        await page.goto(workspacePath(run));
        await expect(page.locator('#records tbody tr')).toHaveCount(1);
        const csv = await file(run, page, '#csv');
        expect(csv).toBe(result.csv);
        const json = JSON.parse(await file(run, page, '#json'));
        expect(json.dataset.selection.source).toBe('memory:repository-authored');
        expect(json.dataset.modality).toBe('isolated-memory-integration');
        expect(json.rows[0].cells[0].value).toBe('กุหลาบ,ไทย');
        console.log('S3_MEMORY', JSON.stringify({ profile: PROFILE, rollback: true, byteBudget: true, unicode: true, optionalAndAmbiguous: true,
            formulaNeutralization: true, actualFiles: run.receipts.length, modality: 'isolated in-memory integration', fixtureSourceAccess: false }));
    } finally { await run.stop(); }
});
