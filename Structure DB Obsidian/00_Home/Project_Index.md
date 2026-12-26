## TKS-IMP-002 S1 — local 002.09 review candidate, disabled v2

Verified Owner-merged PLAN-005 at `f3315fdf1847b2d752b266bb1f45817facb02207` and explicit local prototype authorization. History-preserving integration `9cad48857538adee7556aaeb32e0786024766e5e`, reviewed 001 foundation was byte-exact before runtime changes. S1 candidate `1ddcb28f186511de0982053efefc9ebbcd5c4a36`, v2 config revision 2 SHA-256 `9f0864dc8287dcf44cc07196cdabdb161a70afe62036a56c296be7691bd0197a`, PROPOSED/unapproved and no effects. v1 inspect-only. Automated 20 unit/integration, 16 overlapping security, 15 affected browser PASS; seven reproducible builds. Independent review and later explicit Owner issuance pending, 002.10 only after the gate. Original IMP-001/R01/R06/R09 statuses and six 002.08 carries retained. No runtime publication, pilot or receipt. [[TKS-IMP-002_Local_Fixture_Vertical_Slice]], [[2026-12-06_TKS-IMP-002_S1_Report]], [[TKS_IMP_002_S1_Fixture_V2_Independent_Review]].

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

## TKS-PLAN-004 S3 —2026-12-03, reviewed publication preparation
Actual independent final S2 review PASS/mandatory0 at `532c178db04a843b98a594d147fa8db64b4f2946` recovered. A1/N1/N2
verified; F1/F2/A1 addressed at DESIGN level only. Owner approves publication and authorizes
kraveerachat task-bounded normal planning push + one Draft PR; no implementation publication/
runtime/merge/admin/main writes/grants. Fresh protection verified: main070897 protected,
X01 active/no bypass, Owner-Only-Merge active/admin PR-only, auto-merge false; no conflicting
branch/PR before publication. Five normative files/patch/all15 hashes unchanged; original
reviewed27 paths +5 new support paths =32 intended published paths (5 normative/27 support).
Six002.08 carries/28 NOT RUN and native R01/R06/R09 PARTIAL,R04 NOT RUN retained. Runtime
`b4f3e5d9c057dcfd0436db22537a91ba8d8446c7`/original001 `096d35a4629a58e0c0a5334162bdd58ad2ac4ec6`/245 files/build7 and backup129-manifest/135 total preserved.
Publication still PENDING in this preparation snapshot; actual remote results appended later.
No receipt, repeated tests, Computer Use/Brave/external scraping/production or IMP-002.
[[TKS-PLAN-004_Explicit_Selection_Lock_Authority]], [[TKS_PLAN_004_S2_ReReview_Provenance]],
[[2026-12-03_TKS-PLAN-004_S3_Report]], [[2026-12-03_TKS-PLAN-004_S3_Summary]].


## TKS-PLAN-004 S2 —2026-12-02, local A1 correction candidate
Actual independent S1 amendment review FAIL/mandatory1 A1 MEDIUM recovered at `fc87e8a2951f74adebf58f5b2afc417746a0c992`.
S2 proposal requires bound trusted mouse/pen/touch press-to-activation; trusted keyboard click
must pass independent focus authority or reject. N1 absent events concern POINTER authority;
N2 observable incompatible pointer interaction revokes keyboard authority until fresh Tab.
R11 activation/announcements stay existing002.08; six carries/deadline/EXT-12 PARTIAL unchanged.
Five normative targets/IDs10/75/91/210/28 NOT RUN retained. Local doc correction only;
independent targeted re-review PENDING, no runtime/source/build/native changes or new waiver.
Original001 `096d35a4629a58e0c0a5334162bdd58ad2ac4ec6` unchanged; runtime `b4f3e5d9c057dcfd0436db22537a91ba8d8446c7`, seven hashes preserved. No Computer Use/
Brave/external scraping/grants/publication/merge/production/parent/IMP-002 or acceptance receipt.
[[TKS-PLAN-004_Explicit_Selection_Lock_Authority]], [[Explicit_Selection_Lock_Authority_Decision_Package]],
[[2026-12-02_TKS-PLAN-004_S2_Report]], [[2026-12-02_TKS-PLAN-004_S2_Summary]].


## TKS-PLAN-004 S1 —2026-12-01, local Class C proposal
Owner chose mouse-first explicit click lock and verified keyboard-focus Enter; hover is
preview only. Five normative targets, stable10/75/91/210 registry/00213/00311/all28 NOT RUN.
Recovered actual S22 review FAIL,2 mandatory MEDIUM findings (shadow-hosted iframe/OOPIF);
independent browser85/unit13/security9/seven build hashes retained. No runtime edits/tests,
Computer Use/Brave/external scraping/grants/publication/production or IMP-002. Six002.08
carries unchanged except positive nested Enter focus semantics; EXT-12 PARTIAL. R01/R06/R09
PARTIAL,R04 native NOT RUN; no native waiver or repeated Owner campaign. New amendment
review/Owner approval/merge and runtime/publication authorization PENDING. Base `070897caf11adac378d9b74434bcd1e085634136`;
branch `plan/tks-plan-004-explicit-selection-lock-authority`. Original001 remains `096d35a4629a58e0c0a5334162bdd58ad2ac4ec6`. No PR created/receipt.
[[TKS-PLAN-004_Explicit_Selection_Lock_Authority]], [[Explicit_Selection_Lock_Authority_Decision_Package]],
[[2026-12-01_TKS-PLAN-004_S1_Report]], [[2026-12-01_TKS-PLAN-004_S1_Summary]].

## S22 review provenance and exact new runtime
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

## Historical records

## S21 exact runtime review navigation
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

## Historical records

## S20 defect triage and native closure navigation
S20 /2026-11-30 / Class A LOCAL_ONLY: R02/R05 native PASS; R08 Owner-reported PASS.
R04 FAIL, confirmed HIGH S20-F01: pending pointer frame + trusted Enter locks cached inside
hover despite latest outside pointer3/3. Ordered input rejects5/5; existing controls2/2PASS.
No runtime edit; final negative regression fails. R06 PARTIAL: Locked carry-over/ephemeral
Child alternative explain procedure/UX limitations without confirmed history leak. R01/R09
native limits retained, no repeat requests. One recommended scoped R04 remediation+independent
review, no broad Owner walkthrough.001.09 PARTIAL/ACCEPTANCE BLOCKED/no receipt. Current32/
build7/immutable71/prior evidence16 preserved; normative/deferred rows unchanged/EXT-12 PARTIAL.
[[2026-11-30_TKS-IMP-001_S20_Report]], [[2026-11-30_TKS-IMP-001_S20_Summary]].
No publication, grants, production or IMP-002 authorization.

## Historical records

## S19 targeted evidence navigation
S19 /2026-11-30 / Class A LOCAL_ONLY: authorized2 fixture/harness files changed; visible
same-document button and stronger Selecting/worker traces.8 distinct browser cases ultimately
PASS, broker5/security4/lint/syntax PASS. Expected missing-button RED and stale-server first-run
failure retained; controlled server restart then2/2 affected tests PASS. No production defect.
Seven manual IDs retain mandatory native subcases; no automated→native promotion or repeated
R01 routes/R09 Stop. Owner handoff only one Selecting trace and new page button. Original32
inventory30 unchanged+2 approved fixture/harness changes; production build7/immutable69/evidence15
preserved.001.01–08 DONE/001.09 PARTIAL/no receipt. Effective deferrals unchanged/EXT-12 PARTIAL.
[[P1a_S19_Targeted_Owner_Handoff_TH]], [[2026-11-30_TKS-IMP-001_S19_Report]],
[[2026-11-30_TKS-IMP-001_S19_Summary]]. No remote publication/production/IMP-002.

## Historical records

## S18 current evidence and closure navigation
S18 /2026-11-30 / Class A LOCAL_ONLY: R07 Ctrl+click/R15 Errors Owner PASS; R16 fallback
conditional N/A. R01 nested Selecting detection and R09 Stop/Restart/recovery confirmed only
for attested subcases. Seven IDs retain gaps; no R01-route or R09-Stop repeat at Owner request.
R06 Locked-retarget procedure corrected, no demonstrated runtime defect. R08 native NOT RUN;
fixture-only navigation aid proposed, not implemented.5 broker+11 isolated browser tests PASS,
not native evidence. Runtime32/build7/immutable67/evidence15 preserved; approved deferrals unchanged.
001.01–08 DONE/001.09 PARTIAL; no receipt or002. No remote publication authorized/performed.
[[P1a_S18_Minimal_Closure_Plan]], [[2026-11-30_TKS-IMP-001_S18_Report]],
[[2026-11-30_TKS-IMP-001_S18_Summary]].

## Historical records

## S17_r2 effective implementation acceptance navigation
- [[TKS-IMP-001_Extension_Foundation]] — approved main integrated, mandatory safety evidence pending.
- [[P1a_S17_Final_Safety_Walkthrough_TH]] — only ten remaining manual IDs, five practical groups.
- [[P1a_Acceptance_Carry_Forward_Ledger]] — six effective002.08 transfers, execution not PASS.
- [[2026-11-29_TKS-IMP-001_S17_r2_Report]] / [[2026-11-29_TKS-IMP-001_S17_r2_Summary]].
## Historical planning/proposal navigation

## TKS-PLAN-003 current planning entry
- [[TKS-PLAN-003_P1a_Acceptance_Timing]] —3 exact normative targets; pending Owner approval/merge.
- [[2026-11-28_TKS-PLAN-003_S1_Report]] / [[2026-11-28_TKS-PLAN-003_S1_Summary]].
- [[TKS_PLAN_003_Review_Provenance]] — recovered Claude PASS and six LF hashes.
## Historical planning navigation

## S17 single current decision package
- [[P1a_Acceptance_Timing_Decision_Package]] — minimum3-target timing patch, retained safety gates, proposed002.08 carry-forward and exact closure sequence.
- [[2026-11-28_TKS-IMP-001_S17_Report]] / [[2026-11-28_TKS-IMP-001_S17_Summary]].
- [[P1a_S7_Owner_Native_Verification]] — Owner panel/Alt observation recorded; no whole-case PASS or effective deferral invented.
## Historical S16_r2 navigation

## S16_r2 current evidence and remaining-only handoff
- [[2026-11-28_TKS-IMP-001_S16_r2_Report]] / [[2026-11-28_TKS-IMP-001_S16_r2_Summary]].
- [Native evidence register](../08_Operations/Evidence/TKS-IMP-001/S16_r2/Evidence_Register.md) —13 JPEGs, exact42-record journal and all hashes.
- [[P1a_S7_Owner_Native_Verification]] — current individual N/C acceptance statuses.
- [[P1a_S16_Remaining_Owner_Walkthrough_TH]] — only unresolved R01–R16, five groups; no Computer Use retry.
## Historical S16 initial navigation

## S16 current native execution checkpoint
- [[2026-11-28_TKS-IMP-001_S16_Report]] / [[2026-11-28_TKS-IMP-001_S16_Summary]] — absent Chrome target; no new native PASS.
- [[P1a_S7_Owner_Native_Verification]] — retained results and S16 availability distinction.
- [[P1a_S15_Chrome_Owner_Walkthrough_TH]] — existing exact remaining actions; no duplicate campaign.


# S15 effective entry points

- [[TKS-IMP-001_Extension_Foundation]] — current IMP-001 acceptance state after approved main integration.
- [[TKS-PLAN-002_Chrome_Generic_Compatibility_Amendment]] — PR #3 MERGED; exception expired.
- [[2026-11-28_TKS-IMP-001_S15_Report]] / [[2026-11-28_TKS-IMP-001_S15_Summary]] — integration, conflicts, actual evidence and limits.
- [[P1a_S15_Implementation_Context]] — current usage, moved implementation README context.
- [[P1a_S15_Chrome_Owner_Walkthrough_TH]] — only remaining Chrome checks, Thai action/evidence walkthrough.
- [[P1a_S15_IMP001_Publication_Handoff]] — exact future publication inventory; NOT AUTHORIZED.
- [[TKS_IMP_002_S12_Implementation_Handoff]] — effective13-subtask planning handoff, no start.
- [[TKS_PLAN_002_S1_Review_Provenance]] — passed final independent S14 review.

Chrome-only policy is effective; old proposal-era headings/counts below are historical snapshots.
No source grant or IMP-001 acceptance follows from Class C merge.


# Current amendment navigation — 2026-11-28

- [[TKS-PLAN-002_Chrome_Generic_Compatibility_Amendment]] — Class C local preparation; approval/publication pending.
- [[2026-11-28_TKS-PLAN-002_S1_Report]] / [[2026-11-28_TKS-PLAN-002_S1_Summary]] — exact normative/support inventory and validation.
- [[TKS_PLAN_002_S1_Review_Provenance]] — preserved independently passed S14 review.
- [[Browser_Support_Policy]] — proposed Chrome Windows scope, effective only on Owner merge.
- [[Project_Status]] — current gates. Main approved counts 65/83/182; proposed counts 75/91/210.

## Original baseline navigation (historical counts retained)

# Project index — Tk-Web-Scraper
## Start here (master plan merged; source review PASS; native acceptance pending)
- [[2026-11-28_TKS-IMP-001_S14_Report]] / [[2026-11-28_TKS-IMP-001_S14_Summary]] — current targeted F1/F2/F3 correction checkpoint
- [[P1a_S14_Class_C_Review_Provenance]] / [[P1a_S14_Targeted_Finding_Dispositions]] — exact independent review and author dispositions, re-check pending
- [[TKS_S14_Class_C_Amendment_Package]] / [[TKS_S14_Proposed_Normative_Change_Inventory]] / [[TKS_S14_Targeted_Correction_Source]] — corrected25-target proposal, approval pending
- [[TKS_S14_Standalone_Reference_Validation]] / [[TKS_IMP_001_S14_Targeted_Recheck]] — main+only-unit link proof and narrow re-check handoff
- [[2026-11-28_TKS-IMP-001_S13_Report]] / [[2026-11-28_TKS-IMP-001_S13_Summary]] — historical S13 Chrome evidence and scope reconciliation
- [[P1a_S13_Browser_Scope_and_Evidence_Reconciliation]] / [[P1a_S13_Chrome_Remaining_Native_Walkthrough]] — four mouse workflows PASS as Owner-relayed screenshot observations; only unresolved Chrome assertions
- [[TKS_S13_Proposed_Normative_Change_Inventory]] / [[TKS_S13_Class_C_Amendment_Package]] —25-target proposed Chrome-only amendment first, then001 acceptance; not effective yet
- [[2026-11-27_TKS-IMP-001_S12_Report]] / [[2026-11-27_TKS-IMP-001_S12_Summary]] — historical S12 review closure and transition preparation
- [[P1a_S12_Architecture_Delta_Review_Provenance]] / [[P1a_S11_Finding_Dispositions]] — independent architecture/security PASS, original7/7 resolved, LOW-5 nonblocking
- [[TKS_S12_Protected_Pilot_Grant_Proposal]] / [[TKS_S12_Class_C_Amendment_Package]] — proposed LOW-5 and exact future Class C package, Owner approval pending
- [[P1a_S12_Remaining_Native_Walkthrough]] / [[TKS_IMP_002_S12_Implementation_Handoff]] — missing evidence only and inactive13-subtask handoff
- [[2026-11-26_TKS-IMP-001_S11_Report]] / [[2026-11-26_TKS-IMP-001_S11_Summary]] — historical S11 author remediation; S12 records completed independent re-check
- [[P1a_S11_Architecture_Review_Provenance]] / [[P1a_S11_Finding_Dispositions]] — exact attributed review and seven author dispositions
- [[TKS_S11_Proposed_Normative_Change_Inventory]] / [[TKS_S11_Scoped_Manual_Pilot_Security_Gate]] / [[TKS_S11_Fixture_Grant_v2_Capability_Matrix]] — proposed, no rights activated
- [[2026-11-26_TKS-IMP-001_S10_Report]] / [[2026-11-26_TKS-IMP-001_S10_Summary]] — historical S10 closure and amendment planning
- [[P1a_S10_Acceptance_Closure_Checklist]] — remaining per-browser evidence only; no completed-test reset
- [[TKS_S10_Generic_Compatibility_Amendment_Candidate]] / [[TKS_S10_Generic_DOM_Identity_and_Source_Authorization]] — PROPOSED, independent re-check and Owner approval required; baseline unchanged
- [[2026-11-26_TKS-IMP-001_S9_r2_Report]] / [[2026-11-26_TKS-IMP-001_S9_r2_Summary]] — latest Owner clarification, synthetic diagnosis and remaining native gates
- [[P1a_S9_Initialization_and_Compatibility_Assessment]] — exact source trace and tested startup/denial conditions
- [[TKS_P1b_P2_Compatibility_Amendment_Proposal]] — PROPOSED early authorized-site validation, not approved or started
- [[2026-11-26_TKS-IMP-001_S9_Report]] / [[2026-11-26_TKS-IMP-001_S9_Summary]] — manual Owner verification, live fixture port and first test round
- [[2026-11-26_TKS-IMP-001_S8_Report]] / [[2026-11-26_TKS-IMP-001_S8_Summary]] — current partial native checkpoint; Owner D02/D03 decisions recorded
- [[P1a_S8_Native_Walkthrough]] — grouped exact remaining native tests in both chosen profiles
- [[2026-11-26_TKS-IMP-001_S7_Report]] / [[2026-11-26_TKS-IMP-001_S7_Summary]] — historical S7 preparation
- [[P1a_S7_Review4_Provenance]] — exact fourth reviewer original, source PASS and limitations
- [[P1a_S7_Owner_Native_Verification]] — living S8 native ledger; Owner-reported Brave progress, Chrome NOT RUN

### Historical execution records
- [[2026-11-25_TKS-IMP-001_S6_Report]] / [[2026-11-25_TKS-IMP-001_S6_Summary]] — current source 1496b73, D01 locally verified; bounded independent/native gates pending
- [[P1a_S6_Review3_Provenance]] / [[P1a_S6_Finding_Dispositions]] — exact third review, D01 correction and nonblocking D02 deferral
- [[2026-11-25_TKS-IMP-001_S6_Automated_Evidence]] / [[2026-11-25_TKS-IMP-001_S6_Mutation_Evidence]] —66 browser; original20 plus D01 detected
- [[2026-11-25_TKS-IMP-001_S5_Report]] / [[2026-11-25_TKS-IMP-001_S5_Summary]] — historical S5 source c62f5ed, local verification complete; independent delta/native pending
- [[P1a_S5_Review2_Provenance]] / [[P1a_S5_Finding_Dispositions]] — exact second review, all six residual and nine original findings
- [[2026-11-25_TKS-IMP-001_S5_Automated_Evidence]] / [[2026-11-25_TKS-IMP-001_S5_Mutation_Evidence]] — actual commands, 56 browser tests, all twenty original mutations
- [[2026-11-25_TKS-IMP-001_S4_Report]] / [[2026-11-25_TKS-IMP-001_S4_Summary]] — historical S4 remediation checkpoint
- [[P1a_S4_Review_Provenance]] / [[P1a_S4_Finding_Dispositions]] — original independent findings, corrections and pending re-review
- [[2026-11-25_TKS-IMP-001_S4_Automated_Evidence]] — actual command results and build hashes
- [[TKS-IMP-001_Extension_Foundation]] — active implementation and session evidence
- [[P1a_Install_and_Verify]] — commands and native Chrome/Brave Owner checklist
- [[P1a_Implementation_Notes]] — implemented algorithm, lifecycle and limits
- [[P1a_Dependency_Review]] — exact versions, licenses, hooks and local setup
- [[P1a_S3_Self_Review]] — author findings, focused repairs and remaining native/review limits
- [[2026-11-25_TKS-IMP-001_S2_Report]] / [[2026-11-25_TKS-IMP-001_S2_Summary]] — migration, cleanup and repeated verification
- [[P1a_Publishing_Prerequisites]] — exact Owner identity and main-protection actions
- [[2026-11-25_TKS-IMP-001_S3_Report]] / [[2026-11-25_TKS-IMP-001_S3_Summary]] — existing build and native-verification preparation
- [[Master_Specification]] — end-to-end master plan and document map
- [[Project_Status]] — current truth and gate status
- [[TKS-PLAN-001_System_Blueprint]] — canonical planning task, S1/S2 sessions
- [[Owner_and_Agent_Review_Checklist]] — Owner review and agent handoff
## Product and UX
- [[Requirements_Register]] — original R01–R17 summary
- [[Functional_Requirements_Detail]] — 65 detailed requirements
- [[Visual_Workbench]] — original UI blueprint
- [[UX_Interaction_Specification]] — screens, workflows, state machine and data window
## Engineering
- [[System_Architecture]] — overview
- [[Architecture_Implementation_Spec]] — detailed runtime modules, transport, platform
- [[Picker_and_Extraction_Algorithms]] — list/detail selection and deterministic extraction
- [[Daemon_Storage_and_Job_Spec]] — HTTP routes, SQLite, job lifecycle
- [[Agent_and_Local_AI]] — overview
- [[MCP_and_Agent_Integration_Spec]] — tool contracts, Codex and Claude
- [[Local_AI_Provider_Spec]] — LM Studio, capability checks, evaluation
- [[Architecture_Decisions_and_Open_Items]] — ADRs and resolution gates
## Data and security
- [[Recipe_and_Extraction_Contract]] — overview
- [[Recipe_Schema_Specification]] — versioned recipe/result contract
- [[Perfume_Data_Contract]] — overview
- [[Perfume_Data_and_Parent_Handoff_Spec]] — domain dictionary, normalization, staging
- [[Source_Registry]] — source rights status
- [[Threat_Model_and_Test_Plan]] — overview
- [[Security_and_Source_Policy_Spec]] — detailed controls and threat map
## Delivery and verification
- [[Roadmap_and_Backlog]] — phase overview
- [[Implementation_Master_Task_Map]] — 10 tasks, 83 ordered subtasks
- [[Verification_and_Acceptance_Matrix]] — 182 planned cases
- [[Requirement_Traceability_Matrix]] — 65/65 direct requirement mappings
- [[Release_and_Operations_Plan]] — install, operate, upgrade, rollback
## Dependencies and operations
- [[External_Tool_Registry]]
- [[Dependency_and_Platform_Plan]]
- [[Decision_Log]] / [[Change_Log]] / [[Agent_Run_Log]]
- [[2026-11-25_TKS-PLAN-001_S1_Report]] / [[2026-11-25_TKS-PLAN-001_S1_Summary]]
- [[2026-11-25_TKS-PLAN-001_S2_Report]] / [[2026-11-25_TKS-PLAN-001_S2_Summary]]

## Governance and installable integrations (S3)
- [[WORKFLOW]] / [[Prompt_and_Handoff_Templates]] — ChatGPT coordination
- [[AGENTS]] — detailed coding agent policy in 02_Coding_Agent_Workflow
- [[Git_PR_Lifecycle]] / [[Obsidian_Protocol]] / [[Session_Record_Templates]]
- [[TKS-GOV-001_Workflow_and_Reporting]] / [[TKS_PR_Workstream_Index]]
- [[Agent_Tool_Registry]] / [[Tool_Usage_Log]]
- [[Skill_Packaging_and_Usage_Modes]] — standalone extension, reusable skill, MCP, local AI
- [[2026-11-25_TKS-PLAN-001_S3_Report]] / [[2026-11-25_TKS-PLAN-001_S3_Summary]]
Governance files exist on main at ffb9468dad7e383232fa7144e9cbfdbde58835ac; merged vault contains both document sets.

## TKS-IMP-002 S5 — independent prototype verification

Independent S4 re-review PASS, M1 CLOSED, mandatory findings NONE at `99096bfdb0c5e7669223ae7686ff664f4e42069e`. Functional implementation IMPLEMENTED and synthetic prototype independently VERIFIED. Owner demo READY. S4 browser tests 2/3 reproduced PASS, headed catalogue test 1 NOT REPRODUCED. Formal acceptance outstanding and implementation publication unauthorized. [[TKS-IMP-002_Local_Fixture_Vertical_Slice]] · [[2026-12-19_TKS-IMP-002_S5_Report]] · [[08_Operations/Evidence/TKS-IMP-002/S5/Independent_Review_Closure.json]] · [[TKS_IMP_002_S5_Owner_Functional_Demo]]
