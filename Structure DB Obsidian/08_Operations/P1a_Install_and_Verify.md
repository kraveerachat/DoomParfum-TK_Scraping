---
id: TKS-IMP-001-VERIFY
project: DoomParfum-TK_Scraping
type: runbook
status: acceptance-pending
updated: 2026-11-28
---

## S15 effective-scope reconciliation
Owner merged PR #3 at `cde0623efd2288d768bd3c2c68841b22a8303705`. Chrome Windows is the sole mandatory target;
Brave/EXT-02 is OUT OF SCOPE, not a new PASS. Prior proposal-era or dual-browser wording below
is historical and imposes no current Brave test obligation. Existing evidence is preserved;
unverified Chrome assertions remain pending, unavailable execution NOT RUN. Use [[P1a_S15_Chrome_Owner_Walkthrough_TH]]
and the effective S15 ledger in [[P1a_S7_Owner_Native_Verification]]. No runtime/build change,
new source approval or full native acceptance follows from the amendment merge.


# P1a local installation and Owner verification

## S8 current native execution checkpoint
S8 / 2026-11-26 Asia/Bangkok / Codex / Class A / LOCAL_ONLY. Intake efe0edb3600e2cafeb6b48ec4cf4caab041e0a0b, existing feat/tks-imp-001; independently reviewed source 1496b73cf063806c4d728bac1fa696f9feb46c53 unchanged. Independent source review PASS with zero mandatory findings; no repeated implementation/review. Existing production dist7/7 matches; all28 intake evidence hashes/Git blobs match. Existing owned fixture server verified at 127.0.0.1:4173, HTTP200 on all nine approved fixtures. Brave evidence is Owner-reported: installed extension, native Side Panel, direct-toolbar authorization, Start, catalogue preview20/High/section > article, outlines and exclusion of unrelated sidebar suggestions. Outer-container preview0 is consistent with the model. Lock/Confirm remain unevidenced. Chrome N01 installation is Owner-reported PARTIAL; its remaining19 categories are NOT RUN. Owner reported TKS-Brave-Test and TKS-Chrome-Test ready with catalogue open and extension installed, but refreshed Computer Use inventory did not expose those test windows at this checkpoint; no browser input or installation was performed. D02/D03 LOW nonblocking deferrals explicitly Owner-accepted in S8; this does not accept native results or the task. See [[P1a_S7_Owner_Native_Verification]] and [[P1a_S8_Native_Walkthrough]]. 001.09 PARTIAL; final acceptance/receipt pending. No source/rebuild/publication/security/production/original-parent/backup changes or IMP-002. The local documentation checkpoint containing these records is identified by Git/final handoff rather than a self-referential SHA. Use [[P1a_S8_Native_Walkthrough]] for the exact grouped remaining steps. Prior S7 instructions below are historical where they say all cells or deferrals are undecided.



## Historical S7 Owner native handoff
S7 / 2026-11-26 Asia/Bangkok / Class A / LOCAL_ONLY. Reviewed source `1496b73cf063806c4d728bac1fa696f9feb46c53`;
starting docs `29c688452c3b7625e8e2bbb81b31d602fe8b7542`. Fourth independent source review PASS, mandatory findings0,
no further source remediation required. Exact original8217 bytes SHA-256 `3161dba5a8ee045eeaf8999a8a7641fe923aa3e54b068aa9fea4253d8d45b8a6`
in [[P1a_S7_Review4_Provenance]]. All9 original/all6 residual/D01 RESOLVED. D02 LOW deferred
nonblocking; D03 LOW nonblocking, deferral PROPOSED for Owner acceptance. S7 rechecked7/7
existing build hashes without rebuilding and23/23 prior evidence hashes/Git blobs. Source
unchanged. Owned fixture server running127.0.0.1:4173; HTTP/HTML/denial checks PASS.
Native Chrome/Brave20 categories per browser remain PENDING/NOT RUN; use
[[P1a_S7_Owner_Native_Verification]]. Independent66 browser/13 unit/overlapping security9,
lint/typecheck andD01 all10 regression detections are fourth-review historical execution,
not S7 reruns. Original20 independently reproduced onS5; author21/21 onS6; freshS6 audit
NOT RUN. Final Owner acceptance/receipt PENDING. Publication prohibited; no implementation
PR or remote task branch observed. Current CLI Owner login only; scoped agent identity
NOT VERIFIED; main protected=false, Ruleset-X01 disabled. No security/remote changes.
No source/dependency edit, rebuild, production, original-parent/backup change or IMP-002.
Final local docs checkpoint is the subsequent commit containing S7 records; exact SHA is
returned in Git/final handoff, avoiding self-reference.

Use the current S7 worksheet and exact source/build. Prior S1–S6 passages below are historical; their pending independent-review statements are superseded by review4. D03 automatic hover-preview invalidation is fail-closed and nonblocking; Owner deferral remains PROPOSED. No runtime fix here.

## Historical S6 native verification handoff
Source 1496b73cf063806c4d728bac1fa696f9feb46c53; build apps/extension/dist,7 matching outputs. Automated66 browser/13 unit/security9 overlapping, exact21 mutations PASS; native evidence remains NOT RUN. Start npm run fixtures:start, open http://127.0.0.1:4173/fixtures/nested. In each chosen Brave/Chrome test profile load/reload the exact production unpacked dist after required action-time installation confirmation. Follow the existing complete checklist below. Move naturally from article edge, heading and page edge to an inner LI: outer20 with Child available, Child3. Click or Enter must lock3; deliberate Parent locks20; Parent/Child remains usable. Move to sibling LI while selecting: keep reviewed Child3. Exclusions survive refresh; Undo must not restore old indexes. Locked pointer travel must not change scope/revision. Confirm exact reviewed scope. Record browser/version/profile/build SHA and actual observations; do not treat synthetic leases/host permissions as native evidence. D02 >1200 keyboard limitation is deferred nonblocking. Earlier S5 checklist observations below remain historical; use S6 build for current acceptance. Native Chrome/Brave NOT RUN. Author tests do not replace independent review. Bounded independent D01 re-check, Owner native verification and acceptance remain required. D02 LOW/EXT-12 is deferred, nonblocking: preserve the 1,200-focusable-element bound; a future explicit limit message is recommended. No final acceptance receipt or TKS-IMP-002. Keep the migration backup; both original DoomParfum directories remain untouched.


## Historical S5 verification update (acceptance pending)
Source c62f5edb7abea1bf6123da647a34ef3db9833595: final 13 unit/integration, 56 browser,
overlapping security9, exact targeted mutations20/20 PASS; fresh audit0; seven reproducible
build outputs. Server STOPPED, listener zero after tests; start npm run fixtures:start.
Build/reload apps/extension/dist only after checking this task's independently reviewed SHA.
S5 changes locking/Enter behavior again; use the S5 build identified by the final task
checkpoint, not S4, for acceptance. Hover or use native Tab to a focusable record; choose
Child/Parent while selecting; click or Enter must freeze the displayed scope (nested child3,
parent20). Enter must not replace catalogue hover20 with unrelated focused navigation links.
Owned table rows/single record now have tabindex=0 for actual keyboard-only fixture checks.
Generic nonfocusable host DOM is not automatically made focusable. Native EXT-12 remains
pending. After locking, pointer travel must preserve target. Nested hidden link icons,
Control/middle click must not navigate/open tabs; real form controls keep their action.
Cancel/Escape restores normal navigation. Relocated/hidden overlay must prevent confirmation.
Native tests and independent delta re-review are NOT RUN; automation is not acceptance.
Final S5 server state, tests and exact SHA: canonical task and S5 report/evidence.
Author mutation rerun, from this repository root with existing dependencies/browser installed
and fixture server stopped: node scripts/verify-targeted-mutations.mjs. It creates a fresh
outside-repository Temp export, never mutates the actual source, and keeps ignored evidence
under .runtime/s5/mutations. No native profile or dependency installation is performed by it.

## S4 verification update (historical)
Tested source 3b0837f174402662fc968f93616f6d7c9f7c5dae. Automated unit/integration 12/12,
browser 34/34 and overlapping security subset 8/8 pass. Native worksheet remains NOT RUN.
S4 fixture server is stopped after tests; run npm run fixtures:start before Owner checks.
Use/reload apps/extension/dist from this checkpoint. On a singleton, click or Enter to
lock the intended element first, then use Manual singleton and Confirm. Confirm/Manual
require an explicit page lock; stale candidate actions are rejected for renewed review.
After locking, move across unrelated groups/margins to the panel: the target must remain
unchanged. Eligible links must not navigate until Cancel/Escape restores normal behavior.
Add two-window targeting checks, unrelated versus selected-subtree mutation, overlay host
hide/remove, and same-document navigation/revocation to the native worksheet. Test actual
activeTab with the unmodified manifest, not the automated host-permission copy.
[[P1a_S4_Finding_Dispositions]] identifies residual native cases and independent re-review.

## S3 local-completion update (historical)
Final tested source cd5ccc534172ddd3c4c0cc8d250049004e0e0956. Automated suite 24/24, unit/integration8/8,
security subset4/4; native worksheet below remains pending. The final manual fixture
server was restarted and HTTP200/loopback-only verified. It is running for Owner checks.

S3 author review repaired stale hover boxes, retained candidate state over page controls,
and synthetic selection input. The build was regenerated for those verified fixes; use the
current `apps/extension/dist` rather than any previously loaded S1/S2 build. Reload an
already installed unpacked extension through its extensions card before native checks.
[[P1a_S3_Self_Review]] and [[2026-11-25_TKS-IMP-001_S3_Report]] give exact final evidence.

The Owner authorized assisted loading in Brave/Chrome test profiles during S3 preparation.
Computer Use subsequently stopped because it could not reliably identify the browser URL
for policy enforcement. No extension installation occurred. Native cases below remain
NOT RUN / OWNER_VERIFICATION_REQUIRED; consent is not execution evidence. No alternate
control mechanism is used to bypass that stop. Owner can perform the exact load/checklist
steps below and return observed outcomes. Developer mode/security changes remain Owner actions.

The old S3 preparation fixture process was reachable but occupied the test port. Its owned
loopback response was verified and it was stopped before Playwright ran its own fixture server.
For new manual checks, run `npm run fixtures:start`; the prior "left running" statement below
describes the earlier preparation checkpoint only. Stop later with `npm run fixtures:stop`.

## Earlier S3 preparation — existing build and fixture
The existing build was checked without rebuilding on 2026-11-25. The seven output files,
production manifest and unchanged implementation were verified against the S2 checkpoint.
Use `apps/extension/dist` in this independent repository. The fixture server was started
and returned HTTP 200 at <http://127.0.0.1:4173/fixtures/catalogue>, listening only on
127.0.0.1:4173. It is intentionally left running for Owner checks. If later stopped,
restart with `npm run fixtures:start` from this root; never start a second server on that port.

Brave fixture rendering was observed through Computer Use. No extension was installed,
toolbar activated or native picker test completed in S3 preparation. Opening the page
does not pass EXT-01/02/05. All native cases below remain PENDING until separately observed.
S2's 8 unit/integration and 21 automated browser passes are historical S2 evidence, not S3 reruns.

## Load the existing extension — Brave
1. Use a separate normal test profile without sign-in/private tabs. Incognito is unnecessary.
2. Enter `brave://extensions` in its address bar.
3. Owner enables **Developer mode** if it is off. Record that setting; do not change other
   browser security/privacy settings or bypass warnings.
4. Click **Load unpacked**. In the folder chooser select this repository's
   `apps/extension/dist` folder itself, not its parent and not a ZIP.
5. Verify **Tk-Web-Scraper · Fixture Workbench**, version 0.1.0, loads without an Errors badge.
   Inspect Details: no broad host or cookies permissions. Leave access on explicit activation.
6. Open the catalogue fixture in a second tab in this same profile. Open the browser's
   Extensions menu and select Tk-Web-Scraper (pinning the toolbar icon is optional).
7. Click its toolbar action. Native Side Panel should open. If a fallback popup opens,
   record that actual behavior and leave Brave acceptance pending Owner approval.
8. Use the full checklist below. Do not grant permission on a real external site.

## Load the existing extension — Chrome
1. Use a separate normal test profile without sign-in/private tabs.
2. Enter `chrome://extensions` in its address bar.
3. Owner enables **Developer mode** if it is off.
4. Click **Load unpacked** and select the same existing `apps/extension/dist` folder.
5. Verify Tk-Web-Scraper version 0.1.0, no Errors badge, and the same limited permissions.
6. Open the catalogue fixture in this profile, then use Extensions > Tk-Web-Scraper or
   its pinned icon. Click the toolbar action to grant activeTab for this document.
7. Verify the native Side Panel opens, then execute every checklist case separately.

Computer Use assistance is available. The Computer Use skill's confirmation policy
requires action-time confirmation for browser-extension installation. Confirm the exact
browser/profile and this local build before assisted Load unpacked. If Developer mode
or another security/privacy permission needs changing, Owner performs that step. No
credential entry, browser sign-in, profile data transfer or security-warning bypass is needed.

## Native result worksheet — S3 preparation
Record the actual browser version, code SHA/build inventory, observed result, date and
synthetic-only evidence. Never prefill PASS from automated tests. Pending rows may be
updated only after execution; immutable session reports retain their original evidence.

| Case | What must be observed | Brave | Chrome |
|---|---|---|---|
| EXT-01/02 | Load existing build and open native Side Panel | PENDING | PENDING |
| EXT-03 / SEC-24 | Local shell usable; future tools disabled; no fake connection/extraction | PENDING | PENDING |
| EXT-04 | Overlay follows scroll/resize with no layout shift | PENDING | PENDING |
| EXT-05 / ALG-01 | Catalogue 20, no sidebar records, correct outlines | PENDING | PENDING |
| EXT-06 / ALG-04 | Nested parent 20/child 3, scope and confidence | PENDING | PENDING |
| EXT-07 | Escape/cancel cleans overlay and restores normal navigation | PENDING | PENDING |
| EXT-08 | Three start/stop cycles, reselect and stable filter undo | PENDING | PENDING |
| EXT-09 | Reload/navigation/tab switch revoke old selection | PENDING | PENDING |
| EXT-10 | Panel close cleanup and worker recovery reset safely | PENDING | PENDING |
| EXT-11 / SEC-18 | Unauthorized local path and native access revocation deny/clean | PENDING | PENDING |
| EXT-12 | Keyboard/focus, 80/100/125% zoom, narrow widths, light/dark | PENDING | PENDING |
| ALG-02/03/05 | Singleton no false repeat; table 4; mutation invalidates | PENDING | PENDING |

For a native access-revocation control absent from a browser's UI, record NOT RUN with
that limitation; do not remove a required permission through script or treat a different
browser's result as a substitute. Service-worker stop can be done through browser developer
tools after inspection: stop this extension's worker only, then reopen the panel and verify
safe reset. Do not terminate unrelated workers or browser processes.

## Corrected project location (S2)
Use the independent `TK-Web-Scraping` project directory selected for this chat.
The former nested checkout under DoomParfum's ignored external-tools directory was
removed after hash-verified backup, migration and successful regression tests.
Do not load an extension build from that removed path. Build output is now
`apps/extension/dist` inside the independent project. Fixture URLs and commands below
are unchanged. S2 results: [[2026-11-25_TKS-IMP-001_S2_Report]].

Native Chrome/Brave verification is still NOT RUN / OWNER_VERIFICATION_REQUIRED.
S2 observed installed versions: Chrome 158.0.8127.38; Brave 158.1.100.59.
Run the checklist separately in each browser against the current local build SHA.

Run commands from the scraper repository root, not the parent repository. Node 24 LTS
and npm are required. On this host npm exists at `C:\Program Files\nodejs\npm.cmd`;
if npm is absent from PATH, invoke that path with PowerShell `&` instead of `npm`.
No global installation or settings change is required.

```powershell
npm ci
npm run lint
npm run typecheck
npm test
npm run build
$env:PLAYWRIGHT_BROWSERS_PATH = Join-Path (Get-Location) '.runtime/browsers'
node node_modules/playwright/cli.js install chromium
npm run test:e2e
npm run test:security
```

`.npmrc` disables lifecycle scripts, including esbuild's postinstall. Its optional pinned
platform binary is used directly. Do not omit optional dependencies. Playwright's explicit
browser install downloads only official test runtimes into `.runtime/browsers`.
The test runner starts and stops its own loopback fixture server; stop any manual fixture
server first. No live scraping is allowed. E2E output/profile files remain ignored.

For manual testing:

```powershell
npm run fixtures:start
```

Open `http://127.0.0.1:4173/fixtures/catalogue`. The server binds only 127.0.0.1:4173.
Stop with Ctrl+C in that terminal or, from a second terminal:

```powershell
npm run fixtures:stop
```

## Chrome and Brave — run separately
Use a clean local test profile without sign-in or private browsing data. Record browser
version and build commit SHA. Do not use a live external site as a test target.

1. Open `chrome://extensions` in Chrome or `brave://extensions` in Brave. Enable Developer
   mode and choose **Load unpacked**. Select `apps/extension/dist` under this repository.
   Expected: Tk-Web-Scraper 0.1.0 loads without errors; only activeTab, scripting, sidePanel
   and storage permissions. No broad host or cookies access.
2. Open the catalogue fixture. Click the extension toolbar action (pin through Extensions
   menu if useful). Expected: native Side Panel opens, title/source status appears, local
   mode is truthful. If fallback popup appears, record that behavior; Owner acceptance of
   fallback is required before claiming Brave support.
3. Click **Start Selection**, hover a catalogue card. Expected: 20, high confidence, a
   solid group outline and dashed cards; three sidebar suggestions remain excluded.
   Click a card to lock; Confirm Selection acknowledges selection only, not extraction.
4. Scroll and resize the browser. Expected: outlines track items without shifting layout.
   Cancel or Escape removes all overlays. Normal card links work afterward.
5. Repeat start/cancel three times, then Reselect. Expected: one overlay root, no doubled
   click/keyboard behavior; old count disappears. Stable ID p01 can be excluded (19),
   included again (20), and undone. No arbitrary ordinal filter.
6. Open `/fixtures/table`; activate toolbar again. Hover a body cell. Expected: 4 rows;
   header/footer excluded. On `/fixtures/single`, expected repeat count 0; Manual singleton
   permits one explicitly labelled manual selection.
7. Open `/fixtures/nested`, activate, hover a nested list item and lock. Expected: outer
   group 20; Child candidate 3; Parent candidate 20. Distinct scopes remain visible.
8. On `/fixtures/mutation`, select a group and trigger **Replace first card** after locking.
   Expected: selection invalidates and overlay disappears; no silent confirmation.
9. Reload or navigate while selecting, then switch tabs. Expected: old overlays disappear;
   Start on the new document requires another toolbar activation. No inherited consent.
10. Close the panel while selecting; wait six seconds. Expected: overlay cleanup. Reopen:
    safe reset/idle. Terminate the extension service worker through extension developer
    tools and reopen: toolbar activation required, no stale selection.
11. Open the local unauthorized path `http://127.0.0.1:4173/not-authorized`; activate toolbar.
    Expected: denied source, no picker. Check browser site-access revocation separately:
    selection must cancel. Do not visit prohibited sources for this check.
12. Keyboard-only: Start; Tab to a card; Enter locks; Alt+Up/Down changes nested scope;
    Escape cancels. Check focus restoration, 80/100/125% zoom, 280–480 px panel widths,
    and light/dark modes. Future navigation items remain disabled and labelled unimplemented.

Evidence needed: browser/version, OS, exact build SHA, outcome for each step, extension
error list if any, and synthetic-only screenshots of native Side Panel with count 20,
table count 4, nested count 3 and cleared overlay. Never capture private tabs/accounts.
Until completed, EXT-01/02 and full native EXT-12 are NOT RUN / OWNER_VERIFICATION_REQUIRED.

## Rollback
Close test browsers and stop the fixture server. Remove the unpacked extension through its
browser UI when desired. Delete only this repository's ignored node_modules, dist, .runtime,
test-results and playwright-report directories after confirming their resolved paths.
No daemon, global hook, OS service, production data or parent change needs rollback.
