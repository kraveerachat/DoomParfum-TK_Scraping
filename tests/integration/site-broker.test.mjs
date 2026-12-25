import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { createApproval } from '../../apps/extension/src/site/policy.ts';

// The OWNER_SITE broker with browser APIs mocked at their boundary. No page, network or real site.
const PANEL = 'chrome-extension://ext/sidepanel.html', APPROVAL = 'chrome-extension://ext/approval.html', WORKSPACE = 'chrome-extension://ext/workspace.html';
const KEY = 'tks-site-approvals';
const form = (over = {}) => ({ url: 'https://shop.tks.test/brands', pathPrefix: '/brands', typedHost: 'shop.tks.test', queryKeys: [], termsUrl: 'https://shop.tks.test/terms',
    termsReadOn: new Date().toISOString().slice(0, 10), basis: 'own-site', reference: '', actions: { inspect: true, extract: true, store: true, export: true }, days: 30, ...over });
async function broker({ approvals = [createApproval(form(), [])], revoked = {} } = {}) {
    const listeners = {}, event = name => ({ addListener(fn) { listeners[name] = fn; } });
    const b = { listeners, injected: 0, sent: [], created: [], access: [], fail: false, store: { [KEY]: { approvals, revoked } },
        tab: { id: 1, active: true, windowId: 10, url: 'https://shop.tks.test/brands' }, onRead: () => {} };
    const previous = globalThis.chrome;
    const view = request => ({ tabId: 1, documentId: 'doc', generation: 1, candidateRevision: 1, manualAvailable: false, state: 'selecting', count: 0, scope: '', confidence: 'none',
        candidateIndex: 0, candidateTotal: 0, confirmed: false, message: request.action, recordIds: [], excludedIds: [] });
    globalThis.chrome = {
        runtime: { id: 'ext', getURL: file => `chrome-extension://ext/${file}`, onMessage: event('message') },
        action: { onClicked: event('action') }, sidePanel: { async open() {} }, permissions: { onRemoved: event('permissions') },
        storage: { local: { async setAccessLevel(level) { b.access.push(level.accessLevel); }, async get(key) { b.onRead(); if (b.fail) throw Error('disk'); return structuredClone({ [key]: b.store[key] }); },
            async set(values) { if (b.fail) throw Error('disk'); Object.assign(b.store, structuredClone(values)); } } },
        scripting: { async executeScript() { b.injected++; return [{ documentId: 'doc' }]; } },
        tabs: { onActivated: event('activated'), onUpdated: event('updated'), onRemoved: event('removed'), async get() { return { ...b.tab }; }, async create(options) { b.created.push(options.url); },
            async sendMessage(_id, message) { b.sent.push(message); return message.channel === 'tks-broker' ? { requestId: message.requestId, ok: true, view: view(message) } : b.document?.(message); } }
    };
    await import(`../../apps/extension/src/site/background.ts?test=${randomUUID()}`);
    const send = (message, url, sender = {}) => new Promise(resolve => { if (!listeners.message(message, { id: 'ext', url, ...sender }, resolve)) resolve('ignored'); });
    b.pick = (action, over = {}) => send({ v: 1, requestId: randomUUID(), action, tabId: 1, documentId: '', generation: 0, ...over }, PANEL);
    b.panel = command => send({ channel: 'tks-site-panel', command }, PANEL);
    b.approve = (command, url = APPROVAL, sender) => send({ channel: 'tks-site-approval', command }, url, sender);
    b.workspace = command => send({ channel: 'tks-site-workspace', command }, WORKSPACE);
    b.click = async () => { listeners.action({ ...b.tab }); await settle(); };
    b.restore = () => { globalThis.chrome = previous; };
    return b;
}
const settle = () => new Promise(resolve => setTimeout(resolve, 15));
const using = async (options, run) => { const b = await broker(options); try { await run(b); } finally { b.restore(); } };

test('SITE-01 an approved site needs a toolbar click, then injects only on Start', () => using({}, async b => {
    assert.equal((await b.pick('START')).ok, false);
    await b.click();
    assert.equal((await b.pick('STATUS')).ok, true);
    assert.equal(b.injected, 0);
    assert.equal((await b.pick('START')).ok, true);
    assert.equal(b.injected, 1);
    assert(b.access.length && b.access.every(level => level === 'TRUSTED_CONTEXTS'));
}));
const first = createApproval(form(), []);
for (const [name, options] of [
    ['unapproved', { approvals: [] }],
    ['revoked', { approvals: [first], revoked: { [first.id]: 1 } }],
    ['expired', { approvals: [createApproval(form({ days: 1, termsReadOn: '2020-01-01' }), [], Date.parse('2020-01-02'))] }],
    ['superseded and revoked', (() => { const next = createApproval(form(), [first]); return { approvals: [first, next], revoked: { [next.id]: 1 } }; })()],
    ['outside its path', { approvals: [createApproval(form({ url: 'https://shop.tks.test/brands/x', pathPrefix: '/brands/x' }), [])] }],
    ['on a blocked host', { approvals: [{ ...first, origin: 'https://www.fragrantica.com' }], url: 'https://www.fragrantica.com/brands' }]
]) test(`SITE-01/03 a site that is ${name} gets no injection and no message`, () => using(options, async b => {
    if (options.url) b.tab.url = options.url;
    await b.click();
    for (const action of ['STATUS', 'START']) assert.equal((await b.pick(action)).ok, false);
    assert.equal(b.injected, 0);
    assert.equal(b.sent.length, 0);
}));
for (const [name, interrupt] of [
    ['navigation', b => b.listeners.updated(1, { status: 'loading' })], ['an in-page address change', b => b.listeners.updated(1, { url: 'https://shop.tks.test/brands#2' })],
    ['a tab switch', b => b.listeners.activated({ tabId: 2, windowId: 10 })], ['permission removal', b => b.listeners.permissions()], ['closing the tab', b => b.listeners.removed(1)]
]) test(`SITE-02/04 ${name} ends access, during and after the click`, () => using({}, async b => {
    b.listeners.action({ ...b.tab });
    interrupt(b);
    await settle();
    assert.equal((await b.pick('START')).ok, false);
    await b.click();
    assert.equal((await b.pick('STATUS')).ok, true);
    interrupt(b);
    assert.equal((await b.pick('START')).ok, false);
    assert.equal(b.injected, 0);
}));
test('SITE-02 an address that changed without an event is refused', () => using({}, async b => {
    await b.click();
    b.tab.url = 'https://shop.tks.test/brands?page=2';
    assert.equal((await b.pick('START')).ok, false);
    assert.equal(b.injected, 0);
}));
test('SITE-04 a storage fault denies, and access does not return without a new click', () => using({}, async b => {
    await b.click();
    b.fail = true;
    assert.equal((await b.pick('START')).ok, false);
    b.fail = false;
    assert.equal((await b.pick('START')).ok, false);
    assert.equal(b.injected, 0);
    await b.click();
    assert.equal((await b.pick('START')).ok, true);
}));
test('SITE-04 revoking or renewing from the approval page ends the current access', () => using({}, async b => {
    await b.click();
    assert.equal((await b.approve({ op: 'create', form: form({ days: 5 }) })).ok, true);
    assert.equal((await b.pick('START')).ok, false);
    await b.click();
    assert.equal((await b.pick('START')).ok, true);
    const { approvals } = b.store[KEY];
    assert.equal(approvals.length, 2);
    assert.equal(approvals[1].revision, 2);
    assert.equal((await b.approve({ op: 'revoke', id: approvals[1].id })).ok, true);
    assert.equal((await b.pick('STATUS')).ok, false);
    await b.click();
    assert.equal((await b.pick('START')).ok, false, 'the older revision stays dead');
}));
test('SITE-04 a newer revision written without a message still ends access', () => using({}, async b => {
    await b.click();
    b.store[KEY].approvals.push(createApproval(form(), b.store[KEY].approvals));
    assert.equal((await b.pick('START')).ok, false);
    assert.equal(b.injected, 0);
}));
test('SITE-04 a grant whose approval is revoked while the click is checked gets nothing', () => using({}, async b => {
    const id = b.store[KEY].approvals[0].id;
    let reads = 0;
    b.onRead = () => { if (++reads === 1) void b.approve({ op: 'revoke', id }); };
    await b.click();
    assert.equal((await b.pick('START')).ok, false);
    assert.equal(b.injected, 0);
}));
test('SITE-05 only the approval page can create, renew or revoke', () => using({ approvals: [] }, async b => {
    const command = { op: 'create', form: form() };
    for (const [url, sender] of [[PANEL], [WORKSPACE], ['https://shop.tks.test/brands', { tab: { id: 1 } }], [APPROVAL + '.evil'], ['chrome-extension://other/approval.html'], [null],
        [APPROVAL, { id: 'other' }], [APPROVAL, { frameId: 3 }]]) {
        await b.approve(command, url, sender);
        assert.equal(b.store[KEY].approvals.length, 0, String(url));
    }
    assert.equal((await b.panel(command)).ok, false);
    assert.equal((await b.workspace(command)).ok, false);
    assert.equal((await b.approve({ op: 'create', form: form({ typedHost: 'wrong' }) })).ok, false);
    assert.equal((await b.approve({ op: 'create', form: form({ url: 'https://fragranticarabia.com/', pathPrefix: '/', typedHost: 'fragranticarabia.com' }) })).ok, false);
    assert.equal(b.store[KEY].approvals.length, 0);
    assert.equal((await b.approve(command, APPROVAL + '#https%3A%2F%2Fshop.tks.test', { frameId: 0, tab: { id: 5 } })).ok, true);
    assert.equal(b.store[KEY].approvals.length, 1);
}));
test('SITE-05 two approvals saved together are both kept', () => using({ approvals: [] }, async b => {
    await Promise.all([b.approve({ op: 'create', form: form() }), b.approve({ op: 'create', form: form({ url: 'https://two.tks.test/', pathPrefix: '/', typedHost: 'two.tks.test' }) })]);
    assert.equal(b.store[KEY].approvals.length, 2);
}));
test('SITE-01 the panel reports the site state and opens the form for the current page', () => using({ approvals: [] }, async b => {
    await b.click();
    assert.equal((await b.panel({ op: 'site', tabId: 1 })).site.status, 'unapproved');
    assert.equal((await b.panel({ op: 'review', tabId: 1 })).ok, true);
    assert.equal(b.created[0], APPROVAL + '#' + encodeURIComponent('https://shop.tks.test/brands'));
    b.tab.url = 'https://www.fragrantica.com/';
    const blocked = (await b.panel({ op: 'site', tabId: 1 })).site;
    assert.equal(blocked.status, 'blocked');
    assert.match(blocked.reason, /permission/);
    assert.equal((await b.panel({ op: 'review', tabId: 1 })).ok, false);
    assert.equal(b.created.length, 1);
}));
test('SITE-01 reading values needs the extract permission and saving needs store', async () => {
    for (const [actions, op] of [[{ inspect: true, extract: false, store: true, export: true }, 'preview'], [{ inspect: true, extract: true, store: false, export: true }, 'extract']])
        await using({ approvals: [createApproval(form({ actions }), [])] }, async b => {
            const ids = { id: randomUUID(), leaseId: randomUUID(), recipe: randomUUID() };
            b.document = message => ({ ok: true, preview: { selection: { id: ids.id, leaseId: message.permit.leaseId, tabId: 1, documentId: 'doc', generation: 1, candidateRevision: 1, count: 1 },
                recipeId: ids.recipe, suggestions: [{ id: 'field-1', label: 'Name', path: 'h3', type: 'text', image: false, available: 1, missing: 0, ambiguous: 0, trimmed: 0 }], rows: [] } });
            await b.click();
            await b.pick('START');
            const shown = await b.panel({ op: 'preview', tabId: 1, documentId: 'doc' });
            if (op === 'preview') { assert.equal(shown.ok, false); assert.match(shown.error, /permission|approval/i); assert(!b.sent.some(m => m.channel === 'tks-site-document')); return; }
            assert.equal(shown.ok, true, shown.error);
            const before = b.sent.length;
            const saved = await b.panel({ op: 'extract', selection: shown.preview.selection, recipe: { id: ids.recipe, revision: 0,
                fields: [{ id: 'field-1', sourceId: 'field-1', label: 'Name', type: 'text', required: false, included: true, keepQuery: false }] } });
            assert.equal(saved.ok, false);
            assert.match(saved.error, /permission|approval/i);
            assert.equal(b.sent.length, before, 'no page read without the store permission');
        });
});
test('SITE-04 revocation or navigation while the page is being read discards the rows', async () => {
    for (const interrupt of [b => { b.store[KEY].revoked[b.store[KEY].approvals[0].id] = 1; }, b => b.listeners.updated(1, { status: 'loading' }), b => { b.fail = true; }])
        await using({}, async b => {
            const cell = { raw: 'A', value: 'A', state: 'ok', trimmed: false }, recipeId = randomUUID(), selectionId = randomUUID();
            const rows = [{ id: randomUUID(), sourceRecordId: null, cells: [cell] }];
            b.document = message => {
                if (message.command.op === 'extract') { interrupt(b); return { ok: true, rows }; }
                return { ok: true, preview: { selection: { id: selectionId, leaseId: message.permit.leaseId, tabId: 1, documentId: 'doc', generation: 1, candidateRevision: 1, count: 1 }, recipeId, rows,
                    suggestions: [{ id: 'field-1', label: 'Name', path: 'h3', type: 'text', image: false, available: 1, missing: 0, ambiguous: 0, trimmed: 0 }] } };
            };
            await b.click();
            await b.pick('START');
            const shown = await b.panel({ op: 'preview', tabId: 1, documentId: 'doc' });
            assert.equal(shown.ok, true, shown.error);
            const saved = await b.panel({ op: 'extract', selection: shown.preview.selection, recipe: { id: recipeId, revision: 0,
                fields: [{ id: 'field-1', sourceId: 'field-1', label: 'Name', type: 'text', required: false, included: true, keepQuery: false }] } });
            assert.equal(saved.ok, false);
            assert.match(saved.error, /Access to this page ended/);
        });
});
