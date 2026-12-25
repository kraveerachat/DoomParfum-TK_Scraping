---
id: TKS-IMP-001-S5-MUTATION-EVIDENCE
project: DoomParfum-TK_Scraping
type: verification-evidence
status: locally-verified
updated: 2026-11-25
---
# S5 exact targeted mutation verification
Author-run evidence at source c62f5edb7abea1bf6123da647a34ef3db9833595; not independent approval or overall coverage.

## Recovery and execution
All twenty exact original source substitutions recovered from the independent review runner,
SHA-256 881518a7bed5fed53efd2908b86292f0ffb09a9d336d22c76afb370d5d23a911. The preserved
original definition artifact and prior 15/20 result log are indexed in [[P1a_S5_Review2_Provenance]].
No reconstructed source mutations are counted. Stable IDs below use original array order.
S5 strengthens test selections; both original/current selectors are recorded per case.
The original runner itself was not executed. scripts/verify-targeted-mutations.mjs parses only
inert AST strings/arrays/null/known path identifiers and verifies the original artifact hash.

Actual command, run three times:
```text
node scripts/verify-targeted-mutations.mjs
```
Fresh OS-temp export each run, outside the actual repository, no .git copied. Existing
node_modules copied without workspace links, then @tks links recreated to scratch packages.
Existing project Chromium runtime reused; profiles/builds/mutants live in scratch only.
Original production inputs fingerprinted before/after; all runs verified unchanged.
Raw logs/JSON/private scratch-location pointers remain ignored under .runtime/s5/mutations.
No intentional defect was ever written to the production worktree. Scratch source restored
after every case and rebuilt for the final unmodified baseline; no scratch/backup deletion.

## Run history (UTC identifiers)
| Run | Accepted detections | Surviving/unclassified cases | Unmodified before/after |
|---|---|---|---|
| 2026-11-25T12-23-26-068Z | 16/20 | MUT-03 passed; MUT-15/16/17 failed through TypeError and were not counted by the strict assertion detector | 55/55 browser +13/13 unit PASS; source unchanged |
| 2026-11-25T12-31-31-113Z | 20/20 | None; zero invalid | 55/55 browser +13/13 unit PASS; source unchanged |
| 2026-11-25T12-42-50-977Z | 20/20 | None; zero invalid | 56/56 browser +13/13 unit PASS; source unchanged |

First pass correction: focus() targeted an already-focused element, generating no new focus
event. Moving focus away first makes the oracle meaningful. Three broker negatives now assert
ok=false before examining error.code, producing explicit assertion failures rather than
TypeError. No production guard was weakened. Second run detected all twenty with 55-case
baselines. A separate valid-scrollbar-gutter regression exposed an over-strict new overlay
geometry check; it was repaired and the complete third run repeated on the final 56-case source.

## Final result
20/20 DETECTED; 0 survived; 0 invalid. Unmodified before/after: 56 browser, 13 unit/integration
PASS each, zero browser fail/skip/flaky. These are repeated executions, not extra unique tests.
All five previous survivors are detected: MUT-05, MUT-06, MUT-08, MUT-14, MUT-18.
Final tested-input fingerprint: e4dcb3ba404b1ef935a0e6b7643a032ebb6199c7bcd7058ac19a1b344fd71fcd.
Actual checkout unchanged during verification: true.

## Final mutation results
| ID | Exact original mutation | Current source location | Expected failing test selection | Actual failure observed | Result |
|---|---|---|---|---|---|
| MUT-01 | M01 content revision check off | apps/extension/src/content/index.ts:355 | S4 M01 real pointer\|S5 N02.3 | S4 M01 real pointer travel preserves a locked reviewed group and rejects stale revisions; S5 N02.3 queued panel action retains reviewed snapshot across delayed STATUS | DETECTED |
| MUT-02 | M01 untrusted pointermove accepted | apps/extension/src/content/index.ts:235 | S4 M01 synthetic pointer | S4 M01 synthetic pointer and programmatic focus cannot steer the preview | DETECTED |
| MUT-03 | M01 focus gate off | apps/extension/src/content/index.ts:246 | S5 M01 focus gate | S5 M01 focus gate rejects script focus after the genuine Tab window expires | DETECTED |
| MUT-04 | M01 pointer ignores lock | apps/extension/src/content/index.ts:235,240 | S4 M01 real pointer | S4 M01 real pointer travel preserves a locked reviewed group and rejects stale revisions | DETECTED |
| MUT-05 | M01 CONFIRM not requiring lock (content) | apps/extension/src/content/index.ts:396 | S5 N02.2 | S5 N02.2 CONFIRM without lock is explicitly rejected by content boundary | DETECTED |
| MUT-06 | M01 panel uses live view not snapshot | apps/extension/src/sidepanel/index.ts:72 | S5 N02.3 | S5 N02.3 queued panel action retains reviewed snapshot across delayed STATUS | DETECTED |
| MUT-07 | M02 preventDefault off | apps/extension/src/content/index.ts:257 | S4 M02\|S5 M02-R | S5 M02-R eligible nested link icon cannot navigate or open a tab; S5 M02-R eligible nested link Control cannot navigate or open a tab; S5 M02-R eligible nested link middle cannot navigate or open a tab; S4 M02 singleton link locks without navigation; cancellation restores normal link behavior | DETECTED |
| MUT-08 | L01 intact ignores selector membership | packages/picker/src/index.ts:84 | S5 N02.4 | S5 N02.4 ALG-05 revalidation rejects an added eligible member outside the stored identities | DETECTED |
| MUT-09 | L01 old re-anchor | packages/picker/src/index.ts:83 | S4 L01 | S4 L01 ALG-01/05 mixed optional children retain the exact scoped membership | DETECTED |
| MUT-10 | L02 lastFocusedWindow | apps/extension/src/sidepanel/index.ts:62 | S4 L02 | S4 L02 two host windows keep independent panel targets across focus changes | DETECTED |
| MUT-11 | L04 host tamper ignored | apps/extension/src/content/index.ts:302 | S5 L04 overlay host attribute | S5 L04 overlay host attribute tampering cleans in the mutation microtask | DETECTED |
| MUT-12 | L04 invalidate on any mutation | apps/extension/src/content/index.ts:311 | S4 L04 ALG-05 unrelated | S4 L04 ALG-05 unrelated mutation preserves selection; selected subtree mutation invalidates | DETECTED |
| MUT-13 | L04 open root | apps/extension/src/content/index.ts:227 | S4 L04 overlay is closed | S4 L04 overlay is closed and host hiding/removal invalidates safely | DETECTED |
| MUT-14 | L06 history kept | apps/extension/src/content/index.ts:388 | S4 M01/L06 | S4 M01/L06 trusted singleton lock survives pointer travel and Manual clears prior history | DETECTED |
| MUT-15 | L03 broker document/gen check off | apps/extension/src/background/index.ts:123 | UNIT | EXT-09 real broker rejects wrong document and stale generation before forwarding | DETECTED |
| MUT-16 | L03 broker doc check only off | apps/extension/src/background/index.ts:123 | UNIT | EXT-09 real broker rejects wrong document and stale generation before forwarding | DETECTED |
| MUT-17 | L03 reply id check off | apps/extension/src/background/index.ts:127 | UNIT | EXT-09 real broker rejects mismatched reply request ID after actual forwarding | DETECTED |
| MUT-18 | L03 reply document check off | apps/extension/src/background/index.ts:127 | UNIT | S5 N02.5 EXT-09 actual broker rejects reply documentId without publishing stale view | DETECTED |
| MUT-19 | L03 sender gate off | apps/extension/src/background/index.ts:73 | UNIT+SEC | SEC-01 actual broker listener rejects content-script sender before tab access; S4 L03 SEC-01 actual content-script message reaches and is rejected by the broker sender boundary | DETECTED |
| MUT-20 | L05 revoke off | apps/extension/src/background/index.ts:99 | UNIT | SEC-18 URL mismatch immediately revokes and cancels through real broker | DETECTED |

## Exact per-case argv, exit codes and substitutions
Every argv below ran with existing Node24.22.3 process.execPath; "node" labels that executable.
Working directory was the isolated export. Browser args bypass shell quoting; no npm.cmd
pipe interpretation. Unit failures require an actual ERR_ASSERTION/AssertionError. Browser
failures require a reported failed/timed-out test with no launcher/module/port setup error.
No invalid build or setup failure counts as detection.
```json
[
  {
    "id": "MUT-01",
    "file": "apps/extension/src/content/index.ts",
    "originalSelector": "S4 M01",
    "currentSelector": "S4 M01 real pointer|S5 N02.3",
    "substitutions": [
      {
        "line": 355,
        "before": "request.candidateRevision !== view.candidateRevision",
        "after": "false",
        "count": 1
      }
    ],
    "executions": [
      {
        "argv": [
          "node",
          "node_modules/@playwright/test/cli.js",
          "test",
          "--grep",
          "S4 M01 real pointer|S5 N02.3"
        ],
        "exit": 1,
        "started": "2026-11-25T12:45:42.458Z",
        "ended": "2026-11-25T12:45:58.918Z",
        "stats": {
          "startTime": "2026-11-25T12:45:43.052Z",
          "duration": 15843.332999999999,
          "expected": 0,
          "skipped": 0,
          "unexpected": 2,
          "flaky": 0
        },
        "failures": [
          {
            "test": "S4 M01 real pointer travel preserves a locked reviewed group and rejects stale revisions",
            "status": "failed"
          },
          {
            "test": "S5 N02.3 queued panel action retains reviewed snapshot across delayed STATUS",
            "status": "failed"
          }
        ],
        "setupError": false
      }
    ],
    "detected": true
  },
  {
    "id": "MUT-02",
    "file": "apps/extension/src/content/index.ts",
    "originalSelector": "S4 M01",
    "currentSelector": "S4 M01 synthetic pointer",
    "substitutions": [
      {
        "line": 235,
        "before": "if (!event.isTrusted || view.state !== 'selecting')\n                return;\n            lastPointer",
        "after": "if (view.state !== 'selecting')\n                return;\n            lastPointer",
        "count": 1
      }
    ],
    "executions": [
      {
        "argv": [
          "node",
          "node_modules/@playwright/test/cli.js",
          "test",
          "--grep",
          "S4 M01 synthetic pointer"
        ],
        "exit": 1,
        "started": "2026-11-25T12:45:59.161Z",
        "ended": "2026-11-25T12:46:03.11Z",
        "stats": {
          "startTime": "2026-11-25T12:45:59.655Z",
          "duration": 3433.143,
          "expected": 0,
          "skipped": 0,
          "unexpected": 1,
          "flaky": 0
        },
        "failures": [
          {
            "test": "S4 M01 synthetic pointer and programmatic focus cannot steer the preview",
            "status": "failed"
          }
        ],
        "setupError": false
      }
    ],
    "detected": true
  },
  {
    "id": "MUT-03",
    "file": "apps/extension/src/content/index.ts",
    "originalSelector": "S4 M01",
    "currentSelector": "S5 M01 focus gate",
    "substitutions": [
      {
        "line": 246,
        "before": "event.isTrusted && keyboardFocusPending && ",
        "after": "",
        "count": 1
      }
    ],
    "executions": [
      {
        "argv": [
          "node",
          "node_modules/@playwright/test/cli.js",
          "test",
          "--grep",
          "S5 M01 focus gate"
        ],
        "exit": 1,
        "started": "2026-11-25T12:46:03.331Z",
        "ended": "2026-11-25T12:46:08.292Z",
        "stats": {
          "startTime": "2026-11-25T12:46:03.783Z",
          "duration": 4486.889,
          "expected": 0,
          "skipped": 0,
          "unexpected": 1,
          "flaky": 0
        },
        "failures": [
          {
            "test": "S5 M01 focus gate rejects script focus after the genuine Tab window expires",
            "status": "failed"
          }
        ],
        "setupError": false
      }
    ],
    "detected": true
  },
  {
    "id": "MUT-04",
    "file": "apps/extension/src/content/index.ts",
    "originalSelector": "S4 M01",
    "currentSelector": "S4 M01 real pointer",
    "substitutions": [
      {
        "line": 235,
        "before": "if (!event.isTrusted || view.state !== 'selecting')\n                return;\n            lastPointer",
        "after": "if (!event.isTrusted)\n                return;\n            lastPointer",
        "count": 1
      },
      {
        "line": 240,
        "before": "view.state === 'selecting' && lastPointer &&",
        "after": "lastPointer &&",
        "count": 1
      }
    ],
    "executions": [
      {
        "argv": [
          "node",
          "node_modules/@playwright/test/cli.js",
          "test",
          "--grep",
          "S4 M01 real pointer"
        ],
        "exit": 1,
        "started": "2026-11-25T12:46:08.509Z",
        "ended": "2026-11-25T12:46:18.66Z",
        "stats": {
          "startTime": "2026-11-25T12:46:08.954Z",
          "duration": 9681.409,
          "expected": 0,
          "skipped": 0,
          "unexpected": 1,
          "flaky": 0
        },
        "failures": [
          {
            "test": "S4 M01 real pointer travel preserves a locked reviewed group and rejects stale revisions",
            "status": "failed"
          }
        ],
        "setupError": false
      }
    ],
    "detected": true
  },
  {
    "id": "MUT-05",
    "file": "apps/extension/src/content/index.ts",
    "originalSelector": ".",
    "currentSelector": "S5 N02.2",
    "substitutions": [
      {
        "line": 396,
        "before": "if (view.state !== 'locked' || !selected ||",
        "after": "if (!selected ||",
        "count": 1
      }
    ],
    "executions": [
      {
        "argv": [
          "node",
          "node_modules/@playwright/test/cli.js",
          "test",
          "--grep",
          "S5 N02.2"
        ],
        "exit": 1,
        "started": "2026-11-25T12:46:18.937Z",
        "ended": "2026-11-25T12:46:23.107Z",
        "stats": {
          "startTime": "2026-11-25T12:46:19.476Z",
          "duration": 3606.037,
          "expected": 0,
          "skipped": 0,
          "unexpected": 1,
          "flaky": 0
        },
        "failures": [
          {
            "test": "S5 N02.2 CONFIRM without lock is explicitly rejected by content boundary",
            "status": "failed"
          }
        ],
        "setupError": false
      }
    ],
    "detected": true
  },
  {
    "id": "MUT-06",
    "file": "apps/extension/src/sidepanel/index.ts",
    "originalSelector": "S4 |EXT-06",
    "currentSelector": "S5 N02.3",
    "substitutions": [
      {
        "line": 72,
        "before": "documentId: snapshot.documentId, generation: snapshot.generation, candidateRevision: snapshot.candidateRevision",
        "after": "documentId: view.documentId, generation: view.generation, candidateRevision: view.candidateRevision",
        "count": 1
      }
    ],
    "executions": [
      {
        "argv": [
          "node",
          "node_modules/@playwright/test/cli.js",
          "test",
          "--grep",
          "S5 N02.3"
        ],
        "exit": 1,
        "started": "2026-11-25T12:46:23.376Z",
        "ended": "2026-11-25T12:46:35.148Z",
        "stats": {
          "startTime": "2026-11-25T12:46:23.913Z",
          "duration": 11214.520999999999,
          "expected": 0,
          "skipped": 0,
          "unexpected": 1,
          "flaky": 0
        },
        "failures": [
          {
            "test": "S5 N02.3 queued panel action retains reviewed snapshot across delayed STATUS",
            "status": "failed"
          }
        ],
        "setupError": false
      }
    ],
    "detected": true
  },
  {
    "id": "MUT-07",
    "file": "apps/extension/src/content/index.ts",
    "originalSelector": "S4 M02",
    "currentSelector": "S4 M02|S5 M02-R",
    "substitutions": [
      {
        "line": 257,
        "before": "event.preventDefault();\n            event.stopImmediatePropagation();\n            if (view.state === 'selecting')\n                lock(target);",
        "after": "if (view.state === 'selecting')\n                lock(target);",
        "count": 1
      }
    ],
    "executions": [
      {
        "argv": [
          "node",
          "node_modules/@playwright/test/cli.js",
          "test",
          "--grep",
          "S4 M02|S5 M02-R"
        ],
        "exit": 1,
        "started": "2026-11-25T12:46:35.39Z",
        "ended": "2026-11-25T12:46:53.981Z",
        "stats": {
          "startTime": "2026-11-25T12:46:35.843Z",
          "duration": 18111.911,
          "expected": 0,
          "skipped": 0,
          "unexpected": 4,
          "flaky": 0
        },
        "failures": [
          {
            "test": "S5 M02-R eligible nested link icon cannot navigate or open a tab",
            "status": "failed"
          },
          {
            "test": "S5 M02-R eligible nested link Control cannot navigate or open a tab",
            "status": "failed"
          },
          {
            "test": "S5 M02-R eligible nested link middle cannot navigate or open a tab",
            "status": "failed"
          },
          {
            "test": "S4 M02 singleton link locks without navigation; cancellation restores normal link behavior",
            "status": "failed"
          }
        ],
        "setupError": false
      }
    ],
    "detected": true
  },
  {
    "id": "MUT-08",
    "file": "packages/picker/src/index.ts",
    "originalSelector": "L01|ALG-05",
    "currentSelector": "S5 N02.4",
    "substitutions": [
      {
        "line": 84,
        "before": "return matches.length === candidate.items.length && matches.every((el, i) => el === candidate.items[i]);",
        "after": "return true;",
        "count": 1
      }
    ],
    "executions": [
      {
        "argv": [
          "node",
          "node_modules/@playwright/test/cli.js",
          "test",
          "--grep",
          "S5 N02.4"
        ],
        "exit": 1,
        "started": "2026-11-25T12:46:54.263Z",
        "ended": "2026-11-25T12:46:56.544Z",
        "stats": {
          "startTime": "2026-11-25T12:46:54.84Z",
          "duration": 1682.5739999999998,
          "expected": 0,
          "skipped": 0,
          "unexpected": 1,
          "flaky": 0
        },
        "failures": [
          {
            "test": "S5 N02.4 ALG-05 revalidation rejects an added eligible member outside the stored identities",
            "status": "failed"
          }
        ],
        "setupError": false
      }
    ],
    "detected": true
  },
  {
    "id": "MUT-09",
    "file": "packages/picker/src/index.ts",
    "originalSelector": "L01",
    "currentSelector": "S4 L01",
    "substitutions": [
      {
        "line": 83,
        "before": "Array.from(candidate.root.querySelectorAll(candidate.selector)).filter(eligible);\n    return",
        "after": "Array.from(candidate.root.children).filter(el => eligible(el) && similarity(signature(candidate.items[0]!), signature(el)) >= 0.66);\n    return",
        "count": 1
      }
    ],
    "executions": [
      {
        "argv": [
          "node",
          "node_modules/@playwright/test/cli.js",
          "test",
          "--grep",
          "S4 L01"
        ],
        "exit": 1,
        "started": "2026-11-25T12:46:56.797Z",
        "ended": "2026-11-25T12:46:58.967Z",
        "stats": {
          "startTime": "2026-11-25T12:46:57.383Z",
          "duration": 1559.471,
          "expected": 0,
          "skipped": 0,
          "unexpected": 1,
          "flaky": 0
        },
        "failures": [
          {
            "test": "S4 L01 ALG-01/05 mixed optional children retain the exact scoped membership",
            "status": "failed"
          }
        ],
        "setupError": false
      }
    ],
    "detected": true
  },
  {
    "id": "MUT-10",
    "file": "apps/extension/src/sidepanel/index.ts",
    "originalSelector": "S4 L02",
    "currentSelector": "S4 L02",
    "substitutions": [
      {
        "line": 62,
        "before": "{ active: true, windowId: window.id }",
        "after": "{ active: true, lastFocusedWindow: true }",
        "count": 1
      }
    ],
    "executions": [
      {
        "argv": [
          "node",
          "node_modules/@playwright/test/cli.js",
          "test",
          "--grep",
          "S4 L02"
        ],
        "exit": 1,
        "started": "2026-11-25T12:46:59.239Z",
        "ended": "2026-11-25T12:47:12.355Z",
        "stats": {
          "startTime": "2026-11-25T12:46:59.803Z",
          "duration": 12525.396999999999,
          "expected": 0,
          "skipped": 0,
          "unexpected": 1,
          "flaky": 0
        },
        "failures": [
          {
            "test": "S4 L02 two host windows keep independent panel targets across focus changes",
            "status": "failed"
          }
        ],
        "setupError": false
      }
    ],
    "detected": true
  },
  {
    "id": "MUT-11",
    "file": "apps/extension/src/content/index.ts",
    "originalSelector": "S4 L04",
    "currentSelector": "S5 L04 overlay host attribute",
    "substitutions": [
      {
        "line": 302,
        "before": "!host?.isConnected || records.some(record => record.target === host)",
        "after": "false",
        "count": 1
      }
    ],
    "executions": [
      {
        "argv": [
          "node",
          "node_modules/@playwright/test/cli.js",
          "test",
          "--grep",
          "S5 L04 overlay host attribute"
        ],
        "exit": 1,
        "started": "2026-11-25T12:47:12.663Z",
        "ended": "2026-11-25T12:47:16.711Z",
        "stats": {
          "startTime": "2026-11-25T12:47:13.294Z",
          "duration": 3393.933,
          "expected": 0,
          "skipped": 0,
          "unexpected": 1,
          "flaky": 0
        },
        "failures": [
          {
            "test": "S5 L04 overlay host attribute tampering cleans in the mutation microtask",
            "status": "failed"
          }
        ],
        "setupError": false
      }
    ],
    "detected": true
  },
  {
    "id": "MUT-12",
    "file": "apps/extension/src/content/index.ts",
    "originalSelector": "S4 L04",
    "currentSelector": "S4 L04 ALG-05 unrelated",
    "substitutions": [
      {
        "line": 311,
        "before": "root.contains(record.target) ||",
        "after": "true ||",
        "count": 1
      }
    ],
    "executions": [
      {
        "argv": [
          "node",
          "node_modules/@playwright/test/cli.js",
          "test",
          "--grep",
          "S4 L04 ALG-05 unrelated"
        ],
        "exit": 1,
        "started": "2026-11-25T12:47:16.934Z",
        "ended": "2026-11-25T12:47:21.293Z",
        "stats": {
          "startTime": "2026-11-25T12:47:17.422Z",
          "duration": 3842.889,
          "expected": 0,
          "skipped": 0,
          "unexpected": 1,
          "flaky": 0
        },
        "failures": [
          {
            "test": "S4 L04 ALG-05 unrelated mutation preserves selection; selected subtree mutation invalidates",
            "status": "failed"
          }
        ],
        "setupError": false
      }
    ],
    "detected": true
  },
  {
    "id": "MUT-13",
    "file": "apps/extension/src/content/index.ts",
    "originalSelector": "S4 L04",
    "currentSelector": "S4 L04 overlay is closed",
    "substitutions": [
      {
        "line": 227,
        "before": "mode: 'closed'",
        "after": "mode: 'open'",
        "count": 1
      }
    ],
    "executions": [
      {
        "argv": [
          "node",
          "node_modules/@playwright/test/cli.js",
          "test",
          "--grep",
          "S4 L04 overlay is closed"
        ],
        "exit": 1,
        "started": "2026-11-25T12:47:21.588Z",
        "ended": "2026-11-25T12:47:25.789Z",
        "stats": {
          "startTime": "2026-11-25T12:47:22.153Z",
          "duration": 3609.049,
          "expected": 0,
          "skipped": 0,
          "unexpected": 1,
          "flaky": 0
        },
        "failures": [
          {
            "test": "S4 L04 overlay is closed and host hiding/removal invalidates safely",
            "status": "failed"
          }
        ],
        "setupError": false
      }
    ],
    "detected": true
  },
  {
    "id": "MUT-14",
    "file": "apps/extension/src/content/index.ts",
    "originalSelector": "L06",
    "currentSelector": "S4 M01/L06",
    "substitutions": [
      {
        "line": 388,
        "before": "excluded.clear();\n                history = [];\n                view = { ...view, candidateRevision: view.candidateRevision + 1, manualAvailable: false",
        "after": "excluded.clear();\n                view = { ...view, candidateRevision: view.candidateRevision + 1, manualAvailable: false",
        "count": 1
      }
    ],
    "executions": [
      {
        "argv": [
          "node",
          "node_modules/@playwright/test/cli.js",
          "test",
          "--grep",
          "S4 M01/L06"
        ],
        "exit": 1,
        "started": "2026-11-25T12:47:26.089Z",
        "ended": "2026-11-25T12:47:30.621Z",
        "stats": {
          "startTime": "2026-11-25T12:47:26.684Z",
          "duration": 3909.774,
          "expected": 0,
          "skipped": 0,
          "unexpected": 1,
          "flaky": 0
        },
        "failures": [
          {
            "test": "S4 M01/L06 trusted singleton lock survives pointer travel and Manual clears prior history",
            "status": "failed"
          }
        ],
        "setupError": false
      }
    ],
    "detected": true
  },
  {
    "id": "MUT-15",
    "file": "apps/extension/src/background/index.ts",
    "originalSelector": "UNIT",
    "currentSelector": "UNIT",
    "substitutions": [
      {
        "line": 123,
        "before": "(request.documentId !== current.documentId || request.generation !== current.generation)",
        "after": "false",
        "count": 1
      }
    ],
    "executions": [
      {
        "argv": [
          "node",
          "--test",
          "tests/integration/broker.test.mjs"
        ],
        "exit": 1,
        "started": "2026-11-25T12:47:30.627Z",
        "ended": "2026-11-25T12:47:30.99Z",
        "assertionFailure": true
      }
    ],
    "detected": true
  },
  {
    "id": "MUT-16",
    "file": "apps/extension/src/background/index.ts",
    "originalSelector": "UNIT",
    "currentSelector": "UNIT",
    "substitutions": [
      {
        "line": 123,
        "before": "request.documentId !== current.documentId || ",
        "after": "",
        "count": 1
      }
    ],
    "executions": [
      {
        "argv": [
          "node",
          "--test",
          "tests/integration/broker.test.mjs"
        ],
        "exit": 1,
        "started": "2026-11-25T12:47:30.995Z",
        "ended": "2026-11-25T12:47:31.369Z",
        "assertionFailure": true
      }
    ],
    "detected": true
  },
  {
    "id": "MUT-17",
    "file": "apps/extension/src/background/index.ts",
    "originalSelector": "UNIT",
    "currentSelector": "UNIT",
    "substitutions": [
      {
        "line": 127,
        "before": "reply.requestId !== request.requestId || ",
        "after": "",
        "count": 1
      }
    ],
    "executions": [
      {
        "argv": [
          "node",
          "--test",
          "tests/integration/broker.test.mjs"
        ],
        "exit": 1,
        "started": "2026-11-25T12:47:31.374Z",
        "ended": "2026-11-25T12:47:31.733Z",
        "assertionFailure": true
      }
    ],
    "detected": true
  },
  {
    "id": "MUT-18",
    "file": "apps/extension/src/background/index.ts",
    "originalSelector": "UNIT",
    "currentSelector": "UNIT",
    "substitutions": [
      {
        "line": 127,
        "before": " || reply.view.documentId !== current.documentId)",
        "after": ")",
        "count": 1
      }
    ],
    "executions": [
      {
        "argv": [
          "node",
          "--test",
          "tests/integration/broker.test.mjs"
        ],
        "exit": 1,
        "started": "2026-11-25T12:47:31.738Z",
        "ended": "2026-11-25T12:47:32.101Z",
        "assertionFailure": true
      }
    ],
    "detected": true
  },
  {
    "id": "MUT-19",
    "file": "apps/extension/src/background/index.ts",
    "originalSelector": "UNIT+SEC",
    "currentSelector": "UNIT+SEC",
    "substitutions": [
      {
        "line": 73,
        "before": "!panelSender(sender, chrome.runtime.id)",
        "after": "false",
        "count": 1
      }
    ],
    "executions": [
      {
        "argv": [
          "node",
          "--test",
          "tests/integration/broker.test.mjs"
        ],
        "exit": 1,
        "started": "2026-11-25T12:47:32.106Z",
        "ended": "2026-11-25T12:47:32.461Z",
        "assertionFailure": true
      },
      {
        "argv": [
          "node",
          "node_modules/@playwright/test/cli.js",
          "test",
          "--grep",
          "S4 L03"
        ],
        "exit": 1,
        "started": "2026-11-25T12:47:32.793Z",
        "ended": "2026-11-25T12:47:36.262Z",
        "stats": {
          "startTime": "2026-11-25T12:47:33.392Z",
          "duration": 2839.639,
          "expected": 0,
          "skipped": 0,
          "unexpected": 1,
          "flaky": 0
        },
        "failures": [
          {
            "test": "S4 L03 SEC-01 actual content-script message reaches and is rejected by the broker sender boundary",
            "status": "failed"
          }
        ],
        "setupError": false
      }
    ],
    "detected": true
  },
  {
    "id": "MUT-20",
    "file": "apps/extension/src/background/index.ts",
    "originalSelector": "UNIT",
    "currentSelector": "UNIT",
    "substitutions": [
      {
        "line": 99,
        "before": "if (current)\n                await revoke(request.tabId);",
        "after": "",
        "count": 1
      }
    ],
    "executions": [
      {
        "argv": [
          "node",
          "--test",
          "tests/integration/broker.test.mjs"
        ],
        "exit": 1,
        "started": "2026-11-25T12:47:36.269Z",
        "ended": "2026-11-25T12:47:36.665Z",
        "assertionFailure": true
      }
    ],
    "detected": true
  }
]
```
Native Chrome/Brave, real production activeTab and independent delta review remain NOT RUN.
