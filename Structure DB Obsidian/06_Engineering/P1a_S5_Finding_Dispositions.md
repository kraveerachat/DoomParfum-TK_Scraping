---
id: TKS-IMP-001-S5-DISPOSITIONS
project: DoomParfum-TK_Scraping
type: finding-ledger
status: acceptance-pending
updated: 2026-11-25
---
# S5 re-review remediation disposition ledger
Author verification only. Second independent review did not pass S4; preserve that verdict.
Exact originals and twenty source mutations: [[P1a_S5_Review2_Provenance]]. Source paths are
repository-relative. Verified source c62f5edb7abea1bf6123da647a34ef3db9833595. Final results and per-case mutation results are recorded
in the immutable S5 report/evidence: clean ci/lint/typecheck/build, unit13, browser56, overlapping security9 PASS; audit0; seven reproducible outputs. Exact original mutations20/20 detected; zero survivors/invalid. Unmodified scratch before/after56+13 PASS; actual checkout unchanged.

## Six re-review findings
| Finding ID | Severity | Source correction | Regression evidence | Mutation result | Remaining limitation |
|---|---|---|---|---|---|
| N01 | MEDIUM | apps/extension/src/content/index.ts choose/lock/cycle: retain displayed candidate when trusted target belongs to it; revalidate before lock; same-target motion preserves scope/revision; fresh detection only outside current scope; stale alternative revalidated | S5 N01 click/Enter child3, deliberate parent20, same-target motion, invalidated child; stale alternative scope case | PASS: MUT-01/02/04; final browser56 baseline | Native and independent delta review pending |
| N01b | LOW | content keydown Enter freezes displayed hover/current scope instead of unrelated focus. Genuine controls pass through. Expected native Tab target gates focus preview to resist script focus during Tab | Body focus + hover20; unrelated nav focus + hover20; keyboard-only focus; child Enter; synthetic rejection; Tab script diversion | PASS: MUT-03/04 | Native EXT-12 not inferred; generic nonfocusable DOM outside owned accessible fixtures still requires pointer |
| M02-R | LOW | content composedPath selects an eligible ancestor link for hidden icons; click/auxclick consumed for primary/middle, scoped pointerdown capture; real form controls pass through | Icon/direct/Control/middle, no new tab, post-cancel normal navigation; existing ineligible controls; page target pointerdown handler blocked | PASS: MUT-07 | Window-capture page handlers can run before document capture; no absolute hostile-page isolation claim |
| L04-R | LOW | content requires overlay parent documentElement, captured exact inline style/fixed positioning, visible origin and root styles; checks before commands/watchdog; observer catches removal/attributes/relocation; closed root retained | Hidden-container relocation + Confirm rejected; immediate attribute cleanup; CSSOM root hiding; valid reserved-scrollbar gutter; existing geometry/unrelated mutation | PASS: MUT-11/12/13 | Unsupported page-shadow contents remain outside P1a inspection |
| N02 | LOW | Multiple exclusion/history oracle; direct unlocked Confirm now structured INVALID_SELECTION; deterministic held STATUS/queued Confirm; added-member exact identity oracle; actual broker wrong reply document | S4 M01/L06 strengthened; S5 N02.2/.3/.4/.5; actual production modules reached | PASS: all five former survivors MUT-05/06/08/14/18; all twenty original substitutions detected | Mutation detection is a targeted experiment, not overall coverage or independent approval |
| L07-R | LOW | One authoritative Current Task S5; duplicate S3 heading labelled historical; PR index/status/verification reconciled, actual checkpoints/server/publication recorded | Single Current Task, final checkpoint/hash register, authored diff/privacy checks | Not applicable | Historical immutable reports retain their original statements; latest evidence controls |

## Nine original findings across review rounds
| Original ID | Independent review2 disposition on S4 | S5 author disposition / evidence |
|---|---|---|
| M01 | PARTIALLY RESOLVED | N01/N01b corrections preserve reviewed scope and keyboard preview; revision/queued guards retained and directly tested |
| M02 | PARTIALLY RESOLVED (LOW) | M02-R composed-path and auxiliary navigation correction; normal controls/cancel verified |
| L01 | RESOLVED | Scoped exact revalidation retained; added-member N02.4 test strengthens membership evidence |
| L02 | RESOLVED (source) | Host-window/popup targeting retained; multi-window and mapping-delay regressions; native pending |
| L03 | RESOLVED | Actual broker/sender tests retained, plus reply-document N02.5 coverage |
| L04 | PARTIALLY RESOLVED (LOW) | Relocation/visible-integrity correction; observer and command-time evidence |
| L05 | RESOLVED | Immediate revocation retained; actual broker URL mismatch and browser pushState coverage |
| L06 | RESOLVED (source), test inadequate | Two exclusions/history entries now assert foreign exclusions cannot return after Manual/Undo |
| L07 | PARTIALLY RESOLVED (LOW) | Living current sections and workstream reconciled; exact checkpoint/hash register |

All nine original findings are addressed in S5 author verification. No independent closure of S5 is claimed. These author dispositions need independent delta review.

## Additional observations and bounded decisions
| Observation | Requirement / evidence | Decision and remaining risk |
|---|---|---|
| Script focus inside genuine Tab | R02.04/SEC-01; S5 real-Tab diversion and expired-window focus tests | Fixed in bounded document focus order: precompute expected next focus; only genuine pending Tab to that target changes preview. Over 1200 focusable nodes declines focus preview; pointer remains available. Native/browser chrome/frames/shadow focus order not certified |
| Table/singleton keyboard reachability | EXT-12; real Tab -> record -> Enter/Manual tests | Owned fixtures now expose semantic rows/single article with tabindex=0. No arbitrary host DOM tabindex mutation. Native screen reader/focus/zoom still pending; no universal keyboard reach claim for arbitrary nonfocusable sites |
| Stale alternative scope count | ALG-05/EXT-06; mutate outside selected inner UL, request parent | Fixed by revalidating alternative before presenting it; fail closed with explicit changed-scope message |
| CSSOM overlay hiding | EXT-04/08; stylesheet insertRule hides html with no attribute mutation | Root/host geometry/style check rejects at command/watchdog. Fixture CSP blocks injected inline stylesheet; corrected probe uses existing same-origin stylesheet. No unsafe-inline permission added |
| Valid scrollbar gutter | EXT-04; standards-mode measurement innerWidth1280 versus fixed-host right1265; actual extension regression failed before correction | Fixed a false rejection in the new integrity guard: exact captured style/fixed insets and visible origin are validated without assuming innerWidth equals the available fixed-position width. Reserved-gutter positive regression added; no relaxed relocation/hiding checks |
| Popup storage timing | R01.04/EXT-02; delayed/absent mapping reload probe | Existing polling fails closed until explicit window mapping exists, then recovers the same source. No global last-focus fallback. Native Brave popup timing still pending |
| Page shadow-root mutations | Architecture explicitly defers page shadow/frame capability; P1a inspect-structure only | Not executed as a supported capability. Document observer does not enter page shadow roots; no field acquisition exists. Unsupported internal mutations must not be advertised as covered; Owner/reviewer must retain this boundary before later phases |
| Page pointerdown handlers | R02.04/EXT-07; target handler negative test | Eligible primary/middle pointerdown captured before target/bubble handlers. Ineligible controls unchanged. Earlier window-capture handlers/host-initiated navigation remain an unverified limitation; no broader permissions introduced |

No new permissions, dependencies, extraction, live sources or TKS-IMP-002 features.
