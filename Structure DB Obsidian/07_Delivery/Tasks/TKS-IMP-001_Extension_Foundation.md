---
id: TKS-IMP-001
project: DoomParfum-TK_Scraping
type: task
status: acceptance-pending
updated: 2026-11-25
planning_pr: 1
implementation_pr: null
---
# TKS-IMP-001 — Extension foundation
## S2 directory correction — current checkpoint
Class A continuation in independent TK-Web-Scraping project; branch feat/tks-imp-001.
Code 663d5a1fc0b2057a5a77d6a67b71b06b5efa6cd7; preserved S1 records b648a6523ee39fcec65839e86c2ebaaed72ac98d.
Migration/cleanup and repeated automated checks COMPLETE. 129 backup files verified;
misplaced checkout removed; both original parent Git states/worktrees unchanged.
No implementation rewrite. 8 unit/integration + 21 browser tests pass; security subset 4/4,
zero failure/skip; ci/lint/type/build/audit and fixture start/stop verified. Backup retained.
001.01–08 DONE (source/automated scope); 001.09 PARTIAL. OWNER VERIFICATION REQUIRED.
Native browser checks and independent review NOT RUN. Publication remains LOCAL_ONLY,
NOT_PUSHED, PR_NOT_CREATED, AGENT_CREDENTIAL_REQUIRED; no dedicated identity/exception.
S1 evidence remains in its immutable records. No final receipt, production, merge or next task.

## Current Task
Codex / S2 / Class A continuation / P1a. Branch feat/tks-imp-001. Code checkpoint 663d5a1fc0b2057a5a77d6a67b71b06b5efa6cd7.
Base/approved plan PR #1 ca385cb07d64df2e71303df7a003990d4d7bee0f; governance PR #2
ffb9468dad7e383232fa7144e9cbfdbde58835ac. Both merges and combined main verified.
SOURCE IMPLEMENTED / LOCAL VERIFIED (automated scope); OWNER VERIFICATION REQUIRED.
PR NOT CREATED / NOT PUSHED. No production, parent tracked-file, main or merge mutation.

## Scope / exclusions / dependencies
Workspace, fictional fixtures, MV3 shell, strict broker, overlay, bounded repeating groups
and selection lifecycle. R01.01–04 as applicable, R02.01–05, R13, R16.
No extraction/export/daemon/MCP/AI/crawling/live sites/parent integration. Both planning
gates merged; future tasks remain unstarted. Historical reports and unrelated work preserved.

## Task map and acceptance
| Subtask | Status | Evidence |
|---|---|---|
| 001.01 | DONE | Windows/Node/npm/browser versions; pinned dependencies, license/hook review and clean install |
| 001.02 | DONE | npm workspaces, TypeScript, lint, build and lockfile; all commands verified |
| 001.03 | DONE | Independently authored fixtures and gold IDs; HTTP 200 and stop exit 0 |
| 001.04 | DONE (source) | Native shell and MV3 bundle; automated UI verified; real Chrome/Brave acceptance remains in 001.09 |
| 001.05 | DONE | Typed broker, sender/document/generation checks, restart and permission cleanup tests |
| 001.06 | DONE | Overlay, scroll/resize, Escape, cancellation and repeated activation tests |
| 001.07 | DONE | Exact 20 IDs, sidebar exclusion, table, singleton, nested and missing-field/ad tests |
| 001.08 | DONE | Lock/confirm/reselect, parent/child, stable include/exclude/undo, manual fallback and keyboard tests |
| 001.09 | PARTIAL | 21 browser + 8 unit/integration tests pass; native Owner verification and independent review NOT RUN |

## Session register
| Session | Purpose | State/result | Code checkpoint | Evidence |
|---|---|---|---|---|
| S1 | Full P1a implementation and available verification | PARTIAL / acceptance pending | 663d5a1fc0b2057a5a77d6a67b71b06b5efa6cd7 | report/summary below |
| S2 | Directory correction, exact cleanup and repeated regression | Automated work complete / native acceptance pending | b648a6523ee39fcec65839e86c2ebaaed72ac98d (S1 records); S2 closeout follows | S2 report/summary below |

## Test ledger
Clean npm ci, lint, typecheck, build: exit 0. npm test: 8 pass, 0 fail/skip.
npm run test:e2e: 21 pass, 0 fail/skip/flaky (S2: 57.7 s; S1: 55.5 s). Security subset 4 pass.
npm audit: 0 vulnerabilities. Fixture HTTP 200/start/stop exit 0. Diff checks and staged
privacy scan clean. See full report for initial RED, corrected failures and exact limitations.
Native EXT-01/02 and full EXT-12 NOT RUN. Automated EXT-03–12 coverage does not establish
real toolbar/Side Panel acceptance. Independent review NOT RUN. Final receipt NOT CREATED.

## Records and evidence hashes
| Session | Record path (vault-relative) | SHA-256 | Classification |
|---|---|---|---|
| S1 | 08_Operations/Reports/TKS-IMP-001/2026-11-25_TKS-IMP-001_S1_Report.md | a9fc4b6dc8dd5f9494a80b3122d7c0e5a2453ad03baaa714800cd3a8af32ac07 | PUBLIC_SAFE / SANITIZED |
| S1 | 08_Operations/Summaries/TKS-IMP-001/2026-11-25_TKS-IMP-001_S1_Summary.md | cd478ec0601ba9f65a09c06adbbf588ffb315d99b6f0d58adcf9df523e86e584 | PUBLIC_SAFE |
| S2 | 08_Operations/Reports/TKS-IMP-001/2026-11-25_TKS-IMP-001_S2_Report.md | 96a382482fbde077374c5bea525b5ebdd5fdc81e9941b3e6ffc79655784ccf91 | PUBLIC_SAFE / SANITIZED |
| S2 | 08_Operations/Summaries/TKS-IMP-001/2026-11-25_TKS-IMP-001_S2_Summary.md | 901973112c4b03d46fa1cf4e232e4d15eb83309a527a842dc2e43473b63279d9 | PUBLIC_SAFE |

## Tools / permissions / limitations
[[P1a_Dependency_Review]], [[P1a_Implementation_Notes]], [[P1a_Install_and_Verify]].
All setup project-local; no global hooks or paid calls. Only Owner GitHub identity available;
no dedicated scoped identity or task-bounded exception. AGENT_CREDENTIAL_REQUIRED.
Main protection absent; listed ruleset disabled. Native extension installation and
interaction remain an Owner verification step. Actual browser versions verified, interaction not run.
No invented publication, independent review or acceptance. Test-only extra permissions
are isolated to ignored harness copies; production remains activeTab-only.

## Next exact action
Owner completes or authorizes the native browser checklist and establishes bounded
publishing authority. Publish one Draft PR for this existing branch; verify actual number
and remote SHA. Independent reviewer checks exact code SHA. Fix findings, finish browser
acceptance, create one final receipt only when ready, then Owner alone merges.
Do not begin TKS-IMP-002. Final documentation commit is discoverable in Git history;
the immutable report references the verified code checkpoint instead of a self-referential SHA.


## S2 handoff and backup retention
Use only the independent project. [[2026-11-25_TKS-IMP-001_S2_Report]] records migration,
cleanup boundaries, parent preservation, exact repeated checks, hashes and publication block.
[[P1a_Install_and_Verify]] provides native steps. Keep migration backup until separately
verified durable recovery/authorized publication and Owner retention review. It remains
unchanged. No direct parent write, agent merge or TKS-IMP-002. Final S2 commit is identified
in Git/final handoff rather than self-referenced inside immutable report bytes.
