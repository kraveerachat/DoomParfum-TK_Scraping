---
id: TKS-P1A-ACCEPTANCE-TIMING-CANDIDATE
project: DoomParfum-TK_Scraping
type: class-c-decision-package
status: proposed-not-effective
classification: PUBLIC_SAFE
updated: 2026-11-28
---
# P1a acceptance timing — one bounded Class C decision package

Owner requests mouse-first P1a acceptance and less repeated non-security manual testing.
This is an exact candidate, not an effective waiver, new source grant or IMP-002 authorization.
Reviewed runtime1496b73cf063806c4d728bac1fa696f9feb46c53 stays unchanged. No runtime removal.

## Owner decisions and new observation

- Primary workflow is mouse-first; existing keyboard functionality must remain implemented.
- Do not repeat already demonstrated mouse workflows or the now-demonstrated Alt scope path.
- Owner-reported observation, received2026-11-28 in the current Chrome task context:
  “The Owner successfully demonstrated Parent20/Child3 switching using panel controls and
  Alt+Up/Down after correcting keyboard focus.” Record those subcases PASS, Owner-reported.
  No new screenshot, browser-version recheck or agent execution is claimed. This does not
  prove nested fresh Enter, outside-scope rejection, pointer travel or all keyboard reachability.
- Owner approves the intent to defer remaining non-security keyboard/assistive/visual tests,
  subject to effective governance approval. Exact carry milestone below remains proposed.
- Security/source authorization, stale state, isolation, navigation and critical lifecycle
  cannot be waived. Existing requirements, prior observations and automated results remain.

## Proposed deferrals — NOT RUN/PENDING, never PASS

Recommended destination: **P1b UI hardening in existing002.08**, after the useful extraction
UI is implemented, closing before IMP-002 acceptance and any affected002.13 pilot. Owner
approval of this exact timing is part of the separate Class C decision. No new hardening task,
count change, compulsory new review campaign or automatic roll-forward to006/010.

| S16 item | Proposed carried evidence only | Status now / deadline |
|---|---|---|
| R03 | Additional positive fresh nested Enter-lock/Confirm path | NOT RUN; proposed002.08 carry-forward |
| Remaining R10 | Remaining non-security keyboard-only reachability; Alt+Up/Down itself is Owner-reported PASS | PENDING; proposed002.08 carry-forward |
| R11 | Actual screen-reader announcements/version | NOT RUN; proposed002.08 carry-forward |
| R12 | Zoom80/100/125% native usability | NOT RUN; proposed002.08 carry-forward |
| R13 | Measured panel-width usability | NOT RUN; proposed002.08 carry-forward |
| R14 | Light/dark measured contrast | NOT RUN; proposed002.08 carry-forward |

The current approved P1a gate remains unchanged until Class C merge. After merge these
subcases are explicitly DEFERRED/NOT RUN, and complete EXT-12 remains PARTIAL until closed.
Do not label full C16/C17/N20 or future UX-04 PASS. Existing Escape/focus/cancel implementation
and its actual PASS evidence stay. Untrusted/page-generated input denial and negative keyboard
scope/authorization controls are not included in the deferral.

S16 R01–R16 are manual-walkthrough item IDs, not product requirement IDs. The carried
non-security keyboard/assistive/visual evidence maps to R02.04/EXT-12. Existing EXT-06/09
scope and stale-state safety, EXT-07/08 cleanup, EXT-10 worker recovery and EXT-11 source
denial remain P1a gates; positive Enter-path retiming cannot waive their negative assertions.

## Minimum unresolved safety/integrity checks — three short groups

Use existing authorized Chrome test profile and existing synthetic build/fixtures only.
Existing exact observations are acceptable; do not rerun to obtain duplicate screenshots.

| Group | Retained mandatory assertion | Exact remaining scope / expected result |
|---|---|---|
| A — scope/filter integrity | R01,R02,R05 plus security-sensitive R04/R06 | http://127.0.0.1:4173/fixtures/nested: natural article-edge/heading/page-edge approaches still expose Child3; sibling travel retains reviewed3 and note-a exclusion2. After Parent20 and changed target, Undo must not replay the old target's exclusion/approval. From fresh retained Child3, move to heading outsideUL and Enter: no silent other-scope lock/navigation/Confirm success. This negative safety check is not waived by keyboard deferral. |
| B — navigation suppression | R07 | http://127.0.0.1:4173/fixtures/catalogue: active selection, Ctrl+left-click Amber Kite; stay on catalogue, no new tab, correct scope. Normal and middle paths already passed, do not repeat. |
| C — stale context/lifecycle | R08,R09 | Catalogue locked20 then same-document `history.pushState({}, "", "/fixtures/alternate")`: old Confirm/authority unusable. Separately stop only extension cccbognjfglpdeedbdnnhbnhmokomfai worker using an available native Stop control, then toolbar recovery: safe reset, no old lease/approval. No internal broker calls, browser process kills, permission changes or safety-barrier bypass. |

Eight original R-items remain in these groups. R01/R02/R05 are unobserved core mouse/scope
correctness, not newly invented security findings; the Owner's current deferral does not
include them. R04/R06/R07/R08/R09 protect reviewed scope, history, navigation and lifecycle.
Authority/revocation, exact IDs, DOM replacement, normal/middle suppression, Cancel/Escape,
tabs/two windows, reload/full navigation, source denial and panel cleanup/reopen already have
evidence and are not added back to the work list. If a remaining item cannot run, record NOT
RUN and the real reason; a safety-critical failure/unavailable gate blocks acceptance.

Two brief evidence/disposition fields remain, not new browser campaigns: R15 record extension
Errors outcome without Clear/Reload/settings changes; R16 Owner may accept conditional
fallback N/A because the supported Chrome native Side Panel works. No fallback PASS is
claimed. Exact remaining test actions already exist in the S16 walkthrough; its original
R10 Alt path is superseded by the observation above. S16 wording observations stay factual
non-mandatory UX follow-up absent a demonstrated safety defect; no new source findings.

## Minimum normative change inventory and exact payload

Three normative targets only: acceptance matrix owns timing/safety clause; task map updates
001.06/08/09 and002.08 evidence timing; UX spec references the same central clause. No source
policy, architecture, permission, grant, requirement, test ID or count removed. No broad review
reopened. Required independent review is limited to this acceptance-timing delta and its
security exclusions, not another completed runtime/architecture review.

Verified applicable main: `cde0623efd2288d768bd3c2c68841b22a8303705`. Read-only GitHub main SHA matches the local object;
main protected=true, auto-merge=false, PR3 Owner-merged, open PR collection empty. These
facts do not prove every effective ruleset/bypass/identity predicate; publication preflight
must recheck them if/when publication is authorized.

[Exact three-target patch](P1a_Acceptance_Timing.patch), SHA-256:
`233359fcdee12249fd71d5e3661c4affea99f61d691aed2177fbb68429e31b01`.
Pristine verified-main `git apply --check` and isolated apply/whitespace checks PASS. The patch
has NOT been applied to approved normative paths on feat/tks-imp-001. No planning branch/PR
created. Proposed future branch plan/tks-p1a-acceptance-timing from freshly verified main.

| Target | Approved-main SHA-256 | Candidate SHA-256 |
|---|---|---|
| Structure DB Obsidian/07_Delivery/Verification_and_Acceptance_Matrix.md | 813f35b5f7d82d4ead12b27df58d4f6e9b7eadcbd0ade60213799e3584ad595e | 152005c697995012725f9c0d2d5f90c01e99d77380ef182fb69d98c87122b518 |
| Structure DB Obsidian/07_Delivery/Implementation_Master_Task_Map.md | d05319aefb821161810febc1332433107a2e0628010818ad8cdacff9981ab3f2 | 319e180bcdc069385d02caa1ac057aad1b3cf8137c3d0f0aecee6c8aac6f1f25 |
| Structure DB Obsidian/05_UX/UX_Interaction_Specification.md | 53a6ab5e497c06578b59946e82b2e18752889bc764e4d95c3cab02f2cf93a864 | 9afeb6b2aadefd33d7efe01625c54f9888319587943e0f39d3eeecd3489afaee |

Counts unchanged in baseline and candidate:10 tasks,75 requirements,91 subtasks,210 registry
cases,00213/00311. All28 added COMP/AUTH/UX cases remain NOT RUN, including UX-04. Candidate
supports stand-alone application before001 acceptance/merge; it does not depend on merging
unaccepted001 or starting002 first. Supporting publication records required by governance
may accompany the three-target unit; no additional normative expansion is implied.

## Exact closure sequence and Owner decision

1. Independently check only this three-document timing delta/security exclusions. Existing
   successful source/architecture reviews are retained. Author checks are not independent review.
2. Owner approves the six evidence deferrals and proposed002.08 deadline, retaining the
   three groups and R15/R16. Authorize separate Class C preparation/publication if desired;
   current scope permits local candidate only, no push/PR/main write/merge.
3. Separate docs-only Class C unit from verified main, no IMP-001 runtime/history copied;
   Owner alone merges after applicable independent review. Then separately authorize
   history-preserving integration into001 and verify actual merged timing becomes effective.
4. Close only remaining safety/integrity assertions and short evidence fields; keep deferred
   statuses explicit, no false full EXT-12 PASS. When all effective mandatory conditions are
   satisfied, prepare the one001 acceptance receipt and request Owner acceptance/publication/
   merge under verified identity/protection authorization. No receipt before those conditions.
5. Verify001 Owner merge, then obtain separate IMP-002 implementation authorization. Close
   the carried evidence at002.08 before002 acceptance/affected pilot. Grants/pilot rights,
   protected Fixture v2 and all other002 prerequisites remain independent and mandatory.

Publication now: LOCAL_ONLY / NOT AUTHORIZED, no planning or implementation PR. Dedicated
scoped publishing identity or new exact-task Owner exception plus fresh effective-protection
verification required. The expired PLAN-002 exception cannot be reused. No source grant.
