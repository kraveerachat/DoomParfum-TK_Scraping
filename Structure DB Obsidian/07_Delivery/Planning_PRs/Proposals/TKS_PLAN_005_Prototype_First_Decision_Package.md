---
id: TKS-PLAN-005-DECISION
type: class-c-amendment-package
classification: PUBLIC_SAFE
date: 2026-12-05
---
# Functional prototype first and agent-led verification

Owner approves proposing a bounded development timing change. Proposed from approved main `57c0c304ac85fb9b891024d4c00e286b9ebfef26`. This is the separate reviewable docs-only unit. Effect requires actual Owner merge after independent PASS. No work on the prototype is authorized by this package alone.

## Decision and boundary

- Preserve reviewed IMP-001 runtime `e69d17d12a8c8b2e49f437a58309b1cac1b133ba` and S26 checkpoint `6ae4b35daffe114badf0ca342a81b08afda7d463` on `feat/tks-imp-001`. S24 independent review PASS, mandatory findings 0, browser 127/127. R04 Groups A/B Owner PASS. R01/R06/R09 PARTIAL and no receipt. Owner native historical loaded binary hash remains unverified. S24 hash/evidence custody is on the named implementation ancestry under `08_Operations/Evidence/TKS-IMP-001/S24/Verification_and_Review.json`. All six 002.08 carries and deadlines remain exact on that branch; no new timing deferral.
- Proposed local-only exception for existing IMP-002 002.01–002.12 on `proto/tks-imp-002-fixture-vertical-slice` based on the exact S26 ancestry plus merged approved main. Requires separate explicit Owner kickoff after this amendment merges, and exact foundation/applicable protection and source checks. No premature 001/002 receipt, PR, publish, merge, external grant or production use. After accepted/Owner-merged IMP-001, reconcile on actual main under normal gate and separate publication authority. No new branch other than the current planning branch is created in this session.
- 002.09 is the implementation entry. Protect and independently review the exact Fixture Grant v2 implementation and metadata; record explicit Owner fixture rights and per-operation authorization before enabling/testing extraction, storage or export. Existing v1 remains inspect-only. 002.10 validated membership/SelectionRef precedes field/record contracts. Keep 002.11 before extraction approval and 002.12 before 002.08. 002.13 and all external pilot gates remain on the normal route.
- Default user path suggests fields automatically from bounded relative structures, previews actual values and warnings, then performs explicitly approved deterministic extraction and local IndexedDB/Data Workspace/CSV or JSON. User-facing sample/count distinctions, missing/ambiguous values and advanced picker/manual controls remain. No cloud/daemon/MCP/model/runtime subscription dependency. Workflow inspiration implies no source-code, asset or external-source access.
- Agents validate gold outputs, browser/negative cases, persistence, downloads and reproducible evidence before Owner selects a group, sees populated rows and opens the downloaded CSV. Mandatory native-only evidence stays native, and R01/R06/R09 remain open through the applicable acceptance/pilot gates. No new registry cases: 10 tasks, 75 requirements, 91 subtasks, 210 cases, 002 has 13, 003 has 11; existing 28 additions NOT RUN.

## Exact change inventory and precedence

The canonical technical entry is [[Implementation_Master_Task_Map#PLAN-005 — bounded local P1b prototype entry]]. Workflow, task map, source registry, matrix, UX, review and roadmap clauses split local early development from later normal acceptance and publication. Prior proposal texts and independently reviewed historical records continue to describe their own comparison baselines. No change to protected grant capability contents, source registry scope, runtime or prior S26 records.

Raw LF normative patch SHA-256 `47ee4e3a79da95d11c2bac3fc0db66ec15be9876ef89b868b93f963fc593975f`. Recompute from the exact planning review SHA with `git -c core.autocrlf=false -c core.quotepath=false diff --binary --no-ext-diff --full-index <approved-main> <review-sha> -- <exact normative paths>`. Supporting records are excluded from the normative patch.

| Exact normative target | Before SHA-256 | After SHA-256 |
|---|---|---|
| `AGENTS.md` | `c07ce3de45be244bb7192b3d853e5c566d0edeeda9cc64730b659b3baf063a0f` | `819cc67d46954ab5e1b8bbe441addb320bc08eb7210e5bf39a316101013761dc` |
| `DEVELOPMENT_WORKFLOW.md` | `71dadef957cb0ed1d1179724b4ae3c0fe7aa7d0687cd9708a337860ebc4569b3` | `0acfc0a2d2192379e34ebf2a2944d06e4437f8743cd67117c2e489779bd9a1e7` |
| `Structure DB Obsidian/00_Home/Master_Specification.md` | `c937f831c34d77c1b234839b3a54d5c598f3f523051d26d88acff0d9b669652d` | `563bdc6900c29dab74f48ac89e4bde70253d870db988820e5b78371b42d98137` |
| `Structure DB Obsidian/03_Data/Source_Registry.md` | `90e5030728aac3f552cd37db25a86929d842487d8eaa898d1f51756622d7e474` | `5c0a2aafabe6425ddea814e4135609c57ba9210bc831e4b2a096f06e209e115e` |
| `Structure DB Obsidian/05_UX/UX_Interaction_Specification.md` | `528d7df36d6ea802d83050801c08a136d6d884100268429c35afd6ca807a416a` | `3f7d4fe0a745c2db97cbcca2c6c64135c1da05f22de8e81fab339b6158d0a3b5` |
| `Structure DB Obsidian/06_Engineering/Governance/01_ChatGPT_Workflow/WORKFLOW.md` | `372882b243a89aa169a913a47a7a4801264dd8588118f2a295aca2bfb5245f2f` | `fae19ddad8957123bf2a5328e8c239cbe9c95e87df40a1a58ce329c783904bbe` |
| `Structure DB Obsidian/06_Engineering/Governance/02_Coding_Agent_Workflow/AGENTS.md` | `7815513ec6003e6b80f63bd615c76c90f4624d58fa1f15f3e784e9a44f7acefd` | `b9e12567bfaf3825630c5c44f8a44b1db31f670cc23a47616f4657df84474c2d` |
| `Structure DB Obsidian/06_Engineering/Governance/02_Coding_Agent_Workflow/Git_PR_Lifecycle.md` | `03f013f276ba04396cef0f10c1451b0990c7663a350d67aef3c8a1d7554d6799` | `1ec69237c8176ee8726143f535dbd0216dfafe5fce757abce2f9e465d014833d` |
| `Structure DB Obsidian/07_Delivery/Implementation_Master_Task_Map.md` | `ae0c940797c716502a0b0b66b7b59b70be8dcbdbd82cd332bff266b6673f50f9` | `35cc3e7c5bd6630bf26605a81f22943650f166c631cd0112a9bbbc51912d030e` |
| `Structure DB Obsidian/07_Delivery/Owner_and_Agent_Review_Checklist.md` | `c0c3c3d444b9e788e8af3801f3ccb958ee94f94300baaefb369d294f7aa36c43` | `0203aa06ea09014403bb8dcf186f6d76c0d4c5eda202d8756ec0c7d78dbe19ba` |
| `Structure DB Obsidian/07_Delivery/Roadmap_and_Backlog.md` | `be0abb9690961717c5e1656ccf37aee5bbedeac4a15e73914bf7079452c77bba` | `95567dce87372d4076e4a975557d41ec200c870b5807a65cafe7e2387d4e2ca4` |
| `Structure DB Obsidian/07_Delivery/Verification_and_Acceptance_Matrix.md` | `8a2d07c054866d43f000de4ce313244cb03b87f965cfd3cf2f1adfeb3f07df62` | `c8a867a9ebd7908139b893d1650568e320dba26681a28e162a6eb38a7e85d963` |

[[TKS_PLAN_005_Targeted_Independent_Review]], [[TKS-PLAN-005_Functional_Prototype_First]].
