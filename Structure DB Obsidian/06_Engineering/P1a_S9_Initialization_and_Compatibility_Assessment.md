---
id: TKS-IMP-001-S9-ASSESSMENT
project: DoomParfum-TK_Scraping
type: diagnostic-assessment
status: acceptance-pending
updated: 2026-11-26
---
# S9 — initialization and website compatibility assessment

Reviewed source `1496b73cf063806c4d728bac1fa696f9feb46c53`; runtime remains byte-identical.
This is author diagnostic evidence and a bounded assessment, not another independent review
or permission to use external sites. No Computer Use retry, external-site request, browser
profile change, manifest change or source remediation was performed.

## Native evidence supplied by Owner

Owner reports functional fixture tests passed in Brave and Chrome, except initial status:
Chrome starts Idle and reaches Selecting; Brave initially shows Error and the exact message
`Click the extension toolbar on this fixture to authorize its current tab.` Directly clicking
the extension icon and then Start restores Selecting and the correct catalogue20 in Brave.
Owner did not observe whether Idle appeared between toolbar click and Start.

Owner clarified that advanced cases were not individually recorded, including activeTab
revocation, multiple-window isolation, worker recovery, screen reader, zoom and contrast.
Keep those PENDING. Aggregate functional success is retained as Owner-reported; it is not
converted into invented per-case counts, Lock/Confirm messages or captured screenshots.
Previously observed file versions Chrome158.0.8127.38 / Brave158.1.100.59 are not fresh About
page evidence. Clean-profile/build identity, exact execution times and screenshots remain
uncorroborated. See the living native ledger for explicit PASS versus PENDING subcases.

## Brave initialization: what the exact message proves

| Actual source | Observed condition and consequence |
|---|---|
| packages/contracts/src/index.ts:24 | emptyView starts idle in both browsers; there is no separate Brave initial state |
| apps/extension/src/sidepanel/index.ts:102–103 | Panel immediately requests STATUS and polls every1000ms |
| apps/extension/src/background/index.ts:93–101 | Active, approved source is checked first; the exact Owner message occurs only when no schema-valid current lease exists or its URL differs from the current tab |
| apps/extension/src/sidepanel/index.ts:80–86 | A rejected reply without a view is presented with state error, including expected DENIED authorization replies; exceptions have a different generic connection message |
| apps/extension/src/background/index.ts:103–106 | A valid lease without a content document returns idle/Fixture authorized; content injection begins on START, not initial STATUS |
| apps/extension/src/background/index.ts:32–51 | Toolbar opens the panel synchronously; asynchronous startup/revoke/tab validation/storage then establishes the per-tab application lease |
| apps/extension/src/background/index.ts:25–31,66–70 | Worker restart, navigation/removal and permission-removal recovery revoke stale leases; a fresh toolbar action is required |

**Diagnosis:** Brave's reported Error is a recoverable application-authorization denial,
presented under a generic Error badge. It is not evidence of an injection crash or DOM
detector failure. Its exact branch means the source URL was available and approved and
the tab active at that check; missing URL metadata would take a different message path.
Browser activeTab permission and the extension's storage.session lease are distinct.
A toolbar action must establish both practical browser access and the matching application
authorization. Reopening a generic browser panel alone does not do that.

No Brave user-agent branch exists in this initialization code. The observed Chrome/Brave
difference can arise from different prior lease/activation state or timing. Panel opening
before the asynchronous lease write is also a shared-code race, not a demonstrated Brave
API defect. The supplied evidence cannot distinguish never-created, revoked, schema-invalid
or URL-mismatched native lease, or prove which timing occurred in Brave. Chrome's initial
Idle can also be the default pre-response view; successful Start demonstrates later readiness.

## Controlled reproduction on the actual reviewed modules

Command: `node .runtime/s9-analysis/diagnose.mjs`, exit0. Ten scenarios passed. It imports
the actual production broker and Side Panel modules using mocked browser APIs and a minimal
DOM, following the existing integration-test boundary. It uses only approved fixture URL
strings and an unapproved `.invalid` string; there are zero network requests. Content START
reply is a mock, so this does not verify actual injection, DOM grouping or native Brave timing.
It does not add browser permissions, modify a manifest, call native extension internals or
grant access in an Owner profile.

| Diagnostic | Actual result |
|---|---|
| I01 valid toolbar lease | Idle then mocked Selecting on Start; one simulated injection |
| I02 missing lease | Exact Owner DENIED/Error message, zero injections; actual toolbar handler plus next STATUS returns Idle **before Start**, still zero injections |
| I03 delayed lease write | Same Error while pending; Idle after write and next poll without Start |
| I04 stale URL lease | Same authorization message, stale lease removed; fresh toolbar recovers |
| I05 worker startup | Saved lease revoked, Error until fresh toolbar; then Idle |
| I06 missing popup mapping | Different generic Connection unavailable message; recovers after explicit target mapping and authorization |
| I07 unapproved local path | Source denied before injection; zero injections |
| I08 unapproved external string | Source denied before injection and no network |
| I09 missing URL metadata | Different Unsupported page message |
| I10 simulated injection failure | Idle initially; failure occurs on Start with UNAVAILABLE/Page connection lost, unlike the Owner's pre-Start message |

`npm run test:security` also passed9/9, zero fail/skip. These are existing overlapping
integration/security controls, not nine new native passes or a19-test coverage claim.
Source fingerprints before/after the diagnostics match; seven production build hashes match.

**Expected manual sequence:** open a named fixture, click Tk-Web-Scraper's actual toolbar
icon, wait for the next poll (normally about one second after the lease is stored), observe
Idle/Fixture authorized, then Start. Record the message and timing if Error persists. Do not
assume a fixed native deadline from the mock. No full implementation restart is needed.
The before-Start Idle transition remains a native observation gap, not an assertion that
the Owner performed it.

## UI assessment and remediation boundary

The Error badge conflates expected missing authorization with actual connection/runtime
failures. A future bounded UX improvement could show an authorization-required/readiness
message distinctly while preserving DENIED responses, disabled unsafe commands and all
lease/document guards. No fix is made or independently approved here. The demonstrated
condition is expected fail-closed behavior; no new mandatory runtime defect is established.
Any separately authorized correction must test missing/stale grants, opening-order recovery,
denied sources and real injection failure, and obtain the applicable review.

## Why external pages show no picker

| Layer | Current behavior |
|---|---|
| packages/source-policy/src/index.ts:1–24 | Only http://127.0.0.1:4173 and nine exact fixture paths; approved unexpired grant, no query/fragment/userinfo; other origins denied |
| apps/extension/manifest.json:1–10 | MV3 activeTab/scripting/sidePanel/storage only; no persistent host_permissions and no automatic content_scripts declaration |
| apps/extension/src/background/index.ts:47–48 | Toolbar stores a lease only for an active approved source |
| apps/extension/src/background/index.ts:93–106 | Source and lease checked before START executeScript in the top-frame isolated world |
| apps/extension/src/content/index.ts:10–12,377 | Content independently checks source authorization before installing/handling commands |

Fragrantica is outside the allowed origin/path set and remains NO-GO in Source_Registry.
Its no-highlight/no-interaction observation is consistent with deliberate source denial and
consequent absence of picker injection. A browser toolbar click/activeTab grant cannot
override this application policy. Missing browser permission is an independent possible
precondition failure, but even granting it would not authorize that external origin.
The code path prevents evaluating that page's DOM, so no conclusion about its DOM-detection
compatibility can be drawn. It was not accessed, fetched, scraped or re-tested in S9.
Pure string/fixture negative controls prove the deny boundary; absence of a highlight alone
is not captured evidence of a particular native error message.

## Generic capability versus fixture contract

| Capability | Present in reviewed source | Limit / evidence boundary |
|---|---|---|
| Repeating detector | tag/role/immediate-child signatures, sibling similarity and scoped CSS selectors; no catalogue IDs, .card classes, perfume names or p01 keys in detect() | Structural heuristic, not a universal semantic record recognizer; no independent live-site validation |
| Grid/Flexbox | Layout-independent DOM sibling grouping and viewport rectangles | Existing grid evidence; Flexbox is technically compatible with the same structure but representative Flexbox acceptance is proposed, not passed |
| Tables | Explicit tbody row scope, header/footer exclusion | Existing synthetic table evidence; unusual nested/ARIA/table markup needs additional cases |
| Nested groups | Bounded ancestor candidates and containment-based Parent/Child, explicit retained scope | Depth capped8; arbitrary wrappers/heterogeneous nesting may not expose the expected group |
| Optional fields | Child-signature similarity and scoped :has selectors; mixed optional-child regression exists | Large heterogeneity and wrapper differences can reject or mis-group records; gold outputs needed |
| Stable filtering IDs | **Requires unique, regex-valid data-record-id on direct root children** for exposed IDs/Include/Exclude | That attribute is a fixture contract, not a general website guarantee. Detection/outline/count may work without it, while filters are unavailable. Generic safe record identity needs design/validation before claiming full support |
| Dynamic DOM | Operates on currently rendered elements; observes relevant child/attribute/text/style mutations and invalidates stale selections | No automatic wait/retry/reconciliation or extraction of future content; deliberate reselection needed |
| Pagination | Manual page navigation and fresh document authorization | No pagination runner, total-page aggregation or background crawling in P1a; query variants currently denied by policy |
| Virtualization | Can group currently mounted DOM siblings | Cannot see unmounted records or claim dataset total; node recycling/mutation can invalidate selection; no auto-scroll harvesting |
| Frames/shadow content | Top-frame isolated content and ordinary DOM traversal | No cross-frame or deep shadow traversal; closed roots are not bypassed |
| Bounds | ancestors8, siblings1200, child signature16, overlay outlines200; keyboard focusables1200 | Deliberate bounds, not whole-site coverage. D02/D03 accepted dispositions unchanged |

Conclusion: the **detector core is source-agnostic**, while the **shipped extension is
fixture-only** and some selection UX relies on fixture stable IDs. Broader website support
requires independent gold tests, explicit per-source authorization and capability boundaries;
it is not obtained by disabling the source-policy check or requesting all_urls.

## Proposed next gate

[[TKS_P1b_P2_Compatibility_Amendment_Proposal]] proposes early P1b/P2 validation. It is
PROPOSED / NOT APPROVED / NOT RUN and does not amend the accepted Master Plan, grant a
source or start002. Current001 acceptance still needs explicit native per-case evidence,
metadata and unresolved advanced/accessibility outcomes. Owner may fill gaps from actual
completed observations without repeating already substantiated tests. Publication, Owner
merge and the002 predecessor gate remain separate and currently unfulfilled.
