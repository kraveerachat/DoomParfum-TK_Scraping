---
id: TKS-S11-NORMATIVE-CHANGE-INVENTORY
project: DoomParfum-TK_Scraping
type: amendment-change-inventory
status: proposed
decision: PROPOSED — INDEPENDENT RE-CHECK AND OWNER APPROVAL REQUIRED
updated: 2026-11-26
---
# Proposed normative replacements — future Class C docs-only unit

**PROPOSED — INDEPENDENT RE-CHECK AND OWNER APPROVAL REQUIRED.** No target below is edited
in S11. The future amendment is a separate reviewable Class C docs-only unit: no runtime,
source grant activation, hosting/site access or implementation acceptance bundled with approval.
Do not create a branch/PR or assign a new major implementation task in this session.

## 1. Exact affected documents and anchors

All paths are vault-relative. Preserve every existing baseline requirement/test/subtask ID.

| Approved target | Exact anchor / future change | Acceptance check after approved edit |
|---|---|---|
| 00_Home/Master_Specification.md | §6 Release increments: conditional PG-MANUAL-1 for P1b/P2, full006 unchanged; §8 Change control: new approved amendment revision/counts only after Owner merge | No implication plan merge is source/pilot approval; counts75/91/210 only after actual amendment approval |
| 01_Product/Functional_Requirements_Detail.md | Functional requirements table: ten proposed S10 IDs with S11 revised R02.06/R13.06/07/08/R16.04 definitions; preserve existing R03.01 extraction responsibility |75 rows, distinct membership/field extraction, source-admin ban and per-operation wall-clock expiry |
| 07_Delivery/Implementation_Master_Task_Map.md |002/003 Requirements headers, scope/exclusion text, proposed eight subtask rows/dependencies and Test references acceptance lines;006/007 carried security references |91 subtasks, ten major IDs, exact replacements below; no new backend/agent prerequisite in002 |
| 07_Delivery/Requirement_Traceability_Matrix.md | Append ten new requirement mappings; R02.06 membership versus R03.01 extraction rows; AUTH-09/10 forward ownership | Every proposed requirement→subtask→component→case/security→acceptance; no orphan cases |
| 07_Delivery/Verification_and_Acceptance_Matrix.md | Add COMP-01–14,AUTH-01–10,UX-01–04 with NOT RUN status; preserve182 existing cases; add actor carried notes to SEC-18,AGENT-05/07 without claiming they ran |210 planned cases; AUTH-02 wording not universal network prevention; two new cases justified |
| 06_Engineering/Security_and_Source_Policy_Spec.md | Control details3 add scoped-manual3a; replace Control8 gate definition; add wall-clock/agent-admin constraints; Security gate evidence paragraph | Exact proposed replacement text §2 below;006 still the full automated/live gate |
| 03_Data/Source_Registry.md | Keep P1a owned fixture grant v1 verbatim; add reviewed protected Fixture Grant v2 and non-fixture request/approval boundary; no actual source approved by prose | Exact scope/capabilities/transition below; no UI seed shadowing or implicit rights expansion |
| 05_UX/UX_Interaction_Specification.md | Navigation/Sources UI, Picker state machine, List extractor and Agent UX: seven states; Checking=Awaiting Authorization reason=checking; source approval not automated | UX-01–04 and AUTH-10; no eighth state or human-identity claim from trusted event |
| 06_Engineering/Architecture_Implementation_Spec.md | Module ownership/browser lifecycle/interfaces: validated SelectionRef boundary, versioned capabilities/grants, protected fixture seed and PG control ownership | Picker owns membership; extractor owns rows/fields; no universal host-traffic control claim |
| 06_Engineering/Picker_and_Extraction_Algorithms.md | Input and record model, Group detection, Selector strategy, Extraction execution and Failure handling: pass confirmed validated members under a fresh capability check; identity/Undo and optional/deferred variants explicit | No synthetic-ID dependency, scope broadening or locator-as-authority; membership tests separate from extraction gold |
| 03_Data/Recipe_Schema_Specification.md | Recipe identity/source/grant/approval and revision lifecycle: strict versioned identity migration, fresh capability/expiry check and v1→v2 fixture revalidation | Old recipes enter draft; no source approval from imported data or replay of stale context |
| 06_Engineering/Daemon_Storage_and_Job_Spec.md | HTTP API authority/approval contract and stop/recovery conditions: no agent grant-admin route/token; current wall-clock expiry before privileged effects | No approval/capability/expiry extension exposed via daemon agent API; full006 controls retained |
| 06_Engineering/MCP_and_Agent_Integration_Spec.md | Actor authority, Tool catalog v1, Agent-driven selection flow and Acceptance: explicit prohibited grant-admin operations and007 review gate | AUTH-10 with007.04/07/08; visible UI automation is not a route around API denial |
| 06_Engineering/Local_AI_Provider_Spec.md | Planning context, Local mode flow and Acceptance: planner cannot approve/expand/extend grants; denied AI-use grants disclose no records | AGENT-07/AUTH-10; Fixture v2 AI denied, future eligible grant separately reviewed |
| 07_Delivery/Owner_and_Agent_Review_Checklist.md | Every implementation PR reviewer: exact manual-pilot packet and grant/admin expiry checks; distinguish amendment/pilot/source/implementation decisions | No acceptance assembled from unverified evidence or author self-review |

## 2. Exact Security Specification amendments proposed

### Control details3: retain current control and append3a

Retain existing exact scheme/host/port/path, redirect/DNS/IP/subresource and fixture/live
separation requirements. Append this proposed exception definition:

> 3a. A P1b/P2 compatibility pilot may proceed only under PG-MANUAL-1, after independent
> review of the exact implementation SHA responsible for source authorization/pilot integration,
> separate source-rights approval, exact approved HTTPS origin/path, dedicated controlled page
> and self-contained assets or independently reviewed restrictive CSP, observed browser request
> evidence with no unapproved redirect/asset/destination, manual bounded procedure without
> daemon/MCP/AI/automated navigation, and explicit Owner pilot approval. Attribute each control
> to extension, page, server, CSP or browser; activeTab is not universal host-page network
> containment. Any failed/unknown condition stops the pilot as BLOCKED. The current fixture
> loopback exception is not a live exception. Any owned-origin loopback proposal requires a
> separate explicit independently reviewed exception; none is adopted by this amendment.

### Control details8: proposed replacement

> 8. Independent review at exact commit verifies fail-closed semantics, negative tests, scope,
> dependencies, logs and data flow. Blocker/high findings must be resolved or handled through
> explicit reviewed scope decisions; no author self-certification. Security and source approval
> remain separate. For the narrowly scoped P1b/P2 manual pilot only, the security entry gate is
> PG-MANUAL-1 with all ten evidence conditions, configuration/SHA/grant bindings and Owner
> decision. It is not completion of TKS-IMP-006. Every other automated/live-source security
> claim remains subject to the full TKS-IMP-006 gate and its source approvals. Failure of an
> early gate leaves live compatibility BLOCKED/NOT VERIFIED; fixture-only acceptance requires
> an explicit reviewed Owner scope alternative, never a false pilot PASS or cyclic006 prerequisite.

### Add command-expiry and grant-administration controls

> Every applicable privileged command/operation checks current wall-clock expiry, grant status
> and revision, document and selection context before access, after asynchronous boundaries
> and before storage/export effect. Sleeping/restarted workers and cached grants confer no
> authority. Alarms/watchdogs are supplemental. Invalid state fails closed and triggers best-
> effort active-context cleanup; do not promise exact suspended-process cleanup or recall of
> already-permitted downloads. Source-grant approval, capability expansion and expiry extension
> are prohibited through MCP, daemon agent APIs, AI planners, recipe imports, page messages
> and automated agent/UI workflows. A trusted event is not human Owner identity. Before007
> exposes agent/browser workflows, independent security review must verify an appropriate
> Owner-controlled authority mechanism outside those agent channels. If isolation is unverified,
> keep approval/affected exposure blocked; do not invent a mechanism or trust actor labels.

### Security gate evidence: proposed paragraph replacement

> P1 retains fixture inspection/security evidence; P1b/P2 fixture extraction/storage/export
> requires explicitly reviewed protected Fixture Grant v2. Under the proposed early-pilot
> delivery path, external-origin manual pilots require PG-MANUAL-1 plus independent source
> authorization and Owner approval; reducing acceptance to offline-only needs the explicit
> reviewed Owner scope decision above, not an implicit optional-test waiver;
> no claim of general live containment. P3 pairing/API expiry, P4 runner egress/budgets/recovery,
> and the full P4b/TKS-IMP-006 independent automated/live-source gate remain in sequence.
> Before P5/TKS-IMP-007, verify agent approval isolation against actual MCP/daemon/AI/browser/
> computer-use capabilities under AUTH-10 and carried SEC/AGENT controls. P6 model, P7 parent
> handoff and P8 release gates remain unchanged. No code/plan merge is source authorization.

## 3. Exact Source Registry addition proposed

Keep the existing “P1a owned fixture grant v1” entry unchanged and historical inspect-only.
Add a protected “Fixture Grant v2 — reviewed P1b manual fixture capabilities” entry containing
the exact identity/scope/matrix/transition in [[TKS_S11_Fixture_Grant_v2_Capability_Matrix]].
It explicitly allows inspect/manual extract/local dataset/local JSON/CSV export and denies
automated navigation, AI ingestion, unapproved origins and unapproved external downloads.
Expiry remains no later than2027-11-25T00:00:00Z unless a separately reviewed protected revision.
State that only reviewed code/configuration revisions can alter protected fixture records;
ordinary Sources UI/imports cannot edit, replace or shadow them through overlapping scopes.
The future request/Owner-controlled approval workflow applies to non-fixture records only.
No v1 lease/recipe approval auto-upgrades to v2; current runtime v1 is untouched in S11.

## 4. Proposed Task Map replacement text

### P1b002 Requirements header — proposed replacement

`R03.01–04, R04.01–05, R06.01, R13, R16; add R01.05, R02.06–08, R03.05, R06.04,
R13.06–08 and R16.04 under this approved amendment.`

Retain existing002 out-of-scope exclusions for multi-page actions, nested detail, daemon and
external agent. Add: “A separately approved PG-MANUAL-1 compatibility pilot is the only early
external-origin exception; no automated/live-job generalization. Fixture delivery uses protected
v2, not v1 rights. Dynamic grant approval is not an agent-accessible UI operation.”

### P1b002 Test references line — proposed replacement

`Retain ALG-06–12, DATA-01–10, EXT-13–16, SEC-04/14/15/18/24. Add COMP-01–13 applicable,
AUTH-01–09 and UX-01–04, plus the AUTH-10 actor-isolation design/denial carry-forward;
full agent/browser exposure execution occurs under006/007. All cases execute at the exact
reviewed SHA; pending/blocked/conditional source scope is not PASS.`

Add002.09–13 exactly as the revised candidate table, with Fixture v2 in002.09 and PG-MANUAL-1
before002.13 live access. R02.06 membership is distinct from002.01/02/04 field/row extraction.

### P2/003 Requirements header — proposed replacement

`Retain R05.01–05, R06.02–03, R12.01–03 and R13. Add R01.05, R02.06–08, R03.05,
R06.04, R13.06–08 and R16.04 for the compatibility/authorization regression scope.`

### P2/003 Out of scope — proposed replacement

`Production live source-specific recipe rollout, ordinary source-grant administration/approval,
batch navigation and model generation remain out of scope. The only exception is an exact
pre-authorized dedicated manual compatibility page/recipe under PG-MANUAL-1 and its source
rights, not a self-approved grant or unrestricted production website. No daemon/MCP/AI dependency.`

### P2/003 Test references line — proposed replacement

`Retain DETAIL-01–12, RECIPE-01–08, DATA-09/10 and SEC-11/18/24. Add COMP-04–14 applicable,
AUTH-01–09 and UX-01–04 regression obligations; carry AUTH-10 prohibition to later006/007
without enabling agents here. Record exact applicability and blocked pilot outcomes.`

### Carried006/007 edits — no new subtasks

Add R13.07/08 and AUTH-10 to006 threat/authentication/independent-review acceptance and007
Requirements/Test references/007.04/007.07/007.08. No approve/expand/extend source-grant tool,
API, planner action or UI-automation escape hatch. Separate security review of actual Owner-
controlled authority is required before007 exposure. Fixture v2 AI-use denial remains; later
agent/AI-data tests need a separately approved eligible grant, never silent v2 expansion.

## 5. Counts and noncyclic execution review

Approved baseline remains65 requirements/83 subtasks/182 cases. Candidate remains75/91
requirements/subtasks and ten major IDs (00213 subtasks,00311). Add AUTH-09 and AUTH-10:
candidate verification count210,28 additions total (14 COMP+10 AUTH+4 UX). No new requirement
or subtask ID is needed; strengthen existing proposed R13.06/07/08/R16.04 and existing later
security/integration acceptance instead. Optional/deferred holdouts are variants, not new IDs.

001 acceptance/merge + approved amendment →002.09 protectedv2/contracts →002.10 identity →
002.01/02 and002.11/12 →002.03–07 →002.08/offline002.13. An early pilot additionally needs
the exact-SHA PG-MANUAL-1 packet, never full006 completion.003 follows accepted002 and its
own instruction, with003.09/10 before003.11 closure. Full006 remains after its approved
predecessors and before007 automation. If early pilot is blocked, the explicit offline-only
scope branch prevents a fabricated002→006→002 dependency; Owner must choose that branch,
not the author. No premature backend/agent dependency is added to fixture extraction.

## 6. Separate reviewable Class C amendment package

After bounded independent S11 re-check, Owner reviews this inventory plus revised candidate,
architecture, PG-MANUAL-1 and Fixture v2 matrix as a docs-only amendment. Actual normative
edits need separate authorization and verified base/branch/PR routing; no publishing today.
Record the exact approved amendment SHA after Owner merge. That event does not close001
native acceptance, approve external sources/pilots, authorize002 code or authorize production.
