---
id: TKS-IMP-001-S21-R04-REVIEW-HANDOFF
type: independent-review-handoff
status: ready-for-scoped-independent-review
classification: PUBLIC_SAFE
date: 2026-11-30
---
# S21 — scoped R04 software/security review package

**REVIEW TARGET: `ba89970e5fe49ae3deb0eb784487cc7a5907b504`** — local source/test commit, not yet independently approved/published.
Compare baseline `cab14a88cfddd53bcf9b9b59b4e868a106e93ce2` to target. Approved main `070897caf11adac378d9b74434bcd1e085634136`.
Historical runtime review `1496b73cf063806c4d728bac1fa696f9feb46c53` remains evidence for the
old runtime, not approval of this remediation. Final S21 documentation checkpoint adds no runtime.
Role: independent software/security reviewer; Class D/READ_ONLY, no source/docs/commit/push/PR/merge.
Review only confirmed R04 race and its preservation boundaries; do not repeat entire architecture review.

## Exact changed code/test inventory
| Path | Before SHA-256 | After SHA-256 |
|---|---|---|
| apps/extension/src/content/index.ts | f20fb176bc0af757c9f58526d03659f525945d6007d045411a1a2f7b559ef61e | 70681c2e6c14a895dadf64470997798c1728a2473db407dd87f39850148ba3ae |
| tests/e2e/extension.spec.mjs | cd4d271aecf245a9fb4aa98572510e6f6ec88b24faa4073f4b2fa1e7fbdc272b | 22692548c13be3b7a3a3566a49fd151e981f0dd5a191a80b6c5b446b6345b5e5 |

Only runtime file is content/index.ts. No manifest, permission, source-policy, broker, contract,
fixture, parent/child algorithm or R06 UX redesign. Build content.js changed, other6 hashes stable.

## Defect and fix to verify against actual source
S20-F01 HIGH: pointermove scheduled hover discovery; Enter locked cached hover before frame.
Pre-fix trusted outside heading→Enter wrong lock3/3; original evidence preserved. New target
selection uses latest trusted modality: pointer gets synchronous bounded hit-test; keyboard uses
only target established by accepted real Tab focus, with current activeElement/event target checks.
Pending pointer frame is cancelled so it cannot overwrite keyboard authority or revive old state.
Source URL/document ownership/connectivity/intactness/manual eligibility checked fail closed.
Existing choose/lock exact retained-scope guards still decide identity; no timeout/delay workaround.
Exit expires pointer authority while retaining reviewed preview/history; cleanup clears all authority.

## Evidence and validation
Final test assertions against preserved pre-fix build: RED3/3 stale locks (one negative case FAIL).
Against final build: full78/78 PASS including11 new cases; unit/integration13/13 and overlapping
security subset9/9 PASS; full lint/typecheck/build PASS. Build repeated byte-identically for all7.
Initial draft had a document-exit Undo preservation regression, detected by separate probe and
corrected before source commit; final same-target Undo test passes. Do not ignore that history.
Full commands, all failures, before/after hashes, run JSON/log digests and trusted input observations:
[[2026-11-30_TKS-IMP-001_S21_Report]] and
[verification record](Evidence/TKS-IMP-001/S21/Remediation_Verification.json).

## Review questions and regression scope
1. Can any pending pointer preview still become Enter authority after the real pointer leaves
   reviewed Child, enters another root/control, exits the document or changes document URL?
2. Does legitimate trusted keyboard focus win over old pointer coordinates, while page focus,
   detached/hidden target or unexpected event target fails closed? No blanket focus() trust.
3. Do exact old-root identity, exclusions, Undo, generation/revision and stale approval checks
   remain intact? Note IDs repeat across nested roots; inspect geometry assertions too.
4. Does cancellation/invalidation cancel pending work and clear old authority on restart?
5. Is document-exit same-target Undo preserved, without freezing different hover alternatives
   or redesigning R06? Parent/Child/Locked-state discovery rules must remain unchanged.
6. Inspect real assertions and trusted input ordering, not only report summaries. Harness uses
   isolated copied build/loopback host permission/simulated grant/popup; not native Side Panel.

Classify concrete findings BLOCKER/HIGH/MEDIUM/LOW/NO ISSUE with file/line/ID/evidence/correction/test.
Report whether S20-F01 can close at exact target SHA; independent reviewer alone supplies verdict.
No external source grant, implementation002 or acceptance authorization follows from review PASS.

## Final unpacked build binding
`apps/extension/dist`, version0.1.0 unchanged; no extension reload/native action performed here.
| File | SHA-256 after remediation | Delta |
|---|---|---|
| background.js | f9f55a360e9081adc31c74b89df4ea177b338e380eae0ffb93dc940d380efd7a | UNCHANGED |
| content.js | 2dd19817a0b47e058685d5f47e07507c98d913db97a7da41318a70d776c94338 | CHANGED |
| manifest.json | fa4855d86943d615d4dc576d0ac088f3f66af570b932614834f5d1c71732e18a | UNCHANGED |
| sidepanel.css | e4aeb6cf868ce8f415bd3118d94987ace95d316369f467c91dd463a8ae97ac27 | UNCHANGED |
| sidepanel.html | e369bcd754ba12cf52dc92b00695287d4b0121a5fc2139ccf30825b152a8c246 | UNCHANGED |
| sidepanel.js | 2f282830c87f1ed664e7571356be17f2d4819268b438344b9dbf8696f4f8cfe7 | UNCHANGED |
| THIRD_PARTY_NOTICES.txt | 3f1189b28e3866e0d979968d466b78f813f76827cfdca1fbb124cc0a5c8841f8 | UNCHANGED |

## Remaining native/Owner gates
Post-fix native R04 NOT RUN; prior Owner FAIL remains historical. R01/R09 limitations and R06
PARTIAL retained; no repeat pointer-route/worker-Stop campaign. R02/R05/R08/R07/R15 prior PASS
and R16 conditional N/A preserved with original provenance; no fabricated transfer to new build.
Approved six non-security002.08 carry-forwards/D02/D03 unchanged; full EXT-12 PARTIAL.
Owner acceptance/merge and separate publishing/IMP-002 authorization remain absent. No receipt.
