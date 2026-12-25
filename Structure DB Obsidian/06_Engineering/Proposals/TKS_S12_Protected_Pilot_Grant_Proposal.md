---
id: TKS-S12-PROTECTED-PILOT-GRANT-PROPOSAL
project: DoomParfum-TK_Scraping
type: security-amendment-addendum
status: proposed
decision: PROPOSED — OWNER APPROVAL AND AFFECTED-CLAUSE INDEPENDENT SECURITY VERIFICATION REQUIRED
classification: PUBLIC_SAFE
updated: 2026-11-27
---
# LOW-5 — protected reviewed pilot-grant configuration revision

The independent S11 delta review passed architecture/security and closed all seven original
planning findings. LOW-5 is nonblocking: dynamic approval is deliberately BLOCKED, but no
protected route was defined to issue the manual-pilot grant. This addendum proposes that
route for the future Class C amendment. It issues no grant and changes no reviewed runtime,
approved specification or S11 proposal bytes. Owner amendment approval remains PENDING.

## 1. Proposed issuance route and authority

In proposed002.09, allow a dedicated pilot source only through a protected, independently
reviewed configuration revision, analogous to protected Fixture v2. It is a separate exact
HTTPS source grant, never the fixture seed or a runtime Sources form. Agents may draft
pending request metadata for review; that draft cannot replace or modify an active grant.
Runtime UI/commands/imports/page messages/MCP/daemon APIs/AI planners/automated-agent and
Computer Use workflows cannot create, modify, approve, activate, expand or extend it.

Owner explicitly authorizes the exact protected revision through the reviewed release/
configuration approval process outside agent-reachable approval authority. A local author
commit, an `approved=true` claim, `isTrusted`, an imported receipt or an agent-operated button
is not that authorization. Protected configuration loading accepts only independently
reviewed, Owner-approved revisions under the actual reviewed integrity/authority boundary;
arbitrary local files/duplicate records/overlapping scopes cannot shadow them.

The configuration/release integrity and Owner-decision mechanism must itself be independently
verified before activation at the exact implementation SHA. This proposal does not select
an unreviewed signature scheme or claim file immutability against unrestricted same-user OS
control. If the effective threat model permits an agent to substitute configuration or approval,
the gate stays BLOCKED until a suitable Owner-controlled mechanism is established. General
dynamic source administration remains BLOCKED; no early daemon/MCP/AI dependency is introduced.

## 2. Exact approval packet bindings

G01/G09 jointly bind the following, with no self-referential hash embedded into its own payload:

| Binding | Required content |
|---|---|
| Implementation | Exact reviewed code commit, production build hashes and protocol/policy version; source authorization and protected-loader/invalidation behavior reviewed |
| Pilot grant | Unique grantId/sourceId, immutable revision, canonical configuration byte hash, status, validity interval and revocation/version reference |
| Rights | Ownership/written authorization evidence reference and hash; permitted actions/fields, storage/export/retention/redistribution rights and expiry |
| Scope | Exact HTTPS scheme/host/port and named paths/query policy; no inherited loopback exception, wildcard or permissive fallback |
| Controlled environment | Page/server/CSP configuration and asset hashes; exact browser/profile qualification procedure and sanitized attributable request evidence |
| Decisions | Independent affected-clause/implementation security review, independent source-rights decision and explicit Owner qualification/pilot approvals, each bound to the tuple above |
| Limits | Manual-only budgets, no automated navigation/crawling/unattended jobs, no daemon/MCP/AI, denied unapproved destinations/assets and exact stop procedure |

Store review/approval receipt references outside the hashed grant payload; the final packet
binds actual code/configuration hashes. Keep private rights documents/credentials/raw captures
outside public Git. No actual source, origin, grant record or approval value is selected in S12.

## 3. Admission, revision and fail-closed behavior

All PG-MANUAL-1 G01–G10 remain mandatory. Protected issuance solves only the missing issuance
route; it does not waive source rights, approved network evidence, explicit Owner decisions
or the full006 gate. Qualification evidence needs its own authorization as already specified.

Before every applicable privileged operation, after awaits and before DOM/state/storage/export
effects, recheck the authoritative current grant revision/configuration integrity, wall-clock
expiry/status/revocation, scope, capability/field predicates, actual tab/document/generation
and reviewed packet bindings. Browser activeTab is additionally required. Cached grant data,
worker restart or scheduled alarms alone confer no authority.

A change in code, grant revision, scope/rights, page/server/CSP/configuration or revocation
invalidates affected leases, confirmations, pending operations and pilot receipts. Repeat
affected independent review/evidence and explicit Owner approval; no automatic reactivation,
expiry extension or replay. Unknown/failed predicates keep pilot BLOCKED. Stop further work,
invalidate unsafe state and clean overlays where execution is available. Do not promise cleanup
while suspended, recall of completed exports or automatic deletion of retained data/backups.

## 4. Exact Class C integration and verification

This is an addendum to, not an in-place edit of, the independently reviewed S11 proposal:

- Security Control3a/8 and gate-evidence paragraph: protected pilot issuance with exact
  G01/G09 bindings and the authority/integrity fail-closed rule above.
- Source Registry: a proposed protected pilot-grant policy, no actual grant/origin; distinct
  from read-only Fixture v1/v2 and ordinary non-fixture pending requests.
- Architecture Sources step3/§6.1: retain blocked dynamic approval; permit only this reviewed
  protected issuance route after its own security/Owner conditions. Agents cannot administer it.
- R13.06/07/08 and R16.04,002.09/13 and003.09/11: clarify the protected packet and current checks.
- AUTH-04: protected seed/configuration cannot be edited/replaced/shadowed through the forbidden
  channels. AUTH-09: test missing/mismatched code/configuration/grant/rights/Owner bindings,
  revocation/expiry and all G conditions. AUTH-10: agent/API/import/page/UI attempts denied.

No new requirement/subtask/case ID. Totals remain75/91/210, ten major tasks,00213/00311;
all28 proposed cases NOT RUN. The future Class C reviewer verifies these affected clauses
against the completed review and actual proposed patch. That targeted review is PENDING;
do not label this author-proposed LOW-5 correction independently resolved. LOW-5 does not
reopen the seven closed findings or remove readiness for Owner amendment decision.
