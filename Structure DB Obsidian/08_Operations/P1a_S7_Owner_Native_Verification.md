---
id: TKS-IMP-001-S7-NATIVE
project: DoomParfum-TK_Scraping
type: owner-evidence-template
status: acceptance-pending
updated: 2026-11-26
---
# S7 — Owner native Chrome and Brave verification

Classification PUBLIC_SAFE. Prepared 2026-11-26 Asia/Bangkok by Codex; no native actions
executed in S7. All 40 browser/category cells are PENDING / NOT RUN. READY FOR OWNER
VERIFICATION is not final acceptance. This is a living worksheet, not a final receipt.

## Exact reviewed build and environment

- Repository: kraveerachat/DoomParfum-TK_Scraping; branch feat/tks-imp-001.
- Source `1496b73cf063806c4d728bac1fa696f9feb46c53`; documentation intake `29c688452c3b7625e8e2bbb81b31d602fe8b7542`.
- Load exactly `<repository-root>\apps\extension\dist`, not src, .runtime or a ZIP.
- Extension: Tk-Web-Scraper · Fixture Workbench, version0.1.0; manifest MV3.
- Production permissions: activeTab, scripting, sidePanel, storage. No host_permissions,
  cookies or test-added host grants. Never alter the manifest for native acceptance.
- Installed binary versions observed S7: Chrome158.0.8127.38, Brave158.1.100.59.
  Record browser About version again at execution; a file version is not a native test.
- Fixture server: existing npm script, loopback127.0.0.1:4173, left running. No login,
  real sites, private browsing data, external data acquisition or parent integration.
- Prior Computer Use stop is preserved. Owner performs native install/security steps and
  interactions; do not bypass it through another automation mechanism or harness grants.

| Output | Bytes | SHA-256 |
|---|---|---|
| background.js | 766877 | f9f55a360e9081adc31c74b89df4ea177b338e380eae0ffb93dc940d380efd7a |
| content.js | 822859 | 0a0413fc5ca781c806512183dfd38ab73dac0b4bd835f1d50c25eccccb89b77c |
| manifest.json | 558 | fa4855d86943d615d4dc576d0ac088f3f66af570b932614834f5d1c71732e18a |
| sidepanel.css | 3576 | e4aeb6cf868ce8f415bd3118d94987ace95d316369f467c91dd463a8ae97ac27 |
| sidepanel.html | 2823 | e369bcd754ba12cf52dc92b00695287d4b0121a5fc2139ccf30825b152a8c246 |
| sidepanel.js | 762130 | 2f282830c87f1ed664e7571356be17f2d4819268b438344b9dbf8696f4f8cfe7 |
| THIRD_PARTY_NOTICES.txt | 1072 | 3f1189b28e3866e0d979968d466b78f813f76827cfdca1fbb124cc0a5c8841f8 |

## Owner setup and evidence protocol

1. Use separate clean normal test profiles in Chrome and Brave without sign-in/private tabs.
2. Owner opens the appropriate extensions manager and makes any necessary Developer mode
   change themselves. Load the exact dist folder and record extension ID, permissions and
   Errors badge. No unrelated browser security/privacy setting change or warning bypass.
3. Open the catalogue URL below and click the actual extension toolbar action for activeTab.
   Test native Side Panel. If fallback opens, record it rather than infer native support.
4. Run every row independently per browser. Record actual action, expected versus observed,
   PASS/FAIL/PARTIAL/NOT RUN, UTC+07 execution time, build hashes, evidence references and
   remaining issue. PENDING is preparation status; record NOT RUN when not executed.
5. Screenshots/logs must contain only synthetic fixtures and extension UI; redact unrelated
   tabs/profile/OS personal information. Do not publish raw browsing history or credentials.
6. Do not edit code, rebuild, add permissions, call internal broker APIs or replace trusted
   native gestures with programmatic events. A runtime change would require new verification.

## Exact fixture URLs

| URL | Prepared server/HTML result | Native extension status |
|---|---|---|
| http://127.0.0.1:4173/fixtures/catalogue | HTTP200 | PENDING |
| http://127.0.0.1:4173/fixtures/table | HTTP200 | PENDING |
| http://127.0.0.1:4173/fixtures/nested | HTTP200 | PENDING |
| http://127.0.0.1:4173/fixtures/single | HTTP200 | PENDING |
| http://127.0.0.1:4173/fixtures/mutation | HTTP200 | PENDING |
| http://127.0.0.1:4173/fixtures/navigation | HTTP200 | PENDING |
| http://127.0.0.1:4173/fixtures/alternate | HTTP200 | PENDING |
| http://127.0.0.1:4173/fixtures/large | HTTP200 | PENDING |
| http://127.0.0.1:4173/fixtures/stress | HTTP200 | PENDING |

The large/stress fixtures are optional bounded observations, not extra native acceptance
passes. Catalogue HTML has20 cards+3 unrelated aside cards; nested has20 parents with3
children each; table4 body rows; singleton1. Server HTML counts do not establish picker results.

## Native result ledger — complete each browser separately

| ID | Category / verification mapping | Procedure and expected boundary | Chrome | Brave |
|---|---|---|---|---|
| N01 | Install production extension; EXT-01/02 | In separate normal test profiles, Owner opens chrome://extensions or brave://extensions, enables Developer mode only if needed, then Load unpacked from apps/extension/dist. Record extension ID, version 0.1.0, Errors badge and actual permissions. No test harness copy or host_permissions. | PENDING | PENDING |
| N02 | Toolbar activation; EXT-01/02 | Open the catalogue fixture in the same profile, use Extensions > Tk-Web-Scraper or its pinned icon, and click the toolbar action. Record actual activation and visible state. | PENDING | PENDING |
| N03 | Native Side Panel / fallback; EXT-01/02 | Record native Side Panel opening and exact browser UI. If a popup fallback opens, record it explicitly; supported fallback acceptance requires Owner decision, especially Brave. No generic Chromium substitute. | PENDING | PENDING |
| N04 | Real activeTab grant / revoke; EXT-09/11; SEC-01 | Use only the toolbar-granted current fixture tab. Open a second unactivated tab and verify no selection leaks. Navigate the activated tab to about:blank or the unapproved localhost host; stale selection must not act. Return to the fixture and record whether a fresh toolbar grant is required. Do not add persistent host access. | PENDING | PENDING |
| N05 | Catalogue exact group; EXT-04/05; ALG-01 | Start Selection on catalogue, hover a card, review and lock its group: exactly p01 through p20, excluding aside-a/b/c. Confirm reviewed scope; cancel and repeat. This checks selection only, not extraction/export. | PENDING | PENDING |
| N06 | Table body rows; ALG-03 | On table, choose the repeating body rows and lock/confirm exactly row-a through row-d; header/footer excluded. Use keyboard focus as a separate path. | PENDING | PENDING |
| N07 | Nested Parent20 / Child3; EXT-06; ALG-04 | On nested, hover an inner li: Parent group20 and Child group3 must be distinguishable. Choose Child explicitly, then Parent and Child; record exact scope and count. | PENDING | PENDING |
| N08 | Stepped physical pointer; D01; EXT-06 | Repeat from article edge, heading and page-left edge using natural intermediate pointer steps to inner li. Outer20 must expose Child, Child3 available. After explicit Child, move to a sibling li: retain reviewed scope; changed group requires deliberate Parent/Child or Reselect. | PENDING | PENDING |
| N09 | Trusted click / Enter locking; EXT-06/09 | From fresh preview, click to lock Child3; repeat with trusted Enter on a focused item. Deliberate Parent locks20. Outside retained scope must neither navigate nor silently lock another scope. Confirm only the reviewed group. | PENDING | PENDING |
| N10 | Manual singleton; ALG-02 | On single, verify no false repeating confidence; deliberately choose Manual singleton, trusted lock and confirm only-record, count1. | PENDING | PENDING |
| N11 | Exclude/include/Undo; EXT-06; D01 | On Child3, exclude a unique stable ID to get2, include again to3; travel and verify exclusions persist. Undo must not restore incompatible indexes after changed scope. Child then Undo after lock returns to Parent20 as documented; record each action. | PENDING | PENDING |
| N12 | Block links while selecting; EXT-07 | During active selection, click a fixture card link and record that navigation is prevented; the reviewed selection remains correct. No external site used. | PENDING | PENDING |
| N13 | Restore navigation after cancel; EXT-07/08 | Cancel Selection or Esc, then click the same link normally: route navigation works. Repeat start/cancel to check no duplicate listener. | PENDING | PENDING |
| N14 | Relevant DOM invalidation; EXT-09; ALG-05 | On mutation, establish preview/lock, then use Replace first card. Relevant replaced membership must invalidate stale confirmation with explicit reset/reselection. Record actual state/message and no stale success. | PENDING | PENDING |
| N15 | Tab/window isolation; EXT-09; SEC-01/16 | Use two fixture tabs and a second browser window within that test profile. Activate only one at a time; old tab/window must not control the newly active document. No cross-tab/window injection or stale confirmation. | PENDING | PENDING |
| N16 | Full and same-document navigation; EXT-09 | Use navigation fixture Reload document and its link; old grant/selection must reset safely. For same-document path change, Owner may use page DevTools history.pushState({}, "", "/fixtures/alternate") on the owned fixture; record document/URL/state behavior and reject stale actions. Never call extension internals. | PENDING | PENDING |
| N17 | Panel / worker lifecycle; EXT-10 | Close/reopen panel; record safe reset/restoration. Owner may stop only this extension service worker in its test-profile extension DevTools, then reopen via toolbar. Record exact action and state. Do not kill host processes. | PENDING | PENDING |
| N18 | Overlay cleanup; EXT-04/07/08 | After cancel, navigation and repeated sessions, inspect that overlays/listeners are cleaned up, page geometry/clicks/scroll are restored and no stale outline or duplicate control remains. | PENDING | PENDING |
| N19 | Source denial; EXT-11 | Open http://127.0.0.1:4173/not-authorized (HTTP404 expected). Toolbar/start must deny DOM selection outside granted paths; check no overlay or data read. Also about:blank must fail safely. HTTP denial alone does not prove extension source-policy PASS. | PENDING | PENDING |
| N20 | Keyboard / accessibility; EXT-12 | Record Tab/Shift+Tab, trusted Enter, Alt+Up/Down, Esc, all control labels and focus restoration. Separately observe actual screen reader announcements (name/version), contrast in light/dark, zoom80/100/125%, and panel280-480px usability. D02 >1200 focusables remains deferred; no blanket accessibility PASS from keyboard alone. | PENDING | PENDING |

## Per-run evidence entry — copy for each browser and executed case

- Run ID / browser / actual About version / test profile label (nonpersonal): PENDING
- Date and time Asia/Bangkok / Owner tester / extension ID: PENDING
- Reviewed source / actual seven file hashes / production manifest verified: PENDING
- Case ID / URL / initial state / exact trusted actions: PENDING
- Expected / actual / PASS, FAIL, PARTIAL or NOT RUN: PENDING
- Evidence file/reference/hash (public-safe only) / related finding: PENDING
- Failure reproduction and remaining limits (do not erase failed attempts): PENDING

## Limitations and explicit Owner decision fields

| Decision | Current status | Owner evidence / date |
|---|---|---|
| Accept D02 LOW deferred bound and future limit-message work | deferred/nonblocking in source review; record Owner acknowledgement | PENDING |
| Accept D03 LOW nonblocking deferral | PROPOSED; no agent acceptance | PENDING |
| Accept actual Brave fallback if observed | NOT DECIDED; record observed behavior first | PENDING |
| Accept all native results and remaining accessibility limits | PENDING; no blanket PASS | PENDING |
| Final P1a task acceptance | PENDING; no receipt created | PENDING |

D03: leaving a hover-revealed list may invalidate automatic preview and end selection.
It fails closed and is outside approved fixture coverage. No wrong group is locked or
confirmed. Record future improvement, not a source change in S7.

## Stop / publication boundary

Server intentionally remains running for Owner; later stop only the owned process through
`npm run fixtures:stop`. If npm is absent from shell PATH, use installed npm.cmd explicitly,
with Node directory added only to that command's process PATH; no install/global changes.
Do not stop unrelated services. Port conflict requires inspection, not a process kill.

Owner returns completed per-browser observations and D03 decision. Source review is PASS,
but native acceptance remains pending. Publishing requires a separate explicit authorization,
scoped identity and verified main protection; S7 authorizes no remote update, new PR or merge.
No TKS-IMP-002 before its gates. Preserve migration backups and both original DoomParfum roots.
