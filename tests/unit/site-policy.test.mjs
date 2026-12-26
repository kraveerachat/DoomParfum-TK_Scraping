import { test } from 'node:test';
import assert from 'node:assert/strict';
import { blockedReason, covers, createApproval, currentApproval, DAY, pageAddress, newest, permitted } from '../../apps/extension/src/site/policy.ts';

const now = Date.parse('2026-12-26T00:00:00Z');
const form = (over = {}) => ({ url: 'https://shop.tks.test/brands?page=2', pathPrefix: '/brands', typedHost: 'shop.tks.test', queryKeys: ['page'],
    termsUrl: 'https://shop.tks.test/terms', termsReadOn: '2026-12-26', basis: 'own-site', reference: '',
    actions: { inspect: true, extract: true, store: true, export: true }, days: 90, ...over });
const make = (over, existing = []) => createApproval(form(over), existing, now);

test('SITE-02 only public HTTPS names can be approved', () => {
    for (const url of ['http://shop.tks.test/', 'https://user:pw@shop.tks.test/', 'https://127.0.0.1/', 'https://2130706433/', 'https://[::1]/', 'https://localhost/',
        'https://intranet/', 'https://nas.local/', 'https://api.internal/', 'https://box.lan/', 'https://hr.corp/', 'https://tv.home.arpa/', 'https://app.localhost/', 'https://shop.tks.test./', 'chrome://extensions/', 'file:///C:/a.html',
        'https://chromewebstore.google.com/detail/x', 'https://chrome.google.com/webstore/x', 'about:blank', 'not a url'])
        assert(blockedReason(url), url);
    assert.equal(blockedReason('https://shop.tks.test/brands'), '');
    assert.equal(blockedReason('https://shop.tks.test:8443/brands'), '');
});
test('SITE-03 every host containing fragrantica is blocked, and a stored record for one is ignored', () => {
    for (const host of ['www.fragrantica.com', 'fragrantica.es', 'FRAGRANTICA.com.br', 'fragranticarabia.com', 'www-fragrantica-com.translate.goog']) {
        assert.match(blockedReason(`https://${host}/`), /permission/i, host);
        assert.throws(() => make({ url: `https://${host}/`, pathPrefix: '/', typedHost: host }));
    }
    const good = make();
    const forged = { ...good, origin: 'https://www.fragrantica.com' };
    assert.equal(currentApproval([forged], {}, 'https://www.fragrantica.com/brands', now), undefined);
});
test('SITE-01 approval needs the typed host, readable terms, a basis, and at most 90 days', () => {
    const approval = make();
    assert.equal(approval.origin, 'https://shop.tks.test');
    assert.equal(approval.expiresAt, now + 90 * DAY);
    assert.equal(approval.revision, 1);
    for (const bad of [{ typedHost: 'shop' }, { typedHost: '' }, { days: 91 }, { days: 0 }, { days: 1.5 }, { termsUrl: 'javascript:alert(1)' }, { termsUrl: '' },
        { termsReadOn: '2026-12-28' }, { termsReadOn: 'yesterday' }, { termsReadOn: '2026-02-31' }, { basis: 'none' }, { basis: 'written-permission', reference: ' ' }, { basis: 'terms-allow', extra: 1 },
        { pathPrefix: '/other' }, { pathPrefix: 'brands' }, { queryKeys: ['a b'] }, { actions: { inspect: false, extract: true, store: true, export: true } }])
        assert.throws(() => make(bad), undefined, JSON.stringify(bad));
    assert.equal(make({ basis: 'written-permission', reference: 'Email 2026-12-01' }).reference, 'Email 2026-12-01');
});
test('SITE-01 expired, revoked, superseded and future records give no authority', () => {
    const first = make(), url = 'https://shop.tks.test/brands';
    assert.equal(currentApproval([first], {}, url, now)?.id, first.id);
    assert.equal(currentApproval([first], {}, url, first.expiresAt), undefined);
    assert.equal(currentApproval([first], {}, url, now - 1), undefined);
    assert.equal(currentApproval([first], { [first.id]: now }, url, now + 1), undefined);
    const second = make({ actions: { inspect: true, extract: false, store: false, export: false } }, [first]);
    assert.equal(second.revision, 2);
    assert.equal(second.siteId, first.siteId);
    assert.equal(currentApproval([first, second], {}, url, now)?.id, second.id);
    assert.equal(currentApproval([first, second], { [second.id]: now }, url, now + 1), undefined, 'revoking the newest revision must not revive the older one');
    assert.equal(permitted(second, 'extract'), false);
    assert.equal(permitted(first, 'extract'), true);
    assert.equal(newest([first, second], first.origin)?.id, second.id);
    const wider = make({ pathPrefix: '/' }, [first]);
    assert.equal(currentApproval([first, wider], { [wider.id]: now }, url, now + 1), undefined, 'one approval per origin');
    assert.equal(currentApproval([{ ...first, expiresAt: now + 91 * DAY }], {}, url, now), undefined, 'a tampered lifetime is ignored');
    assert.equal(currentApproval([{ ...first, note: 'x' }], {}, url, now), undefined);
});
test('SITE-02 path prefixes match whole segments on the exact origin', () => {
    const approval = make();
    for (const url of ['https://shop.tks.test/brands', 'https://shop.tks.test/brands/', 'https://shop.tks.test/brands/a?x=1#y']) assert(covers(approval, url), url);
    for (const url of ['https://shop.tks.test/brands-old', 'https://shop.tks.test/', 'https://shop.tks.test/brands/../admin', 'https://shop.tks.test/brands/%2e%2e/admin', 'https://shop.tks.test/brands/..%2fadmin', 'https://shop.tks.test/brands/..%5Cadmin',
        'https://shop.tks.test:8443/brands', 'https://x.shop.tks.test/brands', 'http://shop.tks.test/brands', 'https://shop.tks.test@evil.test/brands'])
        assert(!covers(approval, url), url);
    assert(covers(make({ pathPrefix: '/' }), 'https://shop.tks.test/anything'));
});
test('SITE-02 a saved page address keeps approved query keys only', () => {
    assert.equal(pageAddress(make(), 'https://shop.tks.test/brands?session=secret&page=2#top'), 'https://shop.tks.test/brands?page=2');
    assert.equal(pageAddress(make({ queryKeys: [] }), 'https://shop.tks.test/brands?page=2'), 'https://shop.tks.test/brands');
});
test('SITE-01 a damaged newest record denies instead of reviving an older one', () => {
    const first = make(), second = make({}, [first]), url = 'https://shop.tks.test/brands';
    assert.equal(currentApproval([first, { ...second, days: 1 }], {}, url, now), undefined);
    assert.equal(currentApproval([first, { ...second, revision: 'x' }], {}, url, now), undefined, 'damaged revision');
    assert.equal(currentApproval([second, first], {}, url, now), undefined, 'an older record stored last');
    const third = make({}, [first, { ...second, days: 1 }]);
    assert.equal(third.revision, 3);
    assert.equal(currentApproval([first, { ...second, days: 1 }, third], {}, url, now)?.id, third.id);
});
