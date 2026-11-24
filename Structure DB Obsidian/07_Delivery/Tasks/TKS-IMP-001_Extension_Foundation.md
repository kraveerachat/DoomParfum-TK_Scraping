---
id: TKS-IMP-001
project: DoomParfum-TK_Scraping
type: task
status: in-progress
updated: 2026-11-25
planning_pr: 1
implementation_pr: null
---
# TKS-IMP-001 — Extension foundation

## Current Task
Codex / S1 / Class B / P1a. Branch `feat/tks-imp-001` starts at current main
`ca385cb07d64df2e71303df7a003990d4d7bee0f` (plan PR #1 merge).
Governance PR #2 merge `ffb9468dad7e383232fa7144e9cbfdbde58835ac` is an ancestor.
GitHub reports both PRs merged. No existing implementation branch or PR at intake.
Root governance pointers already reconciled in planning S3; stale status wording will be updated here.
IN PROGRESS; no production, parent tracked-file, main, source extraction or merge mutation.

## Scope and boundaries
Implement workspace, fictional fixtures, MV3 shell, typed broker, hover overlay,
bounded deterministic repeating groups and selection lifecycle. No field extraction,
export, daemon, AI, MCP, crawling or live websites. Only the exact owned fixture origin
and named paths may be inspected. Preserve historical reports and unrelated repositories.

## Plan and expected evidence
| Subtask | Scope | State | Expected evidence |
|---|---|---|---|
| 001.01 | Environment/dependencies | IN PROGRESS | Versions, licenses, hook review, lockfile |
| 001.02 | Workspace/build | PLANNED | lint/type/test/build and clean install |
| 001.03 | Fixture server | PLANNED | Loopback, independent gold identifiers |
| 001.04 | MV3/UI shell | PLANNED | EXT-01–03, SEC-24 |
| 001.05 | Broker/lifecycle | PLANNED | EXT-09–11, SEC-01/18 |
| 001.06 | Hover overlay | PLANNED | EXT-04/05/07/08 |
| 001.07 | Repeating groups | PLANNED | ALG-01–05 |
| 001.08 | Selection controls | PLANNED | EXT-06/07/08/12 |
| 001.09 | Verification | PLANNED | Automated suites; separate real Chrome/Brave evidence |

Requirements R01.01–04 (connection claims bounded to P1a), R02.01–05, R13, R16.
Meaningful TDD: independent fixture oracles first; actual RED/GREEN recorded only if observed.
Independent review and Owner browser acceptance required before final receipt.

## Tools and permission state
PowerShell/Git, GitHub connector read operations, Caveman, Context Mode, Node 24,
npm at explicit local installation path. Project-local dependencies to be reviewed before install.
Connected GitHub identity is Owner; dedicated scoped publishing identity NOT VERIFIED.
Publication will remain local unless governance-compliant identity/exception is established.

## Session register
| Session | Purpose | State | Starting SHA | Evidence |
|---|---|---|---|---|
| S1 | Complete P1a implementation and available verification | IN PROGRESS | ca385cb07d64df2e71303df7a003990d4d7bee0f | Report/summary pending |

## Risks and remaining work
Actual Chrome/Brave toolbar and Side Panel acceptance requires separate evidence.
Default deny, stale document rejection, cleanup and worker recovery are mandatory.
Next: review dependencies, create independent fixture expectations and focused tests, implement.
