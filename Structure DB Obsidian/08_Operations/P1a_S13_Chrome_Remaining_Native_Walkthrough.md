---
id: TKS-IMP-001-S13-CHROME-WALKTHROUGH
project: DoomParfum-TK_Scraping
type: owner-walkthrough
status: remaining-evidence-pending
classification: PUBLIC_SAFE
updated: 2026-11-28
---

## S15 effective-scope reconciliation
Owner merged PR #3 at `cde0623efd2288d768bd3c2c68841b22a8303705`. Chrome Windows is the sole mandatory target;
Brave/EXT-02 is OUT OF SCOPE, not a new PASS. Prior proposal-era or dual-browser wording below
is historical and imposes no current Brave test obligation. Existing evidence is preserved;
unverified Chrome assertions remain pending, unavailable execution NOT RUN. Use [[P1a_S15_Chrome_Owner_Walkthrough_TH]]
and the effective S15 ledger in [[P1a_S7_Owner_Native_Verification]]. No runtime/build change,
new source approval or full native acceptance follows from the amendment merge.


# Chrome — only the remaining checks

Use Google Chrome on Windows in the Owner-designated test profile. Do not use Brave or
unrelated profiles. Chrome-only final acceptance is proposed until the separate Class C
amendment is approved/merged; the task cannot yet be accepted under that reduced scope.
These are practical instructions, not results. Every unresolved assertion below is PENDING.
Existing specific written observations can satisfy it; do not rerun something already evidenced.

Do not repeat the four successful mouse workflows: catalogue20, table4, heading Manual1 and
Amber Kite Child3, all locked/confirmed. The steps below use them only as setup where needed
to test a different unresolved assertion. If a current selection exists, keep it for the
relevant check. If its tab/context has gone away, restore just the setup needed for that check.
Do not turn that setup into another full native campaign or count it as a new basic-workflow test.

## 1. Identify the installation once

**Pages:** chrome://settings/help, chrome://extensions, then
http://127.0.0.1:4173/fixtures/catalogue.

**Do:** In Chrome's profile menu, identify your chosen nonpersonal test-profile label and
attest whether this is the profile used in the screenshots. Do not publish account names or
private profile paths. On chrome://extensions find Tk-Web-Scraper Fixture Workbench, click
**Details**, and record installed ID,0.1.0 version, enabled status, permissions/site-access
information and any Errors entry. Record the loaded folder if displayed; otherwise use your
actual installation record to attest apps/extension/dist. Do not guess or reinstall a correct
extension. Relate that folder to the reviewed seven-build-hash record; local dist hashes alone
do not prove which directory this Chrome profile loaded.

About158.0.8127.89/official64-bit, Developer Mode, enabled0.1.0, worker entry and operational
native Side Panel are already Owner-reported screenshot observations. Transfer those existing
images instead of recapturing solely for this checklist. Confirm only missing profile/ID/
folder/complete-permission/build bindings. If the actual current version changed, record both
the old capture version and the version used for the new check, without replacing history.

**Pass:** actual profile/build/permissions are documented and consistent with minimal reviewed
permissions activeTab, scripting, sidePanel, storage. **Fail:** wrong build or unexpected
permissions; record the facts without changing settings/code. Unknown fields stay PENDING.
No mouse position/key is needed for metadata. Evidence: written installation/profile attestation
and sanitized existing About/extension images, with missing details explicitly identified.

**Panel applicability:** At the catalogue URL, note whether the already demonstrated UI is
Chrome's native Side Panel. No repeat opening test needed. Record that fallback was not needed
in the supported native environment, subject to final acceptance applicability review. Do not
force a popup/fallback by changing code or Chrome security settings.

## 2. Finish identities and keyboard paths, without redoing mouse successes

**Catalogue identity:** http://127.0.0.1:4173/fixtures/catalogue. With the existing20 selection,
open **Reproducible include / exclude**. Open the **Stable record ID** list without pressing
Exclude. Read/record p01 through p20 and no aside-a/b/c. Mouse goes only to that dropdown;
no new lock/confirmation is required. **Pass:** exact list matches; **fail:** missing/extra/
sidebar IDs. Evidence: actual ID list observation/capture, not Count20 alone.
For the still-unverified locked-scope travel assertion, move the pointer from that existing
locked group into the empty page margin without clicking. Expect count20 and section > article
unchanged. A scope/count change is FAIL. Record this observation without relocking the group.

**Table keyboard and IDs:** http://127.0.0.1:4173/fixtures/table. First inspect an existing
selection's Stable record ID list for row-a,row-b,row-c,row-d. For the untested keyboard path,
click the extension toolbar icon if authorization is needed, press **Start Selection**, then
return focus to the fixture document with **F6** (or click only the empty page margin, not
a heading/card/link) and use **Tab** until
the first body row is visibly focused. Press **Enter** to lock; press **Confirm Selection**
in the panel. Do not substitute a row mouse click. **Pass:**4, tbody > tr, exact row IDs,
locked/confirmed; header/footer absent. **Fail:** wrong group, keyboard cannot lock, or a
different row set. Evidence: keys/focused target, actual count/scope/IDs/message. Mouse Table4
Lock/Confirm is already PASS; this adds only keyboard/identity evidence.

**Singleton article identity plus keyboard:** http://127.0.0.1:4173/fixtures/single. Use
**Start Selection** and real **Tab** travel in the page until the outer article containing
“One fictional record” is focused; press **Enter**, then **Manual singleton** and **Confirm
Selection**. Open the Stable record ID list. **Pass for this remaining assertion:**1/Manual,
scope section > article and only-record. **Fail/record mismatch:** a different element/ID is
selected or Enter fails. If scope is article > h2 and the list has No stable IDs, that is the
already successful heading workflow, not evidence for the outer article ID. Record the actual
target and leave the article assertion unproven; do not label the heading workflow defective.
Evidence: focus/keys, scope and dropdown identity. No repeat heading mouse workflow needed.

## 3. Nested travel, parent scope and filters in one session

**URL:** http://127.0.0.1:4173/fixtures/nested. Use Amber Kite, the first catalogue card.
Its successful Child3 mouse confirmation is already PASS. Use **Reselect** or fresh
**Start Selection** only when necessary for the unresolved paths below.

**Physical travel and scope:** On three fresh previews, move the pointer slowly and continuously
(a) from the first card's outer edge,(b) from its Amber Kite heading,(c) from the page-left
margin, into its “Imaginary leaf” list item. Do not teleport directly to the final point.
Press **↓ Child candidate** when needed; expect3,ul > li. Move inside/sibling list items;
Child scope should stay3. Press **↑ Parent candidate**, then **↓ Child candidate**, then
**↑ Parent candidate**: expect20,3,20. Deliberately lock the Parent20 by clicking inside a
reviewed card and press Confirm Selection. This is an unverified parent path, not a repeat
of Child3 mouse success. **Pass:** all physical approaches retain available correct3/20
choices and explicit scopes; **fail:** losing Child, accidental broadening or wrong lock.
Evidence: start position, each button, actual count/scope and lock message for each path.

**Enter and outside-scope negative:** On an unconfirmed Child3 preview, use **F6** to return
focus from panel buttons to the fixture document without clicking a record. Keep page focus and
point inside its LI, press **Enter**, then Confirm Selection. Expect locked/confirmed3.
For a separate unconfirmed retained Child3 preview, move from that list onto Amber Kite's
heading outside the chosen UL and press **Enter**. **Pass:** no silently different group
locks/confirms; selection remains safe/selecting with Confirm unavailable until a valid target
is locked. **Fail:** outside target silently locks another scope. Evidence: mouse position,
key, before/after count/scope/state/Confirm availability. Do not infer this from mouse success.

**IDs and Include/Exclude/Undo:** On Child3 open Reproducible include / exclude. Record exact
note-a,note-b,note-c. Choose **note-a**, click **Exclude**: expect2 with note-b/note-c. Move
physically within/sibling LI; expect retained2. Click **Include again**: expect3. Click
**Undo change**: expect2; click Undo change again: expect3. **Pass:** exact members/counts
and intentional Undo, without changed document or stale confirmation. **Fail:** wrong record,
scope jump or old approval restored. Evidence: chosen ID and actual counts/state at each step.

**Changed-target history:** Exclude note-a again, choose Parent candidate20, then move slowly
into another perfume card's child list. Click Undo change before deliberately choosing Child
again. The reviewed parent should remain20 without old exclusions; choosing Child afterwards
should show the new card's3, not inherit Amber Kite's exclusion. **Pass:** old history does not
change the new record/group or revive confirmation. **Fail:** old selection/exclusion is applied
to the new context. Evidence: card names, buttons, scope/count/IDs before/after.

## 4. Links, Escape, geometry, focus and mutation

**Links/cleanup URL:** http://127.0.0.1:4173/fixtures/catalogue. During active selection put
the pointer on the Amber Kite title link. Try normal click, then **Ctrl+click** and middle-click
on separate fresh selections as needed. **Pass:** these selection-time actions do not navigate
or open a new tab. Then use **Cancel Selection** and, on another active selection, **Esc**;
expect all picker outlines removed. Click the same title normally after cancel: expect ordinary
navigation to http://127.0.0.1:4173/fixtures/single. **Fail:** selection-time navigation,
remaining overlays after cancel or blocked normal navigation afterwards. Evidence: URL/tab
counts and actual cancellation/recovery observations. Do not count a successful selection alone.

While active, scroll the page and resize the Chrome window/Side Panel; outlines should track
the intended geometry with no page layout shift. Repeat start/cancel only enough to check no
duplicate overlays. Use **Tab/Shift+Tab**, visible controls, **Alt+Up/Alt+Down** for scope and
**Esc**; record focus before/after cancellation. Expect reachable controls, meaningful labels,
visible focus/no trap and usable restored focus (panel Cancel focuses Start). Wrong geometry,
stale boxes or trapped/lost focus is FAIL. Evidence: exact keys/targets and actual observations.
D02's accepted>1200-focusable bound remains; it does not waive ordinary keyboard usability.

**Mutation URL:** http://127.0.0.1:4173/fixtures/mutation. Start Selection, lock a group without
confirming, then click the fixture button **Replace first card** above the catalogue. Attempt
the old Confirm if still enabled. **Pass:** invalidated selection/stale overlay removed, old
Confirm disabled/rejected and no stale success; deliberately reselect for safe recovery.
Expected notice includes DOM changed/selection invalidated rather than a successful old Confirm.
**Fail:** old group can still confirm. Evidence: before/after state/message and recovery action.

## 5. Authorization, tabs/windows and document changes

**Authorization URL:** http://127.0.0.1:4173/fixtures/catalogue. Use an existing authorized
fixture tab. Open another catalogue tab without its toolbar activation; attempt Start there.
On the granted tab navigate to **about:blank**, return to the fixture and try the old controls
before a fresh toolbar click. **Pass:** no inherited/old selection or confirmation; fresh toolbar
activation restores legitimate selection. Error/authorization-required labels alone are not
a failure. **Fail:** unactivated or changed document can use the old grant/selection. Evidence:
tab sequence, current URL and actual denial/recovery message/overlay, not just “Start works”.

**Isolation URLs:** catalogue above and http://127.0.0.1:4173/fixtures/table. Use two tabs
and **Ctrl+N** for a second window in the same identified test profile. Authorize only the
intended tab/window at each step, switch between them and try old Confirm/Parent controls.
**Pass:** correct source/context only, no20 from catalogue acting on the table or stale/cross-
window confirmation. **Fail:** controls act on a different tab/window/document. Evidence:
window/tab labels, URL, actual count/scope and rejection/reset. No unrelated profiles.

**Navigation URL:** http://127.0.0.1:4173/fixtures/navigation. In separate active sessions
press **Reload document**. For full navigation while still active, press **Ctrl+L**, type
http://127.0.0.1:4173/fixtures/catalogue and press **Enter** without cancelling first.
The fixture's **Open catalogue** link can separately be used after cancellation for normal
navigation. Observe old authorization/selection becoming unusable and fresh activation
required. To check the still-unverified same-document change, Owner may open Chrome Console
with **Ctrl+Shift+J** on that owned fixture and run only:

```javascript
history.pushState({}, "", "/fixtures/alternate")
```

This changes only the fixture URL; do not call extension internals. **Pass:** old context cannot
confirm across reload/full/same-document transitions; no stale success. **Fail:** old controls
remain authoritative for the new URL/document. Evidence: exact action/URL and denial/reset.

## 6. Panel/worker recovery and denied sources

**Recovery URL:** http://127.0.0.1:4173/fixtures/catalogue. Close the Side Panel with its
**X**, then reopen through Tk-Web-Scraper's toolbar icon. Expect safe reset/recovery and no
invisible old selection. For worker restart, Owner can use chrome://serviceworker-internals
if available, find only this extension by the ID recorded in step1 and click its **Stop**
control; reopen via toolbar. Do not stop another worker or kill Chrome/other processes.
If Chrome provides no such control, mark this subcase NOT RUN with that reason rather than
improvising internal commands. **Pass:** no revived old lease/selection and legitimate fresh
activation recovers. **Fail:** stale authority or unrecoverable picker. Evidence: exact panel/
worker control, target extension ID and messages. Worker entry visible is not restart evidence.

**Denial URLs:** http://127.0.0.1:4173/not-authorized and about:blank. In each use the extension
toolbar icon and attempt Start Selection where available. **Pass:** no picker overlay or
inspection/confirmation; actual extension authorization/restricted-page denial. **Fail:**
selection works on the unapproved target or an old selection confirms. Evidence: both URLs,
actual extension messages/no-overlay observation. A server404 alone proves nothing about the
extension. Do not visit Fragrantica or any external site for this test.

## 7. Assistive, zoom and contrast evidence

**URL:** http://127.0.0.1:4173/fixtures/catalogue. Use the already available screen reader
(Owner may toggle Windows Narrator with **Ctrl+Win+Enter** if appropriate). Tab through Start,
scope controls, ID list and Confirm; observe actual labels/status announcements during a needed
selection/cancel. Record reader/version, keys and spoken text. Do not infer announcements from
visible text. Missing reader evidence stays NOT RUN/PENDING, not PASS; no new installation.

Use **Ctrl+0** for100%, then **Ctrl+-** twice for80%; reset100%, then **Ctrl++** twice for125%
where Chrome's visible zoom readout confirms those values. Drag the Side Panel separator to
narrow/wide views, including the280–480 CSS-px range where measurable. Use available light/dark
appearance via Owner setup; do not change global settings automatically. **Pass:** reachable,
readable controls, visible focus and no clipping/lost information at the recorded values.
**Fail:** inaccessible controls, clipped essential content or lost focus. Evidence: actual zoom,
width/method, appearance and sanitized captures; do not claim exact width without measuring.

For contrast record the actual assessment method/readout and affected text/focus/control pairs.
A visual “looks readable” observation does not establish a numerical contrast pass. If no
measurement is available, retain that assertion PENDING with the actual usability observation.
D03's accepted hover-list behavior and D02 remain preserved; neither waives this evidence.

## Return results in plain language

Record Chrome version/profile/build reference, the section/action above, actual count/scope/
IDs/message/keys, PASS/FAIL/PENDING/NOT RUN, and written observation or existing screenshot
reference. Transfer the already supplied sanitized images; do not recreate successful flows
just because their original files are not locally accessible. See
[[P1a_S13_Browser_Scope_and_Evidence_Reconciliation]] for provenance/artifact needs.

Traceability only: sections1–7 cover existing C01–17/N01–20 and R01.01/04,R02.01–05,
R13.01/02,R16.02/03; EXT-01/04–12,ALG-01–05,SEC-01/16/18. These labels are not new cases.
EXT-02/Brave obligations are proposed OUT OF SCOPE only after effective Class C merge.
No new native result is asserted by writing this guide. No final receipt or IMP-002 start.
