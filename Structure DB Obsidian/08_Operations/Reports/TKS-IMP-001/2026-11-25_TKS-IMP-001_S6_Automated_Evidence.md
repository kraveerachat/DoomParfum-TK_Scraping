---
id: TKS-IMP-001-S6-AUTOMATED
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
# S6 actual automated verification

Source checkpoint 1496b73cf063806c4d728bac1fa696f9feb46c53. Author-run synthetic evidence only. npm uses the existing Program Files/nodejs npm.cmd; no new versions, external tools or global configuration. Node24.22.3/npm11.19.1, TypeScript5.9.3/esbuild0.28.2/Playwright1.65.1 and existing Chromium runtime retained.

## Reproduction and focused checks

Pre-fix: npm run test:e2e -- --grep 'S6 D01 stepped', exit1, three intended failures. Article/heading/page stepped traces each reported candidateTotal1/count20/scope section > article/index0 before and after CHILD. New expected total2 failed, reproducing D01 before runtime edits.

First corrected focused run: npm run test:e2e -- --grep 'S6 D01|S5 N01|S4 M01', exit1,14 pass/3 fail. Three newly authored tests dispatched panel Parent against an older rendered revision after raw boundary actions; safe stale rejection occurred. Tests now wait for the app's own actual STATUS polling/render, with a bounded restoring wrapper. No production guard weakened. Second focused run: same command,18 passed, exit0. Preliminary lint/unit13/typecheck/build passed.

## Final exact commands and UTC timings

```json
[
  {
    "name": "baseline-build",
    "command": "npm run build",
    "exit": 0,
    "started": "2026-11-25T14:47:47.4167673Z",
    "ended": "2026-11-25T14:47:48.0522334Z"
  },
  {
    "name": "ci",
    "command": "npm ci --offline --no-audit",
    "exit": 0,
    "started": "2026-11-25T14:47:48.1981852Z",
    "ended": "2026-11-25T14:47:52.4901695Z"
  },
  {
    "name": "lint",
    "command": "npm run lint",
    "exit": 0,
    "started": "2026-11-25T14:47:52.4942282Z",
    "ended": "2026-11-25T14:47:54.9119992Z"
  },
  {
    "name": "typecheck",
    "command": "npm run typecheck",
    "exit": 0,
    "started": "2026-11-25T14:47:54.9137919Z",
    "ended": "2026-11-25T14:47:56.0408525Z"
  },
  {
    "name": "build",
    "command": "npm run build",
    "exit": 0,
    "started": "2026-11-25T14:47:56.0434959Z",
    "ended": "2026-11-25T14:47:56.7167399Z"
  },
  {
    "name": "unit",
    "command": "npm test",
    "exit": 0,
    "started": "2026-11-25T14:47:56.7193973Z",
    "ended": "2026-11-25T14:47:57.4404775Z"
  },
  {
    "name": "security",
    "command": "npm run test:security",
    "exit": 0,
    "started": "2026-11-25T14:47:57.4437114Z",
    "ended": "2026-11-25T14:47:58.1593322Z"
  },
  {
    "name": "e2e",
    "command": "npm run test:e2e",
    "exit": 0,
    "started": "2026-11-25T14:55:39.5434240Z",
    "ended": "2026-11-25T14:58:54.4432312Z"
  }
]
```

Unit/integration13 PASS; security9 PASS overlaps those13. Main browser66 PASS = extension56 + picker10, zero fail/skip/flaky. Ten new S6 cases map fourteen requested behaviors in [[P1a_S6_Finding_Dispositions]]. Repeated/focused/mutation runs are not additional unique coverage.

Clean offline ci/lint/typecheck/build all exit0. Offline installation uses the unchanged reviewed lock and ignore-scripts=true. Fresh dependency audit NOT RUN in S6; S5's audit0 and unchanged dependency review are historical evidence, not a new advisory claim.

## Main browser statistics

```json
{
  "startTime": "2026-11-25T14:55:40.378Z",
  "duration": 194025.597,
  "expected": 66,
  "skipped": 0,
  "unexpected": 0,
  "flaky": 0
}
```

## Reproducibility across clean installation

Exactly seven outputs, zero name/hash mismatches before/after clean install and rebuild.

| apps/extension/dist file | SHA-256 |
|---|---|
| background.js | f9f55a360e9081adc31c74b89df4ea177b338e380eae0ffb93dc940d380efd7a |
| content.js | 0a0413fc5ca781c806512183dfd38ab73dac0b4bd835f1d50c25eccccb89b77c |
| manifest.json | fa4855d86943d615d4dc576d0ac088f3f66af570b932614834f5d1c71732e18a |
| sidepanel.css | e4aeb6cf868ce8f415bd3118d94987ace95d316369f467c91dd463a8ae97ac27 |
| sidepanel.html | e369bcd754ba12cf52dc92b00695287d4b0121a5fc2139ccf30825b152a8c246 |
| sidepanel.js | 2f282830c87f1ed664e7571356be17f2d4819268b438344b9dbf8696f4f8cfe7 |
| THIRD_PARTY_NOTICES.txt | 3f1189b28e3866e0d979968d466b78f813f76827cfdca1fbb124cc0a5c8841f8 |

## Limits and evidence storage

Original20 and exact D01 mutations run only in an isolated outside-repository export; see separate S6 mutation evidence. Ignored .runtime/s6 holds RED/focused/final command logs, final-exits.json, final-e2e-results.json, build-before/after.json, mutation JSON/logs and closeout check scripts. Only sanitized results are retained in public records. No profiles/raw auth/transcripts are published. Final source/staged diff/privacy and all23 evidence hashes are checked at closeout.

Native Chrome/Brave NOT RUN. Author tests do not replace independent review. Bounded independent D01 re-check, Owner native verification and acceptance remain required. D02 LOW/EXT-12 is deferred, nonblocking: preserve the 1,200-focusable-element bound; a future explicit limit message is recommended. No final acceptance receipt or TKS-IMP-002. Keep the migration backup; both original DoomParfum directories remain untouched.

## Closeout validation correction

Closeout checker initially compared an unrelated governance planning report’s CRLF working bytes against its LF Git blob and failed. Read-only inspection proved normalized content equal and zero Git diff; no report was changed. Checker now verifies all18 prior TKS implementation records byte-exact plus unchanged planning/governance Git diffs. All23 registered hashes pass. This was a validation-oracle error, not an implementation/test failure. Fixture listener count verified0 after final tests.
