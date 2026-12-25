# Tk-Web-Scraper — Master Specification v0.2
Date: 2026-11-25 | Task: TKS-PLAN-001 S2 | State: PROPOSED / Gate P pending
This is the normative proposed master plan for the independent DoomParfum-TK_Scraping repository. The S1 blueprint documents remain summaries; where additional precision is needed the detailed S2 specification controls once merged. Nothing here is evidence of implemented code or permission to scrape. Decisions marked proposed require Owner merge; later material changes require a planning amendment.

## 1. Product objective
Deliver a locally installed no-subscription-required visual browser extraction workbench with independent manual mode, agent-assisted mode (Codex and Claude Code), and optional LM Studio local AI. Build reusable rules, not a single hardcoded website crawler. Enable permissioned structured data acquisition and reviewed handoff to DoomParfum By TK; no direct coupling to parent database.
The first useful deliverable is a working visual Google Chrome on Windows extension with standalone data table. The end-to-end deliverable is a bounded, auditable list-to-detail pipeline that supports multiple page sections and exports a normalized package. Every stage must be testable independently without accessing a prohibited site.

## 2. Owner-confirmed intent and proposed choices
Initial browser intent included Brave; S13 proposes superseding it with Chrome-only Windows. Other confirmed intent: visual mouse selection, list and multi-section detail extraction, separate data view, manual and agent workflows, local AI integration, independent companion repository, reuse of upstream tools, staged development and inherited Obsidian/PR workflow.
Proposed by planner: TypeScript monorepo, Node 24 LTS, MV3, Vite, HTML/CSS/TS, Fastify, SQLite, Zod/JSON Schema, Playwright library, custom MCP stdio, local provider adapter; dedicated runner profiles; original UI design; source policy default deny; versioned recipes and JSON-first results; conservative job limits. Exact dependency versions and SDK API must be verified in P1/P3 before installation. No paid service or Docker required.
Fragrantica screenshots are a reference for information shape, not an authorization grant. The previously reviewed terms restrict automated access/data uses; live extraction and restricted reuse remain NO-GO absent explicit written authorization. Build fictional fixtures and approved source adapters only. Manual user research and owned input are separate from extension automation.

## 3. How to read and review
| Review area | Canonical detailed specification |
|---|---|
| Functional product scope and requirement acceptance | [[Functional_Requirements_Detail]] |
| Human flows, screens and UI states | [[UX_Interaction_Specification]] |
| Runtime components, interfaces, platform lifecycle | [[Architecture_Implementation_Spec]] |
| Visual algorithm and extraction semantics | [[Picker_and_Extraction_Algorithms]] |
| Recipe schema, workflow DAG, versioning | [[Recipe_Schema_Specification]] |
| Local storage, job orchestration and HTTP API | [[Daemon_Storage_and_Job_Spec]] |
| MCP tools, real client integration and agent permissions | [[MCP_and_Agent_Integration_Spec]] |
| Local AI model and evaluation | [[Local_AI_Provider_Spec]] |
| Domain fields, data quality and parent staging | [[Perfume_Data_and_Parent_Handoff_Spec]] |
| Source policy, threat model and failure behavior | [[Security_and_Source_Policy_Spec]] |
| Tool selection and compatibility | [[Dependency_and_Platform_Plan]] |
| Phases and acceptance | [[Implementation_Master_Task_Map]] |
| Fixtures, traceability, release tests | [[Verification_and_Acceptance_Matrix]] |
| Installation, operational lifecycle, support | [[Release_and_Operations_Plan]] |
| Design decisions and review checkpoints | [[Architecture_Decisions_and_Open_Items]] |

## 4. End-to-end data flow
1. Owner records a verified source grant or selects an owned synthetic fixture. No grant means no extraction.
2. Manual user chooses List or Detail, enables picker on a permitted tab, selects records/fields, previews and corrects schema.
3. Extension extracts one page deterministically with no model or daemon; local table shows values, nulls, counts, provenance, and export options.
4. Owner saves a draft recipe. Validation tests on representative permitted page fixtures verify scope and expected fields.
5. For multi-page work, user explicitly pairs extension and daemon and approves the exact recipe revision, source grant and bounded job budget.
6. Agent may inspect an explicitly leased tab and suggest selection/recipe; alternatively LM Studio proposes the same typed contract. Neither can grant source rights or approve expanded scope.
7. Job engine validates policy, creates durable job, runs isolated Playwright context (or explicit tab workflow), tracks unique records and page progress, cancels or stops on limits, failures or challenges.
8. Normalizer preserves observed and missing values separately, reconciles candidate duplicates, stages uncertain records and records field-level evidence.
9. User reviews standalone data table, validation counts and quarantine, exports JSON/CSV and manifest with hashes. No automatic upload.
10. Parent adapter produces versioned import candidates. Parent team reviews live schema compatibility and source rights, dry-runs staging, owner approves separate parent change. Parent production remains untouched by TKS.
11. Operational lifecycle: retention, backups, deletion confirmation, recipe revision/retest, upgrade/rollback and audit. Scheduling is opt-in late phase only.

## 5. Separation of concerns
Manual extension does not depend on local daemon or model. Agent and local AI share policy and execution contracts but differ in planner/provider. Playwright MCP is optional interactive development tooling, not the production batch runner or the source authorization gate. External subscriptions are used through supported clients only; no proxying subscription credentials. All exported source material remains local unless explicitly approved.

## 6. Release increments
P0 docs only. P1a shell/picker; P1b list extraction and data view; P2 multiple independent detail fields and nested arrays; P3 daemon and authenticated bridge/MCP; P4a automation; P4b security review; P5 Codex and Claude integration; P6 LM Studio; P7 handoff; P8 optional advanced tools and release. Each is its own reviewable implementation task in [[Implementation_Master_Task_Map]]. All require Gate P and dependency merges for publication and acceptance. The only early local development exception is the merged [[Implementation_Master_Task_Map#PLAN-005 — bounded local P1b prototype entry]].

## 7. Definition of a complete plan
- Every R01–R17 has detailed behaviors, exclusions, a task and verification reference.
- All interfaces, data shapes, state transitions and failure semantics are specified at design level.
- Every proposed implementation task has dependencies, ordered work, test evidence, acceptance and out-of-scope boundaries.
- Security and source rights are enforced at every mode, not relegated to final release.
- Dependencies and platform assumptions are explicitly unverified where applicable.
- Report and summary are immutable per session; task status and PR link reflect real remote state.
- Reviewer must verify actual code against the merged revision, not just rely on count of lines or a checklist claim.
No runtime test passes are claimed. Owner acceptance, compatibility tests, source grants and parent schema verification are distinct gates.

## 8. Change control
S1 baseline retained; S2 expands same task and PR (class A). No source implementation or source-specific selectors. On Gate P merge, freeze accepted plan SHA. If an agent discovers scope, security, API semantics, data shape or dependency decisions materially differ, stop that portion and open/reuse a docs-only amendment. Small in-scope implementation refinements documented with actual evidence. Owner alone merges; no auto-merge.

## 9. Review cross-reference
[[Requirement_Traceability_Matrix]] connects all 75 detailed requirements to 210 planned verification cases (including conditional/deferred review). [[Owner_and_Agent_Review_Checklist]] defines review gates and first implementation handoff. The initial 17 parent requirement IDs and ten implementation task IDs are unchanged. See these references before approving Gate P.

## Class C compatibility amendment — approval packet pending
This exact documentation payload is PROPOSED, not implementation or source authorization. S11 independent architecture/security review PASS applies to its reviewed design; LOW-5 protected issuance requires the affected-clause check and Owner decision. All28 added cases are NOT RUN. Approved status changes only through Owner merge of the separately authorized Class C unit.

Retain17 requirement groups and10 major implementation tasks. Revised detail totals75 requirements,91 subtasks,210 planned cases. P1b002 has13 subtasks; P2/003 has11. First/second controlled HTTPS manual pilots need PG-MANUAL-1, exact protected pilot configuration and separate source/Owner approval. Full006 remains mandatory; no early daemon/MCP/AI dependency. If pilot entry fails, pilot acceptance is BLOCKED; offline-only scope requires explicit reviewed Owner choice.001 native acceptance/Owner merge and explicit002 instruction remain prerequisites for normal IMP-002 development and publication. A separate Owner instruction may use the merged [[Implementation_Master_Task_Map#PLAN-005 — bounded local P1b prototype entry]] for bounded local work only. No general website compatibility guarantee.

The exact identity/capability/state contracts below supersede only conflicting earlier generic descriptions; historical session evidence remains unchanged. Future material changes require Gate P again.

## S13 browser-scope amendment — pending Owner approval/merge

Google Chrome on Windows is the proposed sole mandatory native browser. Brave obligations
are proposed OUT OF SCOPE, not PASS; prior observations remain historical. This is effective
only on Class C Owner merge. All applicable source/security/lifecycle/accessibility controls
remain. Shared Chromium-compatible runtime is preserved. See [[Browser_Support_Policy]].
The Class C unit is independent of001 acceptance and must become effective first; it is not
blocked on001 acceptance/merge. Later integration into001 requires separate explicit authority,
preserved history/source/build/evidence and then remaining mandatory Chrome acceptance.

## PLAN-007 — usable-first scope

Effective with TKS-PLAN-007. The first usable release is a manual Chrome extension for sites the Owner approves, with CSV for DoomParfum. Policy: [[Security_and_Source_Policy_Spec#PLAN-007 — Owner-approved sites]]. Order and acceptance: [[Implementation_Master_Task_Map#PLAN-007 — usable-first delivery]]. Totals become 78 detailed requirements, 94 subtasks and 219 planned cases. These replace the earlier totals in this document.
