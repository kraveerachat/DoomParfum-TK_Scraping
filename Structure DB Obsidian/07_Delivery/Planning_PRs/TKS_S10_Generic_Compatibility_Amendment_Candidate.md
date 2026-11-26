---
id: TKS-S10-COMPATIBILITY-AMENDMENT-CANDIDATE
project: DoomParfum-TK_Scraping
type: planning-amendment-candidate
status: proposed
decision: PROPOSED — OWNER APPROVAL REQUIRED
updated: 2026-11-26
---
# Generic compatibility and authorization — complete amendment candidate

**PROPOSED — OWNER APPROVAL REQUIRED. NOT IMPLEMENTED. ALL NEW CASES NOT RUN.**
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
pages plus a trusted source-management UI, not arbitrary production-site recipes. Owner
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
| R01.05 | Typed Idle/Awaiting Authorization/Source Not Authorized/Selecting/Locked/Confirmed/Runtime Error UX; valid status establishes readiness, authorization denial never masquerades as injection failure, Confirmed clears on context/edit change | R01.01/02/04,R02.03/05 | 002 /002.12;003.11 regression | contracts, broker, Side Panel, Sources UI | UX-01,UX-02,UX-03,UX-04 | No message-string authority, no enabling actions from a green label; preserve broker denial and stale checks |
| R02.06 | Generic scoped repeating records across tables/Grid/Flex and repeated div/article/section/li; optional fields and missing/generated IDs/classes do not create fixture dependencies; exact gold membership or explicit ambiguity | R02.01/02/03/05,R03.01/02 | 002 /002.10,002.13;003.09 | picker, DOM adapter, selector/field preview | COMP-01,COMP-02,COMP-03,COMP-04,COMP-05,COMP-06,COMP-11 | Bounded scope, no global fallback or secret/hidden-field reading; no confidence-as-accuracy claim |
| R02.07 | Live opaque record/scope tokens bound to actual node, source/grant/tab/document/generation/revision; cloned/recycled/cross-document tokens reject; no required data-record-id | R02.03/05,R13.01/02 | 002 /002.10;003.10 | contracts, content identity map, broker | COMP-06,COMP-07,COMP-10,AUTH-07,AUTH-08 | Selector/key/ordinal is not authority; revalidate current exact member set before action |
| R02.08 | Token-based include/exclude and bounded contextual Undo; valid same-document changes reproducible; stale histories cannot restore old authorization, revision or another record | R02.04/05 | 002 /002.11;003.10 | content selection history, Side Panel, recipe intent | COMP-04,COMP-06,AUTH-07,AUTH-08,UX-04 | Fresh monotonic revision for Undo; clear incompatible snapshots; no positional fallback or minimum-selection bypass |
| R03.05 | Display mounted/current DOM coverage honestly; dynamic/replaced content needs safe reselection; pagination/virtualization do not imply full dataset or automatic navigation | R03.01/03/04,R02.05 | 002 /002.10,002.13;003.09 | picker, preview/result metadata, warnings | COMP-07,COMP-08,COMP-09,COMP-10,COMP-11,UX-01 | No silent truncated total, background traversal or unapproved feature activation |
| R06.04 | Versioned durable identity/locator and saved exclusion intent resolve uniquely under a fresh document/grant/recipe review; identical/ambiguous keys require manual reselection; raw tokens are never replayed across documents | R06.01–03,R13.01/05 | 002 /002.10,002.11 and existing002.05;003.10 | recipe/schema, local persistence, key/selector resolver | COMP-06,COMP-10,COMP-14,AUTH-07,AUTH-08 | Strict imports/versioning, explicit storage rights for derived values, no silent selector broadening or approval carryover |
| R13.06 | Separate browser activeTab, application approval, inspect/extract/store/export/automated-navigation capabilities; operation denied unless implemented, granted and within exact current scope/budget | R13.01/02/03/05,R03.04,R04.04 | 002 /002.09,002.13;003.09,003.11 | source-policy/contracts, broker, extraction/storage/export boundaries | COMP-12,AUTH-01,AUTH-02,AUTH-05,AUTH-06 | Deny by default, exact origin/path, no wildcard host permissions or source privilege inferred from another capability |
| R13.07 | Trusted Sources UI creates pending requests, records rights/evidence/expiry and explicit Owner decision, activates only via fresh toolbar gesture; imports/page/model messages cannot approve themselves | R13.01/02/05,R01.02 | 002 /002.09;003.11 review | Settings/Sources, source registry, approval/audit metadata | AUTH-03,AUTH-04,UX-03 | No external grant-admin API, credentials/raw private evidence or arbitrary executable rules; UI attestation is not cryptographic Owner identity |
| R13.08 | Grant edits/revoke/expiry atomically invalidate matching leases, queued operations and recipe approvals; new DTO context fields are strict/versioned and no legacy fallback grants access | R13.01/02,R01.04,R02.05 | 002 /002.09,002.10;003.10,003.11 | broker queues, grant storage events, contracts, content cleanup | AUTH-03,AUTH-05,AUTH-07,AUTH-08,COMP-08 | Recheck actual browser URL before access; no undo of revocation; retention review does not auto-delete Owner data |
| R16.04 | Independently authored holdouts and approved-site native evidence establish a declared compatibility envelope per source/template; unavailable live/assistive evidence stays NOT VERIFIED/NOT RUN | R16.02/03,R13.03/05 | 002 /002.13;003.09,003.11 | fixture/gold corpus, native evidence, source/security review | COMP-01–14,AUTH-01–08,UX-01–04 | Real grants and required network controls before pilot; no live inference from fixtures or broader support claim from one site |

Architecture adds no bypass for existing source/document/lease binding, trust boundaries,
strict message/recipe schemas, content isolation, relevant DOM invalidation, cancellation,
safe rendering/export, data minimization, egress controls or independent review. Existing
mandatory SEC obligations are preserved alongside the26 proposed cases.

## 3. Additional subtasks and execution dependencies

New IDs are reserved in this candidate only. Existing002.01–08/003.01–08 retain their IDs.
Numbering is identity, not automatic execution order. Every new task dependency includes
the approved amended plan, actual001 acceptance/Owner merge and a separate002/003 instruction.

| Proposed subtask | Work and deliverable | Dependencies and intended order | Requirement IDs | Review/acceptance evidence |
|---|---|---|---|---|
| 002.09 | Scoped source registry/capability predicates and trusted Sources UI; fixture seed stays protected; no navigation job implementation | After001 merged + amendment/source-design approval; precedes live pilot and any new source access | R13.06/07/08 | AUTH-01–06,UX-03; independent source-policy/UI security review |
| 002.10 | Generic DOM candidates, live opaque identity and versioned durable key/locator contract; strict protocol upgrade | After002.09; identity/contract work before existing002.01/02 assumptions are finalized | R02.06/07,R03.05,R06.04,R13.08 | COMP-01–08,COMP-10/11,AUTH-05/07/08; no fixture-ID dependency |
| 002.11 | Exclusion/Undo snapshot integrity and opt-in durable exclusion preview, no positional replay | After002.10; integrates existing002.03/05, before final extraction approval | R02.08,R06.04 | COMP-04/06,AUTH-07/08,UX-04; stale/identical/replacement cases reject safely |
| 002.12 | Seven-state readiness UX including Brave pre-authorization Error presentation; capability-specific disabled actions | After002.09/10 typed reasons; integrate before existing002.08 walkthrough | R01.05 | UX-01–04,AUTH-01/03/05; missing/stale grants remain denied |
| 002.13 | Independent holdout corpus and first explicitly approved self-contained origin; native compatibility/negative controls | After existing002.01–08 and002.09–12; grant and network-security gate before any site access | R02.06,R03.05,R13.06,R16.04 | COMP-01–13 applicable,AUTH-01–08,UX-01–04; gold outputs and exact reviewed SHA |
| 003.09 | Second approved origin and detail-template variants, dynamic/coverage limits | After002 accepted/merged and003 instruction; integrate existing003.01/03/06 | R02.06,R03.05,R13.06,R16.04 | COMP-04/05/07–14 applicable; separate source grant and native evidence |
| 003.10 | Detail/nested durable identity and saved-intent migration/drift safety | After002.10/11 and existing003.02/04/05; no cross-array or cross-document identity merge | R02.07/08,R06.04,R13.08 | COMP-06/10/14,AUTH-07/08; exact recipe/source revision binding |
| 003.11 | Cross-phase authorization/UX/identity independent review and complete native acceptance | After003.09/10 and existing003.08; before003 acceptance | R01.05,R13.06/07/08,R16.04 | All applicable proposed cases plus retained baseline DETAIL/RECIPE/SEC; no source rights or live coverage assertion by assumption |

Proposed002 order:002.09 →002.10 → existing002.01/02, then002.11/12 with editor/storage work,
then remaining existing delivery and002.08/13 acceptance. Proposed003 retains its existing
schema/section/extraction sequence while003.09/10 supply compatibility inputs and003.11 closes review.
Changes to required message context require an explicit strict contract-version upgrade,
safe extension reload/reauthorization and updated regression oracles—not acceptance of old
grant-less messages or deletion of original safety assertions.

## 4. Complete proposed verification registry

S9's fourteen COMP-P ideas become COMP-01–14 here, with identity and capability assertions
made explicit. This is adoption/refinement of14 proposed cases, **not**14 already-approved
cases plus26 more. Eight AUTH and four UX cases are added:26 proposed additions total.
All are NOT RUN. A case can contain multiple assertions; no fabricated execution counts.

| Proposed ID | S9 predecessor / coverage | Exact acceptance assertion | Principal proposed owner |
|---|---|---|---|
| COMP-01 | COMP-P01 Grid | Independently authored div-grid variants without fixture classes/IDs resolve exact gold members and exclude nearby distractors | 002.10/13 |
| COMP-02 | COMP-P02 Flex | Article Flexbox variants and CSS visual reorder preserve correct scoped membership, disclosed DOM order and usable overlays | 002.10/13 |
| COMP-03 | COMP-P03 table | Standard tbody rows with optional/irregular cells exclude thead/tfoot and yield independently authored gold rows/fields | 002.10/13 |
| COMP-04 | COMP-P04 nested | Repeated section/list roots, Parent5/Child3, physical stepped travel, click/Enter and post-lock alternatives retain exact reviewed identity | 002.10/11/13;003.09 |
| COMP-05 | COMP-P05 optional | Missing/variant fields and wrappers yield exact approved gold membership/coverage or explicit ambiguity, never silent wider scope | 002.10/13;003.09 |
| COMP-06 | COMP-P06 IDs | No HTML/data-record-id or generated classes still supports live token filtering; unique durable keys replay only after fresh review; duplicate/identical keys cannot receive fake stable ordinals | 002.10/11/13;003.10 |
| COMP-07 | COMP-P07 dynamic | Delayed mount, insert/remove/reorder/text replacement invalidate incompatible lock/history; explicit reselection uses current gold DOM | 002.10/13;003.09 |
| COMP-08 | COMP-P08 lifecycle | Reload/SPA URL/worker/extension contract upgrade rejects old tab/document/grant context and needs appropriate fresh activation | 002.09/10/13 |
| COMP-09 | COMP-P09 pagination | Two manually selected approved pages of6 records remain separate documents; no false total12 or autonomous navigation | 002.13;003.09 |
| COMP-10 | COMP-P10 virtualization | Eight mounted of50 logical rows report mounted scope only; recycled nodes/keys/content invalidate old tokens/snapshots; no hidden record harvesting | 002.10/13;003.09/10 |
| COMP-11 | COMP-P11 bounds | Depth/sibling/signature/outline/focus bounds terminate safely and disclose limitations; generated class churn cannot silently broaden selection | 002.10/13 |
| COMP-12 | COMP-P12 origins | Equivalent DOM on two separately approved origins remains separately authorized; unknown/expired/revoked/wrong-path source has zero extension injection/read | 002.09/13;003.09 |
| COMP-13 | COMP-P13 pilot | First static and second client-rendered independently authored Owner-controlled pages pass exact gold native selection/cleanup in both browsers at reviewed builds and grants | 002.13;003.09 |
| COMP-14 | COMP-P14 detail | Optional detail/repeated div/article/section/li families preserve independent scope/identity; frame/shadow/hover/ambiguous limitations are declared without false completeness | 003.09/10/11 |
| AUTH-01 | New capability separation | Every missing inspect/extract/store/export/nav capability denies that operation; approval or activeTab alone cannot grant others; unimplemented navigation stays blocked | 002.09/13;003.11 |
| AUTH-02 | New exact scopes/egress | Scheme/host/port/path and explicit query/fragment rules normalize safely; encodings/redirects/subresources cannot escape; live pilot blocked when required network controls unverified | 002.09/13;003.09/11 |
| AUTH-03 | New grant revision | Expiry/revoke/edit during active/queued work removes matching leases, overlays and stale recipe approvals; no old response restores authority or auto-deletes retained data | 002.09/13;003.11 |
| AUTH-04 | New approval/import boundary | Page/content/model/import data cannot self-approve source/recipe or execute rules; unknown fields/versions and private credential capture reject; UI evidence references safe | 002.09/13;003.11 |
| AUTH-05 | New browser/document binding | Source approval without real gesture cannot inject; actual current browser URL, document/generation/grant and strict upgraded message context rechecked; legacy/cross-tab requests reject | 002.09/10/13;003.11 |
| AUTH-06 | New persistence/export boundary | Denied storage/export has no record write/download/network effect; allowed operations obey provenance, field/budget/retention constraints and existing safe-render/CSV controls | 002.09/13 and existing002.05/07;003.11 |
| AUTH-07 | New token/Undo replay | Copied member/scope token across documents/grants/sessions rejects; Undo cannot restore old revision/authorization; valid same-context restoration issues a new revision | 002.10/11/13;003.10/11 |
| AUTH-08 | New identity replacement | Clone replacement and same-node virtualization key/content change invalidate old lock/exclusion/history; identical durable keys remain ambiguous; no ordinal fallback | 002.10/11/13;003.10/11 |
| UX-01 | New seven-state projection | All seven states have typed reasons, correct control availability and safe transitions; Confirmed clears on edits/navigation/revoke; denied operation cannot cause success | 002.12/13;003.11 |
| UX-02 | New startup/readiness | Missing/awaiting/revoked source/tab authorization is distinguished from real transport/injection failure in Chrome/Brave; next valid status can recover without unsafe Start bypass | 002.12/13;003.11 |
| UX-03 | New Sources review | Pending request→Owner review→new grant revision→fresh browser activation is explicit, understandable and least-privilege; grant edits/imports cannot self-approve or expose private evidence | 002.09/12/13;003.11 |
| UX-04 | New accessible identity UI | Opaque-token filters have meaningful safe labels, correct same-context Undo, keyboard/focus/announcements and bounded zoom/width usability in both browsers | 002.11/12/13;003.11 |

## 5. Bounded corpus, source cohort and evidence

- Independently authored holdouts: no reuse of the picker's catalogue selectors/IDs or
  algorithm-derived gold. At most14 small scenarios,100 visible records each, with variants
  spanning div/article/section/li, table/Grid/Flex, missing/generated IDs/classes and optional
  fields. Preserve existing100/1000 performance fixtures separately; no need to redo completed001 tests.
- At most2 individually approved origins,2 named pages/origin,100 mounted records/page and
  3 deliberate reloads/page. First P1b origin/second P2 origin; no default authorization from
  sample URLs or a source being public. Prefer self-contained Owner-controlled static/client
  pages with approved network assets. Other sources require written rights and security evidence.
- Source capability fields separate inspect/extract/store/export/nav and allowed fields,
  rights/expiry/budgets/retention. Grant and browser activeTab both required; app approval is
  not a browser host permission. No policy switch that turns deny-by-default off.
- Required redirect/subresource/egress controls must be verified for the pilot environment.
  Native DOM inspection cannot claim it controls all normal page traffic. If containment
  cannot meet the accepted security policy, stay offline/fixture-only and state live support
  NOT VERIFIED. Do not add blanket permissions or claim later006 hardening already implemented.
- Per case retain reviewed source/build/grant/recipe/identity versions, actual browser/About
  profile, gold-versus-observed membership/fields, exact actions, result/reason, count/coverage,
  lifecycle negatives, permitted redacted screenshots and request evidence. Sensitive rights
  documents, tokens/raw private DOM or customer data stay out of public Git.

## 6. Original and proposed counts

Counts were parsed from the actual approved detail/task/verification tables at intake
297ea893311e6130edb6a2e7fb5a8ca1cd2969ae, not inferred from reports. No baseline row is removed.

| Dimension | Approved/current | Candidate only | Delta |
|---|---|---|---|
| Major requirement groups | 17 | 17 | 0 |
| Detailed requirements | 65 | 75 | +10 |
| Major implementation task IDs | 10 | 10 | 0 |
| Implementation subtasks | 83 | 91 | +8 |
| Planned verification cases | 182 | 208 | +26 |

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

## 7. Documents to change only after amendment approval

Proposed formal change set: Master_Specification scope/phase gates; Functional_Requirements_Detail
ten rows; Implementation_Master_Task_Map eight rows and explicit DAG; Requirement_Traceability_Matrix
new mappings; Verification_and_Acceptance_Matrix26 cases; UX_Interaction_Specification seven states
and Sources workflow; Architecture_Implementation_Spec/Picker_and_Extraction_Algorithms/Recipe_Schema_Specification
identity and capability contracts; Security_and_Source_Policy_Spec/Source_Registry grant/egress
rules and exact source records. Add ADRs/upgrade/schema examples and phase acceptance evidence
as reviewed. S10 leaves those approved normative files unchanged; candidates/live status
pointers are explicitly labeled proposed. No new major task ID or silent plan rewrite.

## 8. Decisions required and readiness

- Owner: accept/revise the bounded P1b/P2 scope exception, first/second authorized-origin
  timing and offline-only outcome when source/network prerequisites are unavailable.
- Owner/reviewer: accept/revise dual identity, non-replayable identical records, persistent
  exclusion/storage rules, strict message-version upgrade and fail-closed mutation behavior.
- Owner/reviewer: accept/revise capability-specific Sources UI, local approval trust boundary,
  grant revision/revocation and seven-state UX; no account/daemon authority assumed.
- Owner: accept/revise ten detailed requirements, eight subtask dependencies,26 new cases
  and candidate75/91/208 counts, and assign independent gold/security review ownership.
- Separate publishing authorization is required for any future Class C planning PR; Owner
  alone approves/merges the actual amendment. Per-site rights approval remains separate.
- Current001 native evidence/Owner acceptance and merge dependency must close before002.
  Then require a separately scoped implementation instruction and approved amendment SHA.
  Source review PASS and this candidate are not authorization to begin002.

No source edit, site access, permission broadening, PR/push/merge, production mutation,
original-project write, backup deletion or acceptance receipt in this candidate session.
