---
id: TKS-IMP-002-S1-FIXTURE-V2-OWNER-PACKET
type: pending-authorization-packet
classification: PUBLIC_SAFE
status: unapproved-disabled
date: 2026-12-06
---
# Fixture Grant v2 — Owner decision packet

Use this packet only after targeted independent review PASS at exact implementation `1ddcb28f186511de0982053efefc9ebbcd5c4a36`. This is a proposed grant, with no current issuance or activation. PLAN-005 approval and the S1 implementation instruction authorize local development only.

| Bound item | Exact S1 candidate |
|---|---|
| Integrated base | `9cad48857538adee7556aaeb32e0786024766e5e` with S26 `6ae4b35daffe114badf0ca342a81b08afda7d463` and approved main `f3315fdf1847b2d752b266bb1f45817facb02207` |
| Source and grant | `owned-fixtures-v1` provenance ID, `owned-fixtures-v2` grant ID, grant revision `2`, policy version `2` |
| Protected candidate | `packages/source-policy/src/fixture-grant-v2.json`, raw LF SHA-256 `9f0864dc8287dcf44cc07196cdabdb161a70afe62036a56c296be7691bd0197a`, `PROPOSED`, `approval=null` |
| Requested capabilities | `inspect-structure`, `extract-fields`, `store-records`, `export-records` |
| Current validity | No issued interval. `notBefore=null`, `expiresAt=null`. Owner supplies explicit canonical UTC start (inclusive) and expiry (exclusive), at most `2027-11-25T00:00:00Z`. Empty/invalid/expired/revoked stays denied. |
| Rights reference | [[Source_Registry#Protected Fixture Grant v2 — reviewed future manual capabilities]], and its unchanged owned synthetic fixture v1 scope. Final permission is in the exact Owner decision, not inferred from the registry or Git access. |

**Exact fixture scope** `http://127.0.0.1:4173` with `/fixtures/catalogue`, `/fixtures/table`, `/fixtures/single`, `/fixtures/nested`, `/fixtures/mutation`, `/fixtures/navigation`, `/fixtures/alternate`, `/fixtures/large`, `/fixtures/stress`. Reject userinfo, query, fragment, other paths/hosts/ports, external assets, navigation jobs, AI/model disclosure and prohibited/hidden fields. Request only allowed visible synthetic fixture values and permitted href/image-reference attributes, with exact field allowlists in validated recipes. Image references do not permit fetching assets. Store through local extension IndexedDB within reviewed retention/limits. Export through an explicit local JSON/CSV download. No upload, remote sharing or implied permission to use source data elsewhere. Later Owner issuance must record field scope, bounded operation limits, retention and the exact UTC interval as part of the protected metadata. No invented rights, dates or bounds in this candidate.

**Authorization and revocation procedure.** Bind an explicit Owner decision to the reviewed SHA, exact candidate digest, source/grant/version, scope and capability list above, approved interval/rights/limits and exact issued configuration/build binding. Use only a protected, independently reviewed issuance change. Revalidate any changed activated metadata and its hash before use. Page, imports, UI, MCP, daemon or agent have no grant editing/approval path. Pin the issued bytes, preserve v1 history, invalidate prior leases/selections/queued actions/approvals on transition, require fresh toolbar and current document selection, and fail closed on expiry/revocation/context drift before each effect. Later applicable operation code needs live checks, valid field/scope/recipe/provenance and the user's separate operation approvals. S1 does not have an activation path or effect handlers. Independent review and Owner authorization remain pending.

### Review build binding

| Build output | SHA-256 |
|---|---|
| `background.js` | `cbcfc9ec170ae42c006238aa93de5a71c176ab9aa9414a5a102d95ca68d8cd96` |
| `content.js` | `1e5aaced2049d88b0b348fa277387bd25af90d2a1943a2bfae5c5f5f550fccbc` |
| `manifest.json` | `fa4855d86943d615d4dc576d0ac088f3f66af570b932614834f5d1c71732e18a` |
| `sidepanel.css` | `e4aeb6cf868ce8f415bd3118d94987ace95d316369f467c91dd463a8ae97ac27` |
| `sidepanel.html` | `e369bcd754ba12cf52dc92b00695287d4b0121a5fc2139ccf30825b152a8c246` |
| `sidepanel.js` | `2f282830c87f1ed664e7571356be17f2d4819268b438344b9dbf8696f4f8cfe7` |
| `THIRD_PARTY_NOTICES.txt` | `3f1189b28e3866e0d979968d466b78f813f76827cfdca1fbb124cc0a5c8841f8` |

Evidence [[08_Operations/Evidence/TKS-IMP-002/S1/Foundation_Verification.json]]. Review [[TKS_IMP_002_S1_Fixture_V2_Independent_Review]]. After the exact grant gate closes, continue at existing `002.10` (generic live membership and validated SelectionRef) and follow the approved [[Implementation_Master_Task_Map#PLAN-005 — bounded local P1b prototype entry]] ordering.
