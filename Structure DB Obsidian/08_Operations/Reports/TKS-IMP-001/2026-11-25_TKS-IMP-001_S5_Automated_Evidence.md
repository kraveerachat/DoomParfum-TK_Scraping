---
id: TKS-IMP-001-S5-AUTOMATED-EVIDENCE
project: DoomParfum-TK_Scraping
type: verification-evidence
status: locally-verified
updated: 2026-11-25
---
# S5 automated verification evidence
Sanitized actual results at source c62f5edb7abea1bf6123da647a34ef3db9833595. Windows Node24.22.3/npm11.19.1;
existing TypeScript5.9.3/esbuild0.28.2/Playwright1.65.1/Chromium1255 registry159.0.8154.6.
No versions, dependency lock, production permissions or source grant changed.

## Final commands (UTC)
npm labels the existing npm.cmd in Program Files/nodejs. Clean installation is offline with
the reviewed lock and ignore-scripts=true; fresh audit is separate, read-only network access.
```json
[
  {
    "name": "baseline-build",
    "command": "npm run build",
    "exit": 0,
    "started": "2026-11-25T12:43:34.8582091Z",
    "ended": "2026-11-25T12:43:36.2235949Z"
  },
  {
    "name": "ci",
    "command": "npm ci --offline --no-audit",
    "exit": 0,
    "started": "2026-11-25T12:43:36.4013325Z",
    "ended": "2026-11-25T12:43:42.9846416Z"
  },
  {
    "name": "lint",
    "command": "npm run lint",
    "exit": 0,
    "started": "2026-11-25T12:43:42.9908392Z",
    "ended": "2026-11-25T12:43:47.2703324Z"
  },
  {
    "name": "typecheck",
    "command": "npm run typecheck",
    "exit": 0,
    "started": "2026-11-25T12:43:47.2743715Z",
    "ended": "2026-11-25T12:43:49.058716Z"
  },
  {
    "name": "build",
    "command": "npm run build",
    "exit": 0,
    "started": "2026-11-25T12:43:49.0625069Z",
    "ended": "2026-11-25T12:43:50.3479024Z"
  },
  {
    "name": "unit",
    "command": "npm test",
    "exit": 0,
    "started": "2026-11-25T12:43:50.3524729Z",
    "ended": "2026-11-25T12:43:51.4343323Z"
  },
  {
    "name": "security",
    "command": "npm run test:security",
    "exit": 0,
    "started": "2026-11-25T12:43:51.4381448Z",
    "ended": "2026-11-25T12:43:52.7325173Z"
  },
  {
    "name": "e2e",
    "command": "npm run test:e2e",
    "exit": 0,
    "started": "2026-11-25T12:50:44.4102485Z",
    "ended": "2026-11-25T12:53:25.2425699Z"
  }
]
```

## Final actual results
- Unit/integration13 PASS; security9 PASS is a subset of those 13.
- Browser56 PASS = extension46 + picker10; no fail/skip/flaky.
- Clean ci/lint/typecheck/build all exit0.
- npm audit --json exit0; fresh advisory result:
```json
{
  "info": 0,
  "low": 0,
  "moderate": 0,
  "high": 0,
  "critical": 0,
  "total": 0
}
```
- Exact original mutations20/20 DETECTED, no survivors/invalid; see separate mutation evidence.
- Scoped authored source diff check exit0; full staged source check exit2 solely from nine
  original trailing-space lines in verbatim prior mutation log. Fidelity exception documented.
- Source privacy scan: eleven intended paths, zero secret/private-path/generated matches.
- Final docs diff/privacy/hash checks are in S5 closeout/task register; old reports immutable.

## Browser statistics
```json
{
  "startTime": "2026-11-25T12:50:45.647Z",
  "duration": 159537.535,
  "expected": 56,
  "skipped": 0,
  "unexpected": 0,
  "flaky": 0
}
```

## Build SHA-256 across clean install/rebuild
Exactly seven files before/after, zero name/hash mismatches:
| apps/extension/dist file | SHA-256 |
|---|---|
| background.js | f9f55a360e9081adc31c74b89df4ea177b338e380eae0ffb93dc940d380efd7a |
| content.js | 79990ed513a7d47fa6c720e600e06c30ccc9e44b52097b7d05ad57e8557fc9ac |
| manifest.json | fa4855d86943d615d4dc576d0ac088f3f66af570b932614834f5d1c71732e18a |
| sidepanel.css | e4aeb6cf868ce8f415bd3118d94987ace95d316369f467c91dd463a8ae97ac27 |
| sidepanel.html | e369bcd754ba12cf52dc92b00695287d4b0121a5fc2139ccf30825b152a8c246 |
| sidepanel.js | 2f282830c87f1ed664e7571356be17f2d4819268b438344b9dbf8696f4f8cfe7 |
| THIRD_PARTY_NOTICES.txt | 3f1189b28e3866e0d979968d466b78f813f76827cfdca1fbb124cc0a5c8841f8 |

## Evidence and limits
Ignored .runtime/s5 holds final-exits.json, final-e2e-results.json, build-before/after.json,
audit.json, command logs, RED/focused logs, three mutation runs and verification runner.
Original review artifacts are preserved separately and attributed. No raw profiles/logs
are published. Fixture listener verified zero after tests; Owner starts fixtures explicitly.
Native Chrome/Brave EXT-01/02, actual activeTab/fallback/revocation and complete native EXT-12
NOT RUN. Author checks do not replace independent delta review.
