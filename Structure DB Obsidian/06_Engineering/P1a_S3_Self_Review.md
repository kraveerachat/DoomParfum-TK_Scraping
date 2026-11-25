---
id: TKS-IMP-001-S3-REVIEW
project: DoomParfum-TK_Scraping
type: self-review
status: acceptance-pending
updated: 2026-11-25
---
# P1a S3 author self-review

This is the implementation author's review, not independent review or acceptance.
Baseline: Owner-merged plan `ca385cb07d64df2e71303df7a003990d4d7bee0f`, governance
`ffb9468dad7e383232fa7144e9cbfdbde58835ac`; local continuation from
`b72c30b559fc2c9412a9b0858018eeee3f366211` on feat/tks-imp-001.
Final exact source checkpoint and executed results are in the S3 report/final handoff.
Tested source checkpoint: `cd5ccc534172ddd3c4c0cc8d250049004e0e0956`.
Final verification: offline clean install, lint/typecheck/build exit 0; 8 unit/integration,
24 browser and 4 security-subset cases pass with zero fail/skip/flaky. Seven build outputs
match byte-for-byte across the clean install/rebuild. This remains author evidence only.

## Findings and focused repairs
1. **Stale hover outlines (EXT-04):** after a card group, hovering a non-repeating heading
   changed count to zero but left old group/item boxes. `draw` returned before clearing
   when no candidate existed. It now clears obsolete boxes on every frame and can draw
   an eligible singleton hover independently of repeating-group detection.
2. **Retained candidate over controls (EXT-07/SEC-02):** ineligible controls returned before
   clearing the previous candidate, leaving count 20 and allowing its click to be swallowed.
   Hover now clears that candidate; controls receive normal clicks. Click interception
   additionally requires the actual target to belong to the current selectable group.
3. **Page-generated selection input (SEC-01):** a synthetic click on a record was cancelled
   and locked the picker as though it were a real user gesture. Click and keyboard selection
   handlers now ignore untrusted events. Regression also checks synthetic Enter cannot lock.

The three focused regressions pass after actual RED observations. One first test assertion
was corrected to respect viewport-only painting; one synthetic-input assertion was strengthened
to read synchronous cancellation and the live content state rather than stale panel polling.
These test corrections are recorded separately from application defects in the S3 report.
No permission, dependency, source grant, extraction or task-boundary expansion.

## Reviewed surfaces and evidence
| Surface | Requirement / cases | Author finding and evidence |
|---|---|---|
| Manifest | R13.01/02; SEC-01/02/19 | Only activeTab/scripting/sidePanel/storage; no host/cookies/content_scripts/external-message exposure; production manifest test |
| UI/Side Panel | R01.01/02/04; EXT-01–03/10, SEC-24 | Native HTML/CSS/TS, truthful local status, future tabs disabled; actual toolbar/native panels still pending |
| Overlay lifecycle | R02.01/04/05; EXT-04/07/08 | ShadowRoot and non-layout geometry, bounded paint, throttling, cleanup; two verified hover bugs repaired |
| Group engine | R02.02/03; ALG-01–04 | Deterministic bounded structural groups, exact scoped selectors, no oracle/count imports; gold and varied fixtures |
| Parent/child/manual | R02.03/04; EXT-06/ALG-02/04 | Containment traversal; explicit confidence/manual labels; stable-ID filters and undo only |
| Navigation/staleness | R01.04/R02.05; EXT-09/10, ALG-05 | Exact tab/document/generation, serialized commands/revocation epochs, navigation and restart reset; real extension broker tests |
| Cancellation/cleanup | R02.04; EXT-07/08/10 | DOM listeners/observer/frame/watchdog removed; one isolated runtime control listener per document; repeat and watchdog tests |
| Source authorization | R13.01/02; SEC-01/02/18 | Exact loopback origin/named paths/expiry checked before injection and commands; no page message bridge; trusted-input repair |
| Errors | R13.05; SEC-24 | Strict request/reply schemas, bounded timeouts, stale/error states; text rendering; no success claim for unsupported features |
| Accessibility | R02.04; EXT-12 | Semantic controls, labels, focus styles, Escape/keyboard and light/dark/narrow automated checks; actual zoom/screen reader/native focus checks pending |
| Reproducible build | R16.01/03; SEC-19 | Pinned lockfile, hooks disabled, offline clean installation and output-hash comparison; final results in S3 report |

The task-specific P1a controls are implemented. Field extraction, datasets, recipes/export,
daemon, jobs, MCP and AI remain later phases. Frames/closed shadow roots and native-browser
fallback acceptance remain documented limits. No additional reproducible defect was identified
in the reviewed scope after the focused repairs; this is not a general security certification.

## Native and independent-review limits
Earlier S3 Computer Use loaded the owned fixture in Brave, then stopped because it could
not identify the current browser URL reliably for policy enforcement. Installation consent
was received, but no extension was installed. Local completion does not bypass that stop
through browser flags, private profile edits or alternate control APIs.
Owner uses [[P1a_Install_and_Verify]] in native Chrome and Brave test profiles and records
actual cases. Automated harness grants narrow fixture access and simulates toolbar consent;
it does not prove real production activeTab/native Side Panel behavior. Native EXT-01/02
and full EXT-12 remain NOT RUN, as do manual revocation/fallback observations.
Independent reviewer must review the final source checkpoint, tested diff, negative controls,
native evidence, limits and immutable records. No final acceptance receipt before those gates.
