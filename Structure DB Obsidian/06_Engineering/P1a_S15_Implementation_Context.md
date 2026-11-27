---
id: TKS-IMP-001-S15-IMPLEMENTATION-CONTEXT
project: DoomParfum-TK_Scraping
type: integration-context
status: local-verified-acceptance-pending
classification: PUBLIC_SAFE
updated: 2026-11-28
---
# P1a implementation context after approved amendment integration

PR #3 was merged by Owner at cde0623efd2288d768bd3c2c68841b22a8303705.
Google Chrome on Windows is now the sole mandatory browser target. EXT-02 is historical
OUT OF SCOPE, never PASS. The merged planning text contains proposal-era tense; that does
not make the effective scope pending or mark planned future capabilities implemented.
Current approved registry:17 requirement groups,10 tasks,75 requirements,91 subtasks,
210 cases;002 has13 and003 has11 subtasks. All28 new cases remain NOT RUN.

## Actual P1a runtime and usage

Source review PASS at1496b73cf063806c4d728bac1fa696f9feb46c53. Native Chrome acceptance
remains incomplete. Preserve accepted D02 (>1200 focusables keyboard-preview bound) and
D03 (hover-list invalidation ends safely) LOW/nonblocking deferrals. Four Chrome mouse
workflows are Owner-relayed screenshot observations, not newly captured local screenshots:
Catalogue20, Table4, heading Manual1 and Amber Kite Child3, each locked/confirmed.
Source-policy runtime remains fixture v1 inspect-only; field extraction/store/export/v2 and
pilot architecture are approved future requirements, not active capabilities or source grants.
Filtering needs unique synthetic data-record-id in this P1a version. Fragrantica remains blocked.

From the repository root, existing commands (listed for reference, not rerun in S15):
```powershell
npm ci
npm run lint
npm run typecheck
npm test
npm run build
npm run fixtures:start
```
Production extension: `apps/extension/dist`. Existing reviewed build is retained; no rebuild
needed after a documentation-only merge. Use the existing fixture server first; avoid starting
a second listener. URL: http://127.0.0.1:4173/fixtures/catalogue. Click the extension toolbar
icon directly to authorize the current fixture tab, then Start Selection. No extraction/export.
The exact current grant v1 implementation is retained; the pre-merge Source Registry addition
below is preserved as implementation evidence, not a new normative grant or editable policy.
See [[P1a_Install_and_Verify]], [[P1a_Implementation_Notes]],
[[TKS-IMP-001_Extension_Foundation]] and [[P1a_S15_Chrome_Owner_Walkthrough_TH]].

## Integration policy

All25 approved normative payloads are retained byte-for-byte from merged main. README alone
has a factual current-state banner before that unchanged payload. Implementation-specific
README text and the six pre-existing implementation deltas below are preserved here and in
unchanged Git history. They are explicitly historical; old dual-browser obligations and
65/83/182 or proposal-pending claims do not govern current acceptance.

## Complete pre-merge implementation README (historical)

````markdown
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
````

## Pre-existing implementation deltas moved out of normative specifications (historical)

### README.md

````diff
diff --git a/README.md b/README.md
index e92a3da..b11a126 100644
--- a/README.md
+++ b/README.md
@@ -1,13 +1,40 @@
 # DoomParfum TK Scraping | Tk-Web-Scraper
 Local-first visual and agent-assisted extraction toolkit for DoomParfum By TK. Independent repository; manual operation remains useful without AI. Windows, Brave and Chrome first. No required paid scraping service.
-**Status:** PROPOSED / planning only. No runtime, verified extraction, deployment or source permission exists.
+**Status:** P1a source review PASS at1496b73. S8 records Owner-reported Brave Side Panel, activation and catalogue preview; Lock/Confirm, Chrome and remaining native acceptance are pending. D02/D03 LOW deferrals are Owner-accepted. No extraction/deployment; named owned synthetic fixtures only.
 Start at [Obsidian index](Structure%20DB%20Obsidian/00_Home/Project_Index.md), [workflow](DEVELOPMENT_WORKFLOW.md), [agent rules](AGENTS.md).
 Parent repository: https://github.com/kraveerachat/DoomParfum-By-TK (read-only for this initiative). Exchange reviewed, versioned datasets, never write parent DB directly.
-Initial plan TKS-PLAN-001 requires Owner merge. Fragrantica is a reference for desired data shape only: automated access and reuse remain blocked absent written permission. See source registry.
+Owner merged plan PR #1 at `ca385cb07d64df2e71303df7a003990d4d7bee0f` and governance PR #2 at `ffb9468dad7e383232fa7144e9cbfdbde58835ac`. Fragrantica is a reference for desired data shape only: automated access and reuse remain blocked absent written permission. See source registry.

 ## Master plan v0.2 (S2)
 The S1 blueprint was intentionally expanded into a full proposed specification in Draft PR #1. Read [Master Specification](Structure%20DB%20Obsidian/00_Home/Master_Specification.md) first, then [Implementation Master Task Map](Structure%20DB%20Obsidian/07_Delivery/Implementation_Master_Task_Map.md), [Requirement Traceability Matrix](Structure%20DB%20Obsidian/07_Delivery/Requirement_Traceability_Matrix.md), [Verification and Acceptance Matrix](Structure%20DB%20Obsidian/07_Delivery/Verification_and_Acceptance_Matrix.md) and [Owner/Agent Review Checklist](Structure%20DB%20Obsidian/07_Delivery/Owner_and_Agent_Review_Checklist.md).
 17 major requirements / 65 detailed requirements / 9 phases / 10 implementation tasks / 83 subtasks / 182 planned verification cases (including conditional/deferred reviews). This is a planning baseline, not completed runtime or tests. All source access gates remain independent.

 ## Governance and usage
-[Governance PR #2](https://github.com/kraveerachat/DoomParfum-TK_Scraping/pull/2) merged at ffb9468dad7e383232fa7144e9cbfdbde58835ac. Read GOVERNANCE.md in main and the detailed policy before implementation. Product plan PR #1 still requires Owner merge. See [Installation and usage modes](Structure%20DB%20Obsidian/06_Engineering/Skill_Packaging_and_Usage_Modes.md) for the three entry points and shared engine.
+[Governance PR #2](https://github.com/kraveerachat/DoomParfum-TK_Scraping/pull/2) and product plan [PR #1](https://github.com/kraveerachat/DoomParfum-TK_Scraping/pull/1) are merged. Read GOVERNANCE.md and the detailed policy before implementation. See [Installation and usage modes](Structure%20DB%20Obsidian/06_Engineering/Skill_Packaging_and_Usage_Modes.md) for planned entry points; only P1a is implemented here.
+
+## Compatibility boundary
+The current production extension intentionally permits named owned fixtures only. External pages are denied before content injection. The structural detector is generic, but filtering currently requires unique data-record-id attributes and live-site compatibility is unverified. See the [S9 assessment](Structure%20DB%20Obsidian/06_Engineering/P1a_S9_Initialization_and_Compatibility_Assessment.md) and [proposed P1b/P2 validation gate](Structure%20DB%20Obsidian/07_Delivery/Planning_PRs/TKS_P1b_P2_Compatibility_Amendment_Proposal.md). Neither authorizes external access.
+
+The [S10 native closure checklist](Structure%20DB%20Obsidian/08_Operations/P1a_S10_Acceptance_Closure_Checklist.md) consolidates remaining Owner evidence. The [S10 amendment candidate](Structure%20DB%20Obsidian/07_Delivery/Planning_PRs/TKS_S10_Generic_Compatibility_Amendment_Candidate.md) is proposed only; current permissions, runtime and approved65/83/182 baseline remain unchanged.
+
+## Run P1a
+
+Node 24 LTS. From this repository root:
+
+```powershell
+npm ci
+npm run lint
+npm run typecheck
+npm test
+npm run build
+npm run fixtures:start
+```
+
+Load `apps/extension/dist` as an unpacked extension. Open
+`http://127.0.0.1:4173/fixtures/catalogue`, click its toolbar action, then Start Selection.
+Hover a card, lock, review the count and confirm. Escape cancels. Stop fixtures with
+Ctrl+C or `npm run fixtures:stop` in a second terminal. No data extraction/export exists.
+
+[Complete install, automation and Chrome/Brave checklist](Structure%20DB%20Obsidian/08_Operations/P1a_Install_and_Verify.md).
+[Task and current evidence](Structure%20DB%20Obsidian/07_Delivery/Tasks/TKS-IMP-001_Extension_Foundation.md).
+[Implementation limits](Structure%20DB%20Obsidian/06_Engineering/P1a_Implementation_Notes.md).
````

### Structure DB Obsidian/00_Home/Master_Specification.md

````diff
diff --git a/Structure DB Obsidian/00_Home/Master_Specification.md b/Structure DB Obsidian/00_Home/Master_Specification.md
index 86e7e73..873d25e 100644
--- a/Structure DB Obsidian/00_Home/Master_Specification.md
+++ b/Structure DB Obsidian/00_Home/Master_Specification.md
@@ -1,3 +1,5 @@
+> Current gate reconciliation (2026-11-25): Owner merged the master plan in PR #1 at ca385cb07d64df2e71303df7a003990d4d7bee0f. Proposal-era wording below is historical; implementation compatibility, source rights and per-task acceptance gates still apply. P1a current evidence: [[TKS-IMP-001_Extension_Foundation]].
+
 # Tk-Web-Scraper — Master Specification v0.2
 Date: 2026-11-25 | Task: TKS-PLAN-001 S2 | State: PROPOSED / Gate P pending
 This is the normative proposed master plan for the independent DoomParfum-TK_Scraping repository. The S1 blueprint documents remain summaries; where additional precision is needed the detailed S2 specification controls once merged. Nothing here is evidence of implemented code or permission to scrape. Decisions marked proposed require Owner merge; later material changes require a planning amendment.
````

### Structure DB Obsidian/03_Data/Source_Registry.md

````diff
diff --git a/Structure DB Obsidian/03_Data/Source_Registry.md b/Structure DB Obsidian/03_Data/Source_Registry.md
index cd81add..590c828 100644
--- a/Structure DB Obsidian/03_Data/Source_Registry.md
+++ b/Structure DB Obsidian/03_Data/Source_Registry.md
@@ -1,4 +1,15 @@
 # Source registry — mandatory deny by default
+## P1a owned fixture grant v1
+Owner-generated fictional fixtures, authorized by TKS-IMP-001. Source ID `owned-fixtures-v1`;
+origin exactly `http://127.0.0.1:4173`; paths `/fixtures/catalogue`, `/fixtures/table`,
+`/fixtures/single`, `/fixtures/nested`, `/fixtures/mutation`, `/fixtures/navigation`,
+`/fixtures/alternate`, `/fixtures/large`, `/fixtures/stress`. No userinfo, query or fragment.
+Action: inspect visible DOM structure and stable synthetic record IDs only. No extraction,
+AI use, export, external download or live navigation. Grant expires `2027-11-25T00:00:00Z`.
+Revision requires reviewed code change; no runtime grant editor. Test evidence may be
+retained in this public-safe vault. Generated profiles/logs remain ignored and disposable.
+No third-party assets or network resources. Other localhost names/ports/paths are denied.
+
 | Source | Rights / evidence as of 2026-11-25 | Status |
 |---|---|---|
 | Owned synthetic fixtures | generated fictional data, no external network | ALLOWED for test |
````

### Structure DB Obsidian/06_Engineering/Architecture_Decisions_and_Open_Items.md

````diff
diff --git a/Structure DB Obsidian/06_Engineering/Architecture_Decisions_and_Open_Items.md b/Structure DB Obsidian/06_Engineering/Architecture_Decisions_and_Open_Items.md
index 796f4a2..5664178 100644
--- a/Structure DB Obsidian/06_Engineering/Architecture_Decisions_and_Open_Items.md
+++ b/Structure DB Obsidian/06_Engineering/Architecture_Decisions_and_Open_Items.md
@@ -1,3 +1,5 @@
+> Current gate reconciliation (2026-11-25): Owner merged the master plan in PR #1 at ca385cb07d64df2e71303df7a003990d4d7bee0f. Proposal-era wording below is historical; implementation compatibility, source rights and per-task acceptance gates still apply. P1a current evidence: [[TKS-IMP-001_Extension_Foundation]].
+
 # Decision register and open design items
 S2 detailed proposed decisions; owner delegated architecture selection but Gate P remains unmerged. Record accepted revision on merge, no silent status conversion.

````

### Structure DB Obsidian/07_Delivery/Implementation_Master_Task_Map.md

````diff
diff --git a/Structure DB Obsidian/07_Delivery/Implementation_Master_Task_Map.md b/Structure DB Obsidian/07_Delivery/Implementation_Master_Task_Map.md
index 4138e36..e26f8d6 100644
--- a/Structure DB Obsidian/07_Delivery/Implementation_Master_Task_Map.md
+++ b/Structure DB Obsidian/07_Delivery/Implementation_Master_Task_Map.md
@@ -1,3 +1,5 @@
+> Current gate reconciliation (2026-11-25): Owner merged the master plan in PR #1 at ca385cb07d64df2e71303df7a003990d4d7bee0f. Proposal-era wording below is historical; implementation compatibility, source rights and per-task acceptance gates still apply. P1a current evidence: [[TKS-IMP-001_Extension_Foundation]].
+
 # Implementation master task map — P0 through P8
 TKS-PLAN-001 / S2. Detailed review units; all proposed, not started. No runtime source before Owner merges P0. The ten implementation task IDs from S1 remain stable. Subtasks are internal checkpoints, not separate PRs by default. One task -> one branch -> one Draft PR -> one immutable acceptance receipt. If scope needs split, update task map and dependencies; material changes require planning amendment. Exact source paths below are planned, not created.

````

### Structure DB Obsidian/07_Delivery/Verification_and_Acceptance_Matrix.md

````diff
diff --git a/Structure DB Obsidian/07_Delivery/Verification_and_Acceptance_Matrix.md b/Structure DB Obsidian/07_Delivery/Verification_and_Acceptance_Matrix.md
index ccff52b..3c23e23 100644
--- a/Structure DB Obsidian/07_Delivery/Verification_and_Acceptance_Matrix.md
+++ b/Structure DB Obsidian/07_Delivery/Verification_and_Acceptance_Matrix.md
@@ -1,4 +1,60 @@
 # Verification and acceptance matrix
+
+## S9 r2 Owner evidence and diagnostic boundary
+Owner reports performed functional fixture tests passed; exact shared initialization denial/recovery is diagnosed from code and10 controlled module scenarios. Native before-Start Idle timing and advanced activeTab/window/worker/EXT-12 evidence remain PENDING. Per-case functional outcomes not itemized remain PENDING rather than inferred. Security subset9 PASS is author automated evidence, not native acceptance. [[P1a_S9_Initialization_and_Compatibility_Assessment]] and living native ledger give exact distinctions. Fourteen COMP-P scenarios are PROPOSED ONLY in [[TKS_P1b_P2_Compatibility_Amendment_Proposal]]; approved matrix expectations and source grants are unchanged.
+
+## P1a S8 native evidence checkpoint (2026-11-26)
+S8 / 2026-11-26 Asia/Bangkok / Codex / Class A / LOCAL_ONLY. Intake efe0edb3600e2cafeb6b48ec4cf4caab041e0a0b, existing feat/tks-imp-001; independently reviewed source 1496b73cf063806c4d728bac1fa696f9feb46c53 unchanged. Independent source review PASS with zero mandatory findings; no repeated implementation/review. Existing production dist7/7 matches; all28 intake evidence hashes/Git blobs match. Existing owned fixture server verified at 127.0.0.1:4173, HTTP200 on all nine approved fixtures. Brave evidence is Owner-reported: installed extension, native Side Panel, direct-toolbar authorization, Start, catalogue preview20/High/section > article, outlines and exclusion of unrelated sidebar suggestions. Outer-container preview0 is consistent with the model. Lock/Confirm remain unevidenced. Chrome N01 installation is Owner-reported PARTIAL; its remaining19 categories are NOT RUN. Owner reported TKS-Brave-Test and TKS-Chrome-Test ready with catalogue open and extension installed, but refreshed Computer Use inventory did not expose those test windows at this checkpoint; no browser input or installation was performed. D02/D03 LOW nonblocking deferrals explicitly Owner-accepted in S8; this does not accept native results or the task. See [[P1a_S7_Owner_Native_Verification]] and [[P1a_S8_Native_Walkthrough]]. 001.09 PARTIAL; final acceptance/receipt pending. No source/rebuild/publication/security/production/original-parent/backup changes or IMP-002. The local documentation checkpoint containing these records is identified by Git/final handoff rather than a self-referential SHA.
+
+Native ledger N01–N20 maps EXT-01–12/ALG-01–05 and source/isolation boundaries. Owner-reported preview is partial evidence for EXT-04/05/ALG-01; it does not pass Lock/Confirm, cleanup, activeTab revocation or full EXT-12. No mandatory native failure demonstrated; absence of execution is not PASS. Actual remaining cases are in [[P1a_S8_Native_Walkthrough]].
+
+## Historical P1a S7 acceptance boundary (2026-11-26)
+S7 / 2026-11-26 Asia/Bangkok / Class A / LOCAL_ONLY. Reviewed source `1496b73cf063806c4d728bac1fa696f9feb46c53`;
+starting docs `29c688452c3b7625e8e2bbb81b31d602fe8b7542`. Fourth independent source review PASS, mandatory findings0,
+no further source remediation required. Exact original8217 bytes SHA-256 `3161dba5a8ee045eeaf8999a8a7641fe923aa3e54b068aa9fea4253d8d45b8a6`
+in [[P1a_S7_Review4_Provenance]]. All9 original/all6 residual/D01 RESOLVED. D02 LOW deferred
+nonblocking; D03 LOW nonblocking, deferral PROPOSED for Owner acceptance. S7 rechecked7/7
+existing build hashes without rebuilding and23/23 prior evidence hashes/Git blobs. Source
+unchanged. Owned fixture server running127.0.0.1:4173; HTTP/HTML/denial checks PASS.
+Native Chrome/Brave20 categories per browser remain PENDING/NOT RUN; use
+[[P1a_S7_Owner_Native_Verification]]. Independent66 browser/13 unit/overlapping security9,
+lint/typecheck andD01 all10 regression detections are fourth-review historical execution,
+not S7 reruns. Original20 independently reproduced onS5; author21/21 onS6; freshS6 audit
+NOT RUN. Final Owner acceptance/receipt PENDING. Publication prohibited; no implementation
+PR or remote task branch observed. Current CLI Owner login only; scoped agent identity
+NOT VERIFIED; main protected=false, Ruleset-X01 disabled. No security/remote changes.
+No source/dependency edit, rebuild, production, original-parent/backup change or IMP-002.
+Final local docs checkpoint is the subsequent commit containing S7 records; exact SHA is
+returned in Git/final handoff, avoiding self-reference.
+
+EXT-01/02, real production activeTab/revocation, native lifecycle and full EXT-12 are NOT RUN. No planned case is promoted by server HTTP availability or historical harness passes. S7 worksheet maps N01–N20 separately for both browsers.
+
+
+## Historical P1a S6 execution evidence (2026-11-25)
+R02.03 / EXT-06 / ALG-04 /001.08/N01: three real stepped RED traces and ten S6 cases cover all fourteen requested behaviors; see [[P1a_S6_Finding_Dispositions]]. Source 1496b73cf063806c4d728bac1fa696f9feb46c53; clean ci/lint/typecheck/build,13 unit/66 browser/9 overlapping security PASS,7 reproducible outputs. Original20 plus exact pre-fix D01 mutations21/21 detected; before/after66+13 PASS and actual source fingerprint unchanged. [[2026-11-25_TKS-IMP-001_S6_Automated_Evidence]] / [[2026-11-25_TKS-IMP-001_S6_Mutation_Evidence]]. EXT-01/02/production activeTab and full native EXT-12 NOT RUN; D02 bound deferred nonblocking. Independent D01 re-check/Owner gates pending. Planning expectations remain unchanged.
+
+## Historical P1a S5 execution evidence (2026-11-25)
+Source c62f5edb7abea1bf6123da647a34ef3db9833595; [[2026-11-25_TKS-IMP-001_S5_Report]],
+[[2026-11-25_TKS-IMP-001_S5_Automated_Evidence]] and [[2026-11-25_TKS-IMP-001_S5_Mutation_Evidence]].
+Clean ci/lint/typecheck/build PASS; unit/integration13, browser56 (46 extension/10 picker),
+overlapping security9 PASS; zero fail/skip/flaky; audit0; seven reproducible outputs.
+All twenty exact original targeted source substitutions detected in isolated scratch;
+unmodified before/after56 browser+13 unit PASS, production source fingerprint unchanged.
+This is targeted mutation evidence, not overall coverage. N01 scope/Enter, nested/aux links,
+overlay relocation/CSSOM/gutter, queued revision, added membership and reply-document cases
+extend applicable EXT-04–12, ALG-05 and SEC boundaries. EXT-01/02, real production activeTab,
+full native EXT-12 and independent delta review remain NOT RUN. No acceptance receipt.
+
+## P1a S4 execution evidence (2026-11-25)
+The planning-era statement below describes the P0 baseline. Actual P1a execution is in
+[[2026-11-25_TKS-IMP-001_S4_Report]] and [[2026-11-25_TKS-IMP-001_S4_Automated_Evidence]],
+source 3b0837f174402662fc968f93616f6d7c9f7c5dae: 12 unit/integration, 34 browser and
+8 overlapping security-subset tests pass. EXT-04–10, ALG-01–05 and applicable SEC cases
+have automated evidence with the disclosed harness limits; this is not blanket native
+acceptance of every case. EXT-01/02, real activeTab/revocation/fallback and full native
+EXT-12 remain NOT RUN. Independent review found issues in prior source; independent
+re-review of S4 remains NOT RUN. Planned expectations below are unchanged.
+
 All test cases are PLANNED / NOT RUN. No runtime exists at P0. Tests below are planned obligations, not scripts or claimed passes. Every case has stable ID, linked requirement and task. Security tests are repeated in applicable phases. Independent reviewer checks actual test semantics and code at exact HEAD. Use owned synthetic fixtures only; deny-policy tests must not contact prohibited sites.

 ## Fixture inventory and gold outputs
````


## Navigation for three nonportable links in immutable S11 review

The original S11 independent delta-review text is unchanged. Its lines13/27/44 use
vault-root/editor-style Markdown targets that a strict relative-link resolver cannot resolve
from the report directory. All three target files exist; use these live navigation aliases:
- [[P1a_S11_Architecture_Review_Provenance]] (original editor suffix refers to line23).
- [[TKS_S11_Scoped_Manual_Pilot_Security_Gate]].
- [[TKS_S11_Fixture_Grant_v2_Capability_Matrix]].

Baseline and integrated scans each report the same three nonportable historical references;
new/current links introduce zero errors. No immutable review is rewritten to silence the scanner.
