# Independent Architecture Review: S10 Generic Compatibility Amendment

## 1. Checkpoint and documents
- HEAD is `a677726cd637ca2c09ad43911bd86721bf6fefd3` on `feat/tks-imp-001`. The tree is clean.
- Reviewed runtime `1496b73` exists and is an ancestor of HEAD.
- Merged baselines: PR1 `ca385cb`, PR2 `ffb9468`.
- **Approved and normative:** Master_Specification, Functional_Requirements_Detail, Implementation_Master_Task_Map, Verification_and_Acceptance_Matrix, Security_and_Source_Policy_Spec, Source_Registry, UX_Interaction_Specification.
  - The only branch edits to these files since `ca385cb` are reconciliation and evidence notes, plus the fixture grant v1 entry. None of them amend the normative content.
- **Proposed only:** the Amendment_Candidate, the Generic_DOM_Identity proposal, the S9 assessment and the P1b/P2 proposal. All are labelled PROPOSED or NOT RUN.
- **Baseline counts, parsed from the actual tables:** 65 detailed requirements, 83 subtasks, 182 verification cases.
  - The +10 / +8 / +26 deltas are correct, giving 75 / 91 / 208.
  - None of the new IDs (R01.05, R02.06–08, R03.05, R06.04, R13.06–08, R16.04) collide with existing ones. COMP, AUTH and UX are new test prefixes.
  - All ten task IDs are kept.

## 2. Generic DOM architecture: sound
- **Covered well:**
  - Tables use tbody rows with thead/tfoot separated out.
  - Grid and Flex are treated as layout, not identity, and CSS visual reordering is disclosed.
  - Repeated div, article, section and li elements are supported.
  - Nested groups are covered by COMP-04. Optional or inconsistent fields affect confidence and coverage only (COMP-05).
  - Records without IDs, without data-record-id or with generated classes still work through live tokens (COMP-06/11).
  - Dynamic DOM is covered by renderRevision plus the existing conservative subtree stop (COMP-07/10).
- **No fixture-specific assumption remains in the proposed contract.** Current code still requires data-record-id (S9 table, row 131). 002.10 explicitly removes that requirement.
- **Gaps (optional):** `display:contents` wrappers (no geometry), tables built by script without tbody, rowspan/colspan, dl/dt/dd records and heading-sibling records. Shadow DOM and frames are honestly declared limitations.

## 3. Identity and recipe reliability: sound
- Live identity and durable identity are cleanly separated:
  - Live tokens live in a WeakMap in the isolated world and are never written to the DOM. They are bound to source, grant, tab, document, generation, session, candidate revision and render revision.
  - Durable keys are versioned and namespaced, and act as locators, not authority.
- Identical records are explicitly marked non-replayable, with no fake ordinals.
- Undo restores selection data under a fresh revision, never old authority.
- Saved exclusions need an explicit Apply after unique resolution. There is no positional fallback.
- Requiring a strict upgrade of the message-contract version is correct.

## 4. Source authorization and security
- Seven layers are separated: activeTab, app approval, inspect, extract, store, export and navigation.
- Least privilege, deny-by-default, immutable grant revisions, expiry and revocation invalidation, and a ban on self-approval through imports or pages are all preserved.
- No all_urls or blanket host permissions are requested. Fragrantica stays blocked, and navigation stays unimplemented until 005.
- The pilot gate is defective (see HIGH-1).

## 5. UX: mostly sound
- The seven states map well to the observed problem. In Brave, an expected authorization denial currently shows as Error. 002.12 and UX-02 fix that correctly, in both browsers, without reopening 001.
- The manual, local-first flow (Request → Review → fresh toolbar gesture) is practical with no backend or AI.
- The approved UX state machine (`idle | START denied | error`) and the current enum `['idle','selecting','locked','error']` will change. This is listed in the change set.

## 6. Dependencies and task map
- The order is internally consistent: 002.09 → 002.10 → 002.01/02 → 002.11/12 → 002.08 → 002.13. 003.11 runs last.
- No early dependency on the daemon, MCP or AI.
- A few edits needed after approval are not enumerated (LOW-2).

## 7. Verification matrix
- Every requirement maps to at least one case, and every case maps back to a requirement. COMP-14 traces only to R16.04 (minor).
- All 26 cases are NOT RUN, and no execution is claimed.
- AUTH-02's wording conflicts with the design (HIGH-1).

## 8. Findings

**HIGH-1: The live pilot conflicts with the approved security gate.**
- **Location:** Candidate §3, rows 002.13 / 003.09; §4 AUTH-02, COMP-13; §5.
- **Affects:** R13.06, R16.04.
- **Conflict:** Security_and_Source_Policy_Spec §8 says no external source pilot until security and source gates are passed separately, and §3 says loopback is rejected in live mode and the fixture exception may never be reused. The candidate places an external-origin pilot in P1b/P2, before 006 (network containment). It never defines what "security gate passed" means for that pilot, and it never defines where an "Owner-controlled origin" is hosted (public host? loopback is forbidden).
- **Internal conflict:** AUTH-02 asserts that redirects and subresources "cannot escape". Design §7 concedes that an activeTab extension cannot control page traffic.
- **Correction:** add an explicit amendment to Security spec §8 that defines a scoped "P1b/P2 pilot security gate". Entry criteria:
  - independent review of 002.09 at the exact SHA;
  - observed request evidence;
  - the page's own CSP or self-contained assets as the actual control;
  - a hosting model that is not loopback, or a separately reviewed owned-origin exception;
  - stop if any of these fails.
- Reword AUTH-02 to "verified for the pilot page / blocked otherwise". The alternative is to move live origins to after 006.

**MEDIUM-1: The fixture grant v1 capabilities are not revised.**
- **Location:** Source_Registry (fixture grant v1: "No extraction, export"; "no runtime grant editor"); Candidate 002.09 ("fixture seed stays protected").
- **Risk:** under the new capability predicates, deny-by-default blocks the baseline 002.04–07 fixture extraction, storage and export. That leaves two bad options: implicit broadening, or test bypasses.
- **Correction:** explicitly plan fixture grant v2 (inspect, extract, store, export on the owned fixtures, still no navigation or AI) as a reviewed code change in 002.09. Also state that the runtime Sources UI replaces "no runtime grant editor" for non-fixture sources only.

**MEDIUM-2: Later automation could click the approval UI.**
- **Location:** Design §6, step 3.
- **Risk:** the 007 Codex/Claude browser and computer-use phases could drive the trusted Sources UI and approve sources. The design acknowledges this, but nothing enforces it later.
- **Correction:** add a carried-forward constraint and a test hook. Grant approval must not be reachable through any daemon, MCP or agent channel, and 007 must re-review approval against agent-driven input before it is accepted. This is recommended, not blocking.

**LOW-1: The initial "checking" display is not one of the seven states.**
- **Location:** Design §8.
- **Correction:** define it as Awaiting Authorization with `reason=checking`, or as a transient pre-status.

**LOW-2: Task-map edits after approval are not listed.**
- **Location:** Candidate §7.
- **Correction:** name the edits explicitly:
  - add the new requirement IDs to the 002/003 Requirements headers;
  - add the new cases to the "Test references" acceptance lines;
  - amend the 003 Out-of-scope line ("Live source-specific recipe, source grant approval").

**LOW-3: R02.06 and R03.01 overlap.**
- **Correction:** state their boundary: picker membership vs. extraction rows.

**LOW-4: The MV3 service worker may be asleep when a grant expires.**
- **Correction:** check expiry against the clock at every command, not only through an alarm.

**OPTIONAL:** add holdouts for `display:contents`, tables without tbody, rowspan and dl records. Plan future shadow-DOM support.

## 9. Required amendments
Fix HIGH-1 and MEDIUM-1 in the candidate before Owner approval. MEDIUM-2 and the LOWs are recommended. P1a runtime findings were not reopened.

## 10. Verdict
```
ARCHITECTURE REVIEW: PASS (DOM/identity/UX/task design)
SECURITY DESIGN REVIEW: CONDITIONAL — HIGH-1, MEDIUM-1 open
MANDATORY PLANNING FINDINGS: 2
READY FOR OWNER AMENDMENT REVIEW: NO (YES after HIGH-1 + MEDIUM-1 corrected)
AMENDMENT APPROVAL: PENDING
IMPLEMENTATION AUTHORIZED: NO
READ_ONLY: YES
SOURCE_EDIT: NO
OBSIDIAN_WRITE: NO
GIT_COMMIT: NO
GIT_PUSH: NO
PR_CREATION: NO
MERGE: NO
LIVE_SCRAPING: NO
PRODUCTION_MUTATION: NO
```