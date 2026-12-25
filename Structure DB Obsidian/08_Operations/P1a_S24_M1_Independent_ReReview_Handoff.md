---
id: TKS-IMP-001-S24-M1-REREVIEW
type: scoped-independent-review-handoff
status: ready-for-targeted-source-review
classification: PUBLIC_SAFE
date: 2026-12-04
---
# M1 independent re-review

Review exact `e69d17d12a8c8b2e49f437a58309b1cac1b133ba` on `feat/tks-imp-001` against runtime `2ca0d8b31fa02504675d10afebd96658cf71773f` and effective approved main `57c0c304ac85fb9b891024d4c00e286b9ebfef26`. Class D read-only source and test review. Scope is M1 and regressions attributable to its changed lines.

Claude Code `2.1.334`, model `claude-opus-5-5`, reviewed runtime `2ca0d8b31fa02504675d10afebd96658cf71773f`. Final actual verdict recovered from local journal line 649, session `d1440deb-a3bf-4470-aead-52ab989f9848`, message `23251fd5-b8b3-429d-af98-143f31d40d8b`, UTC `2026-12-03T19:31:52.984Z`. Original decoded text SHA-256 `416d1843ef3589b6e1d8c70ec932f008946efb514a8e63d2dd30ea4a8a7697b2`. The archived copy redacts two private scratch paths. All other review text is preserved. [[08_Operations/Reports/TKS-IMP-001/2026-12-04_TKS-IMP-001_Claude_S23_Review_PublicSafe.txt]].

S23 **FAIL** with one mandatory MEDIUM availability finding, M1. F1, F2 and A1 **VERIFIED**. TKS-PLAN-004 compliance **NOT MET** for M1. Reviewer found no security or lifecycle regression. Independent S23 results were 123 browser, 13 unit/integration and 9 overlapping security passes, lint/typecheck exit 0 and all 7 reproduced build files. Independent P13 reported seven failures with the cursor over content and seven passes in the margin. S24 reran the availability case against the exact old build.

Inspect the `begin()` device screen-position sample and `pointerBoundary` at `apps/extension/src/content/index.ts:332` and `:352`. Applicable coverage is 001.08, R02.03/R02.04, EXT-06/EXT-12 and EXT-04 preview behavior. Compare same pointer identity and screen position plus zero boundary movement. Verify that hit-target changes due to scrolling leave valid keyboard proof available. An unknown position, changed device/coordinates or observed movement clears it. Boundary processing still clears pointer preview and applies the original pending press cancellation. Check original trusted move/press invalidation, independent focus verification, exact scope, one lock and separate Confirm.

Inspect the four S24 browser tests at `tests/e2e/extension.spec.mjs:1281` and `:1328` and existing S23 controls. The stationary trace on Chromium showed `(659,497)` unchanged, deltas `(0,0)`, and no `pointermove`. A one-packet frame entry changed `(998,247)` to `(1000,247)` in the parent boundary stream even with zero boundary deltas. The 1px test asserts changed `screenX` on a trusted move. Existing press-only and zero-parent-event OOPIF tests also pass. Verify F1/F2/A1 preservation and report exact SHA, PASS/FAIL and mandatory finding count.

| Run | Pass | Fail | Skip | Exit |
|---|---:|---:|---:|---:|
| Pre-fix browser RED | 3 | 6 | 0 | 1 |
| Focused browser GREEN | 24 | 0 | 0 | 0 |
| Full browser | 127 | 0 | 0 | 0 |
| Unit/integration | 13 | 0 | 0 | 0 |
| Security subset (overlaps unit/integration) | 9 | 0 | 0 | 0 |
| Lint, typecheck, build and scratch build | PASS | 0 | 0 | 0 |

| Source or test | Before SHA-256 | After SHA-256 |
|---|---|---|
| `apps/extension/src/content/index.ts` | `f7ea8098fb1fa9ce05a59872759eda87098ca687e7be30d496f98e83021b9b9f` | `50cb2e9738fb117aea281e0bf682ca90f87d3736361948ed9514bfc834823484` |
| `tests/e2e/extension.spec.mjs` | `af191a439fb8841d3d0c29e4547c1d8fc92a6c4f66f837de2c10235cb21907f0` | `74bb47c2d118b61bbc6c3a37749da9052624f986a13272bda665f0c110060cce` |

| Build output | Before SHA-256 | After SHA-256 |
|---|---|---|
| `apps/extension/dist/background.js` | `f9f55a360e9081adc31c74b89df4ea177b338e380eae0ffb93dc940d380efd7a` | `f9f55a360e9081adc31c74b89df4ea177b338e380eae0ffb93dc940d380efd7a` |
| `apps/extension/dist/content.js` | `206f36629d00485937296ae4a44080f53424b66838bfbad0b15cf36ffbc533dd` | `1398138d8a4c9af0be608362857b116abf22257cb314af494ce6a6dc953910a0` |
| `apps/extension/dist/manifest.json` | `fa4855d86943d615d4dc576d0ac088f3f66af570b932614834f5d1c71732e18a` | `fa4855d86943d615d4dc576d0ac088f3f66af570b932614834f5d1c71732e18a` |
| `apps/extension/dist/sidepanel.css` | `e4aeb6cf868ce8f415bd3118d94987ace95d316369f467c91dd463a8ae97ac27` | `e4aeb6cf868ce8f415bd3118d94987ace95d316369f467c91dd463a8ae97ac27` |
| `apps/extension/dist/sidepanel.html` | `e369bcd754ba12cf52dc92b00695287d4b0121a5fc2139ccf30825b152a8c246` | `e369bcd754ba12cf52dc92b00695287d4b0121a5fc2139ccf30825b152a8c246` |
| `apps/extension/dist/sidepanel.js` | `2f282830c87f1ed664e7571356be17f2d4819268b438344b9dbf8696f4f8cfe7` | `2f282830c87f1ed664e7571356be17f2d4819268b438344b9dbf8696f4f8cfe7` |
| `apps/extension/dist/THIRD_PARTY_NOTICES.txt` | `3f1189b28e3866e0d979968d466b78f813f76827cfdca1fbb124cc0a5c8841f8` | `3f1189b28e3866e0d979968d466b78f813f76827cfdca1fbb124cc0a5c8841f8` |

Build path `apps/extension/dist`. Scratch verified 32 exact LF source/config files and four workspace packages resolved within scratch. All seven binaries matched. Evidence [[08_Operations/Evidence/TKS-IMP-001/S24/Verification_and_Review.json]]. Reviewer-approved CDP mouse/pen/touch meets automated three-input coverage. Physical devices remain NOT RUN. Native R04 after targeted PASS follows the updated [[P1a_S23_Minimal_Native_Acceptance_Proposal]]. R01/R06/R09 PARTIAL remain open. Optional middle-button, timestamp correlation and unsupported focus targets retain their existing disposition.
