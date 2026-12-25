# TKS-IMP-001 independent review (read-only)

## Reviewer and repository

| Item | Value |
|---|---|
| Reviewer | Claude Code (Claude Agent SDK), model Claude Opus 5.5 (`claude-opus-5-5`). I am not the implementation author. |
| Mode | Read-only, using only Read, Glob and Grep. I did no writes, ran no commands or tests, used no network, did no Git/PR actions and delegated nothing. Plan mode was active, but your instructions forbid file output, so no plan file was written and this review exists only here in chat. |
| Repository | `C:\Users\User\TK-Web-Scraping`, branch `feat/tks-imp-001` |
| SHAs | Tested source `cd5ccc534172ddd3c4c0cc8d250049004e0e0956`; final docs `692bfda92085a2850481d4ee4b49f4fc0297de18`. I couldn't run Git to check these SHAs or that the worktree is clean. Both commits appear at the top of the session-start Git snapshot (clean status), and I rely on the orchestrator's check for the rest. |
| Evidence read | Governance and entry docs, the task note, S3 report and summary, the self-review, implementation notes, the specs listed in the brief (bounded reads), all production source, all tests, build and fixture scripts, configs, the lockfile (by search), the built `dist` (by search) and `.runtime/s3-completion/final-exits.json` and `final-e2e-results.json`. |

## Verdict

**Not ready for acceptance yet. No BLOCKER, 1 HIGH, 5 MEDIUM, 6 LOW findings.**

What is solid:
- The architecture is sound: least-privilege MV3, strict Zod contracts, exact-sender check, document-scoped leases with revocation epochs, fail-closed restart, an isolated-world content script and no rendering of page HTML.
- The three S3 fixes are present in the source and in the built `dist`, and each has a regression test.

What is not:
- The selection lifecycle still lets panel actions act on whatever is currently hovered rather than on what the user reviewed or locked.
- The S3 synthetic-input fix is partial.
- Group membership is not deterministic for groups with mixed optional fields.
- Two tests that look like broker and sender security tests don't exercise the code they claim to cover.
- Native Chrome/Brave cases are NOT RUN.

## Findings

### HIGH

**H1. Panel actions use the live hover, not the reviewed or locked candidate.**
- **IDs:** R02.03, R02.04, EXT-06, EXT-08, ALG-02, SEC-24 (subtask 001.08)
- **Code:**
  - `apps/extension/src/content/index.ts:154-164`: `pointermove` and `focusin` replace the candidate on every frame while `state === 'selecting'`.
  - `:105-118`: `choose()` never changes `view.generation`.
  - `:259-272`: `MANUAL` takes the current `hover` and goes straight to `locked`.
  - `:273-280`: `CONFIRM` doesn't require `state === 'locked'`.
  - `apps/extension/src/sidepanel/index.ts:15,18`: Confirm and Manual are enabled while `selecting`.
  - `apps/extension/src/background/index.ts:116`: the generation check can't detect hover changes because hover doesn't bump the generation.
- **Trigger:**
  1. The user hovers the 20-card grid, does not click to lock, and moves the real pointer toward the side panel. On the catalogue fixture the path to the right edge crosses `aside`, which is itself a 3-item group, or the body margin.
  2. The user clicks Confirm. The content script confirms the last hovered candidate, which can be the sidebar group or nothing.
  3. For Manual singleton, the last element under the pointer before it leaves the page (often `body` or `main`) becomes the target. `manual(body)` returns null, and `main` gets locked as the singleton.
- **Proven vs. likely:** Confirming without a lock and acting on the current hover is proven from the code. That real pointer travel breaks Manual natively is very likely but unexecuted. The automated tests click panel buttons with `el.click()` via `evaluate` (`tests/e2e/extension.spec.mjs:32`) and use `hover()` with no pointer travel (`:150-153`), so they can't detect this.
- **Expected:** Panel commands act only on a candidate the user explicitly locked, or on one bound to the exact view the panel displayed.
- **Fix:**
  - Require `locked` for CONFIRM in both the content script and the panel.
  - Let a trusted click or Enter on an eligible non-group element lock it as a zero-count hover, and have MANUAL operate only on that locked element.
  - Bump the generation, or a candidate revision the panel echoes back, whenever the candidate changes, so the broker and content script reject commands made against a stale view.
- **Regression tests:**
  - Real `page.mouse.move` from a card to the viewport edge, then Confirm: expect rejection or the locked 20.
  - Manual singleton after real pointer travel on `/fixtures/single`: expect `only-record`.
  - Confirm while `selecting`: expect it to be refused.

### MEDIUM

**M1. The S3 synthetic-input fix is partial: page-forged pointer and focus input still steers the selection.**
- **IDs:** SEC-01 (security boundary), 001.08
- **Code:** `content/index.ts:154-162`: the `pointermove` handler has no `isTrusted` check and calls `elementFromPoint` at the page-supplied `clientX` and `clientY`. `:163-164`: `focusin` has no check either. Note that focus events caused by a script calling `element.focus()` are trusted, so an `isTrusted` check alone won't close the focus path.
- **Trigger:** While selecting, page script runs `dispatchEvent(new PointerEvent('pointermove', {clientX, clientY}))` or `el.focus()`. The candidate changes to one the page picked. Combined with H1, the user's Confirm or Manual then commits it.
- **Overclaim:** The regression test (`tests/e2e/extension.spec.mjs:217-233`) covers only `click` and `keydown`. The task note (`TKS-IMP-001_Extension_Foundation.md:58`, "synthetic input rejected") and the self-review overstate the fix.
- **Severity:** MEDIUM because P1a only authorizes owned fixtures and has no extraction. It becomes HIGH once extraction exists.
- **Fix:**
  - Ignore untrusted `pointermove`.
  - Accept `focusin` only after a recent trusted `Tab` keydown or a trusted pointer interaction.
  - The binding from H1 makes candidate changes visible to the broker.
- **Regression test:** Synthetic `pointermove` and `focusin`, plus a script `focus()` on an aside article, must not change `count`, `scope` or what MANUAL targets.

**M2. Group membership depends on which item is hovered, and `intact()` can reject an unchanged group.**
- **IDs:** ALG-01, ALG-05, EXT-05, EXT-08 (001.07)
- **Code:** `packages/picker/src/index.ts:40-41` compare items against the hovered branch's signature only. `:79-83` revalidate against `items[0]`'s signature instead. The similarity measure (`:20-27`) is not transitive, and the generated `selector` (`:52`) is never re-checked at confirm time.
- **Trigger:** Cards with child signatures A `[H2,P]`, B `[H2]`, C `[P]`:
  - Hovering A gives {A, B, C} (0.7 each).
  - Hovering B gives {A, B} (C scores 0.4).
  - If B is first in the DOM, Confirm on the A-hover group runs `intact()`, which drops C, and the session ends with "Selection no longer matches" even though the DOM didn't change.
- **Status:** Proven by code reasoning. The fixtures can't expose it: the only variation test (`tests/e2e/picker.spec.mjs:29-44`) removes one `<p>`.
- **Fix:** Derive membership canonically (for example, require pairwise similarity within the cluster, or use the selector as the definition of membership), and make `intact()` re-resolve `candidate.selector` and compare node identity.
- **Regression test:** A fixture with mixed optional fields. Hovering each member must give the same item set, and Confirm must succeed on an unchanged DOM.

**M3. The side panel targets `lastFocusedWindow` instead of its own window.**
- **IDs:** R01.04, EXT-09, EXT-10 (001.05)
- **Code:** `sidepanel/index.ts:47` polls `chrome.tabs.query({active:true, lastFocusedWindow:true})` every second (`:90`).
- **Trigger:** The selection is in window A and the user focuses window B for more than 4.5 s. Panel A switches to B's tab, the heartbeat to A stops, and A's watchdog (`content/index.ts:209-212`) ends the selection. Two windows with open panels would both drive the same tab.
- **Status:** Follows from documented API behavior. Native multi-window behavior is not run.
- **Fix:** Resolve the panel's host window once (`chrome.windows.getCurrent()`) and query `{active:true, windowId}`, keeping the `fallbackTarget` path for the popup fallback.
- **Regression test:** A two-window harness. Focusing the other window must not change the panel's target or cancel the selection.

**M4. Clicking an eligible non-group element during selection navigates.**
- **IDs:** R02.04 ("No unintended navigation"), UX spec step 5, EXT-07
- **Code:** `content/index.ts:166-170` passes the click through unless `selected` exists and contains the target.
- **Trigger:** On `/fixtures/navigation`, hover `#next` (no repeating group, so `selected` is null) and click. The browser navigates, which revokes the session. This also leaves no click-to-lock path for singletons.
- **Note:** Passing clicks through to ineligible controls is deliberate (the S3 fix) and acceptable. Links and other eligible content are the gap. The spec wording needs an Owner reading of "controls" vs. "content links".
- **Fix:** While selecting, `preventDefault` trusted clicks on any eligible target and lock it (ties into H1). Keep passing through only for ineligible controls.
- **Regression test:** Clicking `#next` while selecting keeps the URL and the session.

**M5. Two negative tests don't test what they claim.**
- **IDs:** EXT-09, SEC-01 (001.05, 001.09)
- **EXT-09 integration test:** `tests/integration/broker.test.mjs:10-15` tests `scopeMatches` (`background/guards.ts:10-20`), but the broker imports only `panelSender` (`background/index.ts:4`). The test covers dead code.
- **SEC-01/04 browser test:** At `tests/e2e/extension.spec.mjs:116` the service worker sends `runtime.sendMessage` to itself. It can never reach its own `onMessage`, so a null result proves nothing about rejecting non-panel senders. The `postMessage` case at `:114` is trivially true because there is no page listener at all.
- **Untested logic:** The real stale-scope logic (`background/index.ts:94-129`) has no direct tests for:
  - an old generation
  - a wrong `documentId`
  - a tab with no lease
  - a mismatched reply `requestId`
- **Overclaim:** The self-review's "real extension broker tests" overstates this.
- **Fix:** Delete or wire up `scopeMatches`, and add broker tests (chrome API mock, or panel-originated e2e) for those cases. Make the sender test send from a real content-script context.

### LOW

- **L1. Overlay integrity and over-broad invalidation.**
  - `content/index.ts:147`: the shadow root is `mode:'open'`, so the page can read or spoof the overlay label.
  - `:202`: mutations targeting the host element are ignored, so the page can hide the overlay without invalidating the selection.
  - `:201-207`: any document mutation ends the session. The algorithm spec (`Picker_and_Extraction_Algorithms.md:45`) asks to "invalidate relevant subtree only".
  - All of this fails closed, and only owned fixtures are in scope.
  - **Fix:** Use a closed shadow root, treat host mutations as invalidating, and scope the observer to the selected root.
- **L2. Broker doesn't revoke on URL mismatch.** `background/index.ts:94-95` returns DENIED without `revoke()`, leaving content cleanup to the 4.5 s watchdog (for example, a same-document `pushState` between fixture paths). **Fix:** Call `revoke`. **Test:** A `pushState` to `/fixtures/table` removes the overlay immediately.
- **L3. Manual singleton leaves stale undo history.** `content/index.ts:259-271` doesn't clear `history`, so UNDO (`:297-306`) can apply an index from the old candidate list. The result is a wrong `candidateIndex` and foreign `excludedIds`. **Fix:** Clear history in MANUAL. **Test:** Parent, then Manual, then Undo gives consistent state.
- **L4. Panel accessibility and usability.**
  - The panel rebuilds the `<select>` and rewrites the `role=status` text every second (`sidepanel/index.ts:11,19-35,90`). This may disrupt an open dropdown or cause screen-reader re-announcements (unverified at runtime).
  - Include stays enabled for IDs that aren't excluded (`:37`).
  - Text is 8–10 px (`sidepanel.css`).
  - After scrolling without moving the pointer, the hover stays on the old element.
  - EXT-12 focus restore is never asserted.
- **L5. Build and test hygiene.**
  - `scripts/build.mjs` never cleans `dist`, so stale files can survive.
  - `test:e2e` doesn't build first and uses `.runtime/picker.js` and `dist`, so it can run on stale output.
  - Workspace `package.json` pins aren't covered by SEC-19.
  - No fresh audit was run in S3 (the S2 audit result is historical).
  - The harness adds `host_permissions`, so the production `activeTab` code paths (URL visibility, injection outside the user gesture) are never exercised. The author discloses this.
- **L6. Docs consistency.**
  - `Project_Status.md` "Current truth" still leads with the S3 preparation checkpoint and says the server was stopped. The task note says it is running.
  - R01.04 ("state persists while side panel is reopened") is implemented as an explicit reset. The implementation notes document this, and the EXT-10 wording allows it, but it needs Owner acknowledgement.
  - Redo (Visual_Workbench) is not implemented.

### NO ISSUE (checked)

- **Manifest:** permissions are `activeTab`, `scripting`, `sidePanel`, `storage` only; no host permissions, `content_scripts`, `web_accessible_resources` or `externally_connectable`; CSP is self-only.
- **Messaging:** the exact sender URL check (`guards.ts:8`) holds; content accepts only sender-without-tab plus a channel; strict schemas.
- **Leases:** `storage.session` (trusted contexts only); per-tab serialization; revocation epochs; fail-closed revoke on restart; injection only into frame 0 in the isolated world; policy re-checked in content.
- **Rendering:** `textContent` only.
- **Ineligible elements:** forms, hidden, password and `aria-hidden` elements are excluded.
- **Detection bounds:** 8 ancestors, 1200 siblings, 200 painted boxes.
- **Fixture server:** loopback bind plus Host-header check; stop via named pipe.
- **Install hooks:** `ignore-scripts=true`; the `hasInstallScript` on esbuild is neutralized; exact direct pins.
- **S3 fix 1 (stale hover):** `draw()` clears on every frame (`content/index.ts:89`). Covered by `extension.spec.mjs:190-198`.
- **S3 fix 2 (retained selection over controls):** `choose()` nulls the candidate for ineligible targets (`:108-116`), and the click requires the target to be inside the current group (`:169`). Covered by `:200-215`.
- **S3 fix 3 (synthetic click/Enter):** both handlers check `isTrusted` (`:166`, `:177`). Covered by `:217-233`. This fix is correct for what it covers, but see M1 for what it doesn't.

## Requirements compliance

"Reported" means the result comes from author logs and the saved results JSON, which are consistent (24 expected, 0 unexpected, skipped or flaky; all exit codes 0). I did not rerun anything.

| ID | Automated (reported) | Reviewer assessment |
|---|---|---|
| EXT-01 / EXT-02 | — | NOT RUN (native) |
| EXT-03 | Pass | Acceptable for P1a ("not implemented" wording; the offline state belongs to 004) |
| EXT-04 | Pass | Source OK; zoom NOT RUN; L4 scroll-stale hover |
| EXT-05 | Pass | OK on a homogeneous grid; M2 gap |
| EXT-06 | Pass | PARTIAL: Manual is affected by H1 |
| EXT-07 | Pass (controls) | PARTIAL: M4 |
| EXT-08 | Pass | OK (the AbortController removes listeners); H1 binding gap |
| EXT-09 | Pass (reload, same-window switch) | PARTIAL: M3; "no injection" is only shown by absence of the overlay; M5 |
| EXT-10 | Pass (reset) | OK as explicit reset; L6 decision |
| EXT-11 | Pass (harness) | Native `activeTab` revocation NOT RUN |
| EXT-12 | Partial | Focus restore not asserted; zoom, screen reader and native NOT RUN |
| ALG-01 | Pass | PARTIAL: M2 |
| ALG-02 | Pass (detector) | Manual alternative: H1 |
| ALG-03 / ALG-04 | Pass | OK |
| ALG-05 | Pass | OK, fails closed; M2 false invalidation; L1 over-broad scope |
| SEC-01 | Pass | PARTIAL: M1, M5 |
| SEC-02 | Pass | OK (the static regex test is weak but the code is clean) |
| SEC-04 | Pass | OK |
| SEC-18 | Pass | OK (unit and harness); native NOT RUN |
| SEC-19 | Pass | Pins and hooks OK; fresh audit NOT RUN |
| SEC-24 | Pass | OK: future features disabled and states truthful |

## Subtask status (reviewer view)

| Subtask | Status |
|---|---|
| 001.01 | PASS (inspected): pins, lockfile v3, hooks disabled. Audit is historical. |
| 001.02 | PASS (reported and inspected), with L5. |
| 001.03 | PASS with gap: needs a mixed-optional-field fixture for M2 and a link fixture for M4. |
| 001.04 | Source PASS; native NOT RUN. |
| 001.05 | PARTIAL: M3, M5, L2. |
| 001.06 | PASS with L1 and L4. |
| 001.07 | PARTIAL: M2. |
| 001.08 | NOT ACCEPTABLE YET: H1, M1, M4, L3. |
| 001.09 | INCOMPLETE: native NOT RUN; this review's findings are open. |

## Test quality

- The counts check out: 16 extension tests plus 8 picker tests = 24 browser tests; 4 + 2 + 2 = 8 unit/integration tests; the security subset of 4 overlaps the 8.
- The test oracle is independent of the detector, and the RED-before-GREEN results for the S3 fixes are recorded.
- Gaps:
  - Panel actions are clicked via JS, so pointer travel between page and panel is never tested.
  - Synthetic `pointermove` and `focusin` are untested.
  - The broker stale-scope logic has no direct tests (M5).
  - There are no multi-window tests.
  - There is no fixture with mixed optional fields.
  - The harness's `host_permissions` hides the production `activeTab` paths.
  - The p95 benchmark is logged without a threshold.
  - Focus restore is never asserted.

## Security assessment

The privilege model and message boundary are strong for P1a. The one boundary weakness is that the page can influence the selection through untrusted pointer and focus input (M1), made worse by H1. Its impact is limited today because only owned fixtures are authorized and nothing is extracted. It must be fixed before extraction lands in TKS-IMP-002.

## Native verification still required (NOT RUN; must not be marked PASS)

- EXT-01: Chrome toolbar opening the native Side Panel.
- EXT-02: Brave Side Panel or the popup fallback.
- Real `activeTab` grant, injection and revocation.
- Real pointer travel from page to panel, for Confirm and Manual (H1).
- Multiple windows (M3).
- EXT-12: zoom, screen reader, native focus restore and contrast.
- Panel close/reopen and worker-restart behavior natively.

## Recommended fixes, in order

1. **H1 + M1:** bind panel commands to a locked or revision-stamped candidate; require a lock before Confirm; lock via trusted click; reject untrusted pointer and focus input.
2. **M4:** lock on eligible clicks instead of letting them navigate.
3. **M2:** canonical membership, with `intact()` re-resolving the selector.
4. **M3:** target the panel's own window.
5. **M5:** replace the hollow tests with real broker and sender tests.
6. **L1–L6:** in the same PR where in scope; get an Owner decision on R01.04 and on M4's control vs. link semantics.

## Readiness

TKS-IMP-001 is not acceptance-ready. It can be accepted once:
- H1 and M1–M5 are fixed in this task's branch, each with the regression tests listed above;
- the native Chrome/Brave cases are run and recorded by the Owner;
- the corrected SHA is re-reviewed independently.

None of the fixes needs new permissions or a scope amendment. This review is not Owner approval, an acceptance receipt or merge authorization.