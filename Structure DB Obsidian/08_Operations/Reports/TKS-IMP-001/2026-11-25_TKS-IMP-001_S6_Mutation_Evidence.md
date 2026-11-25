---
id: TKS-IMP-001-S6-MUTATIONS
project: DoomParfum-TK_Scraping
type: execution-evidence
status: acceptance-pending
classification: PUBLIC_SAFE / SANITIZED
updated: 2026-11-25
timezone: Asia/Bangkok
agent: Codex
role: implementation-author
route_class: A
---
# S6 isolated mutation verification

Source 1496b73cf063806c4d728bac1fa696f9feb46c53. Command: node scripts/verify-targeted-mutations.mjs --session=s6, exit0. Existing dependencies and workspace links copied to a fresh OS-temp scratch export outside the actual repository; no .git copy, production mutants or dependency downloads. Actual source fingerprint unchanged: af02fe4aecba4bc52e0e58eefe866a4929b32ea4d1a3829610dadf909a08d5b2.

Original20 substitutions parsed as inert literals from the preserved Review2 original runner, SHA-256 881518a7bed5fed53efd2908b86292f0ffb09a9d336d22c76afb370d5d23a911. All twenty applied exactly with no adapted source substitution. The existing S5 current test selectors are retained. S6 strengthened the locked-pointer revision assertion; this is an adapted test oracle, not an adapted mutation.

MUT-21 restores the exact S5 choose() block recovered with git show c62f5edb7abea1bf6123da647a34ef3db9833595:apps/extension/src/content/index.ts. Only the choose-to-lock boundary block is substituted, normalized CRLF to LF; other S6 lifecycle guards remain. Function UTF-8 SHA-256 659326ac36b2672cb01f6cd80db07ee9986783befe5ee156bd70140779ad383d. Selector S6 D01 stepped exercises the three actual pointer origins; expected2/actual1 candidates and retained count20 are the intended behavioral failures.

## Normal baselines

Before: build exit0, unit/integration13 exit0, browser66 exit0. After: build exit0, unit/integration13 exit0, browser66 exit0. No baseline fail/skip/flaky. Baselines are full unmodified scratch runs; actual repository browser66 is a separate final check.

## Outcomes

| ID | Definition | Test selector | Result |
|---|---|---|---|
| MUT-01 | M01 content revision check off | S4 M01 real pointer / S5 N02.3 | DETECTED |
| MUT-02 | M01 untrusted pointermove accepted | S4 M01 synthetic pointer | DETECTED |
| MUT-03 | M01 focus gate off | S5 M01 focus gate | DETECTED |
| MUT-04 | M01 pointer ignores lock | S4 M01 real pointer | DETECTED |
| MUT-05 | M01 CONFIRM not requiring lock (content) | S5 N02.2 | DETECTED |
| MUT-06 | M01 panel uses live view not snapshot | S5 N02.3 | DETECTED |
| MUT-07 | M02 preventDefault off | S4 M02 / S5 M02-R | DETECTED |
| MUT-08 | L01 intact ignores selector membership | S5 N02.4 | DETECTED |
| MUT-09 | L01 old re-anchor | S4 L01 | DETECTED |
| MUT-10 | L02 lastFocusedWindow | S4 L02 | DETECTED |
| MUT-11 | L04 host tamper ignored | S5 L04 overlay host attribute | DETECTED |
| MUT-12 | L04 invalidate on any mutation | S4 L04 ALG-05 unrelated | DETECTED |
| MUT-13 | L04 open root | S4 L04 overlay is closed | DETECTED |
| MUT-14 | L06 history kept | S4 M01/L06 | DETECTED |
| MUT-15 | L03 broker document/gen check off | UNIT | DETECTED |
| MUT-16 | L03 broker doc check only off | UNIT | DETECTED |
| MUT-17 | L03 reply id check off | UNIT | DETECTED |
| MUT-18 | L03 reply document check off | UNIT | DETECTED |
| MUT-19 | L03 sender gate off | UNIT+SEC | DETECTED |
| MUT-20 | L05 revoke off | UNIT | DETECTED |
| MUT-21 | D01 exact S5 choose function | S6 D01 stepped | DETECTED |

21/21 DETECTED: original20/20 plus D01 1/1; zero survivors, invalid builds or setup failures. Only assertion/behavior failures count as detections. Per-case definitions, changed lines, commands, exit codes, failure messages and timings are retained in ignored S6 JSON/logs.

D01 failures:

- S6 D01 stepped article to li discovers Child and preserves its trusted lock: Error: expect(received).toBe(expected) // Object.is equality Expected: 2 Received: 1
- S6 D01 stepped heading to li discovers Child and preserves its trusted lock: Error: expect(received).toBe(expected) // Object.is equality Expected: 2 Received: 1
- S6 D01 stepped page to li discovers Child and preserves its trusted lock: Error: expect(received).toBe(expected) // Object.is equality Expected: 2 Received: 1

The third reviewer’s eight additional historical probes were not rerun: user requested original20 plus D01. This targeted result is not overall 100% coverage and is not independent approval. Native Chrome/Brave NOT RUN. Author tests do not replace independent review. Bounded independent D01 re-check, Owner native verification and acceptance remain required. D02 LOW/EXT-12 is deferred, nonblocking: preserve the 1,200-focusable-element bound; a future explicit limit message is recommended. No final acceptance receipt or TKS-IMP-002. Keep the migration backup; both original DoomParfum directories remain untouched.
