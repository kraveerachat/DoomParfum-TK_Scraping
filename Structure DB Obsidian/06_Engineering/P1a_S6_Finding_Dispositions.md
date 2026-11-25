---
id: TKS-IMP-001-S6-FINDINGS
project: DoomParfum-TK_Scraping
type: finding-dispositions
status: acceptance-pending
updated: 2026-11-25
---
# S6 bounded candidate discovery correction

## D01 — MEDIUM / corrected in author verification; independent re-check pending
R02.03 / EXT-06 / ALG-04 / 001.08 / N01. Runtime changes are confined to the content
selection lifecycle. Broker, panel architecture, overlay security, picker algorithms,
permissions, source policy and dependencies remain unchanged.

Three pre-fix stepped traces (article edge, heading, page edge to inner LI) each retained
one outer candidate/count20; Child could not select the inner three. These actual failures
were recorded before editing runtime. Jump-only hover is not used as the D01 oracle.

Policy in `apps/extension/src/content/index.ts`:
- Same eligible target: retain reviewed scope, filters, history and candidate revision;
  revalidate membership before use.
- Changed target: run bounded discovery even inside the previous selected item. Match
  scopes by exact root plus ordered item node identities; reconcile the selected index.
- Automatic preview absent from refreshed candidates: discard it and its exclusions,
  then show the fresh best candidate or no group. An automatic parent still retains its
  identity when it is among newly discovered candidates, so Child remains deliberate.
- Explicit Parent/Child, filter or Undo choice absent from refreshed discovery: if intact,
  retain it alongside fresh alternatives. At most eight detected candidates plus one
  retained candidate. Never silently replace that reviewed scope. Return inside it to
  lock, choose a containment-valid Parent/Child, or Reselect. Outside click/Enter cannot
  lock the retained scope. Invalid membership ends the operation instead of falling back.
- Valid exclusions survive only for the retained scope and still-valid stable IDs. Every
  changed-target refresh clears positional Undo history. Same-target motion preserves it.
- Changed-target discovery advances the revision and rejects stale actions, including
  when the selected identity is retained. Lock refreshes a changed actual target before
  freezing it and preserves valid alternatives. Locked pointer motion cannot change scope
  or revision. Existing trusted-input and lifecycle guards remain in force.

`explicitScope` is private content state, reset at begin/end; successful cycle, Manual,
filter, Undo and lock set it. These lifecycle edits are direct D01 dependencies, with no
message/schema or privilege expansion.

## Required regression mapping
All are in `tests/e2e/extension.spec.mjs`, through the existing synthetic extension harness.
`S6 D01 stepped` uses real mouse movement (10 origin steps, 30 target steps) and actual
panel-state synchronization; ten S6 tests cover these fourteen requirements:

| Required case | Test oracle |
|---|---|
| 1 article edge / 2 heading / 3 page edge to LI | Three stepped tests: candidates2, outer20, Child3, scope ul > li, index1, IDs note-a/b/c |
| 4 trusted click / 5 Enter preserve Child3 | Article/page click and heading Enter: locked3, candidates2, successful confirmation |
| 6 deliberate Parent20 | Same-target/sibling and absent-scope tests: Parent20 locks and confirms |
| 7 same target / 8 sibling LI | Same-target/sibling test: revision stable on same target; sibling preserves Child3/index1 |
| 9 Parent-Child-Parent | Same-target/sibling test plus locked-alternatives test |
| 10 exclusions after refresh | Exclusion test: p01/p02 stay excluded, count18, candidateTotal2 |
| 11 incompatible Undo | Exclusion and changed-alternative tests: prior indexes/IDs cannot restore another scope |
| 12 lock and alternatives | Dedicated locked-alternatives test: locked20 then Child3/Parent20/Child3 and confirm |
| 13 stale revision | Old revision rejected with STALE_DOCUMENT; current Child3 confirmation succeeds |
| 14 membership invalidation | Replaced LI yields error/count0 and removes overlay |

Absent explicit scope additionally retains filtered Child2 while pointing at a heading;
Enter stays selecting until deliberate Parent. Tests observe actual broker/panel replies;
the test-only synchronization wrapper waits for the app's own polling/render and restores
the original sendMessage function. It does not add a production command channel.
Existing S4 locked-pointer regression now also asserts unchanged revision, so scope
retention cannot mask a removed pointer lock guard.

Actual final command results and exact mutation outcomes are in the S6 automated/mutation
records; this ledger does not assert independent approval or complete test coverage.

## D02 — LOW / DEFERRED, NONBLOCKING
EXT-12. The independent reviewer demonstrated keyboard preview stops when the page has
more than 1,200 focusable elements. Preserve that bounded-processing safeguard. The
recommendation is an explicit user-facing limit message in a future bounded UX change.
S6 does not change keyboard interaction or claim this limit resolved. It is explicitly
not a P1a acceptance blocker. Native keyboard/zoom/screen-reader checks remain separate.

## Remaining gates
Bounded independent D01 re-check on the exact S6 source; Owner native Chrome/Brave
verification against that build; Owner acceptance. No final receipt, publication or
TKS-IMP-002. Keep migration backup and leave both original DoomParfum directories untouched.
