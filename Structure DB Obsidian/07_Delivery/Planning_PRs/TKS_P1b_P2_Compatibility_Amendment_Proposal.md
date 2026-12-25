---
id: TKS-COMPATIBILITY-PROPOSAL
project: DoomParfum-TK_Scraping
type: planning-amendment-proposal
status: proposed
updated: 2026-11-26
---
# Proposed early authorized-website compatibility gate — P1b/P2

**PROPOSED / NOT APPROVED / NOT RUN.** This is a docs-only proposal requested in S9.
It neither changes the approved Master Plan nor authorizes a live source, permissions change,
runtime implementation, new task or publication. Material implementation needs Owner-approved
planning amendment through the applicable Class C/Gate P process. Source grants remain a
separate prerequisite even after a plan amendment is merged. No PR is created in LOCAL_ONLY.

## Problem and recommended timing

P1a proves fixture selection/security, not generic website compatibility. Its structural
detector has no site-specific catalogue selectors, but permissions are deliberately
fixture-only and stable filtering IDs use data-record-id. Waiting for the later job runner
to discover those assumptions would delay learning. Validate an independently authored
holdout corpus and the first approved Owner-controlled site **during P1b**, then a second
independent authorized origin and detail structures **during P2**, before those phase gates.
Do not move multi-page jobs, daemon, AI or parent integration into P1b/P2.

## Proposed scope and budgets

- Offline corpus: at most14 small scenarios below, independently authored gold counts and
  record membership; at most100 visible records/scenario. Keep existing100/1000 performance
  fixtures separately. At least one holdout variant per Grid, Flexbox and optional-field case
  must not reuse #catalogue/.card/fixture record IDs or infer gold outputs from detect().
- Authorized site cohort: at most2 explicitly approved origins, at most2 named pages/origin,
  at most100 mounted records/page and3 deliberate reloads/page. Manual visible operation
  in both native browsers; no auto-pagination, auto-scroll, background job or account bypass.
- Prefer Owner-controlled static and client-rendered demo/catalogue pages on genuinely
  different origins. A third-party candidate requires documented permission/terms and all
  downstream rights before selection; no specific third-party site is authorized here.
- Keep activeTab/manual activation and exact origin/path grants. Design an auditable scoped
  grant mechanism only after amendment approval; never wildcard/all_urls or silent runtime
  grant expansion. Different ports/hosts also require their own explicit approval.
- No raw personal/customer DOM, browsing history or copyrighted HTML snapshots in public
  evidence. Retain permitted synthetic gold IDs/values, counts, selector/scope, timings,
  redacted fixture/approved-page UI and grant references only.

## Proposed acceptance scenarios

These COMP-P IDs are **provisional proposal IDs**, not approved additions to the182-case
matrix or passed tests. Map them formally only after Owner approval.

| ID | Independent scenario / expected assertion | Proposed phase / existing mapping |
|---|---|---|
| COMP-P01 | Grid of generic div records, changed class names/order and no fixture IDs: exact gold membership, distractors excluded | P1b; R02.02/03, EXT-05/06, ALG-01 |
| COMP-P02 | Flexbox records and CSS visual reordering: group by the correct DOM root, preserve explicit scope and disclose DOM order | P1b; EXT-04/05, ALG-01 |
| COMP-P03 | Tables with tbody, heading/footer and irregular optional cells: body-row membership exact | P1b; ALG-03 and002.01/02 gold values |
| COMP-P04 | Five parents/three children with different wrappers: deliberate Parent5/Child3, stepped travel, click/Enter and locked alternatives | P1b; EXT-06, ALG-04, D01 regressions |
| COMP-P05 | Twelve records with missing images/descriptions/badges and heterogeneous children: independent expected membership; ambiguity must be visible, no silent scope expansion | P1b; ALG-01/05,002.01/02 |
| COMP-P06 | Records without data-record-id, then duplicate/malformed IDs: count/selection independently checked; filtering limitations explicit; any new generic identity strategy separately reviewed and collision-tested | P1b design gate; R02.04, EXT-06/08,002.02 |
| COMP-P07 | Delayed render, insertion/removal, reordering and text replacement: no stale confirmation; deliberate reselection yields current gold group | P1b; EXT-09, ALG-05 |
| COMP-P08 | Reload and SPA URL change, old/new documents and worker restart: revoke stale authorization; no cross-document action | P1b; EXT-09/10, SEC-01/18 |
| COMP-P09 | Two explicit pagination pages, six records each: fresh authorization/manual selection per page; no false aggregate12 or autonomous traversal | P1b boundary; later multi-page implementation remains005 |
| COMP-P10 | Virtualized8 mounted rows from50 logical records, node recycling: report mounted scope only, invalidate stale identity/content; never claim total50 | P1b limitation gate; any harvesting feature requires future scope approval |
| COMP-P11 | Depth/sibling/overlay/focus bounds and varied wrappers: no hangs or silently truncated membership; documented limits; D02/D03 dispositions preserved | P1b; existing bounds and EXT-12 |
| COMP-P12 | Same structure on two approved origins plus unapproved origin/path/expired/revoked grant controls: permission and policy checked before injection, zero denied-source reads | P1b first origin/P2 second; SEC-01/18/19 and source registry |
| COMP-P13 | Owner-controlled static and client-rendered pages authored independently of the picker: exact visible gold groups, native Lock/Confirm and cleanup in both browsers | P1b first/P2 second; EXT-01–12 applicable |
| COMP-P14 | P2 authorized detail sections/optional repeated fields plus explicit iframe/shadow/hover-menu capability limits: no claim for inaccessible DOM or missing fields | P2;003.01/02/08 and detail matrix; frame/shadow support not silently added |

The proposed corpus tests capability and honest limitations. A rejection, ambiguous grouping
or unavailable stable ID is not relabeled a successful extraction. Owner decides the exact
supported input contract before implementation; fixes remain bounded and independently reviewed.

## Phase changes proposed for formal approval

1. P1b kickoff: review source-independent record identity and add a holdout fixture acceptance
   plan to002.01/002.02/002.08, before field UI and recipe assumptions are finalized.
2. Before P1b acceptance: execute approved offline cases and one authorized Owner-controlled
   origin with the native production extension. If real-source authorization is unavailable,
   report LIVE_COMPATIBILITY_NOT_VERIFIED rather than substituting fixture success.
3. Before P2 acceptance: repeat on a second approved origin and approved detail layouts,
   validating missing/optional sections and bounded dynamic changes. No job engine expansion.
4. Reconcile Master_Specification, task map, traceability/verification matrix, source registry,
   UX capability messages and dependency/permission design in a separate approved docs-only
   amendment before material code changes. Preserve current P1a fixture-only boundary.

## Grant and evidence gate

For each origin record Owner/source identity, exact pages/actions/fields, permission evidence,
terms/licensing and review date, grant revision/expiry, budgets, retention and permitted
downstream storage/export/AI use. Inspection approval is not extraction/export approval.
Reject unapproved redirects, frames or subresources; never use this proposal as authorization.
Fragrantica remains NO-GO absent its separate written-rights and approved implementation gates.

Per case record reviewed SHA/build hashes, actual browser/About version/profile label,
grant reference, exact URL/actions, gold expected versus observed group/fields, PASS/FAIL/
NOT RUN/UNSUPPORTED with reason, mutation/negative controls and public-safe evidence.
No blanket generic-site claim, no measured-accuracy percentage from confidence High, and
no assumption that one source validates another.

## Owner decisions required before implementation

- Approve or revise the timing, two-origin budgets, provisional cases and independent gold
  ownership; decide the minimum supported record-identity/virtualization contract.
- Authorize the separate planning amendment/publication route when appropriate; no remote
  action is authorized today. Owner alone merges the amendment.
- Approve each actual source separately before access. No candidate selection or access
  occurs in S9. No current source-policy bypass, manifest broadening or runtime change.
- Complete001 native evidence/acceptance and its approved merge gate, then issue a separate
  TKS-IMP-002 instruction. This proposal does not start002 or waive predecessor gates.
