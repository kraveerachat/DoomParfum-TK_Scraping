---
id: TKS-PLAN-006
project: DoomParfum-TK_Scraping
type: task
classification: PUBLIC_SAFE
status: authorized-publication-pending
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
| S1 independent amendment review | FAIL on M1–M3. Containment, protected release and acceptance gates PASS. [[08_Operations/Reports/TKS-PLAN-006/2026-12-09_TKS-PLAN-006_S1_Independent_Review_PublicSafe.txt]] |
| S2 targeted re-review | PASS at `8f9a09c87da5abce603123d9cb89276fa4d1f6f0`. M1–M3 verified, zero mandatory findings. [[08_Operations/Reports/TKS-PLAN-006/2026-12-09_TKS-PLAN-006_S2_ReReview_PublicSafe.txt]] |
| Planning publication | Authorized in S3 for one Draft PR. Protected main and rulesets verified. [[08_Operations/Evidence/TKS-PLAN-006/S3/Publication_Preflight.json]] |
| Owner merge and development rights | PENDING. Separate exact rights statement binds revised packet `3147fb3899fa9f37e9f3c5f63c9e3cb5a0c01cbf44be5f392f48276391e83370`. [[TKS_PLAN_006_S2_Synthetic_Development_Authorization]] |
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

## S2 session register

Normative SHA `8f9a09c87da5abce603123d9cb89276fa4d1f6f0` and full patch SHA-256 `f97ab1c9f11bfbe10ff38c36ff5ea27dc587fd405d17941fdd63adf32c8310fd` supersede the S1 proposal. Author changes limited to M1–M3. Targeted re-review and publication remain pending. Source rights come from an authentic Owner scope decision after amendment merge. Follow the preserved implementation entry above using the revised packet.

| Artifact | SHA-256 |
|---|---|
| [[2026-12-09_TKS-PLAN-006_S2_Report]] | `9014b1fed851e1e22d604657d7fcf7c435f1dc76e3c8b05fa2f3cfa3ad3831ae` |
| [[2026-12-09_TKS-PLAN-006_S2_Summary]] | `bf49eb7dc7d932f1df5691b6e7e20127c14c794d0f7456ba93d89dbfdfefe10d` |
| [[08_Operations/Reports/TKS-PLAN-006/2026-12-09_TKS-PLAN-006_S1_Independent_Review_PublicSafe.txt]] | `137789e8f487568cf1bc457a48c793f8df5e6c4d1ea9d8bc9775fc05f639b42d` |
| [[08_Operations/Evidence/TKS-PLAN-006/S2/Normative_Manifest.json]] | `ca63e3384915ca19a87342d3d60d1e110f81b36f7c4507124e43ae709b1ef9d7` |
| [[TKS_PLAN_006_S2_Bounded_Synthetic_Development_Decision]] | `c18f0b70572ae761db6a801c45f1b2292a32faaf46a83d0489d60dd7ab93f635` |
| [[TKS_PLAN_006_S2_Synthetic_Development_Authorization]] | `3147fb3899fa9f37e9f3c5f63c9e3cb5a0c01cbf44be5f392f48276391e83370` |
| [[TKS_PLAN_006_S2_Independent_Delta_ReReview]] | `9f8b2cc4deaa3cdc414e005c13a7c3b9d1473578a399a65753285e0c0ffc0222` |
