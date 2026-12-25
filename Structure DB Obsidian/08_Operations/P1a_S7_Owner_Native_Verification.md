## S28 — Owner disposition recorded; ready for review

2026-12-26 Asia/Bangkok. The Owner accepted the installed-Chrome evidence of runs 4 and 5 as closing R01, R06 and R09 for TKS-IMP-001 at `a236ccdc8f96fc2a362ae87c4e87588ef0f9b3d4` only, with the stated limit that input was injected and not by a human hand. The Owner separately authorized pushing `feat/tks-imp-001` and opening one Draft PR to main. No agent merge. 001.09 is complete and the receipt exists. The six 002.08 carries, full EXT-12 PARTIAL and the open LOW observations are unchanged. IMP-002 reconciliation waits for a verified merge. [[2026-12-26_TKS-IMP-001_S28_Report]], [[2026-12-26_TKS-IMP-001_S28_Summary]], [[2026-12-26_031449_TKS-IMP-001_extension-foundation]].

## S27 — Broker defect fixed; real-Chrome evidence awaits Owner disposition

2026-12-26 Asia/Bangkok. Class A, local only. Approved main `3ccbbb71fed1e94b7ef5e9d6f5409df821e88d98` merged as `4f17a400699bfda176a96395f8bc9f062e145852`. Runtime candidate `a236ccdc8f96fc2a362ae87c4e87588ef0f9b3d4`. A real-Chrome run on the earlier build failed and exposed a defect: a request to a departing document could cancel a fresh toolbar authorization. It was fixed test-first. Unit and integration 17/17, browser 127/127, navigation stress 27/27. Independent review of `e69d17d..a236ccd` PASS with zero mandatory findings; LOW observations R1, R2, R3, O3, O4 and O5 remain open.

Real installed Chrome runs 4 and 5 on this build show the missing R01, R06 and R09 assertions with injected input, not a human hand. All three stay PARTIAL until the Owner records a disposition. The six 002.08 carries are unchanged. No receipt, push, Draft PR or merge. [[2026-12-26_TKS-IMP-001_S27_Report]], [[2026-12-26_TKS-IMP-001_S27_Summary]].

## S26 — Still PARTIAL on R01, R06, R09

Reviewed runtime `e69d17d12a8c8b2e49f437a58309b1cac1b133ba` and current 32 source/config and seven build hashes agree. S24 independent PASS with zero findings and S25 Owner-reported R04 PASS, Groups A 9/9 and B 8/8 stand. Exact historical loaded build remains retrospectively unverified. Six approved carry-forwards remain with 002.08.

R01 fresh natural starts remain unattributed across the three C06 routes. R06 has one executable focus-before-hover sequence, verified in the automated harness, awaiting the single native observation. R09 restart/recovery observations stand. A same-window tab switch and missing pre-/post-stop state leave the original authority reset unproven on unchanged Catalogue before reauthorization. Acceptance still blocked under 001.09. No receipt, push, Draft PR, merge or IMP-002. [[2026-12-04_TKS-IMP-001_S26_Report]], [[2026-12-04_TKS-IMP-001_S26_Summary]].

| Origin | Observed start | Child3 while Selecting | Evidence and remainder |
|---|---|---|---|
| Card edge | Not attributable to this route. Owner attested Selecting without naming the starting location. | Not individually attested. | S18 Owner reply and report lines 59–63, S16 journal N07 and locked screenshots, S24 automated D01 route PASS. Named fresh start at this origin and result while Selecting at an Amber Kite LI before lock. |
| Card heading | Not attributable to this route. Owner attested Selecting without naming the starting location. | Not individually attested. | S18 Owner reply and report lines 59–63, S16 journal N07 and locked screenshots, S24 automated D01 route PASS. Named fresh start at this origin and result while Selecting at an Amber Kite LI before lock. |
| Left page edge | Not attributable to this route. Owner attested Selecting without naming the starting location. | Not individually attested. | S18 Owner reply and report lines 59–63, S16 journal N07 and locked screenshots, S24 automated D01 route PASS. Named fresh start at this origin and result while Selecting at an Amber Kite LI before lock. |

R06 executable sequence and R09 causality audit are in [[2026-12-04_TKS-IMP-001_S26_Report]]. Earlier native states are retained below.

## S25 — Independent review PASS and Owner Groups A/B PASS; acceptance pending

Target `e69d17d12a8c8b2e49f437a58309b1cac1b133ba`. S24 Claude Code review PASS with zero mandatory findings, verified M1 positive path and real movement invalidation, preserved F1/F2/A1, verified PLAN-004 compliance and found no security/lifecycle regression. The Owner reported native Chrome Group A 9/9 and Group B 8/8 complete. R04 is PASS for the attested post-fix workflow. Current local runtime and build hashes match review evidence. The attestation has no retrospective binary hash or separately captured browser metadata.

R01, R06 and R09 remain PARTIAL for the exact native assertions below or in the S25 report. Existing native PASS records retain their scope. All six approved carries stay at 002.08 and full EXT-12 stays PARTIAL. 001.09 and acceptance remain pending. Conditional same-account publication is inactive while these gates are open. No receipt, push or Draft PR. [[2026-12-04_TKS-IMP-001_S25_Report]], [[2026-12-04_TKS-IMP-001_S25_Summary]].

| Case | Current disposition | Evidence | Exact native remainder | Minimum evidence action |
|---|---|---|---|---|
| R01 (N07/N08, C06, R02.03, EXT-06, ALG-04) | PARTIAL | Owner observed a genuine nested Selecting approach, retained Parent20 and successful Parent20/Child3 panel and Alt transitions. S16 exact identity and R02 sibling travel are already evidenced. Automated three-origin regressions pass. | Native C06/N08 lacks origin-by-origin attestation that fresh article-edge, heading and page-left approaches each exposed the correct Child candidate without premature lock. Owner specifically could not remember which of the three were complete. | Use an existing observation or recording naming the origins actually covered and the resulting scope/count or Child availability. Credit each covered route individually. Only an outstanding route would still need evidence. No rerun request for all three. |
| R04 (N09, C07, EXT-04/06/12, 001.08–09) | PASS — Owner-reported native Groups A and B | Group A retained Amber Kite Child2, note-b/note-c, note-a excluded, hover+Enter rejected inside/outside while Selecting with Confirm disabled, then genuine mouse lock and separate Confirm. Group B verified keyboard navigation with focus scrolling under a resting cursor, Enter lock, a fresh selection, motion invalidation and Enter rejection, then fresh Tab restored locking. | Current local build is hash-bound to the review. Historical browser/profile/build bytes, screenshots and raw events were not captured by this session. The Owner attestation is scoped to the reported workflow. | No new action on A/B. Review and Owner reports are retained as distinct evidence. The unrelated deferred nested-positive timing row stays open. |
| R06 (N11, C09, R02.04, EXT-06; retained incompatible Undo history gate) | PARTIAL | Native static Include/Exclude/Undo, Reselect reset and Undo-to-Parent evidence retained. Owner natural-path attempt ended Locked. S19 automated Choosing/Selecting changed-target trace preserved valid Parent history, then chose Quiet Orbit Child3 without Amber exclusion and rejected stale Confirm. | No native evidence of the remaining natural changed-target path in Selecting reaching Quiet Orbit with clean history. The Locked attempt does not demonstrate a Selecting transition. Group A covers same retained scope, not cross-scope Undo. | Use one existing Selecting before/after observation of Parent20 → travel to Quiet Orbit → Undo → Child3 with Quiet Orbit membership and no Amber exclusion. If none exists, only this single changed-target assertion needs native evidence. |
| R09 (N17, C14, R01.04, EXT-10; retained security-critical worker lifecycle gate) | PARTIAL | Owner reported exact worker STOPPED/RUNNING and subsequent successful Catalogue20 selection/Confirm. S16 native panel-close cleanup/reopen Idle0 remains PASS. S19 automated unchanged-source worker case rejects old approval and resets panel. | Same-window inspector tab switch can independently revoke authority. Owner could not verify a live old selection just before worker stop or denial/reset on unchanged source before fresh toolbar/Start. Recovery PASS stands. Worker-specific stale rejection remains unobserved natively. | Use a prior same-source before/after observation showing live pre-stop authority and reset/denial before a fresh authorization, independent of tab switching. No repeat worker Stop requested. Absent that evidence, the specific gate remains pending. |

| Case | Retained disposition |
|---|---|
| R02 | PASS retained sibling travel |
| R03 | NOT RUN / DEFERRED to 002.08 |
| R05 | PASS retained exclusion travel |
| R07 | Owner PASS Ctrl+click suppression |
| R08 | Owner PASS same-document navigation and cleanup |
| R10 | PENDING / DEFERRED to 002.08 |
| R11–R14 | NOT RUN / DEFERRED to 002.08 |
| R15 | Owner PASS no Extension Errors |
| R16 | Conditional N/A native Side Panel fallback |
| EXT-02 | Historical Brave-only out of scope |
| EXT-12 | Full coverage PARTIAL |
| Native iframe/OOPIF | NOT RUN. Independent reviewer accepted owned synthetic automated frame coverage. |
| Physical pen/touch | NOT RUN. CDP emulation satisfies the automated three-input requirement. |

## Historical native evidence

## S24 — M1 locally verified, independent re-review pending

The final S23 independent runtime review at `2ca0d8b31fa02504675d10afebd96658cf71773f` failed on M1 only. F1/F2/A1 were verified. S24 scoped correction at `e69d17d12a8c8b2e49f437a58309b1cac1b133ba` preserves genuine Tab/Shift+Tab authority through scroll-driven pointer boundary events when the known device and screen position match. Real motion and presses still revoke keyboard authority. Final full browser 127/127, unit/integration 13/13, overlapping security 9/9, lint/type/build and reproducible build 7/7 passed.

R01/R06/R09 remain PARTIAL and R04 native post-fix remains NOT RUN. R02/R05 and Owner R07/R08/R15 PASS, R16 conditional N/A, D02/D03 and LOW Undo remain as recorded. Six approved carry-forwards remain at 002.08 and EXT-12 full coverage remains PARTIAL. Acceptance remains blocked. [[2026-12-04_TKS-IMP-001_S24_Report]], [[2026-12-04_TKS-IMP-001_S24_Summary]], [[P1a_S24_M1_Independent_ReReview_Handoff]].

Native Group A/B proposal updated for the focused review at [[P1a_S23_Minimal_Native_Acceptance_Proposal]]. No additional native evidence collected.

## S23 current candidate — explicit authority locally verified, independent review PENDING
2026-12-04 Asia/Bangkok (same authorized S23 session begun December3). Class A / local implementation.
PR5 Owner-merged main `57c0c304ac85fb9b891024d4c00e286b9ebfef26` integrated by two-parent merge `1937ae67099325b5b8db15dcb6c012bb84113f65`. Five approved normative payloads unchanged.
Runtime review target **`2ca0d8b31fa02504675d10afebd96658cf71773f`**; implementation checkpoint `a8a5a60b39cabbac265ad04d41d585af83ad0206` followed by a test-only synchronization checkpoint, no history rewrite.
F1/F2/A1 remediated at source level; final123 browser/13 unit-integration/9 overlapping security subset and lint/type/build PASS, seven reproducible build files.
Only content runtime and browser regression file changed among32 executable/config paths;30 unchanged. Only content.js changed among7 build files.
Planning PASS is not runtime approval. Independent source/security review PENDING; R04 post-fix native NOT RUN.
R01/R06/R09 PARTIAL; R02/R05 and Owner R07/R08/R15 PASS/R16 conditional N/A preserved. Six002.08 carries/deadlines and EXT-12 PARTIAL unchanged.
No new native PASS, blanket waiver, Owner repeat campaign, receipt, push/PR/remote merge, source grant or IMP-002.
[[2026-12-04_TKS-IMP-001_S23_Report]], [[2026-12-04_TKS-IMP-001_S23_Summary]],
[[P1a_S23_Explicit_Authority_Independent_Review_Handoff]], [[P1a_S23_Minimal_Native_Acceptance_Proposal]].

## S23 per-ID reconciliation
| Gate | Actual current evidence/disposition |
|---|---|
|R01|PARTIAL; native route limitations preserved; automation not replacement.|
|R02|PASS exact Owner Selecting3 sibling sequence retained.|
|R04/F1/F2/A1|New source locally verified at exact target; independent runtime review PENDING; native post-fix NOT RUN. Historical failures preserved.|
|R05|PASS exact Selecting exclusion2 travel retained.|
|R06|PARTIAL natural-history reachability/target evidence; no new runtime defect or PASS inferred.|
|R07/R08/R15|Owner PASS preserved; R08 URL transition/cleanup already reported.|
|R09|PARTIAL; Owner worker STOPPED/RUNNING/fresh use confirmed, old stale-authority moment unobserved; no Stop repeat.|
|R16|Conditional N/A native fallback; not executed PASS.|
|R03/R10–14 carries|Only six explicitly approved rows deferred to002.08, statuses/deadline unchanged; EXT-12 PARTIAL.|

## S22 current candidate and actual S21 FAIL provenance
S22 /2026-12-01 / Class A LOCAL_ONLY: actual S21 Claude review recovered FAIL/mandatory1,
F1 MEDIUM; original race fixed but iframe variant remained. New boundary fix LOCAL VERIFIED,
source re-review target `b4f3e5d9c057dcfd0436db22537a91ba8d8446c7`. RED2 old-build iframe failures; final85 browser/13 unit/9
overlapping security/lint/type/build PASS. All11 S21 preserved;7 S22 cases. Object surface tested;
EMBED/cross-origin/OOPIF NOT RUN, no grants/injection. LOW Undo retained nonmandatory/no code expansion.
R02/R05/R08 exact PASS preserved, not aggregate closure; R01/R06/R09 and R04-native gaps retained.
Content hash changed/6 same/7 reproducible; immutable75/evidence19 preserved.001.09 PARTIAL,
independent re-review PENDING/no receipt/no publication/IMP-002. No repetitive Owner walkthrough.
[[2026-12-01_TKS-IMP-001_S22_Report]], [[2026-12-01_TKS-IMP-001_S22_Summary]],
[[P1a_S22_F1_Independent_ReReview_Handoff]], [[P1a_S22_S21_Review_Provenance]].

| Existing ID | Exact disposition |
|---|---|
| R02/N08/C06 | S20 sibling travel Selecting3 PASS remains; R01 three-origin coverage still open, not whole N08 PASS. |
| R05/N11/C09 | S20 Selecting exclusion2 travel PASS; S16 static Include/Undo PASS; R06 natural-history still PARTIAL. |
| R08/N16/C13 | S20 Owner button/alternate URL/retained cards/no overlay/Count0/Confirm disabled PASS; no newly invented R08 condition. |
| R04/F1 | Prior S21 review FAIL, mandatory1 F1; current code automated GREEN; independent re-review/native post-fix PENDING/NOT RUN. Historical native FAIL retained. |
| R01/R06/R09 | Native limitations PARTIAL; no route/Stop repeat or informal waiver. |
| R07/R15/R16 | Owner PASS/PASS/conditional N/A retained; fallback not executed PASS. |

Reviewer generic other-subcase caution is not an automatic reopening of specific PASS nor a
closure of all aggregate IDs. Six002.08 rows unchanged/full EXT-12 PARTIAL. No acceptance receipt.

## Historical S21 candidate — independent verdict now recovered above

## S21 current candidate — R04 local remediation, independent review PENDING
Original native R04 FAIL and S20 HIGH finding remain immutable evidence. New runtime target
below is not covered by historical1496 approval and has NOT RUN post-fix native verification.

S21 /2026-11-30 / Class A LOCAL_ONLY: R04 scoped remediation LOCAL VERIFIED; exact runtime
review target `ba89970e5fe49ae3deb0eb784487cc7a5907b504`. Pointer hit-test and trusted-Tab keyboard authority validated at Enter,
pending frames cancelled, current document/scope checked fail closed. Original RED3/3 retained;
final78 browser/13 unit-integration/9 overlapping security subset/lint/type/build PASS.11 new
regressions include exit/invalid target/mutation/keyboard/mouse/cancel/Undo preservation.
Content.js changed, other6 hashes stable; no R06 redesign. Independent review/native post-fix
PENDING,001.09 PARTIAL/no receipt. R01/R09 limits/R06 PARTIAL and approved deferrals unchanged.
Prior immutable73/evidence18 preserved. No publication/grant/production/IMP-002.
[[2026-11-30_TKS-IMP-001_S21_Report]], [[2026-11-30_TKS-IMP-001_S21_Summary]],
[[P1a_S21_R04_Independent_Review_Handoff]].

| ID | Current evidence/gate |
|---|---|
| R01 | PARTIAL, prior observations/automated routes retained; native3 origins not attested, no repeat requested. |
| R02/R05/R08 | Prior native/Owner PASS retained at original build; no new native execution/duplicate workflow. |
| R04 | REMEDIATED/LOCAL VERIFIED automated GREEN; independent closure and applicable native post-fix gate PENDING. Historical FAIL not overwritten. |
| R06 | PARTIAL, no UX/history redesign; full history regressions and same-target exit Undo preservation PASS automated, native natural variant still insufficient. |
| R09 | PARTIAL, native Stop/Restart/recovery retained, worker-specific stale proof missing; no Stop repeat. |
| R07/R15/R16 | Owner PASS/PASS/conditional N/A retained, fallback never marked executed PASS. |

Full EXT-12 PARTIAL; six approved002.08 carry-forwards unchanged. No receipt/acceptance/IMP-002.
Next is targeted independent review, no broad Owner walkthrough.

## Historical S20 defect snapshot

## S20 current native evidence and mandatory defect — 2026-11-30
Owner completed S19 handoff; no repetition requested. Specific written observations and
ChatGPT-relayed screenshot observations accepted, zero new local screenshot inspections.

| ID / mapping | Actual evidence and final disposition | Mandatory gate |
|---|---|---|
| R01;N07/N08,C06 | PARTIAL: retained native nested Selecting/Parent-Child/Alt observations and automated3-route passes. Native3 origins not individually attested. No duplicate routes requested. | Specific three-origin subcase remains pending; functional transitions already passed. |
| R02;N08,C06 | PASS — Owner completed sibling sequence; ChatGPT-relayed Selecting3/ul > li/Amber scope/Confirm disabled screenshot; no premature lock. | Retained-child sibling-travel subcase satisfied. Full N08 still has R01. |
| R04;N09,C07 | FAIL — unexpected Owner native Locked2 after Selecting2/outside heading Enter. S20-F01 reproduces stale-hover lock3/3 under rapid trusted input. | NOT satisfied; mandatory HIGH defect, no PASS/deferral. |
| R05;N11,C09 | PASS — Owner Selecting exclusion note-a retained Count2 at wood AND cloud; relayed screenshots show ul > li/excluded label/Confirm disabled. | Exclusion-travel subcase satisfied; same-scope Include/Undo prior PASS retained. |
| R06;N11,C09 | PARTIAL — Owner Locked Parent20/p01; pre-lock natural history still unproved. Isolated edge travel removes Child alternative; existing history regression passes. | Native changed-target history subcase unresolved; no confirmed incompatible-history defect. |
| R08;N16,C13 | PASS — Owner explicitly confirms ordinary button/alternate URL/same cards/no overlay/Count0/Confirm disabled, no Console; automated same-document proof retained. | Same-document subcase satisfied; earlier full navigation/reload PASS retained. |
| R09;N17,C14 | PARTIAL — genuine Owner worker Stop/Restart/recovery PASS retained, source/automated rejection supports. Native worker-specific old-authority rejection still not attested. | Missing evidence, no duplicate worker Stop requested; no automatic automation substitution. |

R07/R15 Owner PASS, R16 conditional N/A; existing independent/source/native evidence preserved.
R04 is not deferred accessibility: effective PR4 outside-scope integrity clause still mandatory.
S20-F01 HIGH remains unfixed; R06/R01/R09 gaps also open. No receipt/acceptance/IMP-002.
Stop old walkthroughs; current next action is scoped remediation/review, not another campaign.
[[2026-11-30_TKS-IMP-001_S20_Report]], [[2026-11-30_TKS-IMP-001_S20_Summary]].

## Historical S19 evidence snapshot — pending list superseded above

## S19 current targeted evidence — 2026-11-30
No new Owner-native result this session; automated testability improved without waiving gates.
Visible same-document fixture button now available; old Console procedure superseded.

| ID / mapping | Actual evidence | Current result | Applicable mandatory native gate | Exact remainder |
|---|---|---|---|---|
| R01; N07/N08,C06 | Owner Selecting nested hover/Parent20→Child3/panel+Alt; S16 native exact IDs/transitions; S18 three-origin automated PASS retained, nested fixture/extension unchanged | PARTIAL | N07 functional subcases satisfied; N08 full route coverage NO | No individual native attestation of all article/heading/page fresh routes. Do not repeat routes merely to recreate evidence; an existing recording/observation covering missing routes would close them. No automated→native promotion. |
| R02; N08,C06 | Existing native Child3; new Selecting trace visits all three sibling LI, retains3/ul > li/exact note-a/b/c | PARTIAL; automated PASS | NO for pre-lock sibling-travel subcase | One native Selecting sibling-travel observation, not another Lock/Confirm workflow. |
| R04; N09,C07 | Prior Owner final Locked3 inconclusive; new focused trusted Enter on outside heading remains Selecting2/ul > li/Confirm disabled; explicit rejection message, no navigation | PARTIAL; automated PASS | NO for outside-retained-scope negative | Native Selecting-before-Enter, focus in document, outside heading, unchanged scope/unlocked/Confirm disabled. Non-security positive Enter remains separately DEFERRED. |
| R05; N11,C09 | Prior native/Owner exclusion2, same-scope Include/Undo PASS; new pre-lock pointer travel preserves exact excluded note-a and note-b/c | PARTIAL; automated PASS | NO for pre-lock retained-exclusion travel | Native travel after exclusion while Selecting, Count2/same scope/excluded ID retained. Do not repeat passed static Include/Undo. |
| R06; N11,C09 | Locked AmberChild2 result consistent with lifecycle; new Selecting Parent→Quiet Orbit hover→Undo retainsParent20→new Child3, no Amber exclusion; new-root geometry verified; stale revision Confirm denied | PARTIAL; automated PASS | NO for natural changed-target history native subcase | Native Selecting equivalent only; Locked retarget expectation withdrawn, existing Reselect PASS not substituted. |
| R08; N16,C13; EXT-09 | New visible button moves catalogue→authorized alternate with history+1/same timeOrigin/same document marker/zero document requests; Locked20 unconfirmed lease removed, overlay gone, exact old Confirm DENIED, panel0/Confirm disabled | PARTIAL; automated PASS; native NOT RUN | NO | One native click from Locked20 unconfirmed, actual alternate URL with catalogue DOM surviving, old authority visibly reset before any new toolbar/Start. No DevTools. |
| R09; N17,C14; EXT-10 | Owner exact worker STOPPED/RUNNING+Catalogue20 recovery PASS; inspector tab confounded stale reset; enhanced isolated worker trace has liveLocked20/unconfirmed lease before stop, source active/same URL throughout, old Confirm DENIED/lease gone/panel0 | PARTIAL; automated PASS | Recovery subcases satisfied; worker-specific old-authority native proof NO | Existing genuine observation/recording showing live pre-stop authority and denial/reset before a fresh gesture on the unchanged source. No repeated Owner Stop request. |

R07/R15 Owner PASS, R16 conditional fallback N/A preserved; no native tests silently promoted.
Existing static Include/Undo, explicit Reselect, Parent/Child, exact IDs and other native PASS
not repeated. Approved six DEFERRED rows unchanged; full EXT-12 PARTIAL;001.09 PARTIAL.
Current minimal handoff [[P1a_S19_Targeted_Owner_Handoff_TH]]; actual run/failure/hash evidence
[[2026-11-30_TKS-IMP-001_S19_Report]]. No receipt, source edits or IMP-002 start.

## Historical S18 reconciliation (no new native result implied)

## S18 current evidence reconciliation — 2026-11-30
This section supersedes only stale pending lists below, not their historical evidence.
Owner reports and source/test diagnosis are separate. No Computer Use or new native screenshots.
R07/R15 Owner PASS and R16 conditional N/A close three manual IDs; seven retain an unproven subcase.
R09 restart/recovery and R01 Selecting detection/Parent/Child work; no whole-case promotion.

| ID / acceptance mapping | Actual evidence and disposition | Mandatory native remainder |
|---|---|---|
| R01; N07/N08,C06 | PARTIAL, Owner report: genuine no-click travel to Amber Kite Imaginary leaf while Selecting; orange inner outline, Parent20/section > article; panel Parent20/Child3 and focused Alt+Up/Down work. Default Parent20 is expected. | All three fresh article/heading/page approach origins not individually attested. Owner explicitly requests no route repeat. |
| R02; N07/N08,C06 | PARTIAL: Child3 selection works; some observations are Locked. | Pre-lock retained Child3 across sibling LI targets not established. |
| R04; N09,C07 | PENDING native negative. Owner moved to heading and Enter did nothing; relayed final image was Locked Child3/ul > li/Confirm enabled. Image not locally supplied or inspected in S18. | Required Selecting-before-Enter outside retained UL rejection unproved. Locked Enter ignores relocking by design. |
| R05; N11,C09 | PARTIAL, Owner-reported exclusion note-a leaves Locked Count2/ul > li. | Pre-lock pointer travel preserving exclusion and exact retained scope unproved. |
| R06; N11,C09 | PARTIAL: Owner's Locked Parent/Undo/Child returned Amber Child2. This is consistent with frozen target discovery and same-context Undo, not a demonstrated defect. Prior explicit Reselect/new-target reset PASS preserved. | Natural changed-target history integrity in Selecting lacks native evidence. Old Locked-retarget procedure is withdrawn as unsuitable; neither PASS nor runtime FAIL. |
| R07; N12,C10 | PASS — Owner-reported genuine Ctrl+click suppression. Prior normal/middle suppression evidence preserved. No fresh screenshot/agent execution claimed. | None for reported Ctrl assertion. |
| R08; N16,C13 | NOT RUN native: Self-XSS warning, URL never transitioned, subsequent Confirm succeeded in unchanged document. Not evidence of unsafe navigation. | Actual allowed-path same-document URL transition and stale-authority rejection. Existing fixture has no History API UI control. |
| R09; N17,C14; EXT-10 | PARTIAL. PASS — Owner-reported exact extension worker Stop/Restart and subsequent Catalogue20 selection/Confirm recovery. Inspector in another tab of the SAME window showed Count0/No group/Unsupported page/Confirm disabled. | Old selection immediately before Stop and Catalogue reset/rejection before new toolbar/Start unknown. Same-window tab switch itself revokes, so inspector reset cannot prove worker-specific old-authority rejection. No Stop repeat requested. |
| R15; N01,C01 | PASS — Owner-reported no Extension Errors. No new local Errors screenshot inspected. | None for reported Errors observation; no claim of unlimited future error freedom. |
| R16; N03,C02 | Conditional N/A — Owner disposition accepted for fallback on functioning native Chrome Side Panel. Existing native panel PASS retained. Fallback execution remains NOT RUN, never PASS. | None under the applicable conditional branch. |

R06 old Locked-retarget expectation withdrawn; state must be Selecting for natural refresh.
R01 three-origin and R09 worker stale proof are not repeated at Owner request, remain pending.
Existing automated source boundary support5 broker+11 browser PASS is not native substitution.
All previous genuine PASS and six approved002.08 carry-forwards remain. EXT-12 full PARTIAL;
D02/D03 accepted; Brave OUT OF SCOPE.001.09 PARTIAL/no receipt/no IMP-002.
Current minimal plan: [[P1a_S18_Minimal_Closure_Plan]]; full diagnosis/test provenance/hashes:
[[2026-11-30_TKS-IMP-001_S18_Report]], [[2026-11-30_TKS-IMP-001_S18_Summary]].

## Historical S17_r2 evidence snapshot (open IDs below superseded)

## S17_r2 effective P1a acceptance after approved PR4 integration
Owner merge `070897caf11adac378d9b74434bcd1e085634136` (2026-11-28T16:35:23Z), local integration `45b89a957d41188cb44d015e86fe9925b9392604`. New timing EFFECTIVE.
No native test executed; no new PASS. All previous individual/native/Owner observations
preserved, including panel/Alt Parent20/Child3. Source/build unchanged; source review not repeated.
Full EXT-12 remains PARTIAL. R03 positive nested Enter, remainingR10 keyboard reachability,
R11 reader,R12 zoom,R13 width,R14 contrast are execution NOT RUN/PENDING + **DEFERRED** to
existing002.08 before002 acceptance/affected pilot, no automatic further carry. Full N20/C16/
C17 not upgraded; UX-04/all28 added cases still NOT RUN. See [[P1a_Acceptance_Carry_Forward_Ledger]].

| Pending P1a IDs | Native/C | Mandatory unresolved assertion / status |
|---|---|---|
| R01,R02 | N07/N08,C06 | NOT RUN physical three-approach travel and retained Child3 |
| R05,R06 | N11,C09 | PENDING excluded2 travel/natural changed-target Undo; static/explicit-Reselect positives already passed |
| R04 | N09,C07 | NOT RUN outside-retained-UL Enter rejection, not deferred |
| R07 | N12,C10 | NOT RUN genuine Ctrl+click; normal/middle passed |
| R08 | N16,C13 | NOT RUN same-document stale-context rejection; full navigation/reload passed |
| R09 | N17,C14 | NOT RUN targeted worker recovery; panel close/reopen passed |
| R15 | N01,C01 | PENDING Errors outcome only; metadata/permission/build binding retained |
| R16 | N03,C02 | PENDING Owner conditional fallback N/A; no forced fallback/PASS |

Only ten manual IDs/eight areas remain mandatory in P1a. [[P1a_S17_Final_Safety_Walkthrough_TH]]
is current shortest action list; old S16 full guide/historical tables do not reimpose the six
approved carry-forwards on this milestone. Full-registry/subcase results remain unchanged;
do not equate adjusted milestone applicability with a newly passed test. All security/source/
history/navigation/isolation/cleanup gates still apply. D02/D03 accepted, Brave OUT OF SCOPE.
001.09 PARTIAL; no acceptance receipt; no remote publication/002 authorization.

## Historical S17 proposal and S16 evidence ledgers

## S17 current reconciliation — Owner scope simplification, not yet effective
2026-11-28 / intake `175a1565ab148ce34a671496da53fb2f0a15e5bb`. New **PASS—Owner-reported** subcases: Parent20/Child3 panel
controls and Alt+Up/Down after correcting keyboard focus. No screenshot or agent rerun claimed;
current Chrome context retained without inventing new version metadata. Do not repeat these.
N07/N20 and C06/C16 remain PARTIAL for their other assertions; no whole-case promotion.
S16 journal33 PASS records/13 images unchanged; this is a separate Owner observation.

Owner-approved intent: mouse-first, keyboard implementation retained, non-security keyboard/
reader/zoom/width/contrast evidence deferred subject to effective governance. Proposed only:
R03, remaining R10 reachability (Alt now passed), R11–R14 to existing002.08 before002 acceptance/
affected pilot. Current approved P1a baseline still controls until separate Class C merge.
No DEFERRED→PASS conversion, no automatic C16/C17/N20/EXT-12 PASS. Full current N/C counts stay
10 PASS/9 PARTIAL/1 NOT RUN and7 PASS/9 PARTIAL/1 NOT RUN respectively pending applicable gates.

Only retained pending safety/integrity work after that amendment: groupA R01/R02/R04/R05/R06
scope/travel/exclusion/history/outside-Enter; groupB R07 Ctrl+click; groupC R08/R09 same-document/
worker. R15 Errors record/R16 fallback conditional N/A decision also open. Known source denial,
revocation/isolation, IDs, mutation, normal/middle suppression, Cancel/Escape, full navigation/
reload and panel cleanup/reopen not repeated. All source/security assertions remain mandatory.
See the single [[P1a_Acceptance_Timing_Decision_Package]] for exact candidate, deadline, URLs,
remaining gates and sequencing. Existing S16 guide remains action detail, with Alt/R10 repetition
superseded by this observation and proposed deferral clearly separated from current scope.
No Computer Use, source/runtime change, external scraping/grant, publication or receipt.

## Historical S16_r2 full evidence reconciliation

## S16_r2 effective Chrome acceptance —2026-11-28
Reconciled from checkpoint `b04271adaabc1dcf8222312743a043499283f370` after genuine native execution in Owner-authorized
dedicated kra. Computer Use ended on URL-confidence enforcement; **NO RETRY**. No further native
tests were run during reconciliation. Earlier S16 unavailable statements below are historical.
13 genuine JPEGs (1,877,126 bytes),42 original journal entries:33 PASS,4 EVIDENCE,
3 NOT RUN,1 OBSERVATION,1 EXCLUDED. Four metadata attestations are separate. Counts are assertions,
not acceptance cases. Individual N aggregations below:10 PASS,9 PARTIAL,1 NOT RUN. No native FAIL
is demonstrated in the retained execution; this is not complete acceptance or a UI-defect waiver.
Owner-reported basic workflows and accepted D02/D03 remain; Brave/EXT-02 OUT OF SCOPE, not PASS.

[Full evidence register and hashes](Evidence/TKS-IMP-001/S16_r2/Evidence_Register.md),
[unaltered journal](Evidence/TKS-IMP-001/S16_r2/Native_Assertions.jsonl),
[[2026-11-28_TKS-IMP-001_S16_r2_Report]], [[2026-11-28_TKS-IMP-001_S16_r2_Summary]].
Only remaining Owner actions: [[P1a_S16_Remaining_Owner_Walkthrough_TH]] R01–R16; no duplicate campaign.

| Native ID | C mapping | Effective Chrome status | Actual evidence | Remaining assertion / limit |
|---|---|---|---|---|
| N01 | C01 | PARTIAL | META-01–04 verified dedicated kra/About158.0.8127.89/0.1.0/ID/loaded folder/four permissions/no host_permissions; seven disk hashes match | Errors badge not separately recorded: R15 |
| N02 | C02 | PASS | Owner activation retained; native N02-toolbar-before-Start changed authority error to Idle/Fixture authorized before Start | None; no repeated basic workflow |
| N03 | C02 | PARTIAL | Native panel opens and works; N17 reopen Idle0; profile/build binding verified | Conditional fallback applicability decision R16; fallback NOT RUN, never PASS |
| N04 | C03 | PASS | Unactivated tab denied; real toolbar grant, about:blank revocation, return denied and new gesture recovery | Visible native grant boundary; no persistent host permission added |
| N05 | C04 | PASS | Exact p01–p20/no aside IDs; locked20 retained with pointer in outside margin during wheel scroll, resized and confirmed; cleanup observed | No claim of stepped nested physical travel from this result |
| N06 | C05 | PASS | Retained mouse4 plus native F6/9Tabs/Enter row lock, row-a–row-d exact IDs, Confirm4/tbody > tr | Table screenshot plus journal input/ID observations |
| N07 | C06 | PARTIAL | Explicit Child3/Parent20/Child3/Parent20; exact note-a/b/c; Parent confirmed20; earlier Owner Child3 confirmed retained | Natural approaches/sibling travel R01/R02 (N08) |
| N08 | C06 | NOT RUN | No pointer-move API; click/drag/teleport not substituted | R01 three approaches, R02 retained physical sibling travel |
| N09 | C07 | PARTIAL | Owner Child3 click/Confirm retained; native Parent20 Confirm, post-lock alternatives; table/article Enter passed | Fresh nested inside Enter/Confirm and outside retained UL rejection R03/R04 |
| N10 | C08 | PASS | Retained heading Manual1; native outer article Enter/Manual1/only-record/section > article/Confirm with no false repetition | No duplicate heading test required |
| N11 | C09 | PARTIAL | note-a Exclude2/Include3/Undo2/Undo3; Reselect-new-target reset and Undo-to-new-Parent20 passed | Filtered travel R05 and natural changed-target/Parent history variant R06 |
| N12 | C10 | PARTIAL | Normal and middle link clicks suppressed; stayed catalogue, no new tab | Genuine Ctrl+click R07 NOT RUN; no held-modifier API |
| N13 | C10 | PASS | Cancel/Escape Idle0/no HUD/outlines; normal link restored to single; repeated sessions exercised | Visible/native behavior, not internal listener enumeration |
| N14 | C11 | PASS | Replace first card invalidates locked20, message DOM changed,0/Confirm disabled; explicit new-node recovery20 | No stale success; screenshot/journal |
| N15 | C12 | PASS | Tab switch resets; two actual windows retain A catalogue20/B table4; B Confirm4 leaves A20 unconfirmed | Window-local state can remain valid; no false claim that every focus switch must revoke |
| N16 | C13 | PARTIAL | Full address-bar navigation and real Ctrl+R revoke stale context,0/Confirm disabled, fresh toolbar required | Same-document pushState R08 NOT RUN; exact navigation-fixture buttons not newly run |
| N17 | C14 | PARTIAL | Panel X settled cleanup; toolbar reopen Idle0/no old approval | Targeted worker Stop/restart R09 NOT RUN; URL-policy stop before target control |
| N18 | C10 | PASS | Wheel/resize aligned outlines; Cancel/Escape/navigation/repeated-session settled cleanup; panel-close cleanup also seen | Panel-divider width and zoom remain N20; no instantaneous-cleanup latency claim |
| N19 | C15 | PASS | Toolbar and Start on /not-authorized Source denied0; about:blank Unsupported page0; no visible overlay/stale confirmation | Native visible denial; zero internal DOM reads rely on existing reviewed controls/automated negatives, not screenshots alone |
| N20 | C16/C17 | PARTIAL | Table/article Enter, keyboard Start/Escape and Cancel focus/Tab/ShiftTab visibly passed | AltUp/Down and remaining reachability R10; reader R11, zoom R12,width R13,contrast R14 NOT RUN |

Current C01–C17 reconciliation: C01 PARTIAL(R15), C02 PARTIAL(R16); C03 PASS; C04 PASS;
C05 PASS; C06 PARTIAL(R01/R02); C07 PARTIAL(R03/R04); C08 PASS; C09 PARTIAL(R05/R06);
C10 PARTIAL(R07); C11 PASS; C12 PASS; C13 PARTIAL(R08); C14 PARTIAL(R09); C15 PASS;
C16 PARTIAL(R10); C17 NOT RUN(R11–R14).7 PASS,9 PARTIAL,1 NOT RUN. Do not convert a
passed functional subcase or an Owner N/A decision into a passed unexecuted browser path.
N01 errors and N03 applicability are additional evidence/disposition gaps found during audit.
Wording observations (retained confirmation notice after scope change; unactivated tab labelled
Unsupported page) stay open for Owner disposition, not runtime changes or new security PASS.
001.01–08 DONE in original reviewed/source/automated scopes;001.09 PARTIAL; receipt NOT CREATED.

## Historical S16 initial availability ledger

---
id: TKS-IMP-001-S7-NATIVE
project: DoomParfum-TK_Scraping
type: owner-evidence-template
status: acceptance-pending
updated: 2026-11-28
---

## S16 current execution availability —2026-11-28

Owner reports separate unsigned-in TKS-S15-Test with existing apps/extension/dist loaded.
This is Owner attestation, not actual UI verification: Computer Use exposes no Chrome window
in list_apps, list_windows or refreshed inventory. No browser input/capture performed.
Native profile/ID/version/loaded-build/permissions verification and all new assertions NOT RUN;
mandatory acceptance remains PENDING. Disk manifest/build verification passes separately.
No new PASS/FAIL or screenshot; older four mouse workflows/N02 Owner PASS remain specific
historical observations, not silently bound to this new profile. Remaining N statuses unchanged.
Server restarted from existing script; nine fixture routes200 and denied route404 (not native
policy evidence). No personal/default Chrome launch, Brave, mock or permission bypass.
Owner recovery: bring already-prepared Chrome test window to exposed desktop, open catalogue
and identify window/ID; no reinstallation needed. Then execute supported checks directly.
See [[2026-11-28_TKS-IMP-001_S16_Report]], [[2026-11-28_TKS-IMP-001_S16_Summary]] and [[P1a_S15_Chrome_Owner_Walkthrough_TH]].



## Effective S15 Chrome ledger — 2026-11-28

PR #3 MERGED at `cde0623efd2288d768bd3c2c68841b22a8303705`. Chrome Windows is now the sole mandatory browser target.
Brave/EXT-02 is OUT OF SCOPE, never a new PASS. Earlier dual-browser rows below are historical;
their prior observations are preserved, not current Brave acceptance obligations.
No new native assertion was executed by the agent in S15. Current Chrome fixture window is
explicitly not confirmed isolated; Owner prohibits personal-profile interaction. No input sent.
Owner authorizes a new temporary Chrome profile and extension loading, but Computer Use's
launch API has no profile arguments and security-setting changes are prohibited. Owner setup
requested. Do not reuse an unidentified window, inject activeTab, synthesize trusted events,
load extensions by command-line bypass or replace real Chrome with automated Chromium.

Historical N02 PASS and seven PARTIAL categories remain specific Owner observations. Twelve
advanced categories have no sufficient execution evidence and are NOT RUN (mandatory gate PENDING).
The original screenshot files remain unavailable locally: no fabricated filenames/hashes/images.
Owner can supply already-completed specific observations without duplicate tests.
See [[P1a_S15_Chrome_Owner_Walkthrough_TH]] for exact URL/action/pointer/expected/evidence instructions in five practical groups.

| Native ID | C mapping | Effective Chrome status | Retained evidence | Remaining assertion / actual execution limit | Thai steps |
|---|---|---|---|---|---|
| N01 | C01 | PARTIAL | About158.0.8127.89/64-bit, enabled0.1.0, Developer Mode and worker entry: Owner-relayed screenshot observations | Isolated profile, current About, ID, loaded folder and complete permissions/build binding; new profile setup NOT RUN by agent | A |
| N02 | C02 | PASS — retained Owner observation | Chrome Idle then toolbar/Start Selecting; previous observed profile is not relabelled isolated | No duplicate basic test; new profile authority remains tied to N01 | A |
| N03 | C02 | PARTIAL | Native Side Panel visible/operational in Owner-relayed screenshots | Profile/build binding; fallback not encountered/exercised, no forced fallback or automatic fallback PASS | A |
| N04 | C03 | NOT RUN | Aggregate functional statement does not prove real grant revocation | Unactivated tab, navigate away/return, stale denial and fresh toolbar recovery | D |
| N05 | C04 | PARTIAL | Catalogue20/High/section > article/outlines/sidebar exclusion/mouse Lock/Confirm | p01–p20 exact IDs; locked margin travel and cleanup | B1/C |
| N06 | C05 | PARTIAL | Table4/High/tbody > tr/header-footer exclusion/mouse Lock/Confirm | row-a–row-d exact IDs and Enter locking | B1 |
| N07 | C06 | PARTIAL | Amber Kite Child3/High/ul > li/leaf-wood-cloud/isolation/mouse Lock/Confirm | Parent20, transitions, physical travel and exact note IDs | B2/B3 |
| N08 | C06 | NOT RUN | No exact native physical-travel record | Article edge/heading/page-left intermediate pointer approaches and retained scope | B2 |
| N09 | C07 | PARTIAL | Child3 mouse Lock/Confirm; catalogue/table mouse confirmation | Enter, explicit Parent20 lock, alternatives and outside-retained-scope rejection | B2 |
| N10 | C08 | PARTIAL | Heading singleton1/Manual/article > h2/locked-confirmed; earlier0 was incomplete interaction | Outer article only-record identity and keyboard; heading success is not article evidence | B1 |
| N11 | C09 | NOT RUN | No individually recorded filtering assertion | note-a Exclude/Include/Undo and changed-target incompatible history | B3 |
| N12 | C10 | NOT RUN | No individually recorded link-suppression assertion | Normal/Ctrl/middle-click suppression while active | C |
| N13 | C10 | NOT RUN | No individually recorded restored-navigation assertion | Cancel/Esc and normal link navigation restored | C |
| N14 | C11 | NOT RUN | No individually recorded mutation assertion | Replace first card, stale Confirm rejection and deliberate reselection | C |
| N15 | C12 | NOT RUN | Owner explicitly did not individually record multi-window tests | Two tabs/two windows in isolated profile, no cross-context authority | D |
| N16 | C13 | NOT RUN | No individually recorded navigation assertion | Reload/full navigation and same-document pushState stale rejection | D |
| N17 | C14 | NOT RUN | Worker entry visible is not lifecycle evidence | Panel close/reopen; targeted worker Stop/restart if control available | D |
| N18 | C10 | NOT RUN | Visible screenshot outlines do not prove cleanup | Scroll/resize, repeated sessions, listener/outline cleanup after cancel/navigation | C |
| N19 | C15 | NOT RUN | Code negatives and server404 are not native source-policy evidence | Extension denial on /not-authorized and about:blank, no old confirmation | D |
| N20 | C16/C17 | NOT RUN | Owner explicitly left advanced accessibility/zoom/contrast unverified | Keyboard/focus, actual screen reader, measured widths/zoom and light/dark contrast | C/E |

Fallback is conditional on actual supported environment; native panel success is preserved,
but unexecuted fallback is not marked PASS. D02/D03 accepted LOW deferrals remain; no other
keyboard/accessibility test is waived. All28 new COMP/AUTH/UX cases remain NOT RUN in their
future phases. No final receipt. [[2026-11-28_TKS-IMP-001_S15_Report]] records integration/evidence checks separately.

## Historical native worksheet and prior observations — preserved


# S7/S8 — Owner native Chrome and Brave verification

Classification PUBLIC_SAFE. This living worksheet was prepared in S7 and updated in S8 on
2026-11-26 Asia/Bangkok. S7 executed no native cases. S8 records the Owner's Brave observations
below; they do not establish unexecuted Lock/Confirm or Chrome results. Unexecuted cells
are NOT RUN and remain PENDING acceptance. This is not a final receipt.

## S13 current evidence and proposed Chrome-only scope
Use [[P1a_S13_Chrome_Remaining_Native_Walkthrough]] for only unresolved Chrome assertions.
[[P1a_S13_Browser_Scope_and_Evidence_Reconciliation]] maps all C/N assertions and image needs.
Owner-relayed screenshot observations establish four mouse workflows PASS: catalogue20,
table4, heading Manual1 and Amber Kite Child3, each locked/confirmed. No original images were
accessible/inspected by Codex; no screenshot file/hash/capture metadata invented. Chrome
reported About158.0.8127.89 official64-bit supersedes historical158.0.8127.38 for current evidence.
Profile/folder/complete permission/build binding and exact IDs/advanced/keyboard/accessibility
remain pending. Do not infer clean profile or whole-matrix PASS. Only seven Chrome N cells
are updated; every old Brave cell and other Chrome outcome remains unchanged.
Owner now discontinues Brave development and reports later unreliable activation despite
recovery attempts (FAIL, Owner report; cause/details not supplied). Historical Brave successes
remain. All Brave obligations PROPOSED OUT OF SCOPE only after Class C Owner merge, not PASS.
Do not follow the historical two-browser rerun instructions below as a current work plan;
no more Brave investigation. Until the scope amendment is effective, acceptance remains pending.
D02/D03 accepted deferrals preserved. No final receipt, source/runtime edit or002 start.

## Historical S12 review closure — no new native execution
Independent architecture/security delta review PASS does not complete native001 acceptance.
[[P1a_S12_Remaining_Native_Walkthrough]] groups only the17 remaining C work items, preserves
existing per-browser results and accepts specific already-performed Owner observations first.
N02/Brave preview and accepted D02/D03 are unchanged. No new native result or screenshot in S12;
all existing PENDING cells remain.001.09 PARTIAL, no final receipt or002 start.
Owner confirms in the S12 reply: no additional results since S9; reuse earlier observations,
preserve PENDING/NOT RUN and do not repeat completed tests. No native cell promotion.

## S11 proposal-only checkpoint
S11 adds no native observation and changes no N01–N20 result or D02/D03 accepted disposition.
Use the existing S10 closure checklist; before-Start Brave timing, unitemized functional cases,
metadata/screenshots and advanced activeTab/window/worker/accessibility evidence remain pending.
Proposal corrections and independent architecture re-check are separate from native001 acceptance.
See [[2026-11-26_TKS-IMP-001_S11_Report]]. No receipt.

## S10 consolidated acceptance closure

Use [[P1a_S10_Acceptance_Closure_Checklist]] as the single practical list of remaining
evidence, with both required profiles, exact actions, expected results, evidence and approved
requirement/test IDs. S10 executes no native case and does not reset confirmed observations
or mark unitemized functional/advanced success. Existing N01–N20 result cells and accepted
D02/D03 decisions are preserved. Genuine fixture screenshots and current metadata remain
outstanding; no final receipt. Brave's diagnosed authorization-state UX issue is proposed
for future002.12 only if its separate amendment is approved; native timing uncertainty remains.

## S9 latest Owner results and initialization diagnosis

Owner now reports both browsers passed the functional fixture tests actually performed,
except Brave initially showed Error. Exact Brave message: **Click the extension toolbar on
this fixture to authorize its current tab.** Direct toolbar click followed by Start yields
Selecting and the correct catalogue20. Chrome starts Idle and reaches Selecting on Start.
Owner did not observe whether Brave becomes Idle after toolbar click but before Start.

Owner explicitly clarified that advanced cases were not individually recorded, including
activeTab revocation, multiple-window isolation, worker recovery, screen reader, zoom and
contrast. Do not promote those to PASS. Aggregate functional success is Owner-reported;
the exact table/nested/filter/Lock/Confirm/navigation subcase assertions were not itemized.
Keep their uncorroborated outcomes PENDING rather than invent results or require a full rerun.
Owner can confirm specific already-completed observations from existing notes/screenshots.
No new screenshots or About-version evidence were supplied. Existing binary file versions
Chrome158.0.8127.38/Brave158.1.100.59 remain historical file-version observations.

| Confirmed observation | Chrome | Brave | Evidence type |
|---|---|---|---|
| Initial status as observed | PASS — Idle observed | OBSERVED — Error with exact authorization message | Owner report, no captured screenshot |
| Start reaches Selecting | PASS | PASS after direct toolbar activation | Owner report |
| Catalogue count20 | PENDING exact per-browser assertion | PASS | Owner explicitly confirmed Brave20 |
| All performed functional fixture tests | PASS aggregate; performed subset not itemized | PASS aggregate except initial status discrepancy | Owner report; not a per-case acceptance substitute |
| Idle after toolbar but before Start | PENDING exact native sequence | PENDING; Owner did not observe | Controlled module reproduction proves shared-code recovery only |
| Advanced/accessibility cases not individually recorded | PENDING | PENDING | Explicit Owner clarification |

Source diagnosis: broker101 rejects a missing/schema-invalid or mismatched application lease;
panel81 labels rejected STATUS as Error. The active approved-source check precedes that
message; no initial injection/DOM failure is established. Ten mocked-boundary scenarios on
the actual reviewed modules reproduce Error and then Idle before Start after a fresh toolbar
lease and STATUS poll. Native Brave scheduling/stale-versus-never-created lease remains
unobserved. See [[P1a_S9_Initialization_and_Compatibility_Assessment]]. No runtime fix made.
D02/D03 accepted deferrals remain unchanged; they do not waive the evidence gaps below.

## S9 preparation round (historical at a42af78)

Computer Use is not retried. S9 verified the unchanged reviewed build (seven hash matches)
and started the existing fixture server on127.0.0.1:4173; catalogue HTTP200. This is server/build
readiness, not native PASS. Source review remains PASS; D02/D03 accepted deferrals are preserved.
S8 historical evidence below is retained. No S9 native observations or screenshots received yet.

First round: repeat in Brave and Chrome using the production dist already reviewed. Record
About version/profile label, click the actual extension icon, Start Selection, hover one
catalogue card (expect20/High/section > article), click inside it (expect locked20), Confirm
(expect Selection confirmed), then Cancel/Esc (expect no overlay and normal page actions).

| S9 group1 subcase | Brave | Chrome |
|---|---|---|
| Actual About version/profile/build identity | PENDING | PENDING |
| Direct toolbar action and Start | PASS — Owner-reported successful Start/Selecting | PASS — Owner-reported direct toolbar/Start recovery |
| Individual catalogue preview20/High, correct scope and no sidebar distractors | PASS — Brave20 explicitly confirmed; earlier High/scope/distractor observations retained | PENDING exact per-browser count/scope details |
| Trusted page click locks20 | PENDING | PENDING |
| Confirm succeeds for the reviewed20 | PENDING | PENDING |
| Cancel/Esc cleans overlay and restores usable page/focus | PENDING | PENDING |

Owner reports and screenshots will be attributed to their actual browser/version/run.
These subcases do not alone complete nested/table/activeTab/lifecycle/accessibility categories.
Continue the seven practical groups in [[P1a_S8_Native_Walkthrough]] after this first round.

## S8 current evidence boundary

Intake efe0edb3600e2cafeb6b48ec4cf4caab041e0a0b; independently reviewed source
1496b73cf063806c4d728bac1fa696f9feb46c53 unchanged. All seven existing production hashes
and all 28 intake registered evidence hashes/Git blobs verified. No rebuild or test-suite
rerun. Fixture endpoints HTTP200; denied path404 and wrong Host403 are server checks only.
Installed binary versions: Chrome158.0.8127.38, Brave158.1.100.59; About versions, exact
test profile labels, extension IDs and actual native execution times remain PENDING.
No screenshots were supplied in the S8 prompt. A later Computer Use capture returned a mismatched foreground image; no valid native screenshot evidence file was retained or fabricated.

The Owner selected separate test-profile windows. Until those windows are identifiable,
Computer Use performs no native input and leaves unrelated work tabs untouched. The installed
Computer Use skill/helper is AVAILABLE and read-only window inventory succeeded; this is
not a claim that Computer Use is unavailable. Prior URL-identification restrictions remain
in force; do not bypass them through alternate APIs, CDP, injected grants or another profile.
The sky API has no standalone hover/move operation; physical D01 traces require the Owner.
See [[P1a_S8_Native_Walkthrough]] for the grouped remaining procedure.

## S8 Owner-reported observations — received 2026-11-26

Evidence source: the Owner's S8 instruction in chat, not an agent-run native test. Actual
observation time and screenshot references were not supplied. The source/build verification
above establishes disk bytes, not which bytes were loaded in the earlier Owner profile.

| Observation | Provenance and acceptance limit |
|---|---|
| Tk-Web-Scraper manually installed in Brave | Owner-reported; clean profile, extension ID/version/Errors and installed-build identity pending |
| Native Side Panel opens | Owner-reported; fallback not exercised |
| Toolbar authorization works after directly clicking extension icon | Owner-reported successful activation; real revocation/isolation not yet evidenced |
| Start Selection works | Owner-reported; Lock and Confirm remain unevidenced |
| Hovering an individual catalogue card detects exactly20 | Owner-reported detection only |
| Confidence High; scope section > article | Owner-reported displayed values |
| Overlay highlights repeating cards and excludes unrelated sidebar suggestions | Owner-reported preview; cleanup and exact locked ID list pending |
| Hovering outer container produces zero repeating matches | Owner-reported, consistent with current model; not a demonstrated defect |

No mandatory runtime defect has been demonstrated by these observations. N02 records an
Owner-reported PASS only; aggregate native acceptance remains PARTIAL/PENDING. No Lock or
Confirm PASS is inferred from detection. Chrome installation is now Owner-reported in TKS-Chrome-Test; N01 is PARTIAL and the remaining19 categories are NOT RUN.

## S8 explicit Owner decisions

The Owner replied **Accept both D02 and D03 deferrals** in the S8 chat on 2026-11-26.
D02 remains the LOW nonblocking >1,200-focusable-element keyboard-preview limit. D03 remains
the LOW nonblocking, fail-closed hover-revealed-list invalidation limitation. Deferrals are
Owner-accepted; native results, other accessibility obligations and final task acceptance are
not approved by that answer. The Owner also replied that separate test-profile windows
would be opened; readiness was not implied by that future-tense instruction.

## S8 follow-up Owner readiness report

Owner reported **TKS-Brave-Test** and **TKS-Chrome-Test** ready, catalogue fixture open in
both, and Tk-Web-Scraper installed in both. Assistance is authorized only in those profiles;
original profiles remain untouched. This adds Chrome N01 setup evidence (PARTIAL), not
toolbar/Lock/Confirm or any other execution PASS. Profile labels and readiness are
Owner-reported; About versions, extension IDs/permissions and actual rendered URLs are not
yet observed by the agent. The source/build loaded in either profile is still uncorroborated.
Fresh sky list_windows/list_apps returned only the original Brave work window and no
Chrome test window. Owner was asked to foreground TKS-Chrome-Test to resolve this mismatch.
No fake handle, original-profile input, alternate automation or installation was attempted.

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
| N01 | Install production extension; EXT-01/02 | In separate normal test profiles, Owner opens chrome://extensions or brave://extensions, enables Developer mode only if needed, then Load unpacked from apps/extension/dist. Record extension ID, version 0.1.0, Errors badge and actual permissions. No test harness copy or host_permissions. | PARTIAL — PASS Owner-relayed screenshots: Chrome158.0.8127.89 official64-bit, Developer Mode, enabled Fixture Workbench0.1.0, worker entry; profile/ID/folder/complete permissions/build binding PENDING | PENDING — About/profile/extension ID/loaded build details not supplied |
| N02 | Toolbar activation; EXT-01/02 | Open the catalogue fixture in the same profile, use Extensions > Tk-Web-Scraper or its pinned icon, and click the toolbar action. Record actual activation and visible state. | PASS — Owner reports Idle then successful Start/Selecting | PASS — Owner reports direct toolbar plus Start recovers Selecting; before-Start timing PENDING |
| N03 | Native Side Panel / fallback; EXT-01/02 | Record native Side Panel opening and exact browser UI. If a popup fallback opens, record it explicitly; supported fallback acceptance requires Owner decision, especially Brave. No generic Chromium substitute. | PARTIAL — PASS native Side Panel operational, Owner-relayed screenshot observation; Chrome fallback applicability/profile binding PENDING, no repeat panel opening needed | PARTIAL — earlier Owner-reported native panel opens; fallback/applicability not recorded |
| N04 | Real activeTab grant / revoke; EXT-09/11; SEC-01 | Use only the toolbar-granted current fixture tab. Open a second unactivated tab and verify no selection leaks. Navigate the activated tab to about:blank or the unapproved localhost host; stale selection must not act. Return to the fixture and record whether a fresh toolbar grant is required. Do not add persistent host access. | PENDING — Owner did not individually record activeTab revocation | PENDING — Owner did not individually record activeTab revocation |
| N05 | Catalogue exact group; EXT-04/05; ALG-01 | Start Selection on catalogue, hover a card, review and lock its group: exactly p01 through p20, excluding aside-a/b/c. Confirm reviewed scope; cancel and repeat. This checks selection only, not extraction/export. | PARTIAL — PASS mouse20/High/section > article/outlines/displayed sidebar exclusion/Lock/Confirm via Owner-relayed screenshots; exact IDs/retained travel/cleanup PENDING | PARTIAL — Owner confirms20; per-case Lock/Confirm/IDs not itemized |
| N06 | Table body rows; ALG-03 | On table, choose the repeating body rows and lock/confirm exactly row-a through row-d; header/footer excluded. Use keyboard focus as a separate path. | PARTIAL — PASS mouse4/High/tbody > tr/Fiction a–d/header-footer exclusion/Lock/Confirm via Owner-relayed screenshots; exact IDs/keyboard PENDING | PENDING — aggregate functional report, exact case not itemized |
| N07 | Nested Parent20 / Child3; EXT-06; ALG-04 | On nested, hover an inner li: Parent group20 and Child group3 must be distinguishable. Choose Child explicitly, then Parent and Child; record exact scope and count. | PARTIAL — PASS Amber Kite Child3/High/ul > li/leaf-wood-cloud/displayed isolation/Lock/Confirm via Owner-relayed screenshots; Parent20/transitions/travel/IDs PENDING | PENDING — aggregate functional report, exact case not itemized |
| N08 | Stepped physical pointer; D01; EXT-06 | Repeat from article edge, heading and page-left edge using natural intermediate pointer steps to inner li. Outer20 must expose Child, Child3 available. After explicit Child, move to a sibling li: retain reviewed scope; changed group requires deliberate Parent/Child or Reselect. | PENDING — aggregate functional report, exact case not itemized | PENDING — aggregate functional report, exact case not itemized |
| N09 | Trusted click / Enter locking; EXT-06/09 | From fresh preview, click to lock Child3; repeat with trusted Enter on a focused item. Deliberate Parent locks20. Outside retained scope must neither navigate nor silently lock another scope. Confirm only the reviewed group. | PARTIAL — PASS Child3 mouse Lock/Confirm via Owner-relayed screenshots (catalogue/table also confirmed); Enter/Parent/alternatives/retention/outside-scope negative PENDING | PENDING — aggregate functional report, exact case not itemized |
| N10 | Manual singleton; ALG-02 | On single, verify no false repeating confidence; deliberately choose Manual singleton, trusted lock and confirm only-record, count1. | PARTIAL — PASS heading Manual1/Manual/article > h2/locked-confirmed via Owner-relayed screenshots; initial0 was pre-Manual interaction, not defect; only-record article identity/keyboard PENDING | PENDING — aggregate functional report, exact case not itemized |
| N11 | Exclude/include/Undo; EXT-06; D01 | On Child3, exclude a unique stable ID to get2, include again to3; travel and verify exclusions persist. Undo must not restore incompatible indexes after changed scope. Child then Undo after lock returns to Parent20 as documented; record each action. | PENDING — aggregate functional report, exact case not itemized | PENDING — aggregate functional report, exact case not itemized |
| N12 | Block links while selecting; EXT-07 | During active selection, click a fixture card link and record that navigation is prevented; the reviewed selection remains correct. No external site used. | PENDING — aggregate functional report, exact case not itemized | PENDING — aggregate functional report, exact case not itemized |
| N13 | Restore navigation after cancel; EXT-07/08 | Cancel Selection or Esc, then click the same link normally: route navigation works. Repeat start/cancel to check no duplicate listener. | PENDING — aggregate functional report, exact case not itemized | PENDING — aggregate functional report, exact case not itemized |
| N14 | Relevant DOM invalidation; EXT-09; ALG-05 | On mutation, establish preview/lock, then use Replace first card. Relevant replaced membership must invalidate stale confirmation with explicit reset/reselection. Record actual state/message and no stale success. | PENDING — aggregate functional report, exact case not itemized | PENDING — aggregate functional report, exact case not itemized |
| N15 | Tab/window isolation; EXT-09; SEC-01/16 | Use two fixture tabs and a second browser window within that test profile. Activate only one at a time; old tab/window must not control the newly active document. No cross-tab/window injection or stale confirmation. | PENDING — Owner did not individually record multiple-window isolation | PENDING — Owner did not individually record multiple-window isolation |
| N16 | Full and same-document navigation; EXT-09 | Use navigation fixture Reload document and its link; old grant/selection must reset safely. For same-document path change, Owner may use page DevTools history.pushState({}, "", "/fixtures/alternate") on the owned fixture; record document/URL/state behavior and reject stale actions. Never call extension internals. | PENDING — aggregate functional report, exact case not itemized | PENDING — aggregate functional report, exact case not itemized |
| N17 | Panel / worker lifecycle; EXT-10 | Close/reopen panel; record safe reset/restoration. Owner may stop only this extension service worker in its test-profile extension DevTools, then reopen via toolbar. Record exact action and state. Do not kill host processes. | PENDING — Owner did not individually record worker recovery | PENDING — Owner did not individually record worker recovery |
| N18 | Overlay cleanup; EXT-04/07/08 | After cancel, navigation and repeated sessions, inspect that overlays/listeners are cleaned up, page geometry/clicks/scroll are restored and no stale outline or duplicate control remains. | PENDING — aggregate functional report, exact case not itemized | PENDING — aggregate functional report, exact case not itemized |
| N19 | Source denial; EXT-11 | Open http://127.0.0.1:4173/not-authorized (HTTP404 expected). Toolbar/start must deny DOM selection outside granted paths; check no overlay or data read. Also about:blank must fail safely. HTTP denial alone does not prove extension source-policy PASS. | PENDING — native local denial case not itemized; code negative controls pass | PENDING — native local denial case not itemized; code negative controls pass |
| N20 | Keyboard / accessibility; EXT-12 | Record Tab/Shift+Tab, trusted Enter, Alt+Up/Down, Esc, all control labels and focus restoration. Separately observe actual screen reader announcements (name/version), contrast in light/dark, zoom80/100/125%, and panel280-480px usability. D02 >1200 focusables remains deferred; no blanket accessibility PASS from keyboard alone. | PENDING — keyboard details/reader/version/zoom/contrast evidence not individually recorded | PENDING — keyboard details/reader/version/zoom/contrast evidence not individually recorded |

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
| Accept D02 LOW deferred bound and future limit-message work | ACCEPTED by Owner; LOW/nonblocking unchanged | S8 chat, 2026-11-26; explicit acceptance of both deferrals |
| Accept D03 LOW nonblocking deferral | ACCEPTED by Owner; LOW/nonblocking unchanged | S8 chat, 2026-11-26; explicit acceptance of both deferrals |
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

Owner returns the remaining per-browser results. D02/D03 deferrals are accepted in S8; native results are not. Source review is PASS,
but native acceptance remains pending. Publishing requires a separate explicit authorization,
scoped identity and verified main protection; S7 authorizes no remote update, new PR or merge.
No TKS-IMP-002 before its gates. Preserve migration backups and both original DoomParfum roots.

## Target-window verification follow-up

After Owner foregrounded Chrome, sky exposed a returned fixture window. Its accessibility
tree identified the exact approved catalogue URL, native Tk-Web-Scraper panel, state
selecting, count20, High confidence and section > article. However, its actual profile
label did not match the requested clean test profile, and unrelated profile content was
present. Owner chose to open the clean TKS-Chrome-Test profile instead. No input was sent
to the exposed window; these observations are not counted as clean-profile case PASS.
A requested screenshot showed a different foreground app while accessibility described
Chrome. It was rejected as native screenshot evidence and not saved. Prior screenshot
coordinates will not be used. Re-select and observe the correct clean window before any
action. Profile identity and reliable target state must be resolved; no alternate-control
bypass. The original Brave work window and exposed non-test Chrome window are excluded.
Only nonpersonal fixture metrics and this limitation are retained; no unrelated bookmark,
profile identity, email or work-tab content is published.
