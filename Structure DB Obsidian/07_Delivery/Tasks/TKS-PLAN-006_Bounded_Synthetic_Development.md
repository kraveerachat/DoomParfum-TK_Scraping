---
id: TKS-PLAN-006
project: DoomParfum-TK_Scraping
type: task
classification: PUBLIC_SAFE
status: ready-for-independent-review
updated: 2026-12-09
requirements: [R13.06, R13.07, R13.08, R16.04]
planning_pr: null
---
# TKS-PLAN-006 — bounded synthetic development and test authority

Class C · local preparation · branch `plan/tks-plan-006-bounded-synthetic-development` · base `f3315fdf1847b2d752b266bb1f45817facb02207`. Unblock agent-led testing of the fixture-only workflow without per-build signing. Keep current S2 signature verifier and protected release authority.

| Gate | State and evidence |
|---|---|
| S2 independent verifier review | PASS, zero mandatory verifier-code findings. [[08_Operations/Evidence/TKS-PLAN-006/S1/Amendment_Verification.json]] |
| PLAN-006 normative preparation | DONE at `26b3e596560f47b4ff97479b3836d3f40ce9941a`, patch `08852f5e033a01f9676ad731b6e6caad6316f7db822df852da482c4b1321af08`, six files. [[TKS_PLAN_006_Bounded_Synthetic_Development_Decision]] |
| New independent delta review | PENDING. [[TKS_PLAN_006_Independent_Delta_Review]] |
| Planning publication | BLOCKED on genuine independent PASS. No remote branch/PR created in S1. |
| Owner merge and development rights | PENDING. Separate exact rights statement binds packet `6efaf5b45585815ecefebbfb94b8a8caec4a50ba689243af493fe1d4f51b02b4`. [[TKS_PLAN_006_Synthetic_Development_Authorization]] |
| Protected release v2/actual AUTH-06 | BLOCKED/NOT RUN. Current environment lacks independently verified Owner execution isolation. |

## Exact next implementation entry

After genuine PLAN-006 review PASS, authorized planning publication, Owner merge and separate exact Owner scope authorization, verify the merged revision on remote main and packet evidence. Resume `proto/tks-imp-002-fixture-vertical-slice` at `a9214c1b7289769a867bbd0a24284f2d9c2acd0a` in `.runtime/worktrees/tks-imp-002-prototype`. Verify `0d7bec665d1a00bf2243f8a0c2b0a30e133b3d4e` ancestry and S2 source/config/build hashes. Integrate approved main by a normal history-preserving local merge. Preserve append-only predecessor logs. Start 002.09 with separate entry points and fail-closed scope/lease checks. Verify positive synthetic admission, negative cases and protected artifact exclusion before running effects. Then 002.10 (record membership/SelectionRef), 002.01/02 (columns/contracts), 002.03 and 002.11 (preview/editor and exclusion/Undo before approval), 002.04 (extract), 002.05 (IndexedDB), 002.06 (workspace), 002.07 (CSV/JSON), 002.12 (readiness before walkthrough), and 002.08 (applicable walkthrough and six carried assertions). Use existing verification IDs and scope each result to its profile. Owner demo after the consolidated workflow passes or a concrete mandatory Owner gate needs resolution. Keep release AUTH-06, IMP-001 and PG-MANUAL-1 gates intact.

## Session register

| Artifact | SHA-256 |
|---|---|
| [[2026-12-09_TKS-PLAN-006_S1_Report]] | `c8c7563250b39584e90c4ccc7284f1fc64ca49bf64a7207c8ede00533492b375` |
| [[2026-12-09_TKS-PLAN-006_S1_Summary]] | `281d9ee7aef8a9d699f0e95e05a596c18e04b87fd52ca71d236f5f7fd640e017` |
| [[08_Operations/Evidence/TKS-PLAN-006/S1/Amendment_Verification.json]] | `f4399e1bcf356287ddb8a544622af3e799145166364fdff1e4b2f8fe1e804492` |
| [[TKS_PLAN_006_Independent_Delta_Review]] | `6099d6e2b4838c6bed9d91637b4d68d9c7c38f50e9512d1cdb89eb5e741b5cdd` |

The local documentation commit follows the normative commit. PLAN-006 remains unmerged and inactive.
