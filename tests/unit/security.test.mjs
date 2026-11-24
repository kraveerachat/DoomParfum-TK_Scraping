import { test } from 'node:test';
import assert from 'node:assert/strict';
import { authorize, FIXTURE_GRANT } from '../../packages/source-policy/src/index.ts';
import { Request } from '../../packages/contracts/src/index.ts';
test('SEC-18 exact fixture grant and expiration', () => {
    assert.equal(authorize('http://127.0.0.1:4173/fixtures/catalogue', FIXTURE_GRANT, 0).allowed, true);
    for (const url of ['https://www.fragrantica.com/', 'http://localhost:4173/fixtures/catalogue', 'http://127.0.0.1:4174/fixtures/catalogue', 'http://127.0.0.1:4173/private', 'http://user:pass@127.0.0.1:4173/fixtures/catalogue', 'http://127.0.0.1:4173/fixtures/catalogue?token=example', 'chrome://settings', 'file:///tmp/a']) {
        assert.equal(authorize(url, FIXTURE_GRANT, 0).allowed, false, url);
    }
    assert.equal(authorize('http://127.0.0.1:4173/fixtures/catalogue', { ...FIXTURE_GRANT, status: 'revoked' }, 0).allowed, false);
    assert.equal(authorize('http://127.0.0.1:4173/fixtures/catalogue', FIXTURE_GRANT, Date.parse(FIXTURE_GRANT.expiresAt)).allowed, false);
});
test('SEC-02/04 strict commands reject credential, code and unknown payloads', () => {
    const valid = { v: 1, requestId: '12345678', action: 'STATUS', tabId: 1, documentId: '', generation: 0 };
    assert.equal(Request.safeParse(valid).success, true);
    for (const patch of [{ action: 'READ_COOKIES' }, { html: '<script>bad()</script>' }, { tabId: -1 }, { generation: 0.5 }, { requestId: '' }, { selector: 'body' }]) {
        assert.equal(Request.safeParse({ ...valid, ...patch }).success, false);
    }
});
