# Final Class C Amendment Delta Review: Chrome-only scope (S12 LOW-5 and S13)

**Scope:** I reviewed only the changes made after `bcf0afc`. That means the full tracked patch `Structure DB Obsidian/07_Delivery/Planning_PRs/TKS_S13_Class_C_Chrome_Only_Proposal.patch` (2,046 lines, 25 targets), the S13 package and inventory, the evidence reconciliation, the Chrome walkthrough, the 002 handoff addendum, and the affected parts of the S13 report. The governance entry files (root `AGENTS.md`, `GOVERNANCE.md`, `DEVELOPMENT_WORKFLOW.md`) were read. I did not repeat the S11 architecture/security review.

**The amendment is not ready for Owner approval yet.** Two small wording fixes in the patch are needed first. The LOW-5 security clauses pass.

## Findings

### F1 — MEDIUM (must fix): a Brave obligation is still in task 002.12

- **Where:**
  - Tracked patch, line 1640: `Implementation_Master_Task_Map.md`, row 002.12.
  - Same text in the plain after-content: `.runtime/s13/class-c/b/Structure DB Obsidian/07_Delivery/Implementation_Master_Task_Map.md:93`.
- **Requirement/test:** item 1 (no Brave obligations once the amendment takes effect); R01.05; UX-02.
- **Actual:** the work item reads "Seven-state readiness UX **including Brave pre-authorization Error presentation**".
- **Expected:** these lines all say that 002.12 fixes the shared readiness display and tests UX-02 in Chrome on Windows, with "no Brave-specific investigation":
  - UX spec, patch line 487
  - Architecture spec, patch line 868
  - handoff `TKS_IMP_002_S12_Implementation_Handoff.md:142-143`
  - `Browser_Support_Policy`, patch lines 1993-1996
- **Why it matters:** the task map controls what gets built, so this row would keep a Brave work item in a mandatory subtask after the merge.
- **Minimal fix:** reword to "Seven-state readiness UX, including the shared pre-authorization denial presentation (tested in Chrome on Windows; the earlier Brave observation is historical only); capability-specific disabled actions". The ID, order, mappings and counts stay the same.

### F2 — MEDIUM (must fix): normative references point to files that won't exist on main

- **Where (tracked patch):**
  - line 714: `[[TKS_S11_Fixture_Grant_v2_Capability_Matrix]]`
  - lines 828-829: `[[TKS_S11_Proposed_Normative_Change_Inventory]]` and `[[TKS_S11_Scoped_Manual_Pilot_Security_Gate]]`, which the text says "defines PG-MANUAL-1" and "supplies all ten entry conditions"
  - line 1299: `[[TKS_S10_Generic_DOM_Identity_and_Source_Authorization]]`, introduced by "Grant-administration restrictions in … still apply"
- **Same links in the after-content:** Architecture lines 230 and 344-345, Security line 99.
- **Requirement/test:** items 4 and 6 (an independent Class C unit built from main; proposal applicability).
- **Actual:** S13 now builds the Class C unit from main (`ca385cb`), independently of 001. All four target files sit only on the 001 branch, under `06_Engineering/Proposals/` and `07_Delivery/Planning_PRs/`, and are dated 2026-11-26, which is after main's 2026-11-25 base. None of them is among the 25 patch targets. Once merged, normative Security and Architecture text would depend on documents main doesn't have.
  - The old S12 route (amend after 001 merged) would have had these files on main, so this gap comes from the new S13 sequencing.
  - The S13 report's "Proposal links … pass" (line 174) is the author's own check on the branch tree.
- **Expected:** the definitions are already copied into the unit: Security Control3a carries G01-G10, Source_Registry carries Fixture v2, and Security/Architecture §6.1 carry the admin ban. Every normative reference on main should therefore resolve within the unit.
- **Minimal fix:** point the four links at the sections inside the unit, or explicitly list the four S10/S11 files as supporting records the Class C unit must include. Then regenerate the patch hash and the after-content hashes.

### F3 — LOW (not blocking): duplicated word in the release checklist

- **Where:** tracked patch line 1962 (`Release_and_Operations_Plan.md`).
- **Actual:** "smoke for Google Chrome on Windows Windows."
- **Fix:** remove the second "Windows" when regenerating the patch.

## Results by review item

1. **Chrome scope:**
   - Most of the 25 targets consistently make Chrome on Windows the only mandatory native target once the amendment is merged.
   - EXT-02 is kept as a historical, out-of-scope ID. It is not marked PASS, reused or deleted (patch 1866, 1787).
   - O02 is preserved as historical (patch 521).
   - OPS-02, R01.01 and R16.02 now target Chrome.
   - The shared Chromium runtime is kept, and no security control is weakened.
   - G05's "each target browser" wording now naturally means Chrome alone.
   - The only remaining Brave obligation is F1.
2. **LOW-5:** PASS.
   - The bindings table at patch 394-406 (repeated at 915-927 and 1384-1396) covers the implementation SHA and build hashes, grant ID and revision, the configuration byte hash, rights, exact HTTPS scope, the controlled environment, independent review, a separate source-rights decision, explicit Owner approvals, and the G01/G09 packet.
   - UI, commands, imports, page messages, MCP, daemon, AI, automated agents and Computer Use cannot create, modify, approve, activate, expand or extend a grant (patch 377-378).
   - Approval claims such as `isTrusted`, a local commit or `approved=true` are rejected.
   - The rule fails closed (stays BLOCKED) if an agent could substitute the configuration.
   - No actual grant is issued (patch 117, 410).
   - I found no contradiction or gap.
3. **Evidence:** PASS.
   - All results are labelled "Owner-supplied screenshot observations relayed through ChatGPT". No local image inspection is claimed.
   - Capture dates and hashes are recorded as UNKNOWN or NOT PROVIDED.
   - Only the four mouse workflows (catalogue 20, table 4, heading Manual 1, Child 3) are PASS, and only at the assertion level.
   - Exact IDs, keyboard, Parent/Child travel, filtering, security, recovery and accessibility remain PENDING.
   - The walkthrough says not to repeat the successful workflows.
   - The heading singleton is explicitly not treated as proof of the `only-record` article identity.
4. **Sequencing:** no cycle.
   - The order is: Class C from freshly verified main → review and Owner merge → separately authorized history-preserving integration into 001 → remaining Chrome acceptance → Owner accepts and merges 001 → explicit 002 instruction.
   - The package states there is no 001 prerequisite for Class C.
   - Rebase, squash and history rewrite are forbidden, and no premature receipt is created.
   - Main freshness is honestly described as "from S12, not newly performed".
   - The only applicability issue is F2.
5. **Counts:** I grep-counted the after-content table rows myself:
   - 75 rows in the requirements detail and 75 in the traceability matrix
   - 91 subtask rows (13 for 002, 11 for 003)
   - 210 rows in the verification matrix
   - the 28 COMP-01–14, AUTH-01–10 and UX-01–04 rows, all NOT RUN
   - The text correctly separates registry IDs from per-browser executions (patch 2013).
   - I did not check ID uniqueness or the 10 major tasks myself; those rely on Codex's count.
6. **Runtime and baseline:** the claims that the runtime is unchanged, the approved target paths are unchanged and the patch applies cleanly come from Codex-executed receipts. I could not execute Git or hashing myself, so I have not verified the patch SHA-256, the 66 evidence hashes, the 7 build hashes, the after-content hashes, or main's actual tree. The content matches between the tracked patch and the `.runtime/.../b` after-content at the lines I compared.

## Verdict

CHROME-ONLY SCOPE REVIEW: NOT PASS (one required correction, F1)
LOW-5 SECURITY CLAUSE REVIEW: PASS
CLASS C AMENDMENT REVIEW: NOT PASS (corrections F1 and F2 required, then a targeted re-check of those lines only)
MANDATORY PLANNING FINDINGS: 2
READY FOR OWNER AMENDMENT APPROVAL: NO (after F1 and F2 are corrected and re-checked, YES)
READY FOR SEPARATELY AUTHORIZED CLASS C PREPARATION: YES, conditional on applying F1 and F2 during that preparation and regenerating the hashes
IMPLEMENTATION AUTHORIZED: NO
EXTERNAL SOURCE APPROVAL: NO

READ_ONLY:YES; SOURCE_EDIT:NO; OBSIDIAN_WRITE:NO; GIT_COMMIT:NO; GIT_PUSH:NO; PR_CREATION:NO; MERGE:NO; PRODUCTION_MUTATION:NO.

Owner approval and merge remain the Owner's alone. I also did not write a plan file.