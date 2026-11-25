---
id: TKS-IMP-001-VERIFY
project: DoomParfum-TK_Scraping
type: runbook
status: acceptance-pending
updated: 2026-11-25
---
# P1a local installation and Owner verification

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
