import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { OWNER_DECISION_SHA256, PROFILE, SCOPE_REVISION } from '../../apps/extension/src/development/scope.ts';

// The production development broker with browser APIs mocked at its boundary.
// In-memory only: no browser source, extraction or storage effect.
async function broker() {
    const listeners = {};
    const event = name => ({ addListener(fn) { listeners[name] = fn; } });
    const tab = { id: 1, active: true, windowId: 10, url: 'http://127.0.0.1:4173/fixtures/catalogue' };
    const previous = { chrome: globalThis.chrome, fetch: globalThis.fetch };
    globalThis.fetch = async () => ({ ok: true, text: async () => JSON.stringify({ profile: PROFILE, scopeRevision: SCOPE_REVISION,
        ownerDecisionSha256: OWNER_DECISION_SHA256, sessionId, serverPid: 123, verifiedAt: Date.now(), revoked: false }) });
    const sessionId = randomUUID();
    globalThis.chrome = {
        runtime: { id: 'ext', getURL: file => `chrome-extension://ext/${file}`, onMessage: event('message') },
        action: { onClicked: event('action') }, sidePanel: { async open() {} }, permissions: { onRemoved: event('permissions') },
        tabs: { onActivated: event('activated'), onUpdated: event('updated'), onRemoved: event('removed'), async get() { return { ...tab }; } }
    };
    await import(`../../apps/extension/src/development/background.ts?test=${randomUUID()}`);
    const status = () => new Promise(resolve => listeners.message({ v: 1, requestId: randomUUID(), action: 'STATUS', tabId: 1, documentId: '', generation: 0 },
        { id: 'ext', url: 'chrome-extension://ext/sidepanel.html' }, resolve));
    return { tab, listeners, status, restore: () => Object.assign(globalThis, previous) };
}
const settle = () => new Promise(resolve => setTimeout(resolve, 20));
for (const [name, interrupt] of [
    ['tab switch', b => b.listeners.activated({ tabId: 2, windowId: 10 })],
    ['navigation', b => b.listeners.updated(1, { status: 'loading' })],
    ['permission removal', b => b.listeners.permissions()]
]) test(`R13.08 development: a ${name} during a toolbar click revokes the authorization being granted`, async () => {
    const b = await broker();
    try {
        b.listeners.action({ ...b.tab });
        interrupt(b);
        await settle();
        assert.equal((await b.status()).ok, false);
        b.listeners.action({ ...b.tab });
        b.listeners.activated({ tabId: 1, windowId: 10 }); // the clicked tab's own activation is not a switch
        await settle();
        assert.equal((await b.status()).ok, true);
    } finally { b.restore(); }
});
