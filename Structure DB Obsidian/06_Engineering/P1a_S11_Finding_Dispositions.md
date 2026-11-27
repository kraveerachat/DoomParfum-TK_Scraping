---
id: TKS-IMP-001-S11-FINDINGS
project: DoomParfum-TK_Scraping
type: planning-finding-dispositions
status: acceptance-pending
decision: INDEPENDENT REVIEW PASS — OWNER AMENDMENT APPROVAL PENDING; LOW-5 PROPOSED
updated: 2026-11-27
---
# S11 — seven architecture findings, author remediation ledger

## Current independent closure — S12,2026-11-27
Exact S11 delta review at bcf0afc independently records architecture PASS and security design PASS. Ready for Owner amendment approval YES; actual approval PENDING. Original7/7 RESOLVED, mandatory planning findings0. Attribution: [[P1a_S12_Architecture_Delta_Review_Provenance]]. This is reconciliation of actual reviewer evidence, not Codex self-closure.

| Original finding | Independent disposition | Evidence |
|---|---|---|
| HIGH-1 | RESOLVED | Exact S11 independent delta review §2, checkpointbcf0afc |
| MEDIUM-1 | RESOLVED | Exact S11 independent delta review §2, checkpointbcf0afc |
| MEDIUM-2 | RESOLVED | Exact S11 independent delta review §2, checkpointbcf0afc |
| LOW-1 | RESOLVED | Exact S11 independent delta review §2, checkpointbcf0afc |
| LOW-2 | RESOLVED | Exact S11 independent delta review §2, checkpointbcf0afc |
| LOW-3 | RESOLVED | Exact S11 independent delta review §2, checkpointbcf0afc |
| LOW-4 | RESOLVED | Exact S11 independent delta review §2, checkpointbcf0afc |

LOW-5 new LOW/nonblocking: pilot grant issuance route unspecified; fail-safe BLOCKED. [[TKS_S12_Protected_Pilot_Grant_Proposal]] proposes a protected reviewed configuration revision bound to G01/G09, explicit Owner decisions and per-operation predicates. Status: PROPOSED; Owner approval and affected-clause independent verification PENDING. No actual grant, runtime edit or implementation authorization. No new IDs/count changes. S11 author dispositions below are historical, preserved rather than relabeled as independent evidence.

## Historical S11 author dispositions

Exact original and provenance: [[P1a_S11_Architecture_Review_Provenance]]. Initial review is
architecture PASS/security CONDITIONAL with two mandatory planning findings. “Addressed” below
means **addressed in proposed documents by the author**, not independently closed or approved.
No runtime or currently approved specification changed; no proposed test executed in S11.

| Finding | Priority / mandatory planning status | Author-proposed correction and exact record | Requirement/subtask and verification | Current disposition |
|---|---|---|---|---|
| HIGH-1 | HIGH; mandatory | [[TKS_S11_Scoped_Manual_Pilot_Security_Gate]] defines PG-MANUAL-1 with all ten entry conditions, exact HTTPS model, control ownership, observed-request boundary and BLOCKED stop. [[TKS_S11_Proposed_Normative_Change_Inventory]] gives Security Control3/8 and evidence-section replacement text. No universal redirect/subresource prevention claim. Default failed pilot blocks live acceptance; reduced offline-only acceptance needs explicit reviewed Owner scope decision;006 full gate retained. | R13.06,R16.04;002.13/003.09; revised AUTH-02/COMP-13 and new AUTH-09 | ADDRESSED IN PROPOSAL; independent re-check PENDING |
| MEDIUM-1 | MEDIUM; mandatory | [[TKS_S11_Fixture_Grant_v2_Capability_Matrix]] explicitly separates immutable v1/v2 rights, exact origin/nine paths, inspect/extract/store/local export allowed only in reviewed v2; nav/AI/assets/unapproved origins denied. Protected fixture cannot be edited/replaced/shadowed in Sources UI. Revision/lease/recipe migration and002.04–07 capability checks specified. Current v1 unchanged. | R13.06/07/08;002.09; revised AUTH-01/03/04/05/06/07 | ADDRESSED IN PROPOSAL; independent re-check PENDING |
| MEDIUM-2 | MEDIUM; recommended by reviewer, required by Owner S11 | Architecture carried constraint prohibits grant approval, capability expansion and expiry extension through MCP/daemon/AI/import/page/automated-agent channels, including UI automation. isTrusted is not Owner identity. Owner-controlled authority mechanism not selected/implemented here; approval/exposure blocked if isolation unverified. Separate006 security review and007 acceptance must validate actual capabilities before agent/browser workflows. | R13.07/08;002.09; carried to006.03/06 and007.04/07/08; AUTH-04 and new AUTH-10 with SEC-18,AGENT-05/07 | ADDRESSED IN PROPOSAL; independent re-check PENDING |
| LOW-1 | LOW; Owner-required | One model only: Checking = Awaiting Authorization with typed reason=checking; no eighth state. Initial pending checks enable no privileged command; table/transitions/messages and UX-01/02/03 updated. | R01.05;002.12; UX-01/02/03 | ADDRESSED IN PROPOSAL; independent re-check PENDING |
| LOW-2 | LOW; Owner-required | [[TKS_S11_Proposed_Normative_Change_Inventory]] enumerates exact normative paths/sections and replacement Requirements/Test references/003 out-of-scope wording; includes Security/Source Registry, UX, architecture/recipe/API/MCP/agent controls and count reconciliation. No actual normative edit. | All proposed requirements;002/003 and carried006/007; formal traceability/count checks | ADDRESSED IN PROPOSAL; independent re-check PENDING |
| LOW-3 | LOW; Owner-required | R02.06 accepts only membership/selection identity; existing R03.01 owns extraction rows and fields. A validated live SelectionRef plus separate recipe/capability-authorized extraction request forms the boundary; no field/value inference in picker acceptance. Traceability/COMP-03/05 updated and COMP-14 now also maps to membership/identity. | R02.06,R03.01,R06.04;002.10→002.01/02/04;003.10 | ADDRESSED IN PROPOSAL; independent re-check PENDING |
| LOW-4 | LOW; Owner-required | Architecture wall-clock matrix checks status/revision/expiry at every applicable command/operation, after awaits and before effect/commit; covers worker sleep/restart, stale cached grant, selection and extract/store/export boundaries. Alarms/watchdogs are supplemental; no suspended-process exact-deadline or download-recall claim. | R13.08;002.09/13,003.11; expanded AUTH-03/05/06/07 and AUTH-09 | ADDRESSED IN PROPOSAL; independent re-check PENDING |

## Optional holdouts — classified, not silently made mandatory

See candidate optional-coverage table. Normal HTML tables parsed with implicit tbody are
mandatory standard-table COMP-03 coverage. Script-created direct tr without tbody and merged
cells are optional bounded diagnostics; generic merged-cell value expansion is deferred.
display:contents wrappers are optional geometry/unsupported-result holdouts. Multi-node
dl/dt/dd pairing and heading-sibling record assembly are deferred outside the single-record-
element contract. Frames/deep shadow/closed roots remain limited/deferred, with no workaround.

## Count and review handoff

Existing proposed10 requirements and8 subtasks retained. Add AUTH-09 (scoped pilot admission)
and AUTH-10 (agent grant-administration isolation):28 proposed cases, so candidate totals
75 detailed requirements /91 subtasks /210 verification cases. Approved65/83/182 unchanged;
002 remains13 proposed subtasks,003 remains11, ten major task IDs retained. New tests map
to existing future006/007 subtasks, not new early backend/agent dependencies.

Bounded independent re-check must examine all seven corrections and the exact replacement
inventory, confirm no dependency cycle/implicit rights expansion, then report its own verdict.
Only afterward may Owner approve a separately reviewable Class C docs-only amendment.
Implementation acceptance,001 native closure/merge and per-source/pilot decisions remain separate.
