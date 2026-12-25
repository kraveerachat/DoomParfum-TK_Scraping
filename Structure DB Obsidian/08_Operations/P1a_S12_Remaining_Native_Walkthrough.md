---
id: TKS-IMP-001-S12-NATIVE-CLOSURE
project: DoomParfum-TK_Scraping
type: owner-walkthrough
status: acceptance-pending
classification: PUBLIC_SAFE
updated: 2026-11-27
---
# P1a native closure — missing evidence only

No new native test is executed in S12.001.09 remains PARTIAL. Completed source and architecture
reviews are not repeated. This reorganizes the17 C work items from
[[P1a_S10_Acceptance_Closure_Checklist]]; C/N labels are existing checklist labels, not new
verification cases. Original N01–N20 results and D02/D03 Owner acceptance remain unchanged.

## Use existing observations before doing any action

Both required browsers: Brave/TKS-Brave-Test and Chrome/TKS-Chrome-Test. Owner performs
manual actions; no repeated Computer Use profile-identification attempts. Confirm actual
profile/build details once. Do not reinstall a correct extension or repeat toolbar/Start
success as a separate test. First provide specific already-performed results for each missing
assertion below; genuine written Owner observations are evidence with that provenance.
Run only assertions still unknown. Aggregate “all functional tests passed” does not identify
advanced cases, exact membership, lock/confirm or keyboard paths. Current unknowns are PENDING,
not failures. In S12 the Owner explicitly confirmed no additional native results since S9
and instructed reuse of prior observations, retention of PENDING/NOT RUN and no duplicate testing.

Production folder: apps/extension/dist, reviewed runtime1496b73; seven output hashes verified
without rebuilding. Fixture base: http://127.0.0.1:4173. If unavailable when ready, from repository
root run npm run fixtures:start; use only the nine named fixture paths and the two synthetic
denial controls below. Server start/reachability is not newly tested in S12. No external site.

Evidence per browser: C/N ID, About version, test-profile label, extension ID/version/build
reference, local UTC+07 time, exact action, actual count/IDs/state/message and PASS/FAIL/PENDING/
NOT RUN. Return existing observations first. Capture genuine fixture-only screenshots showing
representative exact group and locked/confirmed UI in each browser; written reports establish
only their specific subcases and do not fabricate required screenshots. Redact unrelated tabs,
bookmarks/account/profile details. Historical Chrome158.0.8127.38/Brave158.1.100.59 are not
fresh About attestations. Do not require duplicate images for an already adequate capture.

Fallback is conditional: record native panel evidence and an explicit applicability decision;
do not force a fallback by changing code. A mandatory unexecuted check remains pending unless
the approved acceptance process records a justified applicability/scope decision.

## A — environment and panel, once per browser

### C01 — metadata

- Browsers: both named test profiles, independently.
- Existing observation: Owner reports installed in both designated test profiles; exact About/profile/ID/build evidence missing. Historical file versions are not About attestations.
- Exact remaining action: In each chosen profile record About version. In extension manager read installed ID/version, loaded dist folder, errors and permissions; do not reinstall if already correct. Compare the existing seven build hashes with the reviewed manifest record.
- Expected: Correct production0.1.0, approved build, activeTab/scripting/sidePanel/storage only; errors explicitly recorded; profile identity clear.
- Evidence: About and extension-card observation/screenshots, profile label, build reference; no private profile paths.
- Traceability: R01.01,R13.02,R16.02/03; EXT-01/02,SEC-01; N01.
- S12 result: Brave PENDING; Chrome PENDING. Accept specific existing evidence before rerunning.

### C02 — panel/fallback

- Browsers: both named test profiles, independently.
- Existing observation: Brave native panel opening confirmed by Owner. Chrome per-case panel type and conditional fallback applicability not itemized.
- Exact remaining action: Use the actual extension icon on catalogue. Attest native Side Panel versus popup from actual observations; test fallback only if encountered/needed. Preserve already-confirmed activation success.
- Expected: Workbench belongs to the active approved tab. Native Side Panel works, or actual supported fallback is documented and Owner explicitly accepts it.
- Evidence: Browser/version, panel type, source URL and action. If fallback never needed, explicit conditional inapplicability decision with native-panel evidence; never force it by changing code.
- Traceability: R01.01,R16.02; EXT-01/02; N03.
- S12 result: Brave PENDING; Chrome PENDING. Accept specific existing evidence before rerunning.

## B — catalogue, table and singleton

### C04 — catalogue Lock/Confirm

- Browsers: both named test profiles, independently.
- Existing observation: Brave preview20/High/section > article, outlines/sidebar exclusion and outer-container0 confirmed. Lock/Confirm/IDs and Chrome exact count not itemized.
- Exact remaining action: On catalogue reuse known preview if current; otherwise activate/Start. Click within one selected card to lock, move outside the group, then Confirm. Check scope/IDs and sidebar exclusion; cancel. Brave's already-confirmed preview20 need not be repeated separately.
- Expected: Locked20 remains20 while pointer moves; scope section > article, p01–p20 only; explicit Selection confirmed, then cleanup.
- Evidence: Written count/scope/ID review and locked/confirmed message; fixture-only screenshot(s) where available.
- Traceability: R02.02/03/04; EXT-05/06/08,ALG-01; N05 and catalogue part of N09.
- S12 result: Brave PENDING; Chrome PENDING. Accept specific existing evidence before rerunning.

### C05 — table

- Browsers: both named test profiles, independently.
- Existing observation: Aggregate performed functional PASS only; exact4 body rows and input paths not itemized.
- Exact remaining action: Open /fixtures/table, authorize/Start, point at a body row, lock/Confirm. Separately Tab-focus a body row and Enter-lock if not already tested.
- Expected: Exactly4 body rows row-a–row-d under tbody; heading/footer excluded; reviewed group confirmed by each tested input path.
- Evidence: Expected/actual count/IDs/scope, click versus keyboard path and confirmation.
- Traceability: R02.02/03/04; ALG-03,EXT-06/12; N06.
- S12 result: Brave PENDING; Chrome PENDING. Accept specific existing evidence before rerunning.

### C08 — Manual

- Browsers: both named test profiles, independently.
- Existing observation: Singleton Manual/Confirm sequence not individually evidenced.
- Exact remaining action: On /fixtures/single authorize/Start, click or Enter-lock the single article, then Manual singleton and Confirm.
- Expected: No false repeating group; count1, only-record, manual confidence and explicit confirmation.
- Evidence: No-group to lock/Manual/Confirm sequence and ID.
- Traceability: R02.03; ALG-02,EXT-06; N10.
- S12 result: Brave PENDING; Chrome PENDING. Accept specific existing evidence before rerunning.

## C — one nested-fixture session

### C06 — nested/D01

- Browsers: both named test profiles, independently.
- Existing observation: Aggregate performed functional PASS only; Parent20/Child3 and real travel paths not itemized.
- Exact remaining action: On /fixtures/nested move physically from article edge, heading and page-left edge to an inner LI on separate fresh runs. Choose Child, move within/sibling LI, then Parent/Child/Parent.
- Expected: Child3 is available after every real travel path; explicit Child3 retains scope; Parent20/Child3 transitions remain available.
- Evidence: Origin/action sequence and observed3/20/scope for each run; no jump-only hover substitute.
- Traceability: R02.03; EXT-06,ALG-04,D01; N07/N08.
- S12 result: Brave PENDING; Chrome PENDING. Accept specific existing evidence before rerunning.

### C07 — click/Enter/alternatives

- Browsers: both named test profiles, independently.
- Existing observation: Click/Enter/Parent alternatives and outside-scope negative not individually evidenced.
- Exact remaining action: Fresh nested runs: choose Child3, click inside it, Confirm; repeat Enter from the focused item. Deliberately select Parent20 and lock/Confirm. Test Parent/Child alternatives after lock. Move outside an explicit retained child scope and try Enter.
- Expected: Click and Enter preserve the reviewed3, explicit Parent locks20; valid alternatives remain reachable; outside target cannot silently lock a different scope.
- Evidence: Per-path count/scope/state and actual confirmation; outside-scope result recorded.
- Traceability: R02.03/04/05; EXT-06/09,ALG-04; N09.
- S12 result: Brave PENDING; Chrome PENDING. Accept specific existing evidence before rerunning.

### C09 — filters/Undo

- Browsers: both named test profiles, independently.
- Existing observation: Filter/Undo counts, retained exclusion and changed-target history not individually evidenced.
- Exact remaining action: On nested Child3 expand include/exclude; exclude note-a to2, include to3. Repeat exclusion and travel to sibling LI. Exercise Undo before/after explicit scope transitions and a changed-target refresh.
- Expected: Counts/IDs correct; valid exclusion retained; incompatible positional history is not restored after refresh; deliberate valid Undo does not change document or restore stale IDs.
- Evidence: Exact action/count/ID sequence, including no-op/cleared-history message where applicable.
- Traceability: R02.04/05; EXT-06/08,ALG-05; N11.
- S12 result: Brave PENDING; Chrome PENDING. Accept specific existing evidence before rerunning.

## D — links, geometry, mutation and keyboard

### C10 — links/cancel/cleanup

- Browsers: both named test profiles, independently.
- Existing observation: Selection-time links, restored navigation, cleanup/geometry and focus subcases not individually evidenced.
- Exact remaining action: During active selection click a card title; separately Ctrl/middle-click on fresh runs. Cancel/Esc, then click the same link normally; repeat start/cancel. Scroll/resize while active.
- Expected: No selection-time navigation/new tab; normal navigation restored after cancel; no stale/duplicate overlays/listeners or layout shift, outlines track geometry.
- Evidence: URLs/tab counts and cancel/geometry observations, plus keyboard focus target after cancel.
- Traceability: R02.01/04/05; EXT-04/07/08/12; N12/N13/N18.
- S12 result: Brave PENDING; Chrome PENDING. Accept specific existing evidence before rerunning.

### C11 — DOM invalidation

- Browsers: both named test profiles, independently.
- Existing observation: Mutation and old Confirm rejection not individually evidenced.
- Exact remaining action: On /fixtures/mutation lock a group, then Replace first card; attempt old Confirm and reselect deliberately.
- Expected: Relevant replacement invalidates old selection and removes stale overlay; no stale success; reselection is explicit.
- Evidence: Before/after state/message, old Confirm rejection and recovery.
- Traceability: R02.05; EXT-09,ALG-05; N14.
- S12 result: Brave PENDING; Chrome PENDING. Accept specific existing evidence before rerunning.

### C16 — keyboard/focus

- Browsers: both named test profiles, independently.
- Existing observation: Keyboard/focus details not individually recorded; D02 accepted, other EXT-12 duties remain.
- Exact remaining action: Record Tab/Shift+Tab, Enter lock, Alt+Up/Down scope choice and Esc; compare focus target before/after cancel; inspect reachable controls/labels.
- Expected: Usable focus order, visible focus, intended group frozen and cancellation restores usable focus without a trap. D02 bound stays explicit.
- Evidence: Actual keys, focused targets, counts and labels; not inferred from mouse success.
- Traceability: R02.04; EXT-12; keyboard portion N20.
- S12 result: Brave PENDING; Chrome PENDING. Accept specific existing evidence before rerunning.

## E — authorization, isolation, navigation and denial

### C03 — real authorization

- Browsers: both named test profiles, independently.
- Existing observation: Toolbar+Start success confirmed in both; revocation/unactivated-tab negative not individually recorded.
- Exact remaining action: On catalogue use direct icon/Start. Open a second unactivated fixture tab; attempt selection without granting it. Navigate the granted tab to about:blank, return and try old selection, then activate toolbar afresh.
- Expected: No inherited selection in the unactivated tab; old document cannot act after navigation; new toolbar action restores authorized inspection. No persistent host grant added.
- Evidence: Exact tab/action sequence and before/after messages/overlays, denial and successful fresh activation.
- Traceability: R13.01/02,R02.05; EXT-09/11,SEC-01/18; N04.
- S12 result: Brave PENDING; Chrome PENDING. Accept specific existing evidence before rerunning.

### C12 — tabs/windows

- Browsers: both named test profiles, independently.
- Existing observation: Owner expressly did not individually record multiple-window isolation.
- Exact remaining action: In one test profile use two fixture tabs plus a second window. Authorize one at a time, switch tab/window and return; attempt old controls.
- Expected: No stale/cross-tab/window selection or injection; controls remain bound to their real document/window.
- Evidence: Profile/window/tab sequence, source URL and actual old/new control results.
- Traceability: R01.04,R13.02,R02.05; EXT-09,SEC-01/16; N15.
- S12 result: Brave PENDING; Chrome PENDING. Accept specific existing evidence before rerunning.

### C13 — navigation

- Browsers: both named test profiles, independently.
- Existing observation: Reload/full/same-document navigation results not individually evidenced.
- Exact remaining action: On /fixtures/navigation use Reload document and Open catalogue on separate runs. For same-document change, Owner may run only history.pushState({}, "", "/fixtures/alternate") in that owned page's DevTools.
- Expected: Old authorization/selection becomes unusable; full/same-document transitions require safe fresh activation/reselection; no stale confirmation.
- Evidence: Exact URL/action and observed revocation/reset for both paths. Never call extension internals.
- Traceability: R02.05,R01.04; EXT-09; N16.
- S12 result: Brave PENDING; Chrome PENDING. Accept specific existing evidence before rerunning.

### C15 — source denial

- Browsers: both named test profiles, independently.
- Existing observation: Native local denial not itemized; synthetic source-policy negative controls are separate existing evidence.
- Exact remaining action: Open http://127.0.0.1:4173/not-authorized and about:blank. Use toolbar/Start and record the extension result. Do not visit Fragrantica or another external target.
- Expected: Denied before selection/injection; no overlay or stale success. Server404 alone is not the extension outcome.
- Evidence: Actual extension denial message and no-overlay observation for both targets.
- Traceability: R13.01/02; EXT-11,SEC-18; N19.
- S12 result: Brave PENDING; Chrome PENDING. Accept specific existing evidence before rerunning.

## F — panel and worker recovery

### C14 — panel/worker

- Browsers: both named test profiles, independently.
- Existing observation: Owner expressly did not individually record worker recovery.
- Exact remaining action: Close/reopen panel. Owner may stop only this test extension's worker through its DevTools, then reopen via toolbar.
- Expected: Safe recovery; no invisible retained selection; old lease revoked and fresh gesture restores correct source.
- Evidence: Exact worker/panel action, reset/recovery messages and source identity. No unrelated process termination.
- Traceability: R01.04; EXT-10; N17.
- S12 result: Brave PENDING; Chrome PENDING. Accept specific existing evidence before rerunning.

## G — assistive and visual checks

### C17 — assistive/visual

- Browsers: both named test profiles, independently.
- Existing observation: Owner expressly did not individually record screen reader, zoom or contrast; D03 accepted, no accessibility waiver.
- Exact remaining action: With existing screen reader record product/version and actual status/control announcements. Test80/100/125% zoom and panel280–480px, available light/dark appearance and contrast. Owner performs any required system/appearance setup.
- Expected: Readable/reachable controls and meaningful announcements; no clipping/lost focus; actual contrast observations/measurements identified honestly.
- Evidence: Reader/version/announcements, zoom/width/theme and contrast method/results. If unavailable, NOT RUN with reason; no blanket accessibility PASS.
- Traceability: R02.04,R16.02; EXT-12; remaining N20.
- S12 result: Brave PENDING; Chrome PENDING. Accept specific existing evidence before rerunning.

## Return format and acceptance rule

    Browser/profile + About version:
    C/N IDs and build reference:
    Action/input path and actual state/count/IDs/message:
    Result (PASS/FAIL/PENDING/NOT RUN):
    Written observation date / screenshot reference:
    Untested assertion or failure/recovery:

Brave initial authorization Error and recovery are already Owner-confirmed. Observing whether
Idle appears after toolbar but before Start is OPTIONAL diagnosis, not a mandatory new closure
test. Proposed state-UX improvement remains002.12 after amendment/implementation gates.
Do not reset confirmed N02 or Brave preview results. D02/D03 remain accepted LOW deferrals.
Only actual new evidence may promote cells; no blanket native PASS, acceptance receipt or002
start from this walkthrough. Full closure still requires Owner acceptance and merge gates.
