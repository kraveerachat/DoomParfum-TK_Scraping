import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
test('SEC-01/02 production manifest has only bounded P1a capabilities', async () => {
    const manifest = JSON.parse(await readFile('apps/extension/manifest.json', 'utf8'));
    assert.deepEqual(manifest.permissions, ['activeTab', 'scripting', 'sidePanel', 'storage']);
    for (const field of ['host_permissions', 'optional_host_permissions', 'externally_connectable', 'web_accessible_resources', 'content_scripts'])
        assert.equal(manifest[field], undefined);
    assert.equal(manifest.manifest_version, 3);
    assert(!JSON.stringify(manifest).includes('unsafe-eval'));
});
test('SEC-19 direct versions pinned; installation scripts disabled', async () => {
    const pkg = JSON.parse(await readFile('package.json', 'utf8'));
    for (const version of Object.values({ ...pkg.dependencies, ...pkg.devDependencies }))
        assert.match(version, /^\d+\.\d+\.\d+$/);
    assert.match(await readFile('.npmrc', 'utf8'), /ignore-scripts=true/);
});
test('SEC-02 content source has no form value, cookies or host storage read', async () => {
    for (const file of ['apps/extension/src/content/index.ts', 'packages/picker/src/index.ts']) {
        const source = await readFile(file, 'utf8');
        assert.doesNotMatch(source, /document\.cookie|localStorage|sessionStorage|\.value\b|innerHTML/);
    }
});
test('SEC-24 future workspace actions disabled and no extraction code', async () => {
    const html = await readFile('apps/extension/src/sidepanel/sidepanel.html', 'utf8');
    for (const name of ['Recipes', 'Data', 'Jobs', 'Settings'])
        assert(html.includes(`disabled title="Not implemented">${name}`));
    assert(html.includes('not implemented'));
    assert.deepEqual((await readdir('apps')).sort(), ['extension']);
});
