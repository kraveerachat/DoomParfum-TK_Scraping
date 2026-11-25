---
id: TKS-IMP-001-S4-REPORT
project: DoomParfum-TK_Scraping
type: execution-report
status: acceptance-pending
updated: 2026-11-25
---
# TKS-IMP-001 S4 — independent review remediation
Classification: PUBLIC_SAFE / attributed review originals retained separately.
Date: 2026-11-25 Asia/Bangkok. Evidence timestamps UTC. Agent: Codex, implementation author.
Route A / LOCAL_ONLY. Result: LOCAL VERIFIED (automated scope); ACCEPTANCE PENDING.

## TOOL DECISION
Task TKS-IMP-001 / S4; verified root TK-Web-Scraping, feat/tks-imp-001.
Owner explicitly authorized source/docs edits, existing dependency installation, tests and
local commits. No push, PR create/update, merge, security setting or production mutation.
Selected existing PowerShell/Git/Node/npm/project test tools, Context Mode for long evidence,
Caveman for concise chat, GitHub connector and official Chrome API documentation read-only.
No new external tools, dependencies, global settings or paid-service setup. No concurrent agents.
Claude's actual prior independent review guided bounded fixes; no new Claude review in S4.

## Initial state and approvals
Starting HEAD 692bfda92085a2850481d4ee4b49f4fc0297de18, clean worktree.
Prior reviewed source cd5ccc534172ddd3c4c0cc8d250049004e0e0956; source/config/test diff to
starting HEAD empty. Origin https://github.com/kraveerachat/DoomParfum-TK_Scraping.git.
Plan PR1 ca385cb07d64df2e71303df7a003990d4d7bee0f and governance PR2
ffb9468dad7e383232fa7144e9cbfdbde58835ac verified both Git ancestors and GitHub merged.
Target-repository open-PR search returned none. No implementation PR created or updated.
The existing task branch was retained; no rebase/reset/restart.

Read root/vault governance, master plan, detailed requirements, architecture, picker/UX/security,
source registry, task map/traceability/verification/checklist, canonical task, S1–S3 reports and
S3 self-review. Scope remains P1a foundation, 001.01–001.09, owned synthetic fixtures only.
No extraction, recipes, exports, daemon, AI, live source or TKS-IMP-002 work.

## Independent review preservation
Original Claude Code 2.1.330 / Opus5.5 review and supplemental result recovered verbatim
from retained prior tool-result strings, not regenerated. Two saved files compared exactly,
including removal of only the file-writer-added final LF to match the original strings.
SHA-256 computed in S4; no earlier reviewer-issued hash claimed. Both remain immutable.
Original initial severity claims are superseded by its qualifying addendum, retained unedited.
Final Owner numbering: 2 MEDIUM and 7 LOW, 0 HIGH/BLOCKER.
[[P1a_S4_Review_Provenance]] records sessions, hashes, attribution and mapping.
The prior review examined old source. Author-run S4 checks do not constitute independent closure.

## Work performed and design
1. M01: trusted page click/Enter locks the actual group or singleton target. Panel Confirm and
   Manual require the lock. A candidate revision is separate from document generation and is
   echoed from the reviewed action snapshot. Hover, scope/filter/undo/manual changes revise it.
   Stale commands reject safely; queued commands keep the old snapshot rather than silently
   adopting a newer selection. Synthetic pointer events are ignored; programmatic focus alone
   cannot steer preview. Real Tab focus and real Enter/click still work. Pending pointer work
   cannot overwrite a lock; cleanup cancels pointer/draw frames and focus timer.
2. M02: eligible content clicks/Enter cannot navigate during selecting/locked picker mode.
   Ineligible controls deliberately pass through. Cancel/Escape releases capture listeners.
3. L01: revalidation resolves the same stored scoped selector accepted by detection, checks
   eligibility/bounds and exact ordered node identities, and does not re-anchor on items[0].
   Inline synthetic fixture has multiple non-transitive optional-child patterns. Detection
   can still decline a proposal without an exact selector; global canonical clustering is
   not claimed or added.
4. L02: panel resolves its containing window with windows.getCurrent once, then queries that
   window's active tab. Popup targets are keyed by popup window ID. Official Windows/Tabs API
   documentation was checked; automated Chromium windows are not native-browser acceptance.
5. L03: integration tests import the real production broker and invoke its registered listener
   against mocked Chrome APIs. They prove the boundary reached with positive forwarding and
   no-forward/no-injection assertions. An actual isolated content-script sender is observed in
   browser. Unused scope helper and worker self-message non-proof removed; page postMessage
   remains a correctly labelled smoke check.
6. L04: closed overlay root; host hide/removal cancels promptly. Relevant scope/ancestor and
   membership mutations cancel, unrelated subtree updates preserve the lock. Batch >100 records
   or >1200 added/removed nodes in one record fails closed. Read-only CDP inspects the closed
   root for tests; no production testing bridge. CSSOM-only changes are not claimed observer
   coverage; Confirm rechecks eligibility and exact membership.
7. L05: detected lease URL mismatch directly revokes and sends document-scoped CANCEL before
   returning DENIED. Unit boundary test isolates this branch; browser pushState case additionally
   verifies prompt navigation-event cleanup using disclosed host permissions.
8. L06: switching to Manual clears incompatible history/exclusions, resets index and recomputes
   singleton total/revision. Parent/child/filter -> Manual -> Undo regression verifies consistency.
9. L07: current project/task/status/index, runbook, verification evidence and logs reconciled.
   Historical S1–S3 reports/summaries and previous review bytes preserved.

Full per-finding source/test/result/residual-risk ledger: [[P1a_S4_Finding_Dispositions]].
All nine are corrected in author verification; independent reviewer must disposition the new SHA.

## Exact changed files
Source/test checkpoint (9 paths):
- apps/extension/src/background/guards.ts
- apps/extension/src/background/index.ts
- apps/extension/src/content/index.ts
- apps/extension/src/sidepanel/index.ts
- packages/contracts/src/index.ts
- packages/picker/src/index.ts
- tests/e2e/extension.spec.mjs
- tests/e2e/picker.spec.mjs
- tests/integration/broker.test.mjs

Documentation checkpoint:
- README.md
- Structure DB Obsidian/00_Home/Project_Status.md
- Structure DB Obsidian/00_Home/Project_Index.md
- Structure DB Obsidian/06_Engineering/P1a_Implementation_Notes.md
- Structure DB Obsidian/06_Engineering/P1a_S4_Review_Provenance.md
- Structure DB Obsidian/06_Engineering/P1a_S4_Finding_Dispositions.md
- Structure DB Obsidian/07_Delivery/Tasks/TKS-IMP-001_Extension_Foundation.md
- Structure DB Obsidian/07_Delivery/Verification_and_Acceptance_Matrix.md
- Structure DB Obsidian/08_Operations/P1a_Install_and_Verify.md
- Structure DB Obsidian/08_Operations/Change_Log.md
- Structure DB Obsidian/08_Operations/Agent_Run_Log.md
- Structure DB Obsidian/08_Operations/Decision_Log.md
- Structure DB Obsidian/08_Operations/Tool_Usage_Log.md
- Structure DB Obsidian/08_Operations/Agent_Tool_Registry.md
- Structure DB Obsidian/08_Operations/Reports/TKS-IMP-001/2026-11-25_TKS-IMP-001_Claude_Review_Original.md
- Structure DB Obsidian/08_Operations/Reports/TKS-IMP-001/2026-11-25_TKS-IMP-001_Claude_Review_Addendum.md
- Structure DB Obsidian/08_Operations/Reports/TKS-IMP-001/2026-11-25_TKS-IMP-001_S4_Automated_Evidence.md
- Structure DB Obsidian/08_Operations/Reports/TKS-IMP-001/2026-11-25_TKS-IMP-001_S4_Report.md
- Structure DB Obsidian/08_Operations/Summaries/TKS-IMP-001/2026-11-25_TKS-IMP-001_S4_Summary.md

Ignored local evidence under .runtime/s4: command logs/results, failed-run copies, build hashes
and verification runner. Generated dist/test-results/profiles/browser runtimes are not staged.

## Tests: actual RED, corrections and final GREEN
Node24.22.3, npm11.19.1, reviewed lockfile unchanged, ignore-scripts=true.
Existing Playwright1.65.1 runtime registry Chromium1255/159.0.8154.6. Windows synthetic harness.
Executable npm.cmd invoked from existing Program Files/nodejs because npm was absent on PATH.

| Command | Actual result | Exit |
|---|---|---|
| node --test tests/integration/broker.test.mjs (before source fix) | 5 passed, 1 failed: mismatched-URL lease retained | 1 |
| npm run test:e2e -- --grep 'S4 L01\|S4 M0' (unchanged built source) | 5 failed as expected: stale Confirm, locked Manual path, synthetic steering, singleton navigation, optional-field revalidation | 1 |
| npm run test:e2e -- --grep 'S4 L01\|S4 M0\|EXT-12\|EXT-04' (first fixes) | 7 passed, 1 fixture targeting assertion failed | 1 |
| npm run test:e2e -- --grep 'S4 \|EXT-12' | 11 passed, no fail/skip | 0 |
| first full npm run test:e2e | 32 passed, 2 failed: older tests acted before lock revision was displayed | 1 |
| final npm run build (baseline) | Successful existing script | 0 |
| final npm ci --offline --no-audit | Clean reviewed-lockfile installation; no dependency changes | 0 |
| final npm run lint | Passed | 0 |
| final npm run typecheck | Passed | 0 |
| final npm run build | Passed | 0 |
| final npm test | 12 passed; 0 fail/cancel/skip | 0 |
| final npm run test:e2e | 34 passed (25 extension + 9 picker); 0 unexpected/skip/flaky, 92.915042s | 0 |
| final npm run test:security | 8 passed; 0 fail/cancel/skip; subset of the 12 | 0 |
| Compare-Object build-before/build-after name,sha256 | 7 outputs; 0 mismatches across clean install/rebuild | 0 |
| git diff --check; git diff --cached --check | Passed at checkpoints | 0 |
| node .runtime/check-public.mjs (source stage) | 9 intended paths; 0 secret/private-path matches or generated artifacts | 0 |

Focused tests overlap full browser suite; security subset overlaps unit/integration. Do not
sum those as independent cases. No fresh dependency audit was requested/executed in this offline
continuation; earlier audit remains historical. No native test is inferred from Chromium.

### Failures and limitations retained
- Context Mode initial batch used Bash with PowerShell syntax (exit127); explicit PowerShell
  retry indexed the required docs successfully. Missing candidate file reads were discovery
  misses, not absent required specifications.
- npm command lookup failed; existing npm.cmd11.19.1 used, no installation/global PATH change.
- Sandbox socket restrictions and an already-running TKS server prevented initial e2e starts.
  Verified its command line/loopback HTTP200, then stopped only that server via its named-pipe
  command. Subsequent browser tests used authorized process/loopback access.
- A regex without spaces was interpreted as a cmd pipe by npm.cmd (exit255); Windows-safe
  quoted argument with a space succeeded. This was not an application failure.
- Initial typecheck reported possibly undefined windows.create result; guarded before GREEN.
- First focused failure clicked a singleton child/margin while asserting the parent record ID.
  Fixture added visible record padding so the trusted click actually targets the intended article.
- First full failures reflected old tests issuing commands against a selecting snapshot just
  after a page lock. Added explicit locked-view waits; no stale-validation weakening. Preserved
  .runtime/s4/first-full logs/JSON. Final full rerun passed all 34.
- No native Chrome/Brave test or new independent review executed. No Computer Use restriction
  was bypassed. No final acceptance receipt.

## Progress and remaining gates
| Subtask | State | Evidence |
|---|---|---|
| 001.01 | DONE (automated/source) | Reviewed pins retained, clean offline ci |
| 001.02 | DONE | lint/typecheck/build and seven reproducible outputs |
| 001.03 | DONE | Owned synthetic fixtures plus inline optional-field/interaction cases |
| 001.04 | DONE (source/automated); acceptance pending in .09 | Production MV3 permissions unchanged |
| 001.05 | DONE (author automated) | Actual broker negatives, sender context, window/URL lifecycle |
| 001.06 | DONE (author automated) | Closed root, tamper/relevant mutation and geometry cleanup |
| 001.07 | DONE (author automated) | Scoped exact revalidation; independent gold and mixed fields |
| 001.08 | DONE (author automated) | Lock/revision/manual/navigation/history regressions |
| 001.09 | PARTIAL | Automation complete; native and corrected-SHA independent re-review pending |

Owner actions: use [[P1a_Install_and_Verify]] with the unmodified production build. Verify native
Chrome/Brave toolbar/Side Panel/fallback, actual activeTab grant/revocation/navigation visibility,
real pointer/Manual and singleton links, multi-window, close/reopen/worker behavior, zoom,
screen reader and focus restoration. Start the stopped fixture server with npm run fixtures:start.
Record actual versions/SHA/outcomes. Request independent Claude re-review of corrected source.
Owner acceptance/merge remain separate; future publication requires new explicit authorization
and verified scoped identity/protection. Historical identity/security blockers were not rechecked.
Do not begin TKS-IMP-002 until P1a acceptance/prerequisites are satisfied. Keep migration backup.

## Source rights, privacy and TOOL EXECUTION REPORT
Only owned synthetic fixtures, exact existing registry unchanged. Production permissions,
manifest, dependency manifests/lock and source grants unchanged. No live website access.
No original DoomParfum directory/backup writes or deletion. No secrets/raw customer data staged.
Original review's Owner-supplied working path intentionally retained for verbatim fidelity;
no credentials/auth transcripts retained. Other evidence is sanitized/public-safe.

Tools actually used: existing shell/Git/Node/npm/lint/TypeScript/esbuild/Playwright, Context Mode,
GitHub read-only, official Chrome documentation read-only. No new skill/plugin installation or
Claude process. Source stage scan passed; complete documentation stage receives the same secret
checks with the narrowly documented original-review working-path exception. Final documentation
stage scan PASS: 19 intended files, zero secrets/unknown private paths/generated files, one
exact Owner-supplied working-path exception in the original review. Record verification PASS:
11 registered hashes match (including six S1–S3 records); seven current build hashes match;
source/test worktree equals source commit. Fixture listener count verified zero after tests.
Prior immutable reports checked unchanged; record hashes indexed in canonical task. Fixture server stopped
after isolated tests. Extension output apps/extension/dist (7 files); no deployment.

Source commit: 3b0837f174402662fc968f93616f6d7c9f7c5dae.
Final documentation checkpoint: subsequent local commit containing this immutable report and
its summary/hash register; exact SHA returned in final handoff and discoverable from Git.
It cannot be inserted into its own bytes without changing the SHA. No history rewrite.
Overall READY FOR INDEPENDENT RE-REVIEW, not acceptance-ready. No acceptance receipt.

GIT_PUSH_PERFORMED: NO
PR_CREATED: NO
PR_UPDATED: NO
MERGE_PERFORMED: NO
PRODUCTION_MUTATION_PERFORMED: NO
