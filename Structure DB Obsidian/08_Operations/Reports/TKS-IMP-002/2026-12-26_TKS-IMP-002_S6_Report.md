# TKS-IMP-002 S6 — execution report

Classification: PUBLIC_SAFE
Date 2026-12-26, Asia/Bangkok. Agent: Claude Code. Class A continuation of TKS-IMP-002, local only.

## TOOL DECISION

Task: reconcile the local IMP-002 prototype with approved main after the IMP-001 merge, and close review observations R1 and R3. Tools: Git, GitHub CLI for reads, Node 24, the pinned toolchain, installed Google Chrome over the DevTools Protocol, and a separate read-only review agent. Local Git and vault writes. Production NO, parent repository writes NO, installs NONE.

## Scope and initial state

- The Owner merged PR 8 on GitHub as `9e463da00fb468800c312626221535195a071d46`. The merge commit, both parents and the Owner as merger were verified. This closes TKS-IMP-001.
- PLAN-005 clause 4 requires separate Owner authorization to reconcile. The Owner gave it on 2026-12-26 for local work only: merge main without rewriting history, fix R1 and R3, test, review, then create `feat/tks-imp-002` from that commit. Extraction tests stay on the prototype branch under synthetic scope revision 1, which ends 2027-01-13T11:00:00Z. No push, PR or external site.
- Start `573171af735ade270c55bd935945711fb523d441`, independently reviewed prototype source `99096bf`.

## Work performed

1. Merged main as `a0bdc724b441fc1d4fee3da54157a8f2f7497cc4`. The broker keeps the prototype's grant stamps and authority checks and adds the IMP-001 handling. Log entries from both sides are kept.
2. Fixed R1 and R3 test-first in `064055d1cf680406fe9f245cbb4a7190b608512a`. Six of the seven new tests failed on the earlier source. The seventh, permission removal in the development broker, already passed.
3. Ran the development browser suite. One of three tests failed. Fixed the harness in `1b323c085ba35cf49035cd8965975da75e111390`, which changes no product code.
4. Observed the six 002.08 carry-forwards in installed Chrome where a tool can.

## Findings and fixes

**R1, closed.** A permission removal or tab switch now also revokes a toolbar authorization that is still being checked. The development broker had the same gap for a tab switch or navigation and has the same fix.

**R3, closed for failed lease removal.** The failure is remembered and the lease it left is denied and cleared on the next command. One storage fault no longer stops the revocation of other tabs. The commit message is broader than the code: a fault while *listing* leases still drops that revocation. See N1.

**O11, cause corrected.** The development suite failed with "Review and explicitly approve a fresh field preview". Earlier records attributed this to a race with the column-label edit. Controlled runs showed another cause: the toolbar opened the real Side Panel next to the popup stand-in, and its automatic preview replaced the one under test about a second later. All four delayed runs with two panels failed, both delayed runs with one panel passed. The original failing run had no tracing, so its cause is inferred. The suite now keeps one panel open.

## Tests and evidence

| Check | Result |
|---|---|
| Lint, typecheck, both builds | exit 0 |
| Unit and integration | 46/46 |
| Protected browser suite | 127/127 |
| Development browser suite | first run 2/3, then 3/3 after the harness fix |
| Navigation stress, installed Chrome | 27/27 |
| R01, R06 and R09 flows, installed Chrome | PASS, one run, regression only |

The Owner's IMP-001 disposition for R01, R06 and R09 names `a236ccd` only and is not extended to this build.

### 002.08 carry-forwards, protected build, Chrome 159.0.8154.113

| Item | Observed | Status |
|---|---|---|
| R03 nested Enter | Tab reached the Amber Kite link, Enter locked 20 records without navigation, Confirm stayed a separate step | Observed, Owner disposition needed |
| R10 keyboard only | Every enabled panel control reached by Tab in Selecting and Locked, with a visible ring and in view | Observed, Owner disposition needed |
| R11 screen reader | Only the accessibility tree was read: controls are named and the status region is polite | **NOT RUN.** Needs a person with a screen reader |
| R12 zoom | Real browser zoom 80, 100 and 125 percent. No panel overflow. Page selection correct at 80 and 125 | Observed, Owner disposition needed |
| R13 width | Panel measured 450, 360 and 288 CSS pixels through zoom. Dragging the panel edge was not tested | Observed, Owner disposition needed |
| R14 contrast | Lowest enabled text ratio 5.14 light and 4.83 dark. Focus ring 3.61 and 4.14 against the page background | Observed, Owner disposition needed |

Input was injected through the DevTools Protocol, not by a human hand. Panel overflow was measured in the unauthorized state. All six stay open. Evidence: [[08_Operations/Evidence/TKS-IMP-002/S6/Verification.json]].

NOT RUN: screen reader, protected AUTH-06, 002.13, PG-MANUAL-1, any external source, `npm audit`.

## Independent review

Range `573171a..1b323c0`: **PASS, zero mandatory findings.** The reviewer is a separate read-only agent of the same model family, not a human or third party. It repeated the merge, the fast checks, both builds and randomized revocation runs. Without storage faults, no lease survived a revocation in 4000 runs, against 166 before. It confirmed that the protected build holds no development authority, v2 stays disabled, v1 stays inspect-only and the frozen fixture hashes match. It did not review the carry-forward evidence.

Open optional observations, all LOW:

| ID | Observation | Direction |
|---|---|---|
| N1 | A storage fault while listing leases drops a permission or tab-switch revocation. | Fail-open, needs a storage fault |
| N2 | A second click within milliseconds of a revocation can be lost. | Fail-closed |
| N3 | If removal keeps failing, the panel waits for its own timeout. | Fail-closed |
| N4 | A storage fault during startup leaves the broker unresponsive until restart. | Fail-closed |

The reviewer suggested two extra tests: the real panel opening in the development build, and denial with two panels.

## Source rights, security, privacy

Owned loopback fixtures only. Synthetic extraction ran on the authorized branch inside the approved window. No scope, expiry, fixture, manifest permission or authority change. Disposable profiles were removed.

## TOOL EXECUTION REPORT

Branch `proto/tks-imp-002-fixture-vertical-slice`, reviewed `1b323c085ba35cf49035cd8965975da75e111390`. The commit holding this record is reported separately. `feat/tks-imp-002` is created locally at that commit. No push, PR, installation or global change.

## Final state

Session result PASS for reconciliation. Task state IN PROGRESS. No receipt. Remaining before IMP-002 acceptance:

- Owner disposition for five carry-forwards, and a screen-reader check by a person.
- Protected AUTH-06, which needs an Owner signature and an isolated Owner environment. BLOCKED.
- 002.13, which needs PG-MANUAL-1 or a reviewed Owner decision to accept an offline-only scope. NOT AUTHORIZED.
- Separate publication authorization.

Next Owner decision: whether to prepare a docs-only planning amendment for the offline-only path. Agents cannot create the Owner key or skip these gates.
