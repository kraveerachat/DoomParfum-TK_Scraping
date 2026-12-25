---
id: TKS-S10-COMPATIBILITY-AMENDMENT-CANDIDATE
project: DoomParfum-TK_Scraping
type: planning-amendment-candidate
status: proposed
decision: PROPOSED — INDEPENDENT RE-CHECK AND OWNER APPROVAL REQUIRED
updated: 2026-11-26
---
# Generic compatibility and authorization — complete amendment candidate

**PROPOSED — INDEPENDENT RE-CHECK AND OWNER APPROVAL REQUIRED. NOT IMPLEMENTED. ALL NEW CASES NOT RUN.**
Prepared under TKS-IMP-001/S10 as requested documentation. It is not an accepted Master Plan
revision, source grant, implementation instruction, PR or receipt. The approved v0.2 baseline,
ten implementation task IDs and reviewed001 runtime remain unchanged. S9's fourteen COMP-P
ideas are reviewed/refined below; that proposal remains preserved as historical evidence.
Independent architecture/security review of this candidate must precede implementation
approval; author planning is not independent approval.

## 1. Amendment rationale, boundaries and owner choices

P1a source review passed; its remaining native evidence is consolidated in
[[P1a_S10_Acceptance_Closure_Checklist]]. Do not repeat completed tests or reopen approved
components without a demonstrated mandatory defect. Brave's authorization Error is diagnosed
as a shared expected-denial presentation issue; before-Start native timing remains unknown.
D02/D03 accepted P1a deferrals stay unchanged. No001 receipt now.

The detector core is structural, but live application authorization is fixture-only and
filtering currently relies on data-record-id. Broader compatibility must remove that future
identity dependency while preserving exact document/node/grant integrity. Complete design:
[[TKS_S10_Generic_DOM_Identity_and_Source_Authorization]].

Recommend generic identity/authorization/UX work in002, first authorized Owner-controlled
origin before002 acceptance, then a second independent origin/detail layouts before003
acceptance. This is an explicit scope change:002.08 currently demonstrates offline extraction;
003 currently excludes live source-specific recipe/source grant approval. The candidate
proposes a bounded exception for Owner-controlled or explicitly authorized compatibility
pages plus a trusted source-management request UI, not arbitrary production-site recipes. Manual pilots require the explicit proposed Security Specification exception PG-MANUAL-1; source approval is not available to agents or an unauthenticated UI event. Owner
may choose offline-only delivery instead; live compatibility then remains NOT VERIFIED.
Do not silently redefine the approved exclusions.

No automatic pagination/scroll harvesting, daemon, AI, third-party account access, crawling,
parent integration or paid dependency is moved forward. Automated navigation stays unimplemented
until005. Fragrantica stays blocked absent the independent written-rights/grant/implementation
gates. No external website is selected or accessed in S10.

## 2. Proposed requirements and complete traceability

All ten IDs below are new **proposed** detailed requirements under existing major groups.
Existing R01–R17 and all65 detailed baseline requirements remain in force. Component names
refer to future responsibilities; no runtime paths are created or edited now.

| Proposed requirement | Definition and acceptance criterion | Existing requirements refined | Task / proposed subtask | Affected components | Proposed verification | Mandatory security constraints |
|---|---|---|---|---|---|---|
| R01.05 | Typed seven-state readiness UX; Checking is Awaiting Authorization with reason=checking, never an eighth state; distinguish expected denial from failure and clear Confirmed on context/edit change | R01.01/02/04,R02.03/05 | 002 /002.12;003.11 regression | contracts, broker, Side Panel, Sources request UI | UX-01,UX-02,UX-03,UX-04 | No message-string authority or privileged command before validated readiness; trusted event not Owner identity |
| R02.06 | Generic repeating-group membership/selection identity only across tables/Grid/Flex/repeated elements; exact gold members or explicit ambiguity; extraction rows/field values belong to R03.01 | R02.01/02/03/05; validated handoff to R03.01 | 002 /002.10,002.13;003.09 | picker, DOM adapter, validated SelectionRef | COMP-01,COMP-02,COMP-03,COMP-04,COMP-05,COMP-06,COMP-11,COMP-14 | Bounded membership; no field-value/extraction inference or global fallback |
| R02.07 | Live opaque record/scope tokens bound to actual node, source/grant/tab/document/generation/revision; cloned/recycled/cross-document tokens reject; no required data-record-id | R02.03/05,R13.01/02 | 002 /002.10;003.10 | contracts, content identity map, broker | COMP-06,COMP-07,COMP-10,AUTH-07,AUTH-08 | Selector/key/ordinal is not authority; revalidate current exact member set before action |
| R02.08 | Token-based include/exclude and bounded contextual Undo; valid same-document changes reproducible; stale histories cannot restore old authorization, revision or another record | R02.04/05 | 002 /002.11;003.10 | content selection history, Side Panel, recipe intent | COMP-04,COMP-06,AUTH-07,AUTH-08,UX-04 | Fresh monotonic revision for Undo; clear incompatible snapshots; no positional fallback or minimum-selection bypass |
| R03.05 | Display mounted/current DOM coverage honestly; dynamic/replaced content needs safe reselection; pagination/virtualization do not imply full dataset or automatic navigation | R03.01/03/04,R02.05 | 002 /002.10,002.13;003.09 | picker, preview/result metadata, warnings | COMP-07,COMP-08,COMP-09,COMP-10,COMP-11,UX-01 | No silent truncated total, background traversal or unapproved feature activation |
| R06.04 | Versioned durable identity/locator and saved exclusion intent resolve uniquely under a fresh document/grant/recipe review; identical/ambiguous keys require manual reselection; raw tokens are never replayed across documents | R06.01–03,R13.01/05 | 002 /002.10,002.11 and existing002.05;003.10 | recipe/schema, local persistence, key/selector resolver | COMP-06,COMP-10,COMP-14,AUTH-07,AUTH-08 | Strict imports/versioning, explicit storage rights for derived values, no silent selector broadening or approval carryover |
| R13.06 | Separate activeTab/app approval and inspect/extract/store/export/nav; reviewed protected Fixture v2 permits future manual fixture extraction/storage/export, while early HTTPS pilot needs all PG-MANUAL-1 conditions | R13.01/02/03/05,R03.04,R04.04 | 002 /002.09,002.13;003.09,003.11 | source-policy/contracts, protected grant seed, broker, operation gates | COMP-12,AUTH-01,AUTH-02,AUTH-05,AUTH-06,AUTH-09 | Deny by default; no v1 broadening/UI fixture shadowing or claim of universal host-traffic prevention |
| R13.07 | Sources requests stay pending until appropriate Owner-controlled authority; source approval, capability expansion and expiry extension unavailable through MCP/daemon/AI/import/page/automated-agent or UI workflows; protected fixture grant read-only | R13.01/02/05,R01.02 | 002 /002.09;003.11; carried006.03/06 and007.04/07/08 | Sources request UI, authority boundary, grant registry/audit, future actor/API policy | AUTH-03,AUTH-04,AUTH-10,UX-03 | isTrusted or actor=owner is not human proof; if authority isolation unverified, approval/affected agent exposure BLOCKED; no backend dependency introduced in002 |
| R13.08 | Current wall-clock expiry/status/revision and context checked at every applicable command and operation, after awaits/before effects; revoke/edits invalidate leases/queue/approvals despite MV3 sleep/restart/cached grants | R13.01/02,R01.04,R02.05 | 002 /002.09,002.10;003.10,003.11; carried006/007 | broker, content guards, grant storage, extraction/storage/export boundaries | AUTH-03,AUTH-05,AUTH-06,AUTH-07,AUTH-08,AUTH-09,AUTH-10 | No alarm-only authority, stale completion or Undo of revocation; do not promise suspended cleanup or recall of completed exports |
| R16.04 | Independent gold and bounded native source/template evidence; early pilot enters only through PG-MANUAL-1 at exact reviewed implementation SHA, rights/CSP/request evidence and Owner pilot decision; failed/unknown conditions BLOCKED | R16.02/03,R13.03/05 | 002 /002.13;003.09,003.11 | holdouts, scoped pilot packet, native/network evidence, independent review | COMP-01–14,AUTH-01–10,UX-01–04 | HTTPS controlled pages preferred, no live loopback exception adopted; full006 gate remains; explicit offline-only scope decision required for reduced acceptance |

Architecture adds no bypass for existing source/document/lease binding, trust boundaries,
strict message/recipe schemas, content isolation, relevant DOM invalidation, cancellation,
safe rendering/export, data minimization, egress controls or independent review. Existing
mandatory SEC obligations are preserved alongside the 28 proposed cases.

## 3. Additional subtasks and execution dependencies

New IDs are reserved in this candidate only. Existing002.01–08/003.01–08 retain their IDs.
Numbering is identity, not automatic execution order. Every new task dependency includes
the approved amended plan, actual001 acceptance/Owner merge and a separate002/003 instruction.

| Proposed subtask | Work and deliverable | Dependencies and intended order | Requirement IDs | Review/acceptance evidence |
|---|---|---|---|---|
| 002.09 | Reviewed protected Fixture Grant v2 and operation predicates; non-fixture Sources request/Owner-controlled authority boundary, protected seed cannot be edited/replaced/shadowed | After001 merged + amendment approval; before002.04–07 fixture capabilities and any non-fixture access; no daemon/MCP/AI prerequisite | R13.06/07/08 | AUTH-01–06,AUTH-10 denial carry-forward,UX-03; v1 remains inspect-only; exact v2 reviewed separately |
| 002.10 | Generic membership/live identity and versioned locator; separate validated SelectionRef handed to extraction engine | After002.09; precedes dependent002.01/02 field/row contracts | R02.06/07,R03.05,R06.04,R13.08 | COMP-01–08,COMP-10/11,AUTH-05/07/08; picker membership versus R03.01 extraction distinction |
| 002.11 | Exclusion/Undo snapshot integrity and opt-in durable exclusion preview, no positional replay | After002.10; integrates existing002.03/05, before final extraction approval | R02.08,R06.04 | COMP-04/06,AUTH-07/08,UX-04; stale/identical/replacement cases reject safely |
| 002.12 | Seven-state readiness UX including Brave pre-authorization Error presentation; capability-specific disabled actions | After002.09/10 typed reasons; integrate before existing002.08 walkthrough | R01.05 | UX-01–04,AUTH-01/03/05; missing/stale grants remain denied |
| 002.13 | Independent holdouts and first dedicated approved HTTPS pilot only after PG-MANUAL-1; fixture-only fallback requires explicit reviewed Owner scope decision | After existing002.01–08 and002.09–12; exact implementation/source/network/Owner gate before pilot, not full006 completion | R02.06,R03.05,R13.06,R16.04 | COMP-01–13 applicable,AUTH-01–09,UX-01–04; AUTH-10 actor boundary carried; failed pilot BLOCKED/NOT VERIFIED |
| 003.09 | Second approved HTTPS pilot/detail variants under the same scoped gate; no ordinary source-grant administration or production rollout | After accepted/merged002 and003 instruction; exact PG packet before second-origin access; no new006→002 dependency | R02.06,R03.05,R13.06,R16.04 | COMP-04/05/07–14 applicable,AUTH-02/09; blocked pilot cannot count as fixture success |
| 003.10 | Detail/nested durable identity and saved-intent migration/drift safety | After002.10/11 and existing003.02/04/05; no cross-array or cross-document identity merge | R02.07/08,R06.04,R13.08 | COMP-06/10/14,AUTH-07/08; exact recipe/source revision binding |
| 003.11 | Independent cross-phase authorization/identity/UX closure and scoped pilot evidence review | After003.09/10 and existing003.08; future006/007 actor review is a carried constraint, not early backend implementation | R01.05,R13.06/07/08,R16.04 | Applicable COMP/AUTH-01–09/UX plus baseline DETAIL/RECIPE/SEC; AUTH-10 enforced before007 exposure |

Proposed002 order:002.09 →002.10 → existing002.01/02, then002.11/12 with editor/storage work,
then remaining existing delivery and002.08/13 acceptance. Proposed003 retains its existing
schema/section/extraction sequence while003.09/10 supply compatibility inputs and003.11 closes review.
Changes to required message context require an explicit strict contract-version upgrade,
safe extension reload/reauthorization and updated regression oracles—not acceptance of old
grant-less messages or deletion of original safety assertions.

## 4. Complete proposed verification registry

S9's fourteen COMP-P ideas become COMP-01–14 here, with identity and capability assertions
made explicit. This is adoption/refinement of14 proposed cases, **not**14 already-approved
cases plus 28 more. Ten AUTH and four UX cases are added: 28 proposed additions total, including S11 AUTH-09/10.
All are NOT RUN. A case can contain multiple assertions; no fabricated execution counts.

| Proposed ID | S9 predecessor / coverage | Exact acceptance assertion | Principal proposed owner |
|---|---|---|---|
| COMP-01 | COMP-P01 Grid | Independently authored div-grid variants without fixture classes/IDs resolve exact gold members and exclude nearby distractors | 002.10/13 |
| COMP-02 | COMP-P02 Flex | Article Flexbox variants and CSS visual reorder preserve correct scoped membership, disclosed DOM order and usable overlays | 002.10/13 |
| COMP-03 | COMP-P03 table | Picker checks exact tbody membership only; separately authorized extractor under R03.01/002.01/02/04 checks output rows/fields; optional merged/direct-tr cases are declared variants | 002.10/13 and existing002.01/02/04 |
| COMP-04 | COMP-P04 nested | Repeated section/list roots, Parent5/Child3, physical stepped travel, click/Enter and post-lock alternatives retain exact reviewed identity | 002.10/11/13;003.09 |
| COMP-05 | COMP-P05 optional | Picker verifies expected optional/inconsistent membership or visible ambiguity; extractor independently validates field coverage/values, never inferred from picker PASS | 002.10/13; existing002.01/02;003.09 |
| COMP-06 | COMP-P06 IDs | No HTML/data-record-id or generated classes still supports live token filtering; unique durable keys replay only after fresh review; duplicate/identical keys cannot receive fake stable ordinals | 002.10/11/13;003.10 |
| COMP-07 | COMP-P07 dynamic | Delayed mount, insert/remove/reorder/text replacement invalidate incompatible lock/history; explicit reselection uses current gold DOM | 002.10/13;003.09 |
| COMP-08 | COMP-P08 lifecycle | Reload/SPA URL/worker/extension contract upgrade rejects old tab/document/grant context and needs appropriate fresh activation | 002.09/10/13 |
| COMP-09 | COMP-P09 pagination | Two manually selected approved pages of6 records remain separate documents; no false total12 or autonomous navigation | 002.13;003.09 |
| COMP-10 | COMP-P10 virtualization | Eight mounted of50 logical rows report mounted scope only; recycled nodes/keys/content invalidate old tokens/snapshots; no hidden record harvesting | 002.10/13;003.09/10 |
| COMP-11 | COMP-P11 bounds | Depth/sibling/signature/outline/focus bounds terminate safely and disclose limitations; generated class churn cannot silently broaden selection | 002.10/13 |
| COMP-12 | COMP-P12 origins | Equivalent DOM on two separately approved origins remains separately authorized; unknown/expired/revoked/wrong-path source has zero extension injection/read | 002.09/13;003.09 |
| COMP-13 | COMP-P13 pilot | PG-MANUAL-1 complete before each controlled HTTPS pilot; exact reviewed source/build/grant/page configuration and observed request evidence; native gold selection only in scope, else BLOCKED | 002.13;003.09 |
| COMP-14 | COMP-P14 detail | Optional detail/repeated div/article/section/li families preserve independent scope/identity; frame/shadow/hover/ambiguous limitations are declared without false completeness | 003.09/10/11 |
| AUTH-01 | Revised capability/v1-v2 separation | Fixture v1 denies extraction/store/export; explicitly reviewed protected v2 allows only manual inspect/extract/local store/local export, denies nav/AI/assets/unknown origins; no capability implies another | 002.09/13;003.11 |
| AUTH-02 | Revised exact scopes/scoped pilot model | App canonical origin/path/query/fragment denial holds; verify actual controlled pilot redirects/assets/destinations against its packet and named page/server/CSP/browser controls; unexpected/unknown behavior BLOCKED, no universal host-traffic prevention assertion | 002.09/13;003.09/11 |
| AUTH-03 | Expanded wall-clock/revision/lifecycle | Check expiry/status/revision on every applicable command, after await and before read/extract/store commit/export; worker asleep/restarted, cached-expired grant, active selection and stale document/revision reject; alarms supplemental, active-context cleanup and honest irreversible-effect limits | 002.09/13;003.11 |
| AUTH-04 | Approval/import/protected fixture boundary | Page/model/import/agent data cannot self-approve, expand capability or extend expiry; ordinary UI/import cannot edit/replace/shadow protected fixture v1/v2; strict schemas and private-data minimization | 002.09/13;003.11 |
| AUTH-05 | New browser/document binding | Source approval without real gesture cannot inject; actual current browser URL, document/generation/grant and strict upgraded message context rechecked; legacy/cross-tab requests reject | 002.09/10/13;003.11 |
| AUTH-06 | Persistence/export expiry boundary | Missing rights or wall-clock expiry/revoke before extraction/store/export effect deny; abort pending transaction where possible, no later writes/downloads or false success; completed permitted effects not falsely recalled | 002.09/13 and existing002.04/05/07;003.11 |
| AUTH-07 | New token/Undo replay | Copied member/scope token across documents/grants/sessions rejects; Undo cannot restore old revision/authorization; valid same-context restoration issues a new revision | 002.10/11/13;003.10/11 |
| AUTH-08 | New identity replacement | Clone replacement and same-node virtualization key/content change invalidate old lock/exclusion/history; identical durable keys remain ambiguous; no ordinal fallback | 002.10/11/13;003.10/11 |
| AUTH-09 | New PG-MANUAL-1 admission | Each of ten mandatory conditions, exact code/config/grant/network/Owner packet, expiry/change and unexpected-destination stop checked; failed/unknown condition BLOCKED and no false pilot acceptance | 002.13;003.09/11; independent manual-pilot review, not full006 predecessor |
| AUTH-10 | New agent grant-administration isolation | MCP/daemon/AI/import/page/automated-agent and native UI-automation attempts cannot approve sources, expand capabilities or extend expiry; self-declared Owner/isTrusted insufficient; actual authority mechanism reviewed before007, affected approval/exposure blocked if unverified | 002.09 design/denial;006.03/06;007.04/07/08; SEC-18,AGENT-05/07 |
| UX-01 | Revised seven-state projection | Exactly seven states; Checking=Awaiting Authorization reason=checking; no active command during pending checks, correct denied/failure/Confirmed invalidation transitions | 002.12/13;003.11 |
| UX-02 | Revised startup/readiness | Checking/gesture pending/expected authorization denial is distinct from Runtime Error; valid next STATUS can recover Idle before Start without lease bypass in both browsers | 002.12/13;003.11 |
| UX-03 | Revised Sources/Owner authority | Pending request→appropriate Owner-controlled approval→new revision→fresh gesture; protected fixture read-only; MCP/daemon/AI/UI agent cannot approve/expand/extend or use trusted event as identity | 002.09/12/13;003.11; carried007 |
| UX-04 | New accessible identity UI | Opaque-token filters have meaningful safe labels, correct same-context Undo, keyboard/focus/announcements and bounded zoom/width usability in both browsers | 002.11/12/13;003.11 |

## 5. Bounded corpus, scope and explicit pilot gate

Protected Fixture v2 in002.09 is required for future fixture extraction/storage/export; exact
origin/nine paths remain unchanged and v1 is not broadened. See [[TKS_S11_Fixture_Grant_v2_Capability_Matrix]].
Non-fixture source requests and Owner authority are separate; a Sources form cannot grant rights.

Early first/second HTTPS origins may be exercised only under [[TKS_S11_Scoped_Manual_Pilot_Security_Gate]].
All ten PG-MANUAL-1 conditions must pass: exact implementation review, source rights/actions/
fields/storage/export/expiry, exact HTTPS scope, controlled assets/reviewed restrictive CSP,
observed browser requests with no unapproved destinations, manual bounded procedure without
daemon/MCP/AI, explicit Owner pilot approval and current validity. No loopback exception adopted.
The extension enforces its own authorization, not all host-page network traffic. Control owners
and actual evidence are explicit. Any failed/unknown condition stops pilot work as BLOCKED.
Full automated/live-source security remains006. A reduced fixture-only acceptance requires
explicit reviewed Owner scope decision; do not introduce a002→006→002 dependency or false PASS.

Keep the S10 corpus/source budgets: at most14 independently authored small scenarios and100
visible records each; at most2 approved origins,2 pages/origin,100 mounted records/page and3
deliberate reloads/page. No automated navigation/scroll/job, real third-party capture or deployment.
Gold membership is independent of algorithm output; extraction rows/fields are a separate R03.01
contract. No source/plan approval, completed test or site access is claimed by this proposal.
Preserve the existing 100/1000 performance fixtures separately; do not redo completed001
tests to count them as new holdouts. Per case retain exact reviewed source/build/grant/recipe/
identity versions, actual browser/About/profile metadata, independent gold versus observed
membership and separately authorized field values, exact actions/result/reason/count/coverage,
lifecycle negatives, permitted redacted screenshots and attributable request evidence.
Public Git holds sanitized references/hashes, never sensitive rights documents, tokens, raw
private DOM or customer data. Browser activeTab and application operation rights remain separate.

### Optional compatibility variants — not universal support requirements

| Structure | Classification | Bounded proposed expectation / case |
|---|---|---|
| display:contents wrappers | OPTIONAL | COMP-01/02 diagnostic variant; absent wrapper geometry yields explicit supported descendant-scope behavior or declared unsupported/ambiguous result, never fabricated outline accuracy |
| HTML table with omitted authored tbody but parser-created tbody | MANDATORY within existing standard-table case | COMP-03 inspects the actual normalized DOM; ordinary syntax omission is not an excuse to miss body rows |
| DOM-script-created direct tr children of table without tbody | OPTIONAL | COMP-03 negative/unsupported variant; do not insert wrappers or silently include headers to claim compatibility |
| rowspan/colspan | OPTIONAL | COMP-03 bounded membership/coverage variant; generalized merged-cell expansion/value propagation is DEFERRED pending explicit extraction design |
| dl/dt/dd multi-node logical records | DEFERRED | Requires association/range-record design beyond one repeated record Element; no automatic dt/dd pairing or cross-join claim |
| Heading-sibling record ranges | DEFERRED | Multi-node boundaries need separate reviewed scope contract, not ordinal grouping hidden in identity |
| Frames/deep or closed shadow DOM | LIMITED/DEFERRED | Existing top-frame/ordinary-DOM contract unchanged; no closed-root or cross-frame bypass |

Variants add no standalone case IDs or mandatory universal-website contract. Record applicability,
unsupported results and future decisions honestly; optional support is not a fabricated PASS.

## 6. Original and proposed counts

Counts were parsed from the actual approved detail/task/verification tables at intake
297ea893311e6130edb6a2e7fb5a8ca1cd2969ae, not inferred from reports. No baseline row is removed.

| Dimension | Approved/current | Candidate only | Delta |
|---|---|---|---|
| Major requirement groups | 17 | 17 | 0 |
| Detailed requirements | 65 | 75 | +10 |
| Major implementation task IDs | 10 | 10 | 0 |
| Implementation subtasks | 83 | 91 | +8 |
| Planned verification cases | 182 | 210 | +28 |

| Task | Current subtasks | Candidate subtasks | Added IDs |
|---|---|---|---|
| 001 | 9 | 9 | none; no reopened reviewed runtime |
| 002 | 8 | 13 | 002.09–002.13 |
| 003 | 8 | 11 | 003.09–003.11 |
| 004 | 9 | 9 | none |
| 005 | 9 | 9 | none |
| 006 | 8 | 8 | none |
| 007 | 8 | 8 | none |
| 008 | 8 | 8 | none |
| 009 | 8 | 8 | none |
| 010 | 8 | 8 | none |
| Total | 83 | 91 | +8; all ten IDs retained |

These are proposed counts, not completed code/tests or an approved change to the baseline.
Later Owner revisions require recalculation; provisional IDs may be allocated only on approval.

## 7. Exact proposed normative changes and separate amendment unit

[[TKS_S11_Proposed_Normative_Change_Inventory]] specifies exact affected paths, sections and
proposed replacement text, including Security Control3/8, Source Registry protectedv2,
002/003 Requirements headers and COMP/AUTH/UX Test references, revised003 out-of-scope wording,
and carried006/007 actor constraints. It includes Master/requirements/task/traceability/
verification/UX/architecture/recipe/API/MCP/AI documents. None is edited prematurely.

Prepare that as a separately authorized/reviewable Class C docs-only amendment after bounded
independent re-check and Owner decision; do not combine approval with001 implementation/native
acceptance, source rights or pilot approval. No PR, hosting or implementation today.

## 8. Decisions required and readiness

- Owner: accept/revise the bounded P1b/P2 scope exception, first/second authorized-origin
  timing and offline-only outcome when source/network prerequisites are unavailable.
- Owner/reviewer: accept/revise dual identity, non-replayable identical records, persistent
  exclusion/storage rules, strict message-version upgrade and fail-closed mutation behavior.
- Owner/reviewer: accept/revise capability-specific Sources UI, local approval trust boundary,
  grant revision/revocation and seven-state UX; no account/daemon authority assumed.
- Owner: accept/revise ten detailed requirements, eight subtask dependencies,28 new cases
  and candidate75/91/210 counts, and assign independent gold/security review ownership.
- Separate publishing authorization is required for any future Class C planning PR; Owner
  alone approves/merges the actual amendment. Per-site rights approval remains separate.
- Current001 native evidence/Owner acceptance and merge dependency must close before002.
  Then require a separately scoped implementation instruction and approved amendment SHA.
  Source review PASS and this candidate are not authorization to begin002. Protectedv2 approval and the scoped manual-pilot gate remain separate from the unchanged full006 automated/live gate; actor-isolation review remains mandatory before007 exposure.

No source edit, site access, permission broadening, PR/push/merge, production mutation,
original-project write, backup deletion or acceptance receipt in this candidate session.
