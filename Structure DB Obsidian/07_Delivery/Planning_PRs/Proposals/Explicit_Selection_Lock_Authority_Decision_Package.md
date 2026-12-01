---
id: TKS-PLAN-004-DECISION
project: DoomParfum-TK_Scraping
type: class-c-decision-package
status: proposed-not-effective
classification: PUBLIC_SAFE
updated: 2026-12-01
---
# TKS-PLAN-004 — Consolidated explicit lock authority decision package

## Decision and status
Exact Owner direction: “Discontinue Enter-based locking from pointer-hover state.” and
“Preserve accessible keyboard selection through verified keyboard focus and Enter.”

Owner explicitly chooses mouse-first explicit lock authority: pointer-hover Enter is no
longer a locking path; accessible verified keyboard-focus Enter remains. Owner authorizes
local preparation ONLY. The exact five-document normative candidate is PROPOSED, NOT
EFFECTIVE until independent delta review and Owner merge. Runtime remediation, publication
and integration are separately gated. No source/pilot grant, acceptance or IMP-002 authority.
This unit is based on verified approved main `070897caf11adac378d9b74434bcd1e085634136`. Implementation stays at `096d35a4629a58e0c0a5334162bdd58ad2ac4ec6`,
reviewed runtime `b4f3e5d9c057dcfd0436db22537a91ba8d8446c7`. No runtime/source/config/build file copied into the planning branch.

## Why the contract must change
Actual independent S22 verdict FAIL, mandatory2 MEDIUM: F1 shadow retargeting hides embedded
element names; F2 synthetic OOPIF delivers no reliable parent boundary event. An iframe
allow-list, timer, cached coordinate hit-test or :hover cannot prove current user intent.
Do not depend on an event the parent may never receive. Preserve the original review and
existing S20/S21 findings, all old PASS and automated results; approval is not remediation.
[[TKS_PLAN_004_S22_ReReview_Provenance]]. No new full architecture review is needed.

## Proposed normative contract
Preview is not authority. Pointer hover still discovers candidates; a trusted explicit click
must validate its actual current target, connectivity, retained scope, current document/session
and applicable source authorization at lock time. Enter never uses hover, cached pointer
coordinates or an inferred pointer target. Enter alone cannot establish keyboard authority.
Keyboard navigation must explicitly establish verified current focus; Enter requires recorded
keyboard target, current focus and event-target consistency, document identity/connectivity,
retained scope and authorization. Reject redirected/script/stale/uncertain focus without
pointer fallback. Distinguish focus from pointer preview in accessible instructions. Preserve
Alt+Up/Down, Escape, Cancel, accessible controls, separate Confirm and compatible filter/Undo
history. No frame injection, child-document reads, broader permissions/CSP or source rights.

## Exact minimum normative inventory and patch binding
Exactly five targets: requirements define authority; UX defines transitions; matrix defines
assertions; traceability synchronizes those acceptance rows; task map assigns the existing
001.08/002.08 work. Architecture, source registry, pilot permissions, shared product overview
and unrelated tasks remain byte-identical to main. Visual_Workbench already specifies click
locking and generic keyboard support, so no redundant edit. No new requirement/test/task IDs.

| Path | Before SHA-256 (raw LF main blob) | After SHA-256 (raw LF candidate) |
|---|---|---|
| Structure DB Obsidian/01_Product/Functional_Requirements_Detail.md | 932ae59672f82a4cac2941cccf8db79b1cb4fccb3b6c9eae7cf5dfa734e6d240 | bbca82b87b9cd32c51e0d2ca1b72f345d59eda42ed3b45e8822bf0810077016e |
| Structure DB Obsidian/05_UX/UX_Interaction_Specification.md | 9afeb6b2aadefd33d7efe01625c54f9888319587943e0f39d3eeecd3489afaee | ba77e4d495722f9d5e8aae37b69807f7e02f0cac5094e6ef180771ebdf7af404 |
| Structure DB Obsidian/07_Delivery/Verification_and_Acceptance_Matrix.md | 152005c697995012725f9c0d2d5f90c01e99d77380ef182fb69d98c87122b518 | 5ead3621f0bd5d0ae675c184881ff94b6fd701148daab02fc160014a22070c47 |
| Structure DB Obsidian/07_Delivery/Implementation_Master_Task_Map.md | 319e180bcdc069385d02caa1ac057aad1b3cf8137c3d0f0aecee6c8aac6f1f25 | 8d4e93c0ebecb825b9cab37640c179ce594b7c6e02d5830158b35743e0dbbc31 |
| Structure DB Obsidian/07_Delivery/Requirement_Traceability_Matrix.md | b1e30e6542e94112e4ac049dd38d6273f4203d46dd01e175a9bb35e0d5ff1aa2 | c19de367d26dcaace89b142da740f5c97428aab1f8d6c6e4a12632606cc088ae |

Complete LF unified patch: [[TKS_PLAN_004_Explicit_Lock_Authority.patch]], SHA-256
`db83ff64296e3ef4cf9c19c232f8055eb1d939642289b2add11c5402973b24e7`. Verify all ten raw LF blob hashes plus complete patch, not checkout EOLs.
Supporting governance records are outside the normative patch. Machine inventory:
[[08_Operations/Evidence/TKS-PLAN-004/S1/Delta_and_Review_Manifest.json]]. Exact staged/commit inventories are recorded in the report.

## Affected requirement, task and test mapping
| Stable requirement/test or task | Affected contract |
|---|---|
| R02.01 / EXT-04 | Preview versus pointer authority; pointer Enter rejection |
| R02.03 / EXT-06, ALG-02/04 | Validated explicit click and verified-focus Enter; exact retained scope |
| R02.04 / EXT-07/08/12 | Keyboard provenance, no fallback, cancellation/history preservation |
| R02.05 / EXT-09, ALG-05 | Unchanged document/mutation invalidation; regression obligation only |
| R01.04 / EXT-10; R13.01 / EXT-11 | Unchanged worker/source authority; regression obligation only |
| 001.08/09; 002.08; future COMP-04 | Implementation/handoff, same six carries/deadline, future click/focus semantics |
| R04 / N09/C07 | Mandatory native negative; pointer Enter never locks, keyboard outside-scope rejects |
| R03 / N09/C07; R10–14 / N20/C16–17 | Six carries remain NOT RUN/PENDING; only R03 keyboard-focus wording clarified |

Registry stays10 major tasks/75 requirements/91 subtasks/210 verification cases; IMP-00213,
IMP-00311. All28 added COMP/AUTH/UX registry rows remain NOT RUN. New regression scenarios
are subcases of existing IDs, not28 newly executed cases. Dependency graph/order unchanged.

## Six existing carry-forwards — no extra deferral
| Existing ID | Status | Unchanged owner/deadline | Interaction clarification |
|---|---|---|---|
| R03, N09/C07, EXT-12 | NOT RUN / DEFERRED under effective PR4 | 002.08 before002 acceptance/affected002.13 pilot | Additional positive nested Enter requires verified keyboard focus |
| Remaining R10, N20/C16 | PENDING / DEFERRED | same002.08 deadline | Non-security keyboard reachability; existing focus controls remain |
| R11, N20/C17 | NOT RUN / DEFERRED | same002.08 deadline | Screen reader |
| R12, N20/C17 | NOT RUN / DEFERRED | same002.08 deadline | Zoom80/100/125% |
| R13, N20/C17 | NOT RUN / DEFERRED | same002.08 deadline | Panel width |
| R14, N20/C17 | NOT RUN / DEFERRED | same002.08 deadline | Light/dark contrast |
Full EXT-12 remains PARTIAL. No automatic further deferral. D02/D03 accepted LOW dispositions
remain; LOW Undo observation is nonmandatory and unchanged, not new runtime scope/carry item.
No security gate is moved. Historical Enter observations retain original input semantics;
they do not become revised-focus positive results without evidence.

## Bounded future runtime remediation plan — NOT AUTHORIZED HERE
1. After amendment merge, separately authorize history-preserving integration into existing
   IMP-001 and one bounded remediation. Bind exact base/runtime SHA and seven build hashes.
2. In content `lockFromEnter`, eliminate the pointer/cache/elementFromPoint authority branch.
   Enter consumes only verified keyboard authority from the current selection generation;
   validate actual current focus/event target, document/connectivity, scope and authorization.
   Keyboard navigation establishes authority, Enter alone never does. Clear incompatible
   authority on pointer interaction, focus departure/redirection, scope invalidation and end.
   Do not infer absence of a pointer event means continued authority. Cancel pending preview
   before evaluating input; preview scheduling must not restore authority or approval.
3. Inspect clickTarget/selectClick/lock as the actual explicit pointer path: trusted event,
   current target/document, retained scope and source checks. Do not lock from cached preview
   or unsupported embedded targets. Keep normal/Ctrl/middle suppression and separate Confirm.
4. Use generic trusted boundary invalidation for preview/authority cleanup where observable,
   including retargeted shadow hosts. Keep open/closed shadows opaque; no closed-root probing,
   cross-origin reads or child injection. F2 is solved by authority separation, not detection.
5. Add owned synthetic scratch probes: plain same-origin and shadow-open/closed frames,
   rapid/rested/stepped entry; loaded iframe/object/embed with observed load/hit traces;
   synthetic cross-origin OOPIF route fulfillment/zero external egress and no-event condition.
   Test-only parent CSP variance stays in isolated copied responses, never shipping fixture
   server/config/permissions. Record unsupported setup as NOT RUN, not coverage. Include
   no parent event plus Enter in pointer mode, return to valid LI, explicit click and fresh
   verified keyboard navigation positives. Native Chrome evidence is separately labelled.
6. Negative controls: Enter in pointer mode both inside/outside retained group; invalid or
   redirected focus, script focus/untrusted events, focus to frame/scope-external controls,
   wrong document/generation, detached targets, navigation/mutation, authorization revocation,
   pending frame, Cancel/Escape/restart and panel/worker recovery. Require Selecting2,
   ul > li, note-a excluded, exact note-b/c, Confirm disabled, unchanged URL/Amber root and
   compatible Undo/exclusion history. Nothing rejected can restore old authority/approval.
7. Retain all legitimate mouse and verified keyboard positive behavior, Parent/Child, Alt
   scope controls, Confirm and filter/Undo. Update prior pointer-hover-Enter positive tests
   explicitly to rejection plus independently established keyboard-focus positives; preserve
   historical85/13/9 results, do not delete controls to make tests green. Do not redesign R06
   or nonmandatory LOW Undo. Map assertions to existing EXT/ALG IDs and expose exact traces.
8. Run RED/GREEN, full applicable browser/unit/security/lint/typecheck/build and reproducible
   seven-hash checks at the new runtime SHA. Targeted independent review covers F1/F2,
   authority/modality/focus/click transitions and affected lifecycle/history boundaries only.
   Native R04 post-fix remains required after review. No broad repeated source/architecture
   review, no automatic publication or acceptance receipt.

## Exact remaining native gates and minimum valid closure
Snapshot from IMP-001 S22 ledger at `096d35a4629a58e0c0a5334162bdd58ad2ac4ec6`; original ledger/screenshots remain on that branch.
No new native execution/screenshot inspection. No duplicate already demonstrated workflows.
| Assertion | Effective mapping | Established evidence | Outstanding requirement |
|---|---|---|---|
| R01 | N07/N08,C06; EXT-06/ALG-04 | Selecting nested detection, panel Parent20/Child3 and focused AltUp/Down Owner PASS | Three fresh article/heading/page approach origins not individually evidenced; PARTIAL |
| R06 | N11,C09; R02.04/EXT-12 | Static Include/Exclude/Undo and explicit Reselect reset PASS; Locked-retarget procedure unsuitable | Natural changed-target history integrity in Selecting lacks native proof; PARTIAL, no presumed runtime defect |
| R09 | N17,C14; R01.04/EXT-10 | Exact worker Stop/Restart and fresh Catalogue20/Confirm recovery Owner PASS | Worker-specific stale-authority rejection unproved; same-window inspector tab switch independently revokes; PARTIAL |
| R04 | N09,C07; R02.03/04,EXT-06/12 | Original native FAIL; automated correction incomplete F1/F2 | Native post-final-fix NOT RUN; explicit pointer-mode Enter rejection and current-focus outside-scope denial remain mandatory |
R02/R05 exact S20 PASS, R07/R08/R15 Owner PASS and R16 conditional N/A preserved. Aggregate
N08/N11 are not closed by their narrower R02/R05 PASS. Independent S22 full85 PASS does not
waive remaining native gates. No new native screenshot originals were locally inspected.

Minimum valid path: exact delta review then Owner merge and separately authorized integration/
runtime remediation; independent source re-review at new SHA; reconcile already genuine native
records first, then only missing mandatory assertions at final build. Owner has requested no
repeat of the R01 routes or R09 Stop procedure; do not ask again. Without sufficient genuine
evidence, they stay PARTIAL and block acceptance. Any proposal to accept an evidence mix in
place of a required native assertion is a separate explicit evidence-policy Owner decision
and, if material, a separately reviewed Class C amendment. None is proposed or approved in
this patch. No blanket waiver, automatic acceptance or repetitive walkthrough.

## Approval and publication sequence
1. Independent Claude Code delta review of five normative blobs/patch and targeted security
   contract. Prior reviews remain historical; this proposal review PENDING.
2. Owner approves exact content and separately authorizes planning publication. Recheck live
   main/PR/protection and dedicated scoped identity or a new task-bounded exception. Expired
   PLAN-002/003 identity exceptions do not apply. Normal planning-branch push/Draft PR only.
3. Owner alone merges Class C. No dependency on accepting unaccepted IMP-001 first.
4. Separately authorize preserved-history integration and bounded runtime remediation on001;
   follow review/native gates above. No acceptance receipt until all applicable gates close.
5. Owner001 acceptance/publication/merge and then separate002 authorization. Fixture v2,
   pilot/security/source prerequisites remain independent; no grants are issued here.

Owner decisions now: approve exact interaction amendment after review; authorize publication
only in a later instruction; if no additional genuine native evidence exists, decide whether
to request a separate narrow evidence-policy proposal or keep acceptance blocked. Runtime
authorization is not inferred from this planning choice. PRODUCTION_MUTATION:NO.
