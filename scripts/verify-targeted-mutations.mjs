// Author-run, fixture-only mutation verification. Mutants exist only in a fresh
// OS-temp scratch export; production source/dependencies are never written here.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { spawnSync, execFileSync } from 'node:child_process';
import ts from 'typescript';

const repo = fs.realpathSync(process.cwd());
const session = process.argv.includes('--session=s6') ? 's6' : 's5';
const runId = new Date().toISOString().replace(/[:.]/g, '-');
const output = path.join(repo, `.runtime/${session}/mutations`, runId);
fs.mkdirSync(output, { recursive: true });
const scratch = fs.mkdtempSync(path.join(os.tmpdir(), `tks-imp-001-${session}-`));
if (fs.realpathSync(scratch).startsWith(repo + path.sep)) throw Error('Scratch must be outside repository');
const sha = value => createHash('sha256').update(value).digest('hex');
const artifact = 'Structure DB Obsidian/08_Operations/Reports/TKS-IMP-001/2026-11-25_TKS-IMP-001_Review2_Original_Mutations.txt';
const original = fs.readFileSync(path.join(repo, artifact));
if (sha(original) !== '881518a7bed5fed53efd2908b86292f0ffb09a9d336d22c76afb370d5d23a911') throw Error('Original definitions changed');
const names = { C: 'apps/extension/src/content/index.ts', B: 'apps/extension/src/background/index.ts', P: 'apps/extension/src/sidepanel/index.ts', K: 'packages/picker/src/index.ts' };
const ast = ts.createSourceFile('original.mjs', original.toString('utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
let array;
for (const statement of ast.statements) if (ts.isVariableStatement(statement)) {
    for (const declaration of statement.declarationList.declarations) if (declaration.name.getText(ast) === 'M') array = declaration.initializer;
}
// Parse only inert string/array/null/known-path literals. Never execute the old runner.
function literal(node) {
    if (ts.isStringLiteral(node)) return node.text;
    if (ts.isArrayLiteralExpression(node)) return node.elements.map(literal);
    if (node.kind === ts.SyntaxKind.NullKeyword) return null;
    if (ts.isIdentifier(node) && names[node.text]) return names[node.text];
    throw Error('Unexpected nonliteral mutation definition');
}
const definitions = literal(array);
if (definitions.length !== 20) throw Error('Expected all twenty recovered definitions');
const greps = [
    'S4 M01 real pointer|S5 N02.3', 'S4 M01 synthetic pointer', 'S5 M01 focus gate',
    'S4 M01 real pointer', 'S5 N02.2', 'S5 N02.3', 'S4 M02|S5 M02-R', 'S5 N02.4',
    'S4 L01', 'S4 L02', 'S5 L04 overlay host attribute', 'S4 L04 ALG-05 unrelated',
    'S4 L04 overlay is closed', 'S4 M01/L06', 'UNIT', 'UNIT', 'UNIT', 'UNIT', 'UNIT+SEC', 'UNIT'
];
let d01Provenance;
if (session === 's6') {
    const sourceCommit = 'c62f5edb7abea1bf6123da647a34ef3db9833595';
    const oldSource = execFileSync('git', ['show', `${sourceCommit}:${names.C}`], { cwd: repo, encoding: 'utf8' }).replace(/\r/g, '');
    const currentSource = fs.readFileSync(path.join(repo, names.C), 'utf8').replace(/\r/g, '');
    function chooseBlock(source) {
        const start = source.indexOf('    function choose(target: Element) {');
        const end = source.indexOf('    function lock(target: Element) {', start);
        if (start < 0 || end < 0) throw Error('D01 function boundaries not found');
        return source.slice(start, end);
    }
    const previous = chooseBlock(oldSource), current = chooseBlock(currentSource);
    if (previous === current) throw Error('D01 mutation must restore different pre-fix logic');
    definitions.push(['D01 exact S5 choose function', names.C, current, previous, null]);
    greps.push('S6 D01 stepped');
    d01Provenance = { sourceCommit, functionSha256: sha(previous), substitution: 'EXACT_S5_CHOOSE_FUNCTION' };
}
const files = execFileSync('git', ['ls-files', '-co', '--exclude-standard', '-z'], { cwd: repo, encoding: 'utf8' }).split('\0').filter(Boolean)
    .filter(file => /^(apps|packages|tests|scripts)\//.test(file) || ['package.json', 'package-lock.json', 'tsconfig.json', 'eslint.config.mjs', 'playwright.config.mjs', '.npmrc', '.gitattributes'].includes(file));
const initial = new Map(files.map(file => [file, sha(fs.readFileSync(path.join(repo, file)))]));
for (const file of files) {
    const target = path.join(scratch, file);
    fs.mkdirSync(path.dirname(target), { recursive: true }); fs.copyFileSync(path.join(repo, file), target);
}
fs.cpSync(path.join(repo, 'node_modules'), path.join(scratch, 'node_modules'), {
    recursive: true, verbatimSymlinks: true,
    filter: source => !path.relative(path.join(repo, 'node_modules'), source).split(path.sep).includes('@tks')
});
fs.mkdirSync(path.join(scratch, 'node_modules/@tks'), { recursive: true });
for (const name of fs.readdirSync(path.join(repo, 'node_modules/@tks'))) {
    const source = fs.realpathSync(path.join(repo, 'node_modules/@tks', name));
    if (!source.startsWith(repo + path.sep)) throw Error('Workspace link outside repository');
    const target = path.join(scratch, path.relative(repo, source));
    fs.symlinkSync(target, path.join(scratch, 'node_modules/@tks', name), 'junction');
    if (fs.realpathSync(path.join(scratch, 'node_modules/@tks', name)) !== fs.realpathSync(target)) throw Error('Wrong workspace link');
}
const env = { ...process.env, PLAYWRIGHT_BROWSERS_PATH: path.join(repo, '.runtime/browsers'), FORCE_COLOR: '0' };
const results = { definitionArtifact: artifact, definitionSha256: sha(original), scratchId: path.basename(scratch),
    session, d01Provenance, sourceFingerprint: sha(JSON.stringify([...initial])), baselineBefore: null, baselineAfter: null, cases: [] };
fs.writeFileSync(path.join(output, 'private-scratch-location.txt'), scratch); // ignored; no private path published
function save() {
    fs.writeFileSync(path.join(output, 'results.json'), JSON.stringify(results, null, 2));
    fs.writeFileSync(path.join(repo, `.runtime/${session}/latest-mutation-results.json`), JSON.stringify(results, null, 2));
}
function run(label, args, timeout = 600000) {
    const started = new Date().toISOString();
    const outcome = spawnSync(process.execPath, args, { cwd: scratch, env, encoding: 'utf8', timeout, maxBuffer: 20 * 1024 * 1024 });
    const text = (outcome.stdout || '') + '\n' + (outcome.stderr || '');
    fs.writeFileSync(path.join(output, `${label}.log`), text);
    return { command: ['node', ...args], exit: outcome.status, started, ended: new Date().toISOString(), text, error: outcome.error?.code };
}
const unitArgs = ['--test', ...['tests/unit', 'tests/integration'].flatMap(dir => fs.readdirSync(path.join(scratch, dir)).filter(file => file.endsWith('.test.mjs')).map(file => `${dir}/${file}`))];
function browser(label, grep) {
    const execution = run(label, ['node_modules/@playwright/test/cli.js', 'test', ...(grep ? ['--grep', grep] : [])]);
    const jsonFile = path.join(scratch, '.runtime/e2e-results.json');
    let data;
    if (fs.existsSync(jsonFile) && fs.statSync(jsonFile).mtimeMs >= Date.parse(execution.started) - 1000) {
        data = JSON.parse(fs.readFileSync(jsonFile, 'utf8')); fs.copyFileSync(jsonFile, path.join(output, label + '.json'));
    }
    const failures = [];
    function visit(suite) {
        for (const spec of suite.specs || []) for (const test of spec.tests || []) for (const result of test.results || []) {
            if (result.status === 'failed' || result.status === 'timedOut') failures.push({ test: spec.title, status: result.status, error: result.error?.message?.replace(/\u001b\[[0-9;]*m/g, '').slice(0, 900) });
        }
        for (const child of suite.suites || []) visit(child);
    }
    for (const suite of data?.suites || []) visit(suite);
    const setupError = /browserType\.launch.*failed|EADDRINUSE|ENOTFOUND|Cannot find module|SyntaxError/.test(execution.text);
    return { ...execution, text: undefined, stats: data?.stats, failures, setupError };
}
function baseline(label) {
    const build = run(label + '-build', ['scripts/build.mjs']);
    const unit = run(label + '-unit', unitArgs);
    const e2e = browser(label + '-e2e');
    const result = { build: { ...build, text: undefined }, unit: { ...unit, text: undefined }, e2e };
    if (build.exit !== 0 || unit.exit !== 0 || e2e.exit !== 0 || e2e.stats?.unexpected !== 0) throw Error(`${label} unmodified baseline failed`);
    return result;
}
try {
    results.baselineBefore = baseline('before'); save();
    console.log('Unmodified scratch baseline passed.');
    for (let index = 0; index < definitions.length; index++) {
        const [name, file, from, to, previousSelector] = definitions[index];
        const id = `MUT-${String(index + 1).padStart(2, '0')}`;
        if (!Object.values(names).includes(file)) throw Error('Mutation outside approved files');
        const target = path.join(scratch, file), bytes = fs.readFileSync(target);
        let modified = bytes.toString('utf8').replace(/\r/g, '');
        const changes = [];
        const item = { id, name, file, previousSelector, currentSelector: greps[index], definition: index === 20 ? 'EXACT_S5_CHOOSE_FUNCTION' : 'EXACT_ORIGINAL_SUBSTITUTIONS', changes, executions: [], detected: false };
        try {
            for (const [before, after] of Array.isArray(from) ? from : [[from, to]]) {
                const at = modified.indexOf(before);
                if (at < 0) throw Error(`${id}: original mutation anchor not found`);
                changes.push({ line: modified.slice(0, at).split('\n').length, before, after, count: modified.split(before).length - 1 });
                modified = modified.split(before).join(after);
            }
            fs.writeFileSync(target, modified);
            if (greps[index].startsWith('UNIT')) {
                const unit = run(id + '-unit', ['--test', 'tests/integration/broker.test.mjs']);
                const assertion = /ERR_ASSERTION|AssertionError/.test(unit.text);
                item.executions.push({ ...unit, text: undefined, assertionFailure: assertion });
                item.detected ||= unit.exit !== 0 && assertion;
            }
            if (!greps[index].startsWith('UNIT') || greps[index] === 'UNIT+SEC') {
                const build = run(id + '-build', ['scripts/build.mjs']);
                if (build.exit !== 0) throw Error(`${id}: invalid mutant build`);
                const e2e = browser(id + '-e2e', greps[index] === 'UNIT+SEC' ? 'S4 L03' : greps[index]);
                item.executions.push(e2e);
                item.detected ||= e2e.exit !== 0 && !e2e.setupError && e2e.failures.length > 0;
            }
        }
        catch (error) { item.invalid = error.message; }
        finally { fs.writeFileSync(target, bytes); }
        results.cases.push(item); save();
        console.log(`${id} ${item.invalid ? 'INVALID' : item.detected ? 'DETECTED' : 'SURVIVED'} ${name}`);
    }
    results.baselineAfter = baseline('after');
    for (const [file, hash] of initial) if (sha(fs.readFileSync(path.join(repo, file))) !== hash) throw Error(`Production file changed during verification: ${file}`);
    results.productionSourceUnchanged = true;
    results.detected = results.cases.filter(item => item.detected && !item.invalid).length;
    results.survived = results.cases.filter(item => !item.detected && !item.invalid).map(item => item.id);
    results.invalid = results.cases.filter(item => item.invalid).map(item => item.id);
    save(); console.log(`Final: ${results.detected}/${definitions.length} detected; ${results.survived.length} survived; ${results.invalid.length} invalid. Unmodified before/after passed.`);
    if (results.detected !== definitions.length) process.exitCode = 1;
}
catch (error) { results.error = error.message; save(); console.error(error.message); process.exitCode = 1; }
