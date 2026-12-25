import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

// OWNER_SITE build (PLAN-007). It shares the picker and panel code, but no fixture, development or protected-v2 authority.
const src = 'apps/extension/src/site', out = 'apps/extension/dist-site';
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
const graph = {};
for (const name of ['background', 'content', 'sidepanel', 'workspace', 'approval']) {
    const result = await build({ entryPoints: [`${src}/${name}.ts`], outfile: `${out}/${name}.js`, bundle: true, platform: 'browser', target: 'chrome116',
        format: name === 'content' ? 'iife' : 'esm', define: { __TKS_DEV_PICKER__: 'true' }, metafile: true, legalComments: 'eof',
        alias: { '@tks/source-policy/fixture-owner-authority': resolve(src, 'no-fixture.ts'), '@tks/source-policy': resolve(src, 'no-fixture.ts') } });
    if (Object.values(result.metafile.outputs).some(output => output.imports.length)) throw Error('Extension output must be self-contained.');
    graph[name] = Object.keys(result.metafile.inputs);
    const foreign = graph[name].find(path => /source-policy|\/development\/|src\/background\//.test(path));
    if (foreign) throw Error(`Another profile's authority reached the site build: ${foreign}`);
}
for (const file of ['manifest.json', 'sidepanel.html', 'approval.html', 'workspace.html', 'site.css', 'workspace.css']) await copyFile(`${src}/${file}`, `${out}/${file}`);
await copyFile('apps/extension/src/sidepanel/sidepanel.css', `${out}/sidepanel.css`);
await copyFile('node_modules/zod/LICENSE', `${out}/THIRD_PARTY_NOTICES.txt`);
const files = [...Object.keys(graph).map(name => `${name}.js`), 'manifest.json', 'sidepanel.html', 'approval.html', 'workspace.html', 'site.css', 'workspace.css', 'sidepanel.css', 'THIRD_PARTY_NOTICES.txt'].sort();
const hashes = {};
for (const file of files) hashes[file] = createHash('sha256').update(await readFile(`${out}/${file}`)).digest('hex');
await mkdir('.runtime', { recursive: true });
await writeFile('.runtime/site-build.json', JSON.stringify({ graph, hashes }, null, 2) + '\n');
console.log(`Built ${out}`);
