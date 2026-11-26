# DoomParfum TK Scraping | Tk-Web-Scraper
Local-first visual and agent-assisted extraction toolkit for DoomParfum By TK. Independent repository; manual operation remains useful without AI. Windows, Brave and Chrome first. No required paid scraping service.
**Status:** P1a source review PASS at1496b73. S8 records Owner-reported Brave Side Panel, activation and catalogue preview; Lock/Confirm, Chrome and remaining native acceptance are pending. D02/D03 LOW deferrals are Owner-accepted. No extraction/deployment; named owned synthetic fixtures only.
Start at [Obsidian index](Structure%20DB%20Obsidian/00_Home/Project_Index.md), [workflow](DEVELOPMENT_WORKFLOW.md), [agent rules](AGENTS.md).
Parent repository: https://github.com/kraveerachat/DoomParfum-By-TK (read-only for this initiative). Exchange reviewed, versioned datasets, never write parent DB directly.
Owner merged plan PR #1 at `ca385cb07d64df2e71303df7a003990d4d7bee0f` and governance PR #2 at `ffb9468dad7e383232fa7144e9cbfdbde58835ac`. Fragrantica is a reference for desired data shape only: automated access and reuse remain blocked absent written permission. See source registry.

## Master plan v0.2 (S2)
The S1 blueprint was intentionally expanded into a full proposed specification in Draft PR #1. Read [Master Specification](Structure%20DB%20Obsidian/00_Home/Master_Specification.md) first, then [Implementation Master Task Map](Structure%20DB%20Obsidian/07_Delivery/Implementation_Master_Task_Map.md), [Requirement Traceability Matrix](Structure%20DB%20Obsidian/07_Delivery/Requirement_Traceability_Matrix.md), [Verification and Acceptance Matrix](Structure%20DB%20Obsidian/07_Delivery/Verification_and_Acceptance_Matrix.md) and [Owner/Agent Review Checklist](Structure%20DB%20Obsidian/07_Delivery/Owner_and_Agent_Review_Checklist.md).
17 major requirements / 65 detailed requirements / 9 phases / 10 implementation tasks / 83 subtasks / 182 planned verification cases (including conditional/deferred reviews). This is a planning baseline, not completed runtime or tests. All source access gates remain independent.

## Governance and usage
[Governance PR #2](https://github.com/kraveerachat/DoomParfum-TK_Scraping/pull/2) and product plan [PR #1](https://github.com/kraveerachat/DoomParfum-TK_Scraping/pull/1) are merged. Read GOVERNANCE.md and the detailed policy before implementation. See [Installation and usage modes](Structure%20DB%20Obsidian/06_Engineering/Skill_Packaging_and_Usage_Modes.md) for planned entry points; only P1a is implemented here.

## Compatibility boundary
The current production extension intentionally permits named owned fixtures only. External pages are denied before content injection. The structural detector is generic, but filtering currently requires unique data-record-id attributes and live-site compatibility is unverified. See the [S9 assessment](Structure%20DB%20Obsidian/06_Engineering/P1a_S9_Initialization_and_Compatibility_Assessment.md) and [proposed P1b/P2 validation gate](Structure%20DB%20Obsidian/07_Delivery/Planning_PRs/TKS_P1b_P2_Compatibility_Amendment_Proposal.md). Neither authorizes external access.

The [S10 native closure checklist](Structure%20DB%20Obsidian/08_Operations/P1a_S10_Acceptance_Closure_Checklist.md) consolidates remaining Owner evidence. The [S10 amendment candidate](Structure%20DB%20Obsidian/07_Delivery/Planning_PRs/TKS_S10_Generic_Compatibility_Amendment_Candidate.md) is proposed only; current permissions, runtime and approved65/83/182 baseline remain unchanged.

## Run P1a

Node 24 LTS. From this repository root:

```powershell
npm ci
npm run lint
npm run typecheck
npm test
npm run build
npm run fixtures:start
```

Load `apps/extension/dist` as an unpacked extension. Open
`http://127.0.0.1:4173/fixtures/catalogue`, click its toolbar action, then Start Selection.
Hover a card, lock, review the count and confirm. Escape cancels. Stop fixtures with
Ctrl+C or `npm run fixtures:stop` in a second terminal. No data extraction/export exists.

[Complete install, automation and Chrome/Brave checklist](Structure%20DB%20Obsidian/08_Operations/P1a_Install_and_Verify.md).
[Task and current evidence](Structure%20DB%20Obsidian/07_Delivery/Tasks/TKS-IMP-001_Extension_Foundation.md).
[Implementation limits](Structure%20DB%20Obsidian/06_Engineering/P1a_Implementation_Notes.md).
