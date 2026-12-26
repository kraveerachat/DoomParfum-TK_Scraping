import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { OWNER_DECISION_SHA256 } from '../apps/extension/src/development/scope.ts';

const app = 'apps/extension';
const dev = `${app}/src/development`;
const out = `${app}/dist-development`;
const hash = data => createHash('sha256').update(data).digest('hex');
const ownerDecision = await readFile(`${dev}/owner-decision.json`);
if (hash(ownerDecision) !== OWNER_DECISION_SHA256) throw Error('Owner decision bytes changed.');
await mkdir(out, { recursive: true });
const graph = {};
for (const name of ['background', 'content', 'sidepanel', 'workspace']) {
    const result = await build({ entryPoints: [`${dev}/${name}.ts`], outfile: `${out}/${name}.js`, bundle: true,
        define: { __TKS_DEV_PICKER__: 'true' }, platform: 'browser', format: name === 'content' ? 'iife' : 'esm',
        target: 'chrome116', metafile: true, legalComments: 'eof' });
    graph[name] = Object.keys(result.metafile.inputs);
    if (graph[name].some(path => path.endsWith('/background/index.ts') || path.endsWith('/protected-fixture.ts') && name !== 'content'))
        throw Error('Unexpected protected authority wiring.');
}
const manifest = JSON.parse(await readFile(`${app}/manifest.json`, 'utf8'));
manifest.name = 'Tk-Web-Scraper · DEVELOPMENT / FIXTURE ONLY';
manifest.description = 'Bounded local synthetic fixture development.';
manifest.action.default_title = 'Tk-Web-Scraper · DEVELOPMENT / FIXTURE ONLY';
manifest.commands = { _execute_action: { suggested_key: { default: 'Alt+Shift+Y' } } };
manifest.content_security_policy.extension_pages += "; connect-src 'self'";
await writeFile(`${out}/manifest.json`, JSON.stringify(manifest, null, 2) + '\n');
const html = (await readFile(`${app}/src/sidepanel/sidepanel.html`, 'utf8'))
    .replace('<span class="phase">P1a</span>', '<span class="phase">DEVELOPMENT / FIXTURE ONLY</span>')
    .replace(/<nav aria-label="Workspace">.*?<\/nav>/, '<nav aria-label="Workspace"><button id="open-workspace">Open Data Workspace</button></nav>')
    .replace(/<section class="next">.*?<\/section>/, await readFile(`${dev}/preview.html`, 'utf8'))
    .replace('NO LIVE EXTRACTION', 'DEVELOPMENT / FIXTURE ONLY')
    .replace('Only unique, scoped record IDs can be filtered. Positional exclusions are unavailable.', 'Filters apply to this live group. Undo restores a compatible group snapshot.');
await writeFile(`${out}/sidepanel.html`, html);
for (const name of ['workspace.html', 'development.css']) await copyFile(`${dev}/${name}`, `${out}/${name}`);
await copyFile(`${app}/src/sidepanel/sidepanel.css`, `${out}/sidepanel.css`);
await copyFile('node_modules/zod/LICENSE', `${out}/THIRD_PARTY_NOTICES.txt`);
await mkdir('.runtime', { recursive: true });
await writeFile('.runtime/development-build-graph.json', JSON.stringify(graph, null, 2) + '\n');
console.log(`Built ${out} (default off, launch through the fixture runner)`);
