# S20 diagnostic source — synthetic isolated harness only
Base: exact Git blob `tests/e2e/extension.spec.mjs` at `7d8ca7e3359750b622d11368b6a8a69b03c34771`;
SHA-256 `cd4d271aecf245a9fb4aa98572510e6f6ec88b24faa4073f4b2fa1e7fbdc272b`. No production changes.
This records final corrected append sources for run4. Earlier exploratory versions are described
in the immutable report and original output hashes; do not claim this exact source ran in runs1–3.
Create ignored `.runtime/s20/final-probes.spec.mjs` by concatenating the base raw bytes then
the two LF code blocks below. Keep cwd at repository root. Run4 command/config in report.
The first block's helper uses actual panel controls and trusted input; `.focus()` subcase is
explicitly page-driven, not native Owner evidence. Rapid test queues mouse then key CDP packets,
observes actual trusted event order, does not pause time or patch runtime. Its expected no-lock
assertion FAILS on the reviewed build; this source is diagnostic evidence, not a passing release test.

Append1 SHA-256 `41e06c1eac8b9328934a82a7b4612ea653d6958924ac162e3db7ed8cb67cfa00`:
```javascript

async function s20Setup(w) {
    await steppedNested(w, 'article');
    await w.panel.locator('#child').click();
    await expect(w.panel.locator('#count')).toHaveText('3');
    if (!await w.panel.locator('details').evaluate(el => el.open)) await w.panel.locator('summary').click();
    await w.panel.locator('#record').selectOption('note-a');
    await w.panel.locator('#exclude').click();
    await expect(w.panel.locator('#count')).toHaveText('2');
    await w.source.bringToFront();
    const leaf = await w.source.locator('#catalogue article li').first().boundingBox();
    await w.source.mouse.move(leaf.x + 14, leaf.y + 12, { steps: 12 });
    await w.source.waitForTimeout(80);
    await w.source.evaluate(() => {
        window.s20Events = [];
        const label = el => el instanceof Element ? { tag: el.tagName, id: el.id, record: el.closest('[data-record-id]')?.getAttribute('data-record-id') || null, text: el.textContent?.trim().slice(0, 40) } : null;
        for (const type of ['pointermove', 'keydown', 'focusin', 'focusout']) window.addEventListener(type, event => {
            window.s20Events.push({ type, key: event.key || null, trusted: event.isTrusted, target: label(event.target), active: label(document.activeElement), documentFocused: document.hasFocus(),
                pointer: type === 'pointermove' ? { x: event.clientX, y: event.clientY, hit: label(document.elementFromPoint(event.clientX, event.clientY)) } : null });
            if (window.s20Events.length > 120) window.s20Events.shift();
        }, { capture: true });
    });
    const view = await syncPanel(w);
    expect(view.state).toBe('selecting'); expect(view.count).toBe(2); expect(view.excludedIds).toEqual(['note-a']);
    return view;
}
async function s20View(w) {
    const view = (await live(w)).view;
    return { state: view.state, count: view.count, scope: view.scope, excluded: view.excludedIds, confirmed: view.confirmed, revision: view.candidateRevision, total: view.candidateTotal, message: view.message };
}
test('S20 settled F6 sequence and focused-target discrepancy', async ({ workbench: w }) => {
    await s20Setup(w);
    const beforeF6 = await w.source.evaluate(() => ({ focused: document.hasFocus(), active: document.activeElement?.tagName }));
    await w.source.keyboard.press('F6');
    const afterF6 = await w.source.evaluate(() => ({ focused: document.hasFocus(), active: document.activeElement?.tagName }));
    // This is an isolated popup harness, not a native Side Panel focus-cycle claim.
    await w.source.bringToFront();
    const heading = await w.source.locator('#catalogue h2').first().boundingBox();
    await w.source.mouse.move(heading.x + 10, heading.y + 8, { steps: 25 });
    await w.source.waitForTimeout(100);
    const beforeEnter = await s20View(w);
    await w.source.keyboard.press('Enter');
    const afterEnter = await s20View(w);
    const settledEvents = await w.source.evaluate(() => window.s20Events);
    console.log('S20_SETTLED ' + JSON.stringify({ beforeF6, afterF6, beforeEnter, afterEnter, events: settledEvents }));
    expect(afterEnter.state).toBe('selecting'); expect(afterEnter.count).toBe(2);

    // A page-driven focus change is deliberately not allowed to steer preview;
    // inspect what a subsequent real Enter actually uses as its lock authority.
    await w.source.locator('#catalogue article li').first().hover();
    await w.source.waitForTimeout(100);
    await w.source.locator('#catalogue h2 a').first().focus();
    const focusedOutside = await w.source.evaluate(() => ({ tag: document.activeElement.tagName, text: document.activeElement.textContent, focused: document.hasFocus() }));
    await w.source.keyboard.press('Enter');
    const focusResult = await s20View(w);
    const events = await w.source.evaluate(() => window.s20Events.slice(-8));
    console.log('S20_FOCUS_AUTHORITY ' + JSON.stringify({ focusedOutside, focusResult, events, nativeOwnerCauseEstablished: false }));
    // Diagnostic assertion records reproduction of the unexpected state, not requirement PASS.
    expect(focusResult.state).toBe('locked'); expect(focusResult.count).toBe(2);
});

test('S20 rapid pointer-key ordering probe', async ({ workbench: w }) => {
    const attempts = [];
    for (let attempt = 0; attempt < 3; attempt++) {
        const before = await s20Setup(w);
        const heading = await w.source.locator('#catalogue h2').first().boundingBox();
        const cdp = await w.context.newCDPSession(w.source);
        try {
            // Queue trusted mouse then key packets without an intervening observation roundtrip.
            // No virtual-time change, paused callback, runtime patch or synthetic DOM event.
            await Promise.all([
                cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: heading.x + 10, y: heading.y + 8 }),
                cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 })
            ]);
            await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
            const after = await s20View(w);
            const events = await w.source.evaluate(() => window.s20Events);
            attempts.push({ attempt, before: { state: before.state, count: before.count, revision: before.candidateRevision }, after, events });
            console.log('S20_RAPID_ATTEMPT ' + JSON.stringify(attempts.at(-1)));
        } finally { await cdp.detach(); }
    }
    const unexpectedLocks = attempts.filter(a => a.after.state === 'locked').length;
    console.log('S20_RAPID_INPUT ' + JSON.stringify({ attempts, unexpectedLocks, requirementPassed: unexpectedLocks === 0 }));
    // Genuine negative regression: an outside pointer must not lock a cached inside target.
    expect(unexpectedLocks).toBe(0);
});

test('S20 R06 page-edge travel and Locked carry-over', async ({ workbench: w }) => {
    await s20Setup(w);
    await w.panel.locator('#parent').click();
    await expect(w.panel.locator('#count')).toHaveText('20');
    const target = w.source.locator('#catalogue article').nth(1);
    const li = await target.locator('li').first().boundingBox();
    await w.source.mouse.move(li.x + 14, li.y + 12, { steps: 30 });
    await w.source.waitForTimeout(100);
    const atTarget = await s20View(w);
    // Model the page segment of physical travel towards the panel at the right edge.
    await w.source.mouse.move(1278, li.y + 12, { steps: 45 });
    await w.source.waitForTimeout(100);
    const atEdge = await s20View(w);
    await syncPanel(w);
    await w.panel.locator('#undo').click();
    const childEnabled = await w.panel.locator('#child').isEnabled();
    if (childEnabled) await w.panel.locator('#child').click();
    const afterPanel = await s20View(w);
    console.log('S20_R06_EDGE ' + JSON.stringify({ atTarget, atEdge, childEnabled, afterPanel, actualNativePanelTravel: false }));
    expect(afterPanel.confirmed).toBe(false); expect(afterPanel.excluded).toEqual([]);

    // Reproduce the Owner's final Locked Parent20 from a previously locked Child2.
    await w.action('reselect');
    await w.source.locator('#catalogue article li').first().hover();
    await w.source.locator('#catalogue article li').first().click();
    await w.panel.locator('#child').click();
    await w.panel.locator('#record').selectOption('note-a');
    await w.panel.locator('#exclude').click();
    const lockedChild = await s20View(w);
    await w.panel.locator('#parent').click();
    await w.source.mouse.move(li.x + 14, li.y + 12, { steps: 30 });
    await w.source.waitForTimeout(100);
    const lockedParent = await s20View(w);
    await w.panel.locator('#undo').click();
    await w.panel.locator('#child').click();
    const lockedAfterHistory = await s20View(w);
    console.log('S20_R06_LOCKED ' + JSON.stringify({ lockedChild, lockedParent, lockedAfterHistory }));
    expect(lockedParent.state).toBe('locked'); expect(lockedParent.count).toBe(20);
    expect(lockedAfterHistory.state).toBe('locked'); expect(lockedAfterHistory.count).toBe(2);
});
```
Append2 SHA-256 `015bda247260eea016dd8958d068db418fbbf5c9ed28551819d4fdc1d99e1c68`:
```javascript

test('S20 ordered pointer then Enter negative probe', async ({ workbench: w }) => {
    let unexpectedLocks = 0;
    for (let attempt = 0; attempt < 5; attempt++) {
        const before = await s20Setup(w);
        const heading = await w.source.locator('#catalogue h2').first().boundingBox();
        await w.source.mouse.move(heading.x + 10, heading.y + 8);
        await w.source.keyboard.press('Enter');
        const after = await s20View(w);
        const events = await w.source.evaluate(() => window.s20Events);
        if (after.state === 'locked') unexpectedLocks++;
        console.log('S20_ORDERED_INPUT ' + JSON.stringify({ attempt, before: { state: before.state, revision: before.candidateRevision }, after, events, requirementPassed: after.state === 'selecting' }));
    }
    expect(unexpectedLocks).toBe(0);
});
```
Execution config derives unchanged root config; testDir `.runtime/s20`,timeout45000,workers1,
reuseExistingServer=true, output/report `.runtime/s20/diagnostic-run-4`.
Run only `S20 rapid|S20 ordered`. Never point this at Owner profile or external websites.
