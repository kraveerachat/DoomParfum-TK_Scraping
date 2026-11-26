---
id: TKS-IMP-001-S9-R2-REPORT
project: DoomParfum-TK_Scraping
type: execution-report
status: acceptance-pending
classification: PUBLIC_SAFE / SANITIZED
updated: 2026-11-26
---
# S9 continuation — native results and compatibility analysis

2026-11-26 Asia/Bangkok / Codex / Class A continuation / LOCAL_ONLY.
Result: analysis complete; native acceptance PARTIAL/PENDING. This new report preserves the
committed S9 preparation report and summary unchanged. Actual starting HEAD a42af789816900c16bda4f86d887dcaea6047753; the
Owner referenced older017aad2, so current Git was verified rather than reset. Branch
feat/tks-imp-001, clean intake; remote DoomParfum-TK_Scraping. Reviewed source 1496b73cf063806c4d728bac1fa696f9feb46c53 unchanged.

## TOOL DECISION / authorized scope
Read actual runtime, existing tests, approved P1a/P1b/P2 requirements/task/verification/source
specifications and native ledger. Existing Node/PowerShell/Git/Context Mode selected for
bounded diagnostic analysis. Tools AVAILABLE/VERIFIED for executed operations; no install.
Computer Use NOT USED; no independent review rerun. Documentation/local checkpoint YES,
source/manifest/dependency/permissions/approved-plan/production/parent mutation NO. Future
material scope is a proposed amendment, not code or an approved plan change.
Read-only PR1/2 fetch confirms approved merges; no open implementation PR. No identity/security
setting revalidation or remote writes. No source/permission expansion or Fragrantica access.

## Owner native evidence and clarification
Owner initially reports cases passed in both browsers except initial state. Follow-up gives
the exact Brave message **Click the extension toolbar on this fixture to authorize its current tab.**
Direct toolbar action plus Start restores Selecting and correct catalogue20. Chrome Idle then
Selecting is confirmed by Owner. Owner did not observe whether Brave cleared Error before Start.
Owner explicitly says advanced cases were not individually recorded: activeTab revocation,
multiple-window isolation, worker recovery, screen reader, zoom and contrast. No screenshots,
actual About-page versions or per-case assertions were supplied in this continuation.
Historical installed binary versions158.0.8127.38 Chrome /158.1.100.59 Brave remain file observations.

The ledger retains aggregate functional PASS as Owner-reported and marks only explicit
activation/state/Brave20 observations PASS. Unitemized table/nested/Lock/Confirm/filter/link/
navigation/cleanup outcomes remain PENDING details, not assumed failed or forced to rerun.
Advanced cases explicitly unverified are PENDING. S8 accepted D02/D03 deferrals remain intact.
Source review PASS does not substitute for native evidence or approve additional deferrals.

## Initialization diagnosis and actual reproduction
See [[P1a_S9_Initialization_and_Compatibility_Assessment]] for exact file/line traces.
The message comes from background101 after approved active-source validation, where no valid
matching per-tab application lease exists. Side Panel81 displays rejected STATUS as Error.
It is an expected recoverable denial, not evidence that injection or the detector crashed.
Worker reset/stale URL/missing prior activation and asynchronous toolbar lease creation can
lead to this condition. No Brave-specific branch is present. The native evidence cannot
distinguish which lease history/timing occurred; Chrome may simply be in a different readiness state.

Command node .runtime/s9-analysis/diagnose.mjs, exit0:10/10 controlled scenarios on actual
reviewed background/Side Panel modules with mocked browser APIs/minimal DOM. I02 reproduces
the exact Owner Error and recovers **Idle before Start** after toolbar handler + next STATUS,
with zero injections until Start. I03 proves the shared delayed-write ordering, I04 stale lease,
I05 startup revocation, I06 different popup mapping error, I07/08 pre-injection source denial,
I09 different missing-URL error, I10 different actual injection-failure message; I01 positive idle/selecting.
Zero network requests; no browser grants/profiles/manifests modified. START content reply is mocked,
so this is not native Brave timing or actual DOM detection evidence. Production source hashes
match before/after. Existing npm run test:security exit0,9 passed, zero fail/skip. Overlap is
disclosed; these are not19 independent/native/coverage tests. No failed diagnostic attempt.
Lint/typecheck/build/full browser suite/audit NOT RERUN: reviewed runtime/build unchanged and
bounded diagnostics suffice for this analysis. Seven build hashes and33 intake evidence hashes verified.

## External-site denial and generic capability
Fragrantica was not contacted. Current policy allows only127.0.0.1:4173 and nine named fixture
paths. Toolbar lease creation and START both require authorization before isolated top-frame
executeScript; content checks again. Manifest has no automatic content_scripts or persistent
host_permissions. Lack of overlay is consistent with deliberate source denial and no injection,
regardless of an activeTab gesture. The external DOM was never evaluated by this diagnosis;
no claim about that site's selector compatibility can be made.

Detector core has no fixture class/ID/name selectors: it groups DOM siblings by tag/role/child
signatures with scoped selectors. Grid/Flex structures are technically layout-independent,
but representative Flex/live-site evidence is absent. Include/Exclude depends on valid unique
data-record-id; many real pages lack that fixture contract. Relevant dynamic changes invalidate
selection; only mounted DOM is visible. Pagination aggregation, virtualized harvesting, cross-frame/
deep shadow traversal and general external source support are not P1a capabilities. Bounds
and D02/D03 remain explicit. High is a structural heuristic, not a measured accuracy probability.

## Proposed early compatibility gate
[[TKS_P1b_P2_Compatibility_Amendment_Proposal]]:14 provisional COMP-P cases, independently
authored gold/holdout fixtures (Grid/Flex/table/nested/optional/IDs/dynamic/pagination/virtualization/
bounds/origins), and at most2 approved origins with2 named pages/origin,100 mounted records/page.
Recommend first authorized Owner-controlled origin during P1b, second/detail variants during P2.
No auto-navigation/scroll/job/AI expansion; activeTab and exact grant boundaries preserved.
PROPOSED/NOT APPROVED/NOT RUN. Accepted Master Plan untouched; separate Class C/Gate P and
per-source written rights required before material code/live access. Fragrantica remains NO-GO.

## Remaining mandatory evidence and handoff
001.01–08 remain DONE in reviewed source/automated scope;001.09 PARTIAL. Owner should supply
specific already-performed outcomes rather than restart implementation: exact group counts,
Lock/Confirm (click and Enter), Parent/Child, filters/Undo, link prevention/cancel/mutation,
full/same-document/tab navigation, plus native About/profile/installed-build metadata.
Explicitly unverified activeTab revocation, multiple windows, worker/panel recovery and full
EXT-12 keyboard/focus/screen-reader/zoom/contrast remain mandatory PENDING. Fallback applicability
and exact before-Start readiness timing require explicit disposition, not fabricated PASS.
No new mandatory source defect demonstrated; the generic Error badge is a potential bounded
UX improvement, not a fix made or separately authorized here. No final receipt.
Before002: complete001 evidence/Owner acceptance and approved merge dependency; separately
authorize publication with identity/protection gates if desired; separately approve the proposed
amendment/source grants and new task. No automatic002, live scraping, production or backup deletion.

## Exact changed-file inventory
- README.md
- Structure DB Obsidian/00_Home/Project_Index.md
- Structure DB Obsidian/00_Home/Project_Status.md
- Structure DB Obsidian/06_Engineering/P1a_Implementation_Notes.md
- Structure DB Obsidian/06_Engineering/P1a_S9_Initialization_and_Compatibility_Assessment.md
- Structure DB Obsidian/07_Delivery/Planning_PRs/TKS_P1b_P2_Compatibility_Amendment_Proposal.md
- Structure DB Obsidian/07_Delivery/Planning_PRs/TKS_PR_Workstream_Index.md
- Structure DB Obsidian/07_Delivery/Tasks/TKS-IMP-001_Extension_Foundation.md
- Structure DB Obsidian/07_Delivery/Verification_and_Acceptance_Matrix.md
- Structure DB Obsidian/08_Operations/Agent_Run_Log.md
- Structure DB Obsidian/08_Operations/Change_Log.md
- Structure DB Obsidian/08_Operations/Decision_Log.md
- Structure DB Obsidian/08_Operations/P1a_S7_Owner_Native_Verification.md
- Structure DB Obsidian/08_Operations/Reports/TKS-IMP-001/2026-11-26_TKS-IMP-001_S9_r2_Report.md
- Structure DB Obsidian/08_Operations/Summaries/TKS-IMP-001/2026-11-26_TKS-IMP-001_S9_r2_Summary.md
- Structure DB Obsidian/08_Operations/Tool_Usage_Log.md

## TOOL EXECUTION REPORT / local checkpoint
Sixteen documentation paths; actual diagnostic scripts/results stay ignored under.runtime/s9-analysis.
Old immutable reports/reviews, runtime, build, dependencies and both original projects/backups
preserved. Diff/privacy/hash/source/allowlist checks precede the local documentation commit.
Final checkpoint SHA is returned in Git/final handoff without self-referential report bytes.
GIT_PUSH_PERFORMED: NO. PR_CREATED: NO. PR_UPDATED: NO. MERGE_PERFORMED: NO.
PRODUCTION_MUTATION_PERFORMED: NO. LIVE_SCRAPING_PERFORMED: NO.
