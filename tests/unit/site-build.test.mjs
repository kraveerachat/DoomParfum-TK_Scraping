import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { readdir, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const app = 'apps/extension/src', src = `${app}/site`;
const inputs = async (entry, options = {}) => Object.keys((await build({ entryPoints: [entry], bundle: true, write: false, metafile: true, platform: 'browser', format: 'esm', ...options })).metafile.inputs);
const neutral = { '@tks/source-policy/fixture-owner-authority': resolve(src, 'no-fixture.ts'), '@tks/source-policy': resolve(src, 'no-fixture.ts') };

test('SITE-06 the site build has no fixture, development or protected authority, and the others have none of its own', async () => {
    for (const name of ['background', 'content', 'sidepanel', 'workspace', 'approval'])
        assert.deepEqual((await inputs(`${src}/${name}.ts`, { alias: neutral })).filter(path => /source-policy|\/development\/|src\/background\//.test(path)), [], name);
    for (const entry of ['background/index.ts', 'content/index.ts', 'sidepanel/index.ts', 'development/background.ts', 'development/content.ts', 'development/sidepanel.ts', 'development/workspace.ts'])
        assert.deepEqual((await inputs(`${app}/${entry}`)).filter(path => /\/site\//.test(path)), [], entry);
});
test('SITE-06 the site manifest asks for no host access, no incognito and no outside messages', async () => {
    const manifest = JSON.parse(await readFile(`${src}/manifest.json`, 'utf8'));
    assert.deepEqual(manifest.permissions, ['activeTab', 'scripting', 'sidePanel', 'storage']);
    assert.equal(manifest.incognito, 'not_allowed');
    for (const field of ['host_permissions', 'optional_host_permissions', 'optional_permissions', 'externally_connectable', 'web_accessible_resources', 'content_scripts', 'key', 'update_url'])
        assert.equal(manifest[field], undefined, field);
    const csp = manifest.content_security_policy.extension_pages;
    for (const rule of ["default-src 'none'", "script-src 'self'", "connect-src 'none'", "frame-ancestors 'none'"]) assert(csp.includes(rule), rule);
    assert.notEqual(manifest.name, JSON.parse(await readFile('apps/extension/manifest.json', 'utf8')).name);
});
test('SITE-06/07 site source has no network call, sync storage, page storage, cookie, form value or HTML injection', async () => {
    const files = (await readdir(src)).filter(file => file.endsWith('.ts'));
    assert(files.length > 10);
    for (const file of files) {
        const source = await readFile(`${src}/${file}`, 'utf8');
        assert.doesNotMatch(source, /\bfetch\(|XMLHttpRequest|WebSocket|EventSource|sendBeacon|RTCPeerConnection|storage\.sync|localStorage|sessionStorage|document\.cookie|innerHTML|outerHTML|insertAdjacentHTML|eval\(|onMessageExternal|onConnect/, file);
    }
    for (const file of ['content.ts', 'fields.ts']) assert.doesNotMatch(await readFile(`${src}/${file}`, 'utf8'), /HTMLInputElement|HTMLTextAreaElement|\.click\(|dispatchEvent|\bscroll(To|By)?\(|scroll(Top|Left)\s*[-+*/]?=[^=]|scrollIntoView|location\.(assign|replace)/, file);
});
