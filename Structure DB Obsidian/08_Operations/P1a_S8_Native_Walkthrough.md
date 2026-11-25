---
id: TKS-IMP-001-S8-NATIVE-WALKTHROUGH
project: DoomParfum-TK_Scraping
type: native-verification-runbook
status: acceptance-pending
updated: 2026-11-26
---
# S8 native verification — practical Owner walkthrough

This is an execution guide, not evidence that its steps passed. Record results in
[[P1a_S7_Owner_Native_Verification]], separately for Brave and Chrome. Use the unchanged
production build at reviewed source `1496b73cf063806c4d728bac1fa696f9feb46c53`.
S8 verified all seven existing dist hashes without rebuilding. Only owned synthetic fixtures
at `http://127.0.0.1:4173` are authorized. Repeat every applicable group in both browsers.

## 1. Prepare the chosen test profile — N01–N04

1. Open a separate normal, unsigned-in test profile. Avoid unrelated extensions and private
   tabs. Record the nonpersonal profile label and browser About version. S8 binary file
   versions are Chrome 158.0.8127.38 and Brave 158.1.100.59; these are not About-page evidence.
2. Owner opens `chrome://extensions` or `brave://extensions`, enables Developer mode if
   necessary, then loads `<repository-root>\apps\extension\dist` with **Load unpacked**.
   These setup/security steps remain with the Owner. Any assisted extension installation
   requires fresh action-time confirmation under the Computer Use skill. No profile/security
   setting changes or warning bypasses by the agent. Do not install from src or a test copy.
3. Record extension ID, version 0.1.0, Errors badge and permissions. Production manifest has
   only activeTab, scripting, sidePanel and storage; no persistent fixture host grants.
4. Open `http://127.0.0.1:4173/fixtures/catalogue`. Click the actual Tk-Web-Scraper toolbar
   icon directly. Opening a generic browser side panel alone does not grant activeTab.
   Expect the workbench to identify this source and allow **Start Selection**.
5. Record native Side Panel opening. If a fallback popup opens, record the actual popup,
   exact browser/version and behavior. Do not force fallback by changing source or permissions.
   A conditional fallback path not exercised is NOT RUN, not PASS. Owner decides applicability.
6. Open a second fixture tab without clicking the icon there. It must not inherit selection
   or act on the first tab. In the activated tab, navigate to `about:blank`: prior selection
   must not act. Return to the catalogue, click its toolbar icon again and start a fresh run.
   Browser activeTab permission and the extension's own document authorization are distinct;
   record actual grant/revocation behavior rather than infer it from a count.

## 2. Catalogue, lock, confirm and normal navigation — N05, N09, N12, N13, N18

1. Click **Start Selection**. Move the physical pointer over one catalogue card, not the
   entire section. Expect count 20, High confidence and scope `section > article`, with
   catalogue outlines and no unrelated sidebar cards included. The outer container may
   show zero repeating matches; that observation alone is not a defect.
2. Click inside a selected card to lock. Expect state **locked**, count 20 and the reviewed
   scope retained. Move over a sidebar/control and back: locked scope/count must remain stable.
3. Click **Confirm Selection**. Expect the explicit **Selection confirmed** message for
   the same group. Hover detection alone does not establish either Lock or Confirm PASS.
4. Cancel or press Escape. Expect no overlay; page clicks, scroll and geometry work normally.
   Repeat start/cancel twice to check for stale outlines or duplicate listeners.
5. Start again and click a card's linked title while selection is active. It must lock or
   preserve the intended selection without navigating. On fresh runs, test middle-click
   and Ctrl-click; no unwanted tab/navigation. Genuine page form controls retain their action.
6. Cancel, then click the same title normally. It should navigate to `/fixtures/single`.
   Record the restored URL and cleanup. Reauthorize after document navigation when required.

## 3. Table and singleton — N06, N10, keyboard part of N20

1. Open `http://127.0.0.1:4173/fixtures/table`, click the toolbar icon and Start Selection.
   Point at a body row. Lock and Confirm exactly four rows, `row-a` through `row-d`, under
   `tbody`; table header and footer must be excluded. Repeat by Tab-focusing a body row and
   pressing Enter to lock. Record both paths; do not infer keyboard success from mouse use.
2. Open `http://127.0.0.1:4173/fixtures/single`, reauthorize and start. Point at or Tab-focus
   the single article. Expect no false repeating group. Click it or press Enter to lock the
   item, then choose **Manual singleton** in the panel. Expect count 1, ID `only-record`,
   manual confidence; Confirm must succeed for only that record. Manual becomes available
   after the trusted item lock. It is not an automatic repeating-group detection.

## 4. Nested scopes, D01 travel, filters and Undo — N07–N11

1. Open `http://127.0.0.1:4173/fixtures/nested`, reauthorize and start a fresh run.
2. Move naturally from an article edge through intermediate points to an inner list item.
   Outer20 must expose **Child candidate**. Choose Child: expect count 3, scope `ul > li`,
   IDs `note-a`, `note-b`, `note-c`. Repeat from the article heading and page-left edge.
3. After choosing Child, move within the same item and to a sibling LI. Expect reviewed
   Child3 to remain. Use Parent, Child, Parent deliberately: expect 20, 3, 20.
4. Fresh run: choose Child3, click within it and Confirm. Repeat with trusted Enter while
   the item is focused. Both paths must lock/confirm 3. Deliberate Parent must lock/confirm 20.
5. With an explicit Child choice, move to a heading outside that child scope. The valid
   reviewed scope must not silently change. Outside Enter/click cannot lock another scope;
   return inside it, choose Parent/Child deliberately or use Reselect.
6. Lock Parent20 after pointer travel. Use Child, Parent, Child while locked: 3, 20, 3.
   Confirm the final reviewed Child3. Alternatives must remain reachable when valid.
7. Open **Reproducible include / exclude**. On Child3, choose `note-a` in **Stable record ID**
   and click **Exclude**: count 2. Choose the excluded ID and **Include again**: count 3.
   Repeat Exclude and move to a sibling LI while selecting: valid exclusion must remain.
8. On fresh runs test **Undo change** before and after actual scope changes. A changed-target
   discovery refresh intentionally clears positional history; Undo must not restore a stale
   candidate index or exclusions from a different scope. Same-target motion preserves history.
   Record actual count/scope/IDs at every step. Do not assume Undo is globally persistent.
9. A visible stale/reset rejection is safe behavior. Record any unexpected wrong group,
   successful stale confirmation or scope loss as FAIL with exact reproduction; do not edit
   runtime. Report a demonstrated mandatory defect for scoped remediation.

Computer Use's documented sky API has no standalone pointer-move/hover operation. The Owner
must perform realistic physical hover/travel if needed. A click or drag is not a substitute
for a hover-only D01 trace. The agent may observe the resulting state and assist permitted
controls in the selected test window when the source URL is reliably identifiable.

## 5. Mutation, documents, tabs and windows — N04, N14–N16, N18

1. On `/fixtures/mutation`, authorize, start and lock the catalogue group. Click **Replace
   first card**. Expect explicit invalidation/reset, no stale confirmation success and no
   stale overlay. Reselect deliberately to recover.
2. On `/fixtures/navigation`, authorize/start, then use **Reload document** and **Open
   catalogue** on separate runs. Old selection must reset; repeat actual browser Reload.
3. For same-document URL navigation, the Owner may open page DevTools on this owned fixture
   and run only `history.pushState({}, "", "/fixtures/alternate")`. Close DevTools and record
   URL, picker state and stale-action rejection. This changes only the synthetic page URL.
   Never call extension internals or inject synthetic permission/toolbar events.
4. Use two fixture tabs and a second window in the same chosen test profile. Activate one
   at a time. Switching must clean the old selection and prevent cross-document/window
   control. Reopen the old tab and verify no stale overlay/confirmation survives.

## 6. Panel/worker recovery and denied sources — N17–N19

1. Establish a selection, close/reopen the native panel via the toolbar and record whether
   it safely resets or restores valid state. Stale state must never confirm another document.
2. Owner may stop only this extension's service worker through the test-profile extension
   DevTools/worker controls, then reopen via toolbar. Record the exact action, restart and
   resulting state. Do not terminate unrelated processes or change repository/browser security.
3. Open `http://127.0.0.1:4173/not-authorized` (HTTP404 is expected), click the toolbar and
   attempt Start. Expect source denial, no DOM selection/overlay and no stale success.
   Repeat on `about:blank`. HTTP404 alone is not extension-policy evidence.

## 7. Accessibility and evidence closeout — N20 and all case records

1. Record actual Tab/Shift+Tab order, visible focus, Enter locking, Alt+Up/Down scope changes
   and Escape cancellation. Compare focus before starting and after cancellation; it should
   restore to a usable prior target without trapping keyboard input.
2. With an existing screen reader, record product/version and actual control labels/status
   announcements. Owner starts/configures any assistive system settings. No tool installation
   or OS settings change is authorized. If unavailable, mark screen reader NOT RUN with reason.
3. Check 80%, 100% and 125% browser zoom, a 280–480px panel width and available light/dark
   appearance. Record clipped controls, label readability, focus contrast and status text.
   Use existing appearance settings; Owner performs any settings changes. Visual inspection
   alone is not measured WCAG contrast. Record actual measurements if available; otherwise
   keep quantitative contrast evidence pending. Restore the test zoom after recording.
4. Per executed case record browser/About version/profile label, extension ID, source SHA,
   seven build hashes, fixture URL, exact actions, expected/actual, PASS/FAIL/PARTIAL/NOT RUN,
   local time with UTC+07 and public-safe evidence reference. Include only genuine fixture/UI
   screenshots; no unrelated tabs, profile identity, auth data or raw browsing history.
5. D02 and D03 LOW nonblocking deferrals were explicitly Owner-accepted in the S8 chat on
   2026-11-26. This does not approve native results, waive other accessibility checks or grant
   final acceptance. Required evidence and 001.09 remain pending until actually completed.

No push, PR creation/update, merge, runtime edit, production/original-project change or
backup deletion. No TKS-IMP-002. Missing evidence remains pending; no final receipt yet.
