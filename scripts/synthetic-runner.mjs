import { createHash, randomUUID } from 'node:crypto';
import { execFile, spawn } from 'node:child_process';
import { promisify } from 'node:util';
import http from 'node:http';
import { cp, mkdir, readFile, readdir, realpath, rename, rm, stat, writeFile } from 'node:fs/promises';
import { resolve, relative, isAbsolute, join } from 'node:path';
import { once } from 'node:events';
import { ORIGIN, PATHS, PROFILE, SCOPE_REVISION, OWNER_DECISION_SHA256, LIMITS, EXPIRES, approvedTime, uuid } from '../apps/extension/src/development/scope.ts';
import { fixture, css, js } from '../tests/fixtures/site.mjs';

const runCommand = promisify(execFile);
const sources = {
    'scripts/fixture-server.mjs': 'c173e2f2939fa8700a1cb654f04b26d0601d1f00436714b7f54183beb8fc45df',
    'tests/fixtures/site.mjs': '0b883fc4e48bb192caeba0275ad5395ab8e116ea548b70fc49cf2e7010e37d32'
};
const packet = 'Structure DB Obsidian/08_Operations/Handoffs/TKS_PLAN_006_S2_Synthetic_Development_Authorization.md';
const packetHash = '3147fb3899fa9f37e9f3c5f63c9e3cb5a0c01cbf44be5f392f48276391e83370';
const root = resolve('.runtime/synthetic-development');
const revocation = join(root, `scope-${SCOPE_REVISION}-${OWNER_DECISION_SHA256}.revoked`);
const sha = data => createHash('sha256').update(data).digest('hex');
const listen = async (server, port) => {
    server.listen({ host: '127.0.0.1', port, exclusive: true });
    await once(server, 'listening');
    return server.address().port;
};
const close = server => new Promise(done => { server.closeAllConnections?.(); server.close(done); });
const isMissing = path => stat(path).then(() => false, error => { if (error.code !== 'ENOENT') throw error; return true; });
const delay = ms => new Promise(done => setTimeout(done, ms));
const ignoreMissing = error => { if (error.code !== 'ENOENT') throw error; };
const ignoreExisting = error => { if (error.code !== 'EEXIST') throw error; };

export function approvedResponses() {
    const result = new Map(PATHS.map(path => [ORIGIN + path, { body: fixture(path.slice('/fixtures/'.length)), type: 'text/html; charset=utf-8' }]));
    result.set(ORIGIN + '/fixture.css', { body: css, type: 'text/css' });
    result.set(ORIGIN + '/fixture.js', { body: js, type: 'text/javascript' });
    return result;
}

async function fixturesArePinned() {
    for (const [file, digest] of Object.entries({ ...sources, [packet]: packetHash })) {
        if (sha(await readFile(file)) !== digest) throw Error('Fixture source or reviewed packet changed: ' + file);
    }
}

async function listenerBelongsTo(child) {
    if (!child.pid || child.exitCode !== null || child.signalCode !== null) return false;
    if (process.platform !== 'win32') throw Error('This runner verifies listener ownership on Windows.');
    const { stdout } = await runCommand('netstat.exe', ['-ano', '-p', 'TCP'], { windowsHide: true, timeout: 3000 });
    const lines = stdout.split(/\r?\n/).map(line => line.trim().split(/\s+/));
    return lines.some(([proto, local, remote, state, pid]) =>
        proto === 'TCP' && local === '127.0.0.1:4173' && remote === '0.0.0.0:0' && state === 'LISTENING' && pid === String(child.pid));
}

async function verifiedResponse(url, expected) {
    const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(2200), cache: 'no-store' });
    if (response.status !== 200 || response.url !== url || response.headers.get('content-type') !== expected.type ||
        response.headers.get('content-length') && Number(response.headers.get('content-length')) !== Buffer.byteLength(expected.body))
        throw Error('Fixture response identity mismatch.');
    const reader = response.body.getReader();
    const digest = createHash('sha256');
    const length = Buffer.byteLength(expected.body);
    let total = 0;
    try {
        for (;;) {
            const { value, done } = await reader.read();
            if (done) break;
            total += value.byteLength;
            if (total > length) throw Error('Fixture response exceeds the pinned byte count.');
            digest.update(value);
        }
    } finally {
        await reader.cancel();
    }
    if (total !== length || digest.digest('hex') !== sha(expected.body)) throw Error('Fixture response body changed.');
}

function interceptFixtureTraffic(expected, usable, ownsListener, fail) {
    const proxy = http.createServer(async (request, response) => {
        const entry = expected.get(request.url);
        if (request.method !== 'GET' || !entry || !usable()) {
            response.writeHead(403).end('Development fixture boundary');
            return;
        }
        try {
            if (!await ownsListener()) throw Error('Fixture listener is no longer owned.');
            await verifiedResponse(request.url, entry);
            if (!usable()) throw Error('Fixture session ended before delivery.');
            response.writeHead(200, { 'Content-Type': entry.type, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff',
                'Content-Security-Policy': "default-src 'none'; style-src 'self' 'unsafe-inline'; script-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'" });
            response.end(entry.body);
        } catch (error) {
            response.writeHead(503).end('Unverified fixture response');
            fail(error);
        }
    });
    proxy.on('connect', (_req, socket) => socket.end('HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n'));
    proxy.on('upgrade', (_req, socket) => socket.destroy());
    return proxy;
}

async function ownedRun(sessionId) {
    const runDir = join(root, sessionId);
    if (await realpath(runDir).catch(ignoreMissing) !== runDir || relative(root, runDir) !== sessionId) return;
    const marker = join(runDir, 'owned-run.json');
    if (await realpath(marker).catch(ignoreMissing) !== marker) return;
    const raw = await readFile(marker, 'utf8').catch(ignoreMissing);
    if (raw === undefined) return;
    let tracked;
    try { tracked = JSON.parse(raw); }
    catch (error) { if (error instanceof SyntaxError) return; throw error; }
    if (tracked?.sessionId !== sessionId || tracked.decision !== OWNER_DECISION_SHA256 ||
        !Number.isSafeInteger(tracked.pid) || tracked.pid <= 0 || !Number.isFinite(tracked.discardAt)) return;
    return { runDir, pid: tracked.pid, discardAt: tracked.discardAt };
}

async function markRunRevoked(runDir) {
    await writeFile(join(runDir, 'revoke'), 'Owner revoked synthetic development\n', { flag: 'wx' }).catch(ignoreExisting);
    const extension = join(runDir, 'extension');
    const session = join(extension, 'development-session.json');
    if (await realpath(extension).catch(ignoreMissing) === extension && await realpath(session).catch(ignoreMissing) === session)
        await writeFile(session, '{"revoked":true}\n');
}

export async function revokeRun(sessionId) {
    if (!uuid.test(sessionId)) throw Error('Expected a development run ID.');
    const tracked = await ownedRun(sessionId);
    if (!tracked) throw Error('Development run ownership could not be verified.');
    await markRunRevoked(tracked.runDir).catch(ignoreMissing);
    await disposeExpiredRuns();
}

export async function revokeScope() {
    await mkdir(root, { recursive: true });
    if (await realpath(root) !== root) throw Error('Development root resolves outside the intended path.');
    await writeFile(revocation, 'Owner revoked the exact PLAN-006 development decision.\n', { flag: 'wx' }).catch(ignoreExisting);
    try {
        for (const entry of await readdir(root, { withFileTypes: true })) {
            if (!entry.isDirectory() || !uuid.test(entry.name)) continue;
            const tracked = await ownedRun(entry.name);
            if (tracked) await markRunRevoked(tracked.runDir).catch(ignoreMissing);
        }
    } finally {
        await disposeExpiredRuns();
    }
}

export async function disposeExpiredRuns() {
    if (await isMissing(root)) return;
    if (await realpath(root) !== root) throw Error('Development root resolves outside the intended path.');
    const scopeEnded = Date.now() >= EXPIRES || !(await isMissing(revocation));
    for (const entry of await readdir(root, { withFileTypes: true })) {
        if (!entry.isDirectory() || !uuid.test(entry.name)) continue;
        const tracked = await ownedRun(entry.name);
        if (!tracked || (!scopeEnded && tracked.discardAt > Date.now() && await isMissing(join(tracked.runDir, 'revoke'))))
            continue;
        try { process.kill(tracked.pid, 0); continue; }
        catch (error) { if (error.code !== 'ESRCH') continue; }
        const actual = await realpath(tracked.runDir).catch(ignoreMissing);
        if (actual === tracked.runDir && relative(root, actual) === entry.name)
            await rm(actual, { recursive: true, force: false, maxRetries: 4, retryDelay: 150 }).catch(ignoreMissing);
    }
}

export async function launchSynthetic({ headless = false, startPage = true, installTestPage } = {}) {
    await disposeExpiredRuns();
    if (!(await isMissing(revocation))) throw Error('The Owner revoked this development scope.');
    const start = Date.now();
    if (!approvedTime(start)) throw Error('Development scope is not active.');
    await fixturesArePinned();
    const reservation = http.createServer();
    try { await listen(reservation, 4173); }
    catch { throw Error('Port 4173 is occupied. Leave the existing process untouched.'); }
    await close(reservation);
    const sessionId = randomUUID();
    const runDir = join(root, sessionId);
    const extension = join(runDir, 'extension');
    const exportsDir = join(runDir, 'exports');
    const downloadsPath = join(runDir, 'incoming');
    const profile = join(runDir, 'chrome-profile');
    await mkdir(root, { recursive: true });
    if (await realpath(root) !== root) throw Error('Development root resolves outside the intended path.');
    await mkdir(runDir);
    await writeFile(join(runDir, 'owned-run.json'), JSON.stringify({ sessionId, decision: OWNER_DECISION_SHA256,
        pid: process.pid, discardAt: Math.min(EXPIRES, start + LIMITS.retention) }));
    let child, proxy, context, browserLaunching, heartbeat, started, stopped, stopping;
    let startupDiagnostics = '';
    let lastVerified = 0;
    let stoppedResolve;
    const done = new Promise(resolve => { stoppedResolve = resolve; });
    const receipts = [];
    const usable = () => !stopping && child?.exitCode === null && child.signalCode === null &&
        approvedTime(Date.now()) && Date.now() < start + LIMITS.retention &&
        Date.now() - lastVerified < LIMITS.heartbeat;
    const stop = async (reason = 'Development run closed.') => {
        if (stopping) return done;
        stopping = true;
        clearTimeout(heartbeat);
        try {
            if (await isMissing(extension) === false)
                await writeFile(join(extension, 'development-session.json'), '{"revoked":true}\n');
            const browser = context || await browserLaunching?.catch(() => undefined);
            await browser?.close();
        } finally {
            if (proxy) await close(proxy);
            if (child?.exitCode === null && child.signalCode === null) {
                const exited = once(child, 'exit');
                child.kill();
                await exited;
            }
            const actual = await realpath(runDir);
            const rel = relative(await realpath(root), actual);
            if (actual !== runDir || rel !== sessionId || isAbsolute(rel)) throw Error('Unsafe development cleanup path.');
            await rm(actual, { recursive: true, force: false, maxRetries: 6, retryDelay: 150 });
            stopped = reason;
            stoppedResolve(reason);
        }
        return done;
    };
    const fail = reason => { void stop(reason.message).catch(error => console.error('Development cleanup:', error.message)); };
    try {
        await cp(resolve('apps/extension/dist-development'), extension, { recursive: true, errorOnExist: true, force: false });
        if (installTestPage) await installTestPage(extension);
        if (!(await isMissing(join(extension, 'development-session.json')))) throw Error('Build must be default off.');
        await mkdir(exportsDir);
        await mkdir(downloadsPath);
        child = spawn(process.execPath, ['scripts/fixture-server.mjs'], { stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true });
        child.stdout.resume();
        child.stderr.on('data', data => { if (!started) startupDiagnostics = (startupDiagnostics + data.toString()).slice(-1000); });
        child.once('error', fail);
        const expected = approvedResponses();
        for (let i = 0; i < 12 && !started; i++) {
            if (child.exitCode !== null || child.signalCode !== null || stopping)
                throw Error('Fixture startup failed: ' + (startupDiagnostics.trim() || child.exitCode || child.signalCode));
            started = await listenerBelongsTo(child);
            if (!started) await delay(125);
        }
        if (!started) throw Error('Fixture listener does not belong to the runner. ' + startupDiagnostics.trim());
        for (const [url, entry] of expected) await verifiedResponse(url, entry);
        async function refresh() {
            if (stopping) return;
            await fixturesArePinned();
            if (!approvedTime(Date.now()) || Date.now() >= start + LIMITS.retention || !(await isMissing(revocation)) || !(await isMissing(join(runDir, 'revoke'))) ||
                !(await listenerBelongsTo(child))) throw Error('Development scope ended or fixture listener changed.');
            lastVerified = Date.now();
            const next = join(extension, 'development-session.next');
            await writeFile(next, JSON.stringify({ profile: PROFILE, scopeRevision: SCOPE_REVISION,
                ownerDecisionSha256: OWNER_DECISION_SHA256, sessionId, serverPid: child.pid,
                verifiedAt: lastVerified, revoked: false }));
            if (stopping || !(await isMissing(revocation)) || !(await isMissing(join(runDir, 'revoke')))) throw Error('Development scope revoked.');
            await rename(next, join(extension, 'development-session.json'));
            if (!stopping) heartbeat = setTimeout(() => void refresh().catch(fail), 800);
        }
        await refresh();
        proxy = interceptFixtureTraffic(expected, usable, () => listenerBelongsTo(child), fail);
        const port = await listen(proxy, 0);
        process.env.PLAYWRIGHT_BROWSERS_PATH ||= resolve('../../browsers');
        const { chromium } = await import('playwright');
        if (stopping) throw Error(stopped || 'Fixture session ended.');
        browserLaunching = chromium.launchPersistentContext(profile, {
            headless, acceptDownloads: true, downloadsPath, channel: 'chromium',
            args: [`--disable-extensions-except=${extension}`, `--load-extension=${extension}`,
                `--proxy-server=http://127.0.0.1:${port}`, '--proxy-bypass-list=<-loopback>',
                '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1', '--disable-background-networking',
                '--force-webrtc-ip-handling-policy=disable_non_proxied_udp'],
        });
        context = await browserLaunching;
        if (stopping) throw Error(stopped || 'Development run ended during browser startup.');
        context.on('close', () => { if (!stopping) fail(Error('Development browser closed.')); });
        const track = page => page.on('download', download => {
            void (async () => {
                const name = download.suggestedFilename();
                const from = page.url();
                if (!usable() || !/^chrome-extension:\/\/[a-p]{32}\/workspace\.html(?:[?#].*)?$/.test(from) ||
                    !/^tks-fictional-[a-f0-9-]{36}-[a-f0-9-]{36}\.(csv|json)$/.test(name)) {
                    await download.cancel();
                    return;
                }
                const tmp = await download.path();
                const size = (await stat(tmp)).size;
                const relativeDownload = relative(downloadsPath, await realpath(tmp));
                if (!usable() || size > LIMITS.itemBytes || relativeDownload.startsWith('..') || isAbsolute(relativeDownload)) {
                    await download.delete();
                    return;
                }
                const file = join(exportsDir, name);
                await rename(tmp, file);
                receipts.push({ name, size, sha256: sha(await readFile(file)), path: file });
            })().catch(fail);
        });
        for (const page of context.pages()) track(page);
        context.on('page', track);
        const worker = context.serviceWorkers().find(worker => worker.url().startsWith('chrome-extension://')) ||
            await context.waitForEvent('serviceworker', { predicate: worker => worker.url().startsWith('chrome-extension://'), timeout: 10_000 });
        if (startPage) await (context.pages()[0] || await context.newPage()).goto(ORIGIN + PATHS[0]);
        return { context, worker, sessionId, profile, extension, exportsDir, receipts, done, stop, fixturePID: child.pid };
    } catch (error) {
        await stop(error.message);
        throw error;
    }
}
