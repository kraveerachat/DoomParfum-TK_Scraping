---
id: TKS-IMP-001-S4-DISPOSITIONS
project: DoomParfum-TK_Scraping
type: finding-ledger
status: acceptance-pending
updated: 2026-11-25
---
# S4 independent-review finding disposition ledger

Author remediation at 3b0837f174402662fc968f93616f6d7c9f7c5dae, not independent closure. Scope: 001.05–001.09, R01.04/R02.01–05,
EXT-04–12, ALG-01/05 and SEC-01/18. [[P1a_S4_Review_Provenance]] preserves the exact
original and qualifying addendum. Content/panel/background locations below are under
apps/extension/src; contract/picker locations under packages. Full suite: 12 unit/integration,
34 browser, 8 overlapping security-subset tests PASS; zero fail/skip/flaky. Seven output hashes
match across clean install/rebuild. Exact commands/results are in the immutable S4 report.

| Finding | Severity | Source location | Correction | Regression test | Result | Remaining risk |
|---|---|---|---|---|---|---|
| M01 | MEDIUM | content/index.ts choose/lock/message validation; sidepanel/index.ts command/render; contracts/src/index.ts | Explicit trusted page lock freezes group or singleton target. Candidate revision changes on hover/scope/filter/undo/manual, echoed from the displayed action snapshot and validated by content. Queued actions retain original snapshot. Untrusted pointer input ignored; focus preview requires real Tab default action. | S4 M01 pointer travel/stale revision; M01/L06 Manual; synthetic pointer/focus; EXT-12 real Tab/Enter | Focused browser PASS | Native pointer travel/Side Panel NOT RUN; independent closure pending. Host page remains untrusted and controls its DOM. |
| M02 | MEDIUM | content/index.ts click/keydown | Trusted eligible content click/Enter is consumed during selecting/locked; selecting locks actual input target. Ineligible controls pass through; cancellation releases listeners. | S4 M02 singleton link before/after cancel; EXT-07 control passthrough | Focused browser PASS; existing control test in full suite | Native interaction pending. |
| L01 | LOW | packages/picker/src/index.ts intact | Re-resolve the stored scoped selector, retaining visibility, bound and exact ordered node-identity checks; no re-anchor on first member. | S4 L01 multiple optional-child patterns; ALG-05 replacement | Focused browser PASS | Hover proposals can differ or be declined if no exact scoped selector exists; no global canonical clustering claimed. Unchanged accepted candidates revalidate consistently. |
| L02 | LOW | sidepanel/index.ts hostWindow/command; background/index.ts fallback creation | Resolve containing window once via windows.getCurrent; query its active tab. Popup targets keyed by popup window ID, independent of focus/global target. | S4 L02 two normal host windows > watchdog; real-click popup fallback in M01/M02 | Focused browser PASS | Chromium normal extension-page harness does not prove native Chrome/Brave Side Panel compatibility. |
| L03 | LOW | tests/integration/broker.test.mjs; tests/e2e/extension.spec.mjs; background/guards.ts | Import production broker and invoke registered listener with mocked Chrome APIs; remove unused scope helper. Observe an actual isolated content-script sender in browser. Remove worker self-message non-proof; retain page postMessage smoke. | Wrong document, old generation, absent lease, mismatched reply ID, sender rejection, unsupported privileged action; browser actual sender | Integration PASS; focused browser PASS | Browser host permissions/toolbar lease remain simulated; native grant pending. |
| L04 | LOW | content/index.ts begin/observer/cleanup | Closed ShadowRoot; cancel on host removal/attribute tampering. Invalidate selected subtree/ancestors and membership changes, ignore unrelated subtree changes. Bounded mutation batch/node budget; cleanup timers/frames/listeners. | S4 L04 hide/remove, unrelated/selected mutations, scroll/resize/cancel; EXT-04 geometry | Focused browser PASS | Closed root is isolation, not a security boundary against all host layout changes. CSSOM-only changes need native/manual checks; Confirm still checks visibility/membership. |
| L05 | LOW | background/index.ts handle URL mismatch | Revoke mismatched lease directly and send document-scoped CANCEL before returning DENIED. | Real broker URL mismatch; S4 L05 pushState cleanup < watchdog | Integration PASS; focused browser PASS | Same-document browser test uses disclosed host permission. Production activeTab event visibility/revocation NOT RUN. |
| L06 | LOW | content/index.ts MANUAL | Clear incompatible history and exclusions; reset index; refresh singleton total and revision. | S4 M01/L06 parent/child/filter, Manual, Undo, exact index/count/exclusions | Focused browser PASS | No persistence/recipe/redo introduced. |
| L07 | LOW | Structure DB Obsidian/00_Home/Project_Status.md; canonical task | Replace leading current truth with S4; retain historical snapshots and immutable S1–S3 records; index findings/tests/checkpoints/gates. | Documentation reconciliation, Git diff/hash checks | PASS: 11 hashes verified, source matches commit, staged privacy/diff checks pass | Native/re-review/Owner acceptance remain pending; no final receipt. |

All nine corrections remain subject to independent re-review of the corrected SHA.
No unresolved LOW is silently accepted. Residual native limitations above require Owner
verification and reviewer disposition. No TKS-IMP-002 features or new permissions/dependencies.
