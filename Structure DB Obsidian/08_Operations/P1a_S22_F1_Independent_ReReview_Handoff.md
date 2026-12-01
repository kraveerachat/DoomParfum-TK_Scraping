---
id: TKS-IMP-001-S22-F1-REREVIEW
type: scoped-independent-review-handoff
status: ready-for-re-review
classification: PUBLIC_SAFE
date: 2026-12-01
---
# Targeted F1 re-review — source target `b4f3e5d9c057dcfd0436db22537a91ba8d8446c7`
Class D/READ_ONLY independent software/security reviewer. Compare `eef4e252477d7abfb1a4bfdbf57635d767650d86`→target.
Only2 code/test paths below. Prior runtime `ba89970e5fe49ae3deb0eb784487cc7a5907b504` had actual independent
FAIL/mandatory1 F1 MEDIUM; original S20 race verified fixed. [[P1a_S22_S21_Review_Provenance]]
preserves exact reviewer text/identity/test claims and recovered probe records. Do not repeat
architecture review or rewrite previous verdict. New candidate NOT independently approved.

| Path | Before SHA-256 | After SHA-256 |
|---|---|---|
| apps/extension/src/content/index.ts | 70681c2e6c14a895dadf64470997798c1728a2473db407dd87f39850148ba3ae | 076a2d38e6cac9c667a3730601fee19541872348ca1fb4053e19cdc6595ff450 |
| tests/e2e/extension.spec.mjs | 22692548c13be3b7a3a3566a49fd151e981f0dd5a191a80b6c5b446b6345b5e5 | af2f049d3065c7e5e8c07995ed46041f6ac7969894c6bfd801369ecc6272e508 |

## Correction and assertions to inspect
Trusted pointerout/over into iframe/object/embed cancels pending preview and expires cached
pointer/keyboard authority; return boundaries update parent coordinates and pointer modality.
Ordinary boundaries ignored, S21 true-document exit semantics retained. No preview/history
rewrite, frame injection, child DOM reads, delay, permission/source-policy/broker changes.
Entry may have no parent pointermove: same-origin rapid AND rested Enter remain Selecting2,
ul > li,note-a excluded,Confirm disabled,exact Amber root/no navigation. Return to valid LI
allows a fresh lock; keyboard-before-entry rejects and trusted keyboard-after-entry works.
Abort/cleanup prevents old boundary/frame authority from surviving Escape/restart.

## Evidence and regressions
RED on S21 build:2 cases fail, rapid/rested Locked2. Final committed-runtime full85/85 PASS (explicit CLI exit0) including7 S22 cases
and all11 S21 regressions; unit/integration13/security overlapping subset9/lint/type/build PASS;
all7 build outputs reproducible. Object parent surface executed; actual loaded plug-in/EMBED
boundary and cross-origin/OOPIF NOT RUN. No permission/CSP workaround or cross-origin claim.
Optional EMBED fixture attempts failed setup, not runtime assertions; original outputs retained.
[[2026-12-01_TKS-IMP-001_S22_Report]] and
[machine evidence](Evidence/TKS-IMP-001/S22/Verification_and_Review_Provenance.json).

Review only F1 boundaries/input transitions, new tests and preservation of S21/document/source/
scope/lifecycle checks. Inspect actual source/assertions/trusted events, not only this report.
Confirm no stale selection/approval, no iframe injection/broader rights, no R06/LOW Undo expansion.
Classify concrete findings with file/line/ID, correction/test; say whether F1 can close at target.
LOW Undo retained as non-mandatory; do not turn unrelated future hardening into mandatory scope.

## Final build binding — `apps/extension/dist`,version0.1.0
| File | SHA-256 | Delta |
|---|---|---|
| background.js | f9f55a360e9081adc31c74b89df4ea177b338e380eae0ffb93dc940d380efd7a | UNCHANGED |
| content.js | 621fd812e760c09c62b678c7bc7077588412b42bfd5a340ca2578f9912f6bc7d | CHANGED |
| manifest.json | fa4855d86943d615d4dc576d0ac088f3f66af570b932614834f5d1c71732e18a | UNCHANGED |
| sidepanel.css | e4aeb6cf868ce8f415bd3118d94987ace95d316369f467c91dd463a8ae97ac27 | UNCHANGED |
| sidepanel.html | e369bcd754ba12cf52dc92b00695287d4b0121a5fc2139ccf30825b152a8c246 | UNCHANGED |
| sidepanel.js | 2f282830c87f1ed664e7571356be17f2d4819268b438344b9dbf8696f4f8cfe7 | UNCHANGED |
| THIRD_PARTY_NOTICES.txt | 3f1189b28e3866e0d979968d466b78f813f76827cfdca1fbb124cc0a5c8841f8 | UNCHANGED |

R02/R05/R08 prior exact PASS subcases preserved, not whole aggregate closure; see provenance
mapping. R01/R06/R09 limitations and R04 post-fix native NOT RUN remain. R07/R15 Owner PASS,
R16 conditional N/A, six002.08 carry rows/EXT-12 PARTIAL unchanged. No receipt/Owner acceptance,
publication, source grant or IMP-002 authorization follows. No repetitive Owner walkthrough.

## Reproduction configuration
Use a scratch/archive copy of the exact target and already installed pinned dependencies/browser
cache. Do not rebuild inside the live review repository. For a temporary config two levels below
scratch root, import the unchanged root config and use:
```javascript
import base from '../../playwright.config.mjs';
import path from 'node:path';
export default {
  ...base,
  testDir: path.resolve('tests/e2e'),
  outputDir: path.resolve('.runtime/independent-f1/results'),
  reporter: [['list'], ['json', { outputFile: '.runtime/independent-f1/results.json' }]],
  webServer: { ...base.webServer, cwd: path.resolve('.'), reuseExistingServer: true }
};
```
Run the full suite or scoped `S22 F1|S21 R04`; preserve unique outputs. This is execution-only,
not a configuration/permission change. Build with `node scripts/build.mjs` in scratch and compare
all7 hashes above. Original authoritative committed-runtime run is85 PASS, explicit exit0.
