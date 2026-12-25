import { test } from 'node:test';
import assert from 'node:assert/strict';
import { panelSender } from '../../apps/extension/src/background/guards.ts';
import { emptyView } from '../../packages/contracts/src/index.ts';
import { FIXTURE_GRANT, FIXTURE_V1_STAMP } from '../../packages/source-policy/src/index.ts';
test('SEC-01 sender must be this extension panel, never page/content script', () => {
    assert.equal(panelSender({ id: 'ext', url: 'chrome-extension://ext/sidepanel.html' }, 'ext'), true);
    assert.equal(panelSender({ id: 'ext', url: 'chrome-extension://ext/sidepanel.html', tab: { id: 1 } }, 'ext'), true);
    for (const sender of [{ id: 'other', url: 'chrome-extension://ext/sidepanel.html' }, { id: 'ext', url: 'http://127.0.0.1:4173/fixtures/catalogue', tab: { id: 1 } }, {}])
        assert.equal(panelSender(sender, 'ext'), false);
});
// Import the production broker with browser APIs mocked at its boundary. These
// assertions exercise its registered listener and handle(), not duplicate guards.
async function broker() {
    const listeners = {};
    const store = {};
    const forwarded = [];
    const tab = { id: 1, active: true, windowId: 10, url: 'http://127.0.0.1:4173/fixtures/catalogue' };
    let gets = 0, injections = 0, mismatch = false, mismatchDocument = false, departed = false, failRemove = false, onSessionSet;
    const event = name => ({ addListener(fn) { listeners[name] = fn; } });
    const previous = globalThis.chrome;
    globalThis.chrome = {
        runtime: { id: 'ext', onMessage: event('message') },
        action: { onClicked: event('action') },
        sidePanel: { async open() {} },
        permissions: { onRemoved: event('permissions') },
        storage: { session: {
            async get(key) { return structuredClone(key === null ? store : { [key]: store[key] }); },
            async set(values) { Object.assign(store, structuredClone(values)); onSessionSet?.(); },
            async remove(key) { if (failRemove) { failRemove = false; throw new Error('storage fault'); } delete store[key]; }
        } },
        tabs: {
            onActivated: event('activated'), onUpdated: event('updated'), onRemoved: event('removed'),
            async get() { gets++; return { ...tab }; },
            async sendMessage(tabId, command, options) {
                forwarded.push({ tabId, command, options });
                if (departed) return new Promise(() => {}); // Chrome may never settle a message to a document being navigated away
                return { requestId: mismatch ? 'wrong-request' : command.requestId, ok: true,
                    view: { ...emptyView(tabId), documentId: mismatchDocument ? 'wrong-doc' : 'doc-a', generation: 2, state: 'locked' } };
            }
        },
        scripting: { async executeScript() { injections++; return [{ documentId: 'doc-a' }]; } }
    };
    await import(`../../apps/extension/src/background/index.ts?test=${crypto.randomUUID()}`);
    await new Promise(resolve => setImmediate(resolve)); // startup recovery finishes before granting
    const grant = () => { store['lease:1'] = { tabId: 1, url: tab.url, documentId: 'doc-a', generation: 2, grantStamp: FIXTURE_V1_STAMP }; };
    const request = (patch = {}) => ({ v: 1, requestId: crypto.randomUUID(), action: 'CONFIRM', tabId: 1, documentId: 'doc-a', generation: 2, ...patch });
    const send = (raw, sender = { id: 'ext', url: 'chrome-extension://ext/sidepanel.html' }) => new Promise(resolve => {
        let replied = false;
        const keep = listeners.message(raw, sender, reply => { replied = true; resolve(reply); });
        if (!keep && !replied) resolve(undefined);
    });
    return { store, forwarded, tab, grant, request, send, listeners, depart: () => { departed = true; }, failRemove: () => { failRemove = true; },
        counts: () => ({ gets, injections }), mismatch: () => { mismatch = true; }, wrongDocument: () => { mismatchDocument = true; },
        onSessionSet: fn => { onSessionSet = fn; },
        restore: () => { globalThis.chrome = previous; } };
}
test('EXT-09 real broker rejects wrong document and stale generation before forwarding', async () => {
    const b = await broker();
    try {
        b.grant();
        for (const patch of [{ documentId: 'wrong-doc' }, { generation: 1 }]) {
            const reply = await b.send(b.request(patch));
            assert.equal(reply.ok, false);
            assert.equal(reply.error?.code, 'STALE_DOCUMENT');
            assert.equal(b.forwarded.length, 0);
        }
        assert.equal((await b.send(b.request())).ok, true); // positive control reaches tabs.sendMessage
        assert.equal(b.forwarded.length, 1);
        assert.equal(b.forwarded[0].options.documentId, 'doc-a');
    } finally { b.restore(); }
});
test('SEC-18 real broker denies absent lease and unauthorized source before injection', async () => {
    const b = await broker();
    try {
        assert.equal((await b.send(b.request({ action: 'START' }))).error.code, 'DENIED');
        b.grant(); b.tab.url = 'https://example.invalid/';
        assert.equal((await b.send(b.request({ action: 'START' }))).error.code, 'DENIED');
        assert.equal(b.counts().injections, 0);
        assert.equal(b.store['lease:1'], undefined);
        assert.equal(b.forwarded.filter(x => x.command.action !== 'CANCEL').length, 0);
    } finally { b.restore(); }
});
test('EXT-09 real broker rejects mismatched reply request ID after actual forwarding', async () => {
    const b = await broker();
    try {
        b.grant(); b.mismatch();
        const reply = await b.send(b.request());
        assert.equal(reply.ok, false);
        assert.equal(reply.error?.code, 'STALE_DOCUMENT');
        assert.equal(b.forwarded.length, 1);
    } finally { b.restore(); }
});
test('S5 N02.5 EXT-09 actual broker rejects reply documentId without publishing stale view', async () => {
    const b = await broker();
    try {
        b.grant();
        assert.equal((await b.send(b.request())).ok, true); // valid-reply positive control
        b.wrongDocument();
        const reply = await b.send(b.request());
        assert.equal(reply.ok, false);
        assert.equal(reply.error.code, 'STALE_DOCUMENT');
        assert.equal(reply.view, undefined);
        assert.equal(b.forwarded.length, 2);
        assert.deepEqual(b.store['lease:1'], { tabId: 1, url: b.tab.url, documentId: 'doc-a', generation: 2, grantStamp: FIXTURE_V1_STAMP });
    } finally { b.restore(); }
});
test('AUTH-03 a lease missing the current grant binding is removed and its old selection is cancelled', async () => {
    const b = await broker();
    try {
        b.grant();
        delete b.store['lease:1'].grantStamp;
        assert.equal((await b.send(b.request())).error.code, 'DENIED');
        assert.equal(b.store['lease:1'], undefined);
        assert.equal(b.counts().injections, 0);
        assert.deepEqual(b.forwarded.map(x => [x.command.action, x.options.documentId]), [['CANCEL', 'doc-a']]);
    } finally { b.restore(); }
});
test('AUTH-03 grant expiry during the session update cancels the selection before publishing a view', async context => {
    const b = await broker();
    try {
        b.grant();
        const expiry = Date.parse(FIXTURE_GRANT.expiresAt);
        let now = expiry - 1;
        context.mock.method(Date, 'now', () => now);
        b.onSessionSet(() => { now = expiry; });
        const reply = await b.send(b.request());
        assert.equal(reply.error?.code, 'STALE_DOCUMENT');
        assert.equal(reply.view, undefined);
        assert.equal(b.store['lease:1'], undefined);
        assert.deepEqual(b.forwarded.map(x => x.command.action), ['CONFIRM', 'CANCEL']);
    } finally { b.restore(); }
});
test('SEC-01 actual broker listener rejects content-script sender before tab access', async () => {
    const b = await broker();
    try {
        b.grant();
        assert.equal(await b.send(b.request({ action: 'START' }), { id: 'ext', url: b.tab.url, tab: { id: 1 } }), undefined);
        assert.deepEqual(b.counts(), { gets: 0, injections: 0 });
        assert.equal(b.forwarded.length, 0);
        assert.equal((await b.send(b.request({ action: 'READ_COOKIES' }))).error.code, 'INVALID_MESSAGE');
    } finally { b.restore(); }
});
test('SEC-18 URL mismatch immediately revokes and cancels through real broker', async () => {
    const b = await broker();
    try {
        b.grant(); b.tab.url = 'http://127.0.0.1:4173/fixtures/table';
        assert.equal((await b.send(b.request({ action: 'STATUS' }))).error.code, 'DENIED');
        assert.equal(b.store['lease:1'], undefined);
        assert.equal(b.forwarded.length, 1);
        assert.equal(b.forwarded[0].command.action, 'CANCEL');
    } finally { b.restore(); }
});
test('AUTH-04/10 ordinary panel commands cannot provision authority or restore a foreign lease', async () => {
    const b = await broker();
    try {
        b.grant();
        const proposedStamp = `owned-fixtures-v2:2:2:${'0'.repeat(64)}`;
        assert.equal((await b.send(b.request({ fixtureInspection: { stamp: proposedStamp } }))).error.code, 'INVALID_MESSAGE');
        const development = { channel: 'tks-development-panel', command: { op: 'extract', profile: 'SYNTHETIC_DEVELOPMENT' } };
        assert.equal((await b.send(development)).error.code, 'INVALID_MESSAGE');
        assert.deepEqual(b.counts(), { gets: 0, injections: 0 });
        b.store['lease:1'].grantStamp = proposedStamp;
        assert.equal((await b.send(b.request({ action: 'STATUS' }))).error.code, 'DENIED');
        assert.equal(b.store['lease:1'], undefined);
        assert.deepEqual(b.forwarded.map(x => x.command.action), ['CANCEL']);
    } finally { b.restore(); }
});
const within = (promise, ms) => Promise.race([promise, new Promise(resolve => setTimeout(() => resolve('PENDING'), ms))]);
test('S27 EXT-10 a request to the departed document cannot stall or revoke a fresh toolbar authorization', async () => {
    const b = await broker();
    try {
        b.grant(); b.depart();
        const old = b.send(b.request({ action: 'STATUS' }));
        while (!b.forwarded.length) await new Promise(resolve => setImmediate(resolve));
        b.tab.url = 'http://127.0.0.1:4173/fixtures/nested';
        b.listeners.updated(1, { status: 'loading', url: b.tab.url });
        await new Promise(resolve => setTimeout(resolve, 20));
        b.listeners.action({ ...b.tab });
        await new Promise(resolve => setTimeout(resolve, 20)); // the panel's next poll follows the click
        const next = await within(b.send(b.request({ action: 'STATUS' })), 1000);
        assert.notEqual(next, 'PENDING', 'fresh STATUS is queued behind the departed document');
        assert.equal(next.ok, true);
        assert.match(next.view.message, /^Fixture authorized/);
        assert.equal((await old).ok, false);
        await new Promise(resolve => setTimeout(resolve, 4200)); // past the departed request's own timeout
        assert.deepEqual(b.store['lease:1'], { tabId: 1, url: b.tab.url, documentId: '', generation: 0, grantStamp: FIXTURE_V1_STAMP });
    } finally { b.restore(); }
});
test('S27 EXT-10 an unanswered document with no newer authorization still times out and is revoked', async () => {
    const b = await broker();
    try {
        b.grant(); b.depart();
        const reply = await within(b.send(b.request({ action: 'STATUS' })), 5500);
        assert.equal(reply.error?.code, 'TIMEOUT');
        assert.equal(b.store['lease:1'], undefined);
    } finally { b.restore(); }
});
test('S27 R13.08 permission removal after a toolbar click revokes even when the old document never answers', async () => {
    const b = await broker();
    try {
        b.grant(); b.depart();
        b.listeners.action({ ...b.tab });
        await new Promise(resolve => setTimeout(resolve, 200));
        b.listeners.permissions();
        await new Promise(resolve => setTimeout(resolve, 1300));
        assert.equal(b.store['lease:1'], undefined);
    } finally { b.restore(); }
});
test('S27 R13.08 a storage fault while denying a source is retried instead of leaving the lease', async () => {
    const b = await broker();
    try {
        b.grant(); b.tab.url = 'https://example.invalid/'; b.failRemove();
        assert.equal((await b.send(b.request({ action: 'STATUS' }))).ok, false);
        assert.equal(b.store['lease:1'], undefined);
    } finally { b.restore(); }
});
const settle = () => new Promise(resolve => setTimeout(resolve, 20));
test('R13.08 a permission removal during a toolbar click revokes the authorization being granted', async () => {
    const b = await broker();
    try {
        b.listeners.action({ ...b.tab });
        b.listeners.permissions();
        await settle();
        assert.equal(b.store['lease:1'], undefined);
        b.listeners.action({ ...b.tab }); // positive control: a later click still authorizes
        await settle();
        assert.equal(b.store['lease:1']?.tabId, 1);
    } finally { b.restore(); }
});
test('R13.08 a tab switch during a toolbar click revokes the authorization being granted', async () => {
    const b = await broker();
    try {
        b.listeners.action({ ...b.tab });
        b.listeners.activated({ tabId: 2, windowId: 10 });
        await settle();
        assert.equal(b.store['lease:1'], undefined);
        b.listeners.action({ ...b.tab });
        b.listeners.activated({ tabId: 1, windowId: 10 }); // the clicked tab's own activation is not a switch
        await settle();
        assert.equal(b.store['lease:1']?.tabId, 1);
    } finally { b.restore(); }
});
test('R13.08 a revocation that met a storage fault never leaves usable authority', async () => {
    const b = await broker();
    try {
        b.grant(); b.failRemove();
        b.listeners.activated({ tabId: 2, windowId: 10 });
        await settle();
        assert.equal((await b.send(b.request({ action: 'STATUS' }))).error?.code, 'DENIED');
        assert.equal(b.store['lease:1'], undefined);
        b.listeners.action({ ...b.tab });
        await settle();
        assert.equal((await b.send(b.request({ action: 'STATUS' }))).ok, true);
    } finally { b.restore(); }
});
test('R13.08 one storage fault does not stop the revocation of other tabs', async () => {
    const b = await broker();
    try {
        b.grant(); b.store['lease:3'] = { ...b.store['lease:1'], tabId: 3 }; b.failRemove();
        b.listeners.permissions();
        await settle();
        assert.equal(b.store['lease:3'], undefined);
    } finally { b.restore(); }
});
