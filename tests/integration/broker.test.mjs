import { test } from 'node:test';
import assert from 'node:assert/strict';
import { panelSender, scopeMatches } from '../../apps/extension/src/background/guards.ts';
test('SEC-01 sender must be this extension panel, never page/content script', () => {
    assert.equal(panelSender({ id: 'ext', url: 'chrome-extension://ext/sidepanel.html' }, 'ext'), true);
    assert.equal(panelSender({ id: 'ext', url: 'chrome-extension://ext/sidepanel.html', tab: { id: 1 } }, 'ext'), true);
    for (const sender of [{ id: 'other', url: 'chrome-extension://ext/sidepanel.html' }, { id: 'ext', url: 'http://127.0.0.1:4173/fixtures/catalogue', tab: { id: 1 } }, {}])
        assert.equal(panelSender(sender, 'ext'), false);
});
test('EXT-09 stale document, generation or tab cannot inherit selection', () => {
    const lease = { tabId: 1, documentId: 'doc-a', generation: 2 };
    assert.equal(scopeMatches(lease, lease), true);
    for (const patch of [{ tabId: 2 }, { documentId: 'doc-b' }, { generation: 1 }])
        assert.equal(scopeMatches({ ...lease, ...patch }, lease), false);
});
