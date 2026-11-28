## Effective S17_r2 closure — PR4 approved and integrated
Main `070897caf11adac378d9b74434bcd1e085634136` locally merged at `45b89a957d41188cb44d015e86fe9925b9392604`. Historical C rows below retain full definitions;
six non-security assertions are now DEFERRED NOT RUN/PENDING to002.08, full EXT-12 PARTIAL,
not required again for P1a acceptance. Negative keyboard/security gates are not deferred.
Current ten mandatory manual IDs and exact short actions: [[P1a_S17_Final_Safety_Walkthrough_TH]];
[[P1a_Acceptance_Carry_Forward_Ledger]] and [[P1a_S7_Owner_Native_Verification]] control applicability.
No new native PASS, no receipt; preserve all earlier genuine observations and D02/D03.
## Historical S16/S10 closure records

## Current S16_r2 closure reconciliation —2026-11-28
The C01–C17 rows below are historical action definitions, not current execution status.
Effective Chrome-only statuses are reconciled individually at the top of
[[P1a_S7_Owner_Native_Verification]]; remaining-only Owner actions are R01–R16 in
[[P1a_S16_Remaining_Owner_Walkthrough_TH]]. Seven C cases PASS, nine PARTIAL, one NOT RUN.
Source/profile metadata and genuine33 PASS assertion records do not imply full acceptance.
Brave OUT OF SCOPE, D02/D03 accepted deferrals unchanged. No receipt; no Computer Use retry.

---
id: TKS-IMP-001-S10-CLOSURE
project: DoomParfum-TK_Scraping
type: owner-acceptance-checklist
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


# S10 — one P1a native acceptance closure checklist

This consolidates the living [[P1a_S7_Owner_Native_Verification]] and S9 clarification.
It does not reset completed tests or assert new execution. Source review PASS applies to
`1496b73cf063806c4d728bac1fa696f9feb46c53`; existing production dist has seven verified hashes.
Native001.09 remains PARTIAL. No final receipt or new source remediation is justified yet.

## Confirmed observations — preserve, do not repeat merely for this checklist

- Owner reports Chrome Idle then Selecting on Start.
- Owner reports Brave's exact initial message: `Click the extension toolbar on this fixture
  to authorize its current tab.` Direct icon click and Start recover Selecting and catalogue20.
- Earlier Owner observations establish Brave panel opening, High confidence, section > article,
  repeating-card outlines, sidebar exclusion and outer-container0 consistent with the model.
- Owner reports the performed functional fixture tests passed in both browsers. The performed
  subset and individual advanced assertions were not recorded; do not infer them.
- D02 (>1200 focusable elements) and D03 (fail-closed hover-revealed-list invalidation) are
  LOW/nonblocking and explicitly Owner-accepted. They do not waive other EXT-12 obligations.
- No captured native screenshots or fresh About-page versions were supplied. Historical file
  versions Chrome158.0.8127.38 / Brave158.1.100.59 are not current About-page attestations.

For each row below, first supply an actual already-completed observation if available.
Run only the unverified part. A missing record is PENDING, not FAIL and not an instruction
to restart implementation, source review, installation or the whole test suite.

## Environment and evidence record

Repeat applicable rows independently in **Brave / TKS-Brave-Test** and **Chrome /
TKS-Chrome-Test**, the Owner-designated normal clean test profiles. Their identity must be
recorded; previous original-profile observations are not silently relabeled clean-profile runs.
Owner performs manual actions. Computer Use is not retried. No unrelated profile/security
changes, extra host permissions, extension internals or synthetic gesture leases.

Use the production `<repository-root>\apps\extension\dist`, not a test copy. Start only the
existing `npm run fixtures:start` script if needed; URL base `http://127.0.0.1:4173`. Record:

`browser/About version; nonpersonal profile label; extension ID/version/loaded folder;
reviewed source/build-hash reference; case ID; local time UTC+07; initial state; exact action;
expected; actual; PASS/FAIL/PENDING/NOT RUN; screenshot or written observation reference`.

Written Owner attestation is evidence with that provenance; a screenshot corroborates only
what it shows. Redact unrelated tabs/profile identity/bookmarks. Do not invent screenshots.
Approved001.09 also calls for fixture screenshots: obtain genuine fixture/extension-UI captures
in each browser showing representative exact groups and locked/confirmed state. Those planned
capture obligations are not silently waived by a written aggregate success report; none is
currently supplied. Existing written observations can still establish their actual subcases.
Record failed attempts and their recovery. A count alone does not establish Lock/Confirm,
revocation, cleanup or accessibility. Each browser needs its own result.

## Practical remaining cases — both required profiles for every applicable row

The C labels are checklist work items, not additions to the approved182 verification IDs.
All current result cells below are PENDING because S10 executes no native test.

| Item / browsers and profile | Exact remaining manual action | Expected result | Required evidence | Requirement / approved verification and native row | Brave | Chrome |
|---|---|---|---|---|---|---|
| C01 metadata; Brave/TKS-Brave-Test and Chrome/TKS-Chrome-Test | In each chosen profile record About version. In extension manager read installed ID/version, loaded dist folder, errors and permissions; do not reinstall if already correct. Compare the existing seven build hashes with the reviewed manifest record. | Correct production0.1.0, approved build, activeTab/scripting/sidePanel/storage only; errors explicitly recorded; profile identity clear. | About and extension-card observation/screenshots, profile label, build reference; no private profile paths. | R01.01,R13.02,R16.02/03; EXT-01/02,SEC-01; N01 | PENDING | PENDING |
| C02 panel/fallback; both named profiles | Use the actual extension icon on catalogue. Attest native Side Panel versus popup from actual observations; test fallback only if encountered/needed. Preserve already-confirmed activation success. | Workbench belongs to the active approved tab. Native Side Panel works, or actual supported fallback is documented and Owner explicitly accepts it. | Browser/version, panel type, source URL and action. If fallback never needed, explicit conditional inapplicability decision with native-panel evidence; never force it by changing code. | R01.01,R16.02; EXT-01/02; N03 | PENDING remaining disposition | PENDING |
| C03 real authorization; both named profiles | On catalogue use direct icon/Start. Open a second unactivated fixture tab; attempt selection without granting it. Navigate the granted tab to about:blank, return and try old selection, then activate toolbar afresh. | No inherited selection in the unactivated tab; old document cannot act after navigation; new toolbar action restores authorized inspection. No persistent host grant added. | Exact tab/action sequence and before/after messages/overlays, denial and successful fresh activation. | R13.01/02,R02.05; EXT-09/11,SEC-01/18; N04 | PENDING | PENDING |
| C04 catalogue Lock/Confirm; both named profiles | On catalogue reuse known preview if current; otherwise activate/Start. Click within one selected card to lock, move outside the group, then Confirm. Check scope/IDs and sidebar exclusion; cancel. Brave's already-confirmed preview20 need not be repeated separately. | Locked20 remains20 while pointer moves; scope section > article, p01–p20 only; explicit Selection confirmed, then cleanup. | Written count/scope/ID review and locked/confirmed message; fixture-only screenshot(s) where available. | R02.02/03/04; EXT-05/06/08,ALG-01; N05 and catalogue part of N09 | PENDING details | PENDING |
| C05 table; both named profiles | Open /fixtures/table, authorize/Start, point at a body row, lock/Confirm. Separately Tab-focus a body row and Enter-lock if not already tested. | Exactly4 body rows row-a–row-d under tbody; heading/footer excluded; reviewed group confirmed by each tested input path. | Expected/actual count/IDs/scope, click versus keyboard path and confirmation. | R02.02/03/04; ALG-03,EXT-06/12; N06 | PENDING | PENDING |
| C06 nested/D01; both named profiles | On /fixtures/nested move physically from article edge, heading and page-left edge to an inner LI on separate fresh runs. Choose Child, move within/sibling LI, then Parent/Child/Parent. | Child3 is available after every real travel path; explicit Child3 retains scope; Parent20/Child3 transitions remain available. | Origin/action sequence and observed3/20/scope for each run; no jump-only hover substitute. | R02.03; EXT-06,ALG-04,D01; N07/N08 | PENDING | PENDING |
| C07 click/Enter/alternatives; both named profiles | Fresh nested runs: choose Child3, click inside it, Confirm; repeat Enter from the focused item. Deliberately select Parent20 and lock/Confirm. Test Parent/Child alternatives after lock. Move outside an explicit retained child scope and try Enter. | Click and Enter preserve the reviewed3, explicit Parent locks20; valid alternatives remain reachable; outside target cannot silently lock a different scope. | Per-path count/scope/state and actual confirmation; outside-scope result recorded. | R02.03/04/05; EXT-06/09,ALG-04; N09 | PENDING | PENDING |
| C08 Manual; both named profiles | On /fixtures/single authorize/Start, click or Enter-lock the single article, then Manual singleton and Confirm. | No false repeating group; count1, only-record, manual confidence and explicit confirmation. | No-group to lock/Manual/Confirm sequence and ID. | R02.03; ALG-02,EXT-06; N10 | PENDING | PENDING |
| C09 filters/Undo; both named profiles | On nested Child3 expand include/exclude; exclude note-a to2, include to3. Repeat exclusion and travel to sibling LI. Exercise Undo before/after explicit scope transitions and a changed-target refresh. | Counts/IDs correct; valid exclusion retained; incompatible positional history is not restored after refresh; deliberate valid Undo does not change document or restore stale IDs. | Exact action/count/ID sequence, including no-op/cleared-history message where applicable. | R02.04/05; EXT-06/08,ALG-05; N11 | PENDING | PENDING |
| C10 links/cancel/cleanup; both named profiles | During active selection click a card title; separately Ctrl/middle-click on fresh runs. Cancel/Esc, then click the same link normally; repeat start/cancel. Scroll/resize while active. | No selection-time navigation/new tab; normal navigation restored after cancel; no stale/duplicate overlays/listeners or layout shift, outlines track geometry. | URLs/tab counts and cancel/geometry observations, plus keyboard focus target after cancel. | R02.01/04/05; EXT-04/07/08/12; N12/N13/N18 | PENDING | PENDING |
| C11 DOM invalidation; both named profiles | On /fixtures/mutation lock a group, then Replace first card; attempt old Confirm and reselect deliberately. | Relevant replacement invalidates old selection and removes stale overlay; no stale success; reselection is explicit. | Before/after state/message, old Confirm rejection and recovery. | R02.05; EXT-09,ALG-05; N14 | PENDING | PENDING |
| C12 tabs/windows; both named profiles | In one test profile use two fixture tabs plus a second window. Authorize one at a time, switch tab/window and return; attempt old controls. | No stale/cross-tab/window selection or injection; controls remain bound to their real document/window. | Profile/window/tab sequence, source URL and actual old/new control results. | R01.04,R13.02,R02.05; EXT-09,SEC-01/16; N15 | PENDING | PENDING |
| C13 navigation; both named profiles | On /fixtures/navigation use Reload document and Open catalogue on separate runs. For same-document change, Owner may run only history.pushState({}, "", "/fixtures/alternate") in that owned page's DevTools. | Old authorization/selection becomes unusable; full/same-document transitions require safe fresh activation/reselection; no stale confirmation. | Exact URL/action and observed revocation/reset for both paths. Never call extension internals. | R02.05,R01.04; EXT-09; N16 | PENDING | PENDING |
| C14 panel/worker; both named profiles | Close/reopen panel. Owner may stop only this test extension's worker through its DevTools, then reopen via toolbar. | Safe recovery; no invisible retained selection; old lease revoked and fresh gesture restores correct source. | Exact worker/panel action, reset/recovery messages and source identity. No unrelated process termination. | R01.04; EXT-10; N17 | PENDING | PENDING |
| C15 source denial; both named profiles | Open http://127.0.0.1:4173/not-authorized and about:blank. Use toolbar/Start and record the extension result. Do not visit Fragrantica or another external target. | Denied before selection/injection; no overlay or stale success. Server404 alone is not the extension outcome. | Actual extension denial message and no-overlay observation for both targets. | R13.01/02; EXT-11,SEC-18; N19 | PENDING | PENDING |
| C16 keyboard/focus; both named profiles | Record Tab/Shift+Tab, Enter lock, Alt+Up/Down scope choice and Esc; compare focus target before/after cancel; inspect reachable controls/labels. | Usable focus order, visible focus, intended group frozen and cancellation restores usable focus without a trap. D02 bound stays explicit. | Actual keys, focused targets, counts and labels; not inferred from mouse success. | R02.04; EXT-12; keyboard portion N20 | PENDING | PENDING |
| C17 assistive/visual; both named profiles | With existing screen reader record product/version and actual status/control announcements. Test80/100/125% zoom and panel280–480px, available light/dark appearance and contrast. Owner performs any required system/appearance setup. | Readable/reachable controls and meaningful announcements; no clipping/lost focus; actual contrast observations/measurements identified honestly. | Reader/version/announcements, zoom/width/theme and contrast method/results. If unavailable, NOT RUN with reason; no blanket accessibility PASS. | R02.04,R16.02; EXT-12; remaining N20 | PENDING | PENDING |

## Brave initialization — diagnosed UX issue, separate from mandatory functional gaps

Verified source diagnosis in [[P1a_S9_Initialization_and_Compatibility_Assessment]]:
broker101 denies absent/schema-invalid/URL-mismatched application lease; panel81 displays
that expected denial as Error. Ten controlled module scenarios reproduced recovery to Idle
after toolbar+STATUS, before Start. Native before-Start timing remains unobserved. No
Brave-specific branch or demonstrated detector/injection crash; no new mandatory runtime
defect. Do not reopen the reviewed components on that label alone.

Optional observation on the next normal run: after direct toolbar click, wait for STATUS,
record whether Idle/Fixture authorized appears before Start. Preserve any persistent error
message and timing for triage. This observation is not a repeat of all native tests and is
not the reason advanced native acceptance remains open. Proposed readiness UX belongs in
002.12 only if the separate amendment is approved; current P1a runtime stays unchanged.

## Closure rule

For each mandatory row, record both-browser result or an explicitly justified applicability
decision. Conditional fallback must not be invented. PENDING/NOT RUN is not acceptance.
Retain old failed/partial evidence, attribute Owner reports versus actual captures, and keep
D02/D03 decisions unchanged. Receipt readiness requires all mandatory native obligations
and applicable independent/security/documentation gates satisfied; no S10 receipt now.
Owner acceptance, separately authorized publication and Owner merge remain separate events.
TKS-IMP-002 requires the accepted001 merge predecessor and a separate approved instruction.
