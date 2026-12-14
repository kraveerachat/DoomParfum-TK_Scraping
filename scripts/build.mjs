import { build } from 'esbuild';
import { mkdir, copyFile, readFile, writeFile } from 'node:fs/promises';
import { verifyProtectedFixtureV2Integrity } from '../packages/source-policy/src/protected-fixture.ts';
import { verifyIssuedCandidateIntegrity } from '../packages/source-policy/src/fixture-owner-authority.ts';
const protectedConfig = await readFile(new URL('../packages/source-policy/src/fixture-grant-v2.json', import.meta.url));
if (!await verifyProtectedFixtureV2Integrity(protectedConfig))
    throw Error('Protected fixture configuration hash mismatch.');
const issuedCandidate = await readFile(new URL('../packages/source-policy/src/fixture-grant-v2-issued-candidate.json', import.meta.url));
if (!await verifyIssuedCandidateIntegrity(issuedCandidate))
    throw Error('Issued fixture candidate configuration hash mismatch.');
const out = 'apps/extension/dist';
await mkdir(out, { recursive: true });
for (const [name, path] of Object.entries({ background: 'background/index.ts', content: 'content/index.ts', sidepanel: 'sidepanel/index.ts' })) {
    const result = await build({ entryPoints: [`apps/extension/src/${path}`], outfile: `${out}/${name}.js`, bundle: true, platform: 'browser', format: name === 'content' ? 'iife' : 'esm', target: 'chrome116', metafile: true, legalComments: 'eof' });
    if (Object.values(result.metafile.outputs).some(output => output.imports.length))
        throw Error('Extension output must be self-contained.');
    if (Object.keys(result.metafile.inputs).some(path => /(?:^|\/)development\//.test(path)))
        throw Error('Development authority is excluded from protected builds.');
}
await copyFile('apps/extension/manifest.json', `${out}/manifest.json`);
await copyFile('node_modules/zod/LICENSE', `${out}/THIRD_PARTY_NOTICES.txt`);
for (const file of ['sidepanel.html', 'sidepanel.css'])
    await copyFile(`apps/extension/src/sidepanel/${file}`, `${out}/${file}`);
await mkdir('.runtime', { recursive: true });
// Test-only detector bundle is outside the unpacked extension.
await build({ entryPoints: ['packages/picker/src/index.ts'], outfile: '.runtime/picker.js', bundle: true, format: 'iife', globalName: 'Picker', footer: { js: 'globalThis.Picker = Picker;' }, platform: 'browser' });
await writeFile('.runtime/build.json', JSON.stringify({ outputs: ['background.js', 'content.js', 'sidepanel.js', 'sidepanel.html', 'sidepanel.css', 'manifest.json'] }, null, 2));
console.log(`Built ${out}`);
