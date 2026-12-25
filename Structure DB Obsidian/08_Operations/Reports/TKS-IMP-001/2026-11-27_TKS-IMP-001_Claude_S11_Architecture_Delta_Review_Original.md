# S11 independent architecture delta review

All seven S10 findings are resolved in the proposal documents, and no mandatory planning finding remains. I found one new LOW, which does not block approval. This review approves the architecture only: it does not authorize implementation, a pilot or any source.

## 1. Git state and evidence
- **Checkpoint:** HEAD is `bcf0afc5ca61b6fd65e4f77ff9b3096650b69b0a`, one commit after `a677726`, which it descends from.
- **Runtime unchanged:** no changes under `apps/`, `packages/`, `tests/`, `scripts/` or the package files since `1496b73`.
- **Approved specs unchanged:** Master_Specification, Functional_Requirements_Detail, `03_Data`, `05_UX`, Architecture, Picker, Security, Task Map, Traceability Matrix and Verification Matrix have zero diff since `a677726`.
- **Previous records:**
  - The S7 ledger and the Agent, Change, Decision and Tool logs only had lines added.
  - The S10 report was not modified.
  - The S10 candidate and proposal are living proposal documents and were revised in place. The original S10 candidate is preserved in Git at `a677726`; its blob hash `a1955548…` matches the old register entry.
- **Provenance:** [P1a_S11_Architecture_Review_Provenance.md:23](06_Engineering/P1a_S11_Architecture_Review_Provenance.md:23) records hash `8cece7ce…`, which matches the actual `…Claude_S10_Architecture_Review_Original.md`.

## 2. Finding dispositions

| Finding | Disposition | Evidence |
|---|---|---|
| **HIGH-1** (early pilot vs. security gate) | **RESOLVED** | See below. |
| **MEDIUM-1** (Fixture Grant v2) | **RESOLVED** | See below. |
| **MEDIUM-2** (agents approving grants) | **RESOLVED** | See below. |
| **LOW-1** (Checking state) | **RESOLVED** | Checking means Awaiting Authorization with `reason=checking`, consistently across the candidate R01.05 row, Architecture §8, and UX-01/02/03. A search found no use as an eighth state, and no privileged command runs during checks. |
| **LOW-2** (normative change list) | **RESOLVED** | Inventory §1 lists 15 target documents with anchors. §4 gives replacement text for the 002/003 Requirements headers, Test references and 003 out-of-scope wording, plus the carried 006/007 edits with no new subtasks. |
| **LOW-3** (picker vs. extraction) | **RESOLVED** | Architecture §2.1: R02.06 covers membership only and R03.01 covers rows and fields. A validated SelectionRef is a reference, not permission. Extraction needs its own recipe and capability check. COMP-03/05 split picker and extractor assertions. |
| **LOW-4** (expiry at every operation) | **RESOLVED** | Architecture §6.2 has a seven-row table covering START through Undo, worker sleep or restart, content resume, extraction, storage commit, export and the pending queue. Alarms only supplement the checks, and the limits of what can be undone are stated honestly. |

**HIGH-1** — [TKS_S11_Scoped_Manual_Pilot_Security_Gate.md](06_Engineering/Proposals/TKS_S11_Scoped_Manual_Pilot_Security_Gate.md):
- §2 lists ten entry conditions, G01–G10. They cover:
  - review of the exact implementation SHA;
  - source rights;
  - exact HTTPS origin and path;
  - controlled page, assets and CSP;
  - observed request evidence in each browser, with no unexpected destinations;
  - manual-only operation, with no dependency on later systems;
  - an Owner pilot approval bound to the exact SHA, grant and hashes;
  - continuous wall-clock admission checks.
- Each condition fails to BLOCKED.
- §3 assigns each control to the extension, page, server, CSP, browser or reviewer. It states the extension cannot guarantee interception of host-page requests.
- No loopback exception is adopted.
- §5 keeps the full IMP-006 gate mandatory and avoids a 002→006→002 dependency cycle. Dropping to offline-only needs an explicit Owner scope decision.
- Inventory §2 supplies replacement text for Security Control 3a and 8, plus the gate-evidence paragraph.
- AUTH-02 has been reworded: it now checks the observed pilot setup, not that all host-page traffic is prevented. AUTH-09 is new.

**MEDIUM-1** — [TKS_S11_Fixture_Grant_v2_Capability_Matrix.md](06_Engineering/Proposals/TKS_S11_Fixture_Grant_v2_Capability_Matrix.md):
- v2 allows inspection, manual extraction, local IndexedDB storage and local JSON/CSV export.
- It denies automated navigation, AI ingestion, asset download, unapproved origins and secrets.
- It keeps the same origin and nine paths, with expiry no later than 2027-11-25.
- The Sources UI and imports cannot edit, replace or shadow it, including through overlapping scope.
- On migration from v1:
  - all v1 leases and approvals are revoked;
  - recipes go back to draft;
  - a fresh browser gesture is needed.
- 002.09 must happen before 002.04–07, and each of those subtasks has a mapped denial control.
- v1 is unchanged.

**MEDIUM-2** — Architecture §6.1, Inventory §2 and §4:
- Agents cannot approve grants, expand capabilities or extend expiry through MCP, the daemon, AI, imports, page messages or automated UI and computer-use workflows. Agents may only prepare requests.
- `isTrusted` and self-declared Owner labels are explicitly not accepted as proof of Owner authority.
- The review requirement is carried forward to 006.03/06 and 007.04/07/08. Those subtask IDs and SEC-18 and AGENT-05/07 exist in the approved documents. AUTH-10 is new.

## 3. Integrity checks

| Dimension | Approved (verified) | Proposed (verified) |
|---|---|---|
| Major task IDs | 10 | 10 |
| Detailed requirements | 65 | 75 (10 new rows) |
| Subtasks | 83 | 91 (002: 13, 003: 11) |
| Verification cases | 182 | 210 (28 new: 14 COMP, 10 AUTH, 4 UX, all NOT RUN) |

- **IDs:** all 28 cases are unique and none collide with the 182 existing prefixes.
- **Traceability:** a parser check found every requirement's tests exist, and every case maps to at least one requirement. No case is orphaned.
- **Two new cases:**
  - AUTH-09 checks each of the ten pilot conditions individually and the BLOCKED/offline outcome.
  - AUTH-10 checks that agents and UI automation cannot administer grants, and that the authority mechanism is reviewed before 007.
  - Both cases are justified and attach to existing proposed requirements, without new requirement or subtask IDs.
- **Dependencies:** the order is 001 merge plus approved amendment → 002.09 → 002.10 → 002.01/02, 002.11/12 → 002.03–07 → 002.08/13 → 003. There is no cycle and no early dependency on the daemon, MCP or AI.

## 4. New findings

**LOW-5 (new, non-blocking): how the pilot grant gets issued is not defined.**
- **Where:** Architecture §6 step 3 and §6.1 ("keep dynamic approval/activation BLOCKED" until an Owner-controlled authority mechanism is reviewed; none has been chosen), read against Pilot Gate G02 ("current immutable grant revision").
- **Effect:** as written, the 002.13/003.09 HTTPS pilot cannot be reached in practice. Nothing defines how its grant is created.
- **Why it is not mandatory:** it fails safe. The pilot stays BLOCKED, and the Owner still has the offline-only option.
- **Recommended fix in the Class C edit:** issue the pilot grant either as a protected, reviewed configuration revision (like Fixture v2) bound into the G01/G09 packet, or require the Owner-authority mechanism to be chosen within 002.09.

**Observation (no finding):** the living task-note hash register replaced its S10 rows with S11 entries. The S10 values can still be recovered from Git at `a677726`.

Optional holdouts are classified rather than made mandatory: `display:contents`, script-created rows without tbody and merged cells are optional, while dl/dt/dd records, heading-sibling records and shadow DOM are deferred. That classification is acceptable.

## 5. Gates still open (none in planning)
1. Owner approves the amendment, followed by a separately authorized Class C docs-only PR and Owner merge.
2. 001 native acceptance closes and its branch is merged.
3. A separate 002 implementation instruction is issued against the approved amendment SHA.
4. Fixture Grant v2 gets Owner approval and review at the exact implementation SHA.
5. Each pilot passes PG-MANUAL-1 and gets separate source rights and Owner approval. The full 006 gate and the agent-isolation review before 007 are still required.

## 6. Verdict
```
ARCHITECTURE REVIEW: PASS
SECURITY DESIGN REVIEW: PASS
MANDATORY PLANNING FINDINGS REMAINING: 0
READY FOR OWNER AMENDMENT APPROVAL: YES
AMENDMENT APPROVAL: PENDING
IMPLEMENTATION AUTHORIZED: NO
EXTERNAL SOURCE / PILOT APPROVAL: NO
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