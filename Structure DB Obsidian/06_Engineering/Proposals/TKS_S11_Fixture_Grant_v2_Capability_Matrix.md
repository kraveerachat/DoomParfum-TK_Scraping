---
id: TKS-S11-FIXTURE-GRANT-V2
project: DoomParfum-TK_Scraping
type: source-grant-amendment-candidate
status: proposed
decision: PROPOSED — INDEPENDENT RE-CHECK AND OWNER APPROVAL REQUIRED
updated: 2026-11-26
---
# Protected Fixture Grant v2 — explicit proposal for002.09

**PROPOSED — INDEPENDENT RE-CHECK AND OWNER APPROVAL REQUIRED. NOT ACTIVATED.**
MEDIUM-1 remediation. Current Source_Registry and runtime grant v1 remain exactly inspect-only.
This proposal is the required reviewed rights transition for future002.04–002.07 fixture work;
no extraction/storage/export permission is inferred from v1 or enabled in S11.

## Identity, scope and protected configuration

- Preserve the registered source identity `owned-fixtures-v1` for provenance continuity;
  it is a legacy source identifier, not an authority to use v1 capabilities for v2.
- Proposed new immutable permission envelope: `grantId=owned-fixtures-v2`,
  `grantRevision=2`, `policyVersion=2`, status PROPOSED until separately approved and shipped.
  Requests bind the exact source/grant/revision tuple; v1 approvals do not authorize v2.
- Exact origin remains `http://127.0.0.1:4173`; only `/fixtures/catalogue`, `/fixtures/table`,
  `/fixtures/single`, `/fixtures/nested`, `/fixtures/mutation`, `/fixtures/navigation`,
  `/fixtures/alternate`, `/fixtures/large`, `/fixtures/stress`. No userinfo/query/fragment,
  other localhost names/ports, path prefixes or external origins. No live-mode exception.
- Proposed expiry is no later than the current `2027-11-25T00:00:00Z`; actual issued/approval
  metadata is set only by the later reviewed change. Any extension requires a new reviewed
  protected revision, never a Sources UI edit or an agent action.
- Protected packaged/reviewed configuration only. Ordinary Sources UI shows this grant
  read-only and cannot edit, replace, duplicate, shadow or widen it—even through another
  source ID whose normalized origin/path overlaps the reserved fixture scope. Imports cannot
  override it. A subsequent protected revision requires explicit code/configuration review.
- Non-fixture source records use the separately proposed authorization workflow, not this
  seed. The current “no runtime grant editor” statement remains true for protected fixtures;
  any future non-fixture workflow is a separately reviewed exception to that statement.

## Proposed capability matrix

| Capability / destination | Fixture v1 now | Proposed protected v2 | Conditions |
|---|---|---|---|
| Inspect visible DOM/structure | Allowed | Allowed | Exact source/path, current browser gesture/document/grant and bounds; no secrets/hidden form capture |
| Manual field extraction | Not authorized | Allowed | Explicit user action, reviewed single-page recipe/field allowlist and current confirmed selection; synthetic fixture data only |
| Local dataset storage | Not authorized | Allowed | Local extension IndexedDB, bounded validated records, source/grant/recipe provenance, quota/atomicity checks |
| Local JSON/CSV export | Not authorized | Allowed | Explicit local user export, allowed fields/provenance, safe JSON/CSV quoting/formula neutralization; no upload |
| Automated navigation/pagination/scroll jobs | Denied | Denied | Owner manual browsing between named fixtures is not an automated job; new document still needs fresh authorization |
| AI ingestion/model disclosure | Denied | Denied | No model input of fixture records under v2; later agent/AI tests require a separately approved eligible grant/revision |
| External asset download | Denied | Denied unless separately approved | No such approval in v2; image URL references may be allowed recipe values but are not fetched/downloaded |
| Unapproved origin/path or unsafe scheme | Denied | Denied | No fallback to broad host permissions or synthetic grant injection |
| Cookies/passwords/tokens/private stores/raw scripts | Denied | Denied | Not fixture extraction fields; existing secret/privacy controls retained |

Inspection, extraction, storage and export are explicit separate permissions in v2. A generic
“approved” flag is insufficient. All allowed fixture fields are fictional visible values or
permitted href/image-reference attributes defined by the approved recipe; no asset/network
fetch or unrelated browser data. Budgets remain the lower of grant/global/recipe limits.

## Explicit transition and invalidation

1. After the amended plan and001 predecessor gates,002.09 obtains explicit Owner fixture-rights
   approval and independent review of the exact v2 implementation/metadata. Record grant hash,
   allowed actions/fields and expiry; do not silently alter v1's existing record/history.
2. Ship a strict versioned contract/configuration change. Revoke all old fixture leases,
   selections, queued commands and approvals; old source/grant tuples and old messages cannot
   auto-upgrade. Worker restart alone is not the sole revocation mechanism.
3. Existing recipes/imported records retain their original provenance. Any adaptation to v2
   enters draft, gets explicit capability validation and new approval/hash; old approved claims
   are never carried forward. Obtain a fresh toolbar gesture and current document selection.
4. Check wall-clock expiry/status/revision before every applicable command/operation and
   side effect. Expired/revoked/cached v2 cannot authorize new reads/writes/downloads. Abort
   pending atomic work where possible; preserve actual partial/error evidence and retention.
5. UI and ordinary source imports cannot edit/replace v1/v2, extend expiry or insert an
   overlapping alternate fixture source. All non-fixture approval obeys the agent-admin ban.

## How future002.04–002.07 operate without a bypass

| Existing subtask | Capability checks under reviewed v2 | Explicit denial/negative control |
|---|---|---|
| 002.04 deterministic single-page run | inspect + manual extraction, selected document/grant/recipe/fields, wall clock and budgets rechecked | v1, missing extract, expired grant, stale document/revision deny before extraction |
| 002.05 local dataset/recipe storage | store-records for derived values/keys; allowed local destination and atomic transaction; provenance retained | v1/missing store, expiry/revoke before commit, quota/error prevents success; no silent overwrite |
| 002.06 standalone data view | Display only already-authorized local data through safe rendering and its retained provenance; no fresh DOM read/network fetch | Opening data view does not grant extraction/export or disclose records to a model |
| 002.07 JSON/CSV/export/deletion | current export rights/provenance and explicit local action; existing safe-export/deletion controls | missing export, stale/revoked rights or agent request cannot download/upload; deletion still separate Owner confirmation |

AUTH-01 expands to compare v1 denial against each v2 allowed/denied capability; AUTH-03 covers
revision/expiry/migration invalidation; AUTH-04 covers protected-origin shadow/edit/import
attempts; AUTH-06 covers actual storage/export effects; AUTH-05/07 reject old context replay.
AGENT-07 and future AUTH-10 preserve denied AI ingestion and grant-administration isolation.
All are proposed tests, NOT RUN; no current runtime grant or approved Source_Registry is edited.
