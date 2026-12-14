import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { once } from 'node:events';
import { spawn } from 'node:child_process';
import { access, mkdir, mkdtemp, realpath, rm, writeFile } from 'node:fs/promises';
import { join, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { EXPIRES, OWNER_DECISION_SHA256, SCOPE_REVISION } from '../../apps/extension/src/development/scope.ts';

const reviewedRunner = resolve(process.env.TKS_RETENTION_TEST_RUNNER || 'scripts/synthetic-runner.mjs');
const worktree = process.cwd();
const testRoot = resolve('.runtime/retention-test');

async function detachedPid() {
    const child = spawn(process.execPath, ['-e', ''], { stdio: 'ignore', windowsHide: true });
    await once(child, 'exit');
    assert.ok(Number.isSafeInteger(child.pid) && child.pid > 0);
    assert.throws(() => process.kill(child.pid, 0), { code: 'ESRCH' });
    return child.pid;
}

async function isolatedRunTest(action) {
    await mkdir(testRoot, { recursive: true });
    assert.equal(await realpath(testRoot), testRoot);
    const scratch = await mkdtemp(join(testRoot, 'run-'));
    const runnerRoot = join(scratch, '.runtime', 'synthetic-development');
    await mkdir(runnerRoot, { recursive: true });
    try {
        let runner;
        process.chdir(scratch);
        try {
            runner = await import(pathToFileURL(reviewedRunner).href + '?testRoot=' + randomUUID());
        } finally { process.chdir(worktree); }
        const dead = await detachedPid();
        const future = Date.now() + 3600_000;
        async function owned({ pid = dead, discardAt = future, decision = OWNER_DECISION_SHA256, marker = true } = {}) {
            const id = randomUUID();
            const dir = join(runnerRoot, id);
            await mkdir(join(dir, 'extension'), { recursive: true });
            await mkdir(join(dir, 'chrome-profile', 'IndexedDB'), { recursive: true });
            await mkdir(join(dir, 'exports'));
            if (marker) await writeFile(join(dir, 'owned-run.json'), JSON.stringify({ sessionId: id, decision, pid, discardAt }));
            await writeFile(join(dir, 'extension', 'development-session.json'), '{"test":true}\n');
            await writeFile(join(dir, 'chrome-profile', 'IndexedDB', 'synthetic-storage.txt'), 'synthetic record only\n');
            await writeFile(join(dir, 'exports', 'synthetic.csv'), 'name\nSynthetic record\n');
            return { id, dir, profile: join(dir, 'chrome-profile', 'IndexedDB'), file: join(dir, 'exports', 'synthetic.csv') };
        }
        const scopeMarker = join(runnerRoot, `scope-${SCOPE_REVISION}-${OWNER_DECISION_SHA256}.revoked`);
        await action({ runner, owned, scopeMarker });
    } finally {
        assert.equal(await realpath(scratch), scratch);
        assert.match(relative(testRoot, scratch), /^run-[a-zA-Z0-9]+$/);
        await rm(scratch, { recursive: true, force: false, maxRetries: 4, retryDelay: 150 });
    }
}

test('M1 scope cleanup removes a revoked crashed run with a future discard deadline', async () => {
    await isolatedRunTest(async ({ runner, owned, scopeMarker }) => {
        const crashed = await owned();
        await access(crashed.profile);
        await access(crashed.file);
        await runner.revokeScope();
        await access(scopeMarker);
        await runner.disposeExpiredRuns();
        await assert.rejects(access(crashed.dir), { code: 'ENOENT' });
    });
});

test('M1 direct revocation and cleanup only remove eligible owned runs with dead PIDs', async () => {
    await isolatedRunTest(async ({ runner, owned }) => {
        const revoked = await owned();
        const expired = await owned({ discardAt: Date.now() - 1 });
        const current = await owned();
        const live = await owned({ pid: process.pid, discardAt: Date.now() - 1 });
        const foreign = await owned({ decision: '0'.repeat(64) });
        const unowned = await owned({ marker: false });
        await runner.revokeRun(revoked.id);
        await runner.disposeExpiredRuns();
        for (const run of [revoked, expired]) await assert.rejects(access(run.dir), { code: 'ENOENT' });
        for (const run of [current, live, foreign, unowned]) await access(run.file);
    });
});

test('M1 scope revocation disposes crashed runs immediately and leaves a live owned run for its runner', async () => {
    await isolatedRunTest(async ({ runner, owned }) => {
        const dead = await owned();
        const live = await owned({ pid: process.pid });
        await runner.revokeScope();
        await assert.rejects(access(dead.dir), { code: 'ENOENT' });
        await access(join(live.dir, 'revoke'));
        await access(live.file);
    });
});

test('M1 startup disposes revocation or expiry data before denying development admission', async () => {
    await isolatedRunTest(async ({ runner, owned, scopeMarker }) => {
        const crashed = await owned();
        await writeFile(scopeMarker, 'Isolated scope was revoked\n');
        await assert.rejects(runner.launchSynthetic(), /revoked/);
        await assert.rejects(access(crashed.dir), { code: 'ENOENT' });
    });
    await isolatedRunTest(async ({ runner, owned }) => {
        const crashed = await owned({ discardAt: EXPIRES });
        const clock = Date.now;
        Date.now = () => EXPIRES;
        try { await assert.rejects(runner.launchSynthetic(), /not active/); }
        finally { Date.now = clock; }
        await assert.rejects(access(crashed.dir), { code: 'ENOENT' });
    });
});
