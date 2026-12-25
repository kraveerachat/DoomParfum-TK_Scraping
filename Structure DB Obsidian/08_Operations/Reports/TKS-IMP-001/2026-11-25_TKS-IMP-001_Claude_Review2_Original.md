# TKS-IMP-001: Independent Re-review After S4

**Verdict: not a pass. One more small coding correction is required.**

- 0 BLOCKER, 0 HIGH, 1 MEDIUM and 5 LOW remain.
- Of the nine original findings, 5 are RESOLVED and 4 are PARTIALLY RESOLVED.
- All corrections hold on the paths the tests cover. S4 also introduced one scope-loss regression.

```
INDEPENDENT SOURCE REVIEW: NOT PASSED (correction required)
OWNER NATIVE VERIFICATION: PENDING
FINAL ACCEPTANCE: PENDING
```

## TOOL DECISION / EXECUTION

- **Task and route:** TKS-IMP-001 re-review, Class D. Tools were Git, shell and read-only `gh`. No Git writes, Obsidian writes or production actions.
- **Independent execution:** I ran checks in a scratch export of HEAD outside the repo, with a copy of the existing `node_modules` and the existing Playwright browser. Nothing was installed. Mutated and probe code existed only there.
- **End state:** the repo is clean, HEAD is unchanged, and no listener remains on port 4173.
- **My setup errors:** my first export converted line endings and omitted `.npmrc`. That caused false hash differences and one false SEC-19 failure. Both disappeared after a byte-exact re-export.

## 1. Repository and SHA

| Check | Result |
|---|---|
| Remote | `kraveerachat/DoomParfum-TK_Scraping` |
| Branch and HEAD | `feat/tks-imp-001` at `07f87337db4c216d7afc1d804b595db732fb8c81`, clean |
| Source SHAs | `cd5ccc53…` and `3b0837f1…` exist and are ancestors of HEAD |
| `cd5ccc5..692bfda` | Documentation only |
| `3b0837f..07f8733` | `README.md` and vault only, **no runtime change** |
| Manifest, dependencies, lockfile, source policy | Unchanged |
| Remote state | `main` is `ca385cb`. PRs 1 and 2 are merged. The task branch is not pushed and has no PR. |
| Registered evidence | 11/11 hashes match the worktree and the Git blobs |

## 2. Disposition of the nine findings

| ID | Prev. | Correction verified | Regression coverage | Remaining issue | Disposition |
|---|---|---|---|---|---|
| M01 | MEDIUM | Yes: lock, revision check, pointer travel, synthetic input, singleton | Strong for 4 of 6 mutations; 2 survive (N02) | Locking discards the reviewed scope (N01); Enter ignores the hover preview | **PARTIALLY RESOLVED** |
| M02 | MEDIUM | Yes for direct link clicks, Ctrl-click, locked state and post-cancel | Detects the removed fix | Clicking an `aria-hidden` child of a link still navigates | **PARTIALLY RESOLVED** (LOW) |
| L01 | LOW | Yes: selector plus exact ordered node identity | Detects the old re-anchoring | No added-member test (N02) | **RESOLVED** |
| L02 | LOW | Yes: host window, popup keyed by window ID | Detects `lastFocusedWindow` | Native Side Panel unrun | **RESOLVED** (source) |
| L03 | LOW | Yes: real broker and real content sender | 4 of 5 mutations detected | Reply `documentId` check untested (N02) | **RESOLVED** |
| L04 | LOW | Closed root, hide/remove, relevant subtree, cleanup | 3 of 3 mutations detected | Moving the host into a hidden container is undetected | **PARTIALLY RESOLVED** (LOW) |
| L05 | LOW | Yes: revoke plus CANCEL on mismatch | Integration test detects removal; browser case exercises `onUpdated` | Native activeTab unrun | **RESOLVED** |
| L06 | LOW | Yes: history and exclusions cleared | **Ineffective test** (N02) | Test only; source correct | **RESOLVED** (source) |
| L07 | LOW | Status, ledger, evidence and hashes consistent | Not applicable | Second, stale "Current Task" | **PARTIALLY RESOLVED** (LOW) |

## 3. Findings

Every item in this section was demonstrated unless marked otherwise.

### MEDIUM

**N01 (M01 residual, S4 regression): locking silently replaces the scope the user chose.**
- **Location:** `apps/extension/src/content/index.ts:128-130`. `lock()` always calls `choose()`, which resets to candidate 0 (`:118-122`).
- **IDs:** R02.03, R02.04, EXT-06, 001.08, UX picker steps 4–5.
- **Observed on `/fixtures/nested`:** hover `li`, choose Child (3 items, `ul > li`), then click without moving the pointer.
  - `cd5ccc5` locks 3 items. S4 locks **20** (`section > article`).
  - The Alt+Up/Down hint at `:161` advertises choosing scope during selection.
- **Scope of the regression:** a click preceded by pointer movement already reset the scope at `cd5ccc5`, so only the stationary case is new.
- **Mitigation:** the panel shows the new count, and an old-revision Confirm is rejected. The user cannot confirm an unseen group, so this is not HIGH.
- **Correction:**
  - If the trusted target belongs to the displayed candidate, freeze that candidate after `intact()`. Otherwise detect again.
  - Ideally, do not re-run detection on pointer moves within the same hovered target.
  - Test scope change followed by click, and by Enter.

### LOW

**N01b (S4 regression): Enter no longer locks the hovered group.**
- **Location:** `content/index.ts:220-224` uses the focused element.
- **IDs:** R02.04, EXT-12, M01.
- **Observed:** with body focus, hover plus Enter does nothing (previously it locked 20). With focus on a nav link and the catalogue hovered, Enter locks **8 nav links** instead of the previewed 20.
- **Conflict:** the instruction text at `:77`, `:122` and `:161`.
- **Correction:** Enter should lock the displayed preview, or the text should say focus only. Add a test with differing hover and focus.

**M02-R (pre-existing): links can still navigate during selection.**
- **Location:** `content/index.ts:192-194`.
- **IDs:** R02.04, EXT-07, UX step 5.
- **Observed:** clicking an `aria-hidden` icon inside `#next` goes to `/catalogue` while selecting. The same happens at `cd5ccc5`.
- **Related:** middle-click opens a new tab. The source page and lock survive.
- **Not demonstrated:** links inside shadow roots or wrapping controls were not tested.
- **Correction:** prevent the default action if any `composedPath()` ancestor is an eligible link. Handle `auxclick`. Keep real controls passing through.

**L04-R: overlay relocation is not detected.**
- **Location:** `content/index.ts:231`.
- **IDs:** EXT-04, 001.06.
- **Observed:** moving the host into a `display:none` container leaves state `locked` with zero host rectangles, and **Confirm succeeds**.
- **Correction:** require `host.parentNode === document.documentElement`, check it again at Confirm, and test it. Author CSS alone did not hide the overlay.

**N02: regression evidence is overstated or missing.** IDs: EXT-06, EXT-08, EXT-09, ALG-05, 001.09.
- **L06 test** (`tests/e2e/extension.spec.mjs:85-96`) passes with `history = []` removed. It undoes a single entry that restores an empty exclusion set. With two exclusions, the mutant returns `["p01"]` and the real fix returns `[]`. The ledger's L06 regression claim is therefore unsupported.
- **Confirm requires lock** (`content/index.ts:318`): removing the check leaves all 34 browser tests passing.
- **Queued panel snapshot** (`sidepanel/index.ts:72`): removing it fails no selected test. My probe confirmed the real code rejects correctly.
- **Added group member** (`packages/picker/src/index.ts:84`): `return true` survives the L01 and ALG-05 tests.
- **Reply `documentId`** (`background/index.ts:136`): removing the check survives.
- **Correction:** add one focused test for each.

**L07-R: conflicting current state in the canonical task.**
- `TKS-IMP-001_Extension_Foundation.md:11` is the S4 "Current Task". Lines 45–47 have another unmarked "Current Task" that names S3 and `cd5ccc5`.
- `TKS_PR_Workstream_Index.md:32` ends at S3 and says the fixture server is running.
- **Correction:** label lines 45–47 historical and append an S4 workstream entry.

### Observations and theoretical risks
- Host script can steer the preview by calling `focus()` inside a real Tab handler. This was demonstrated, but it affects the preview only.
- Table and singleton records cannot be reached by Tab (pre-existing). The Owner should judge this under EXT-12.
- An alternative scope can show a stale count after an outside change. Confirm rejects it. CSSOM hiding is likewise caught at Confirm.
- Not executed: popup storage timing, mutations inside page shadow roots, and page handlers on `pointerdown`.

## 4. Test coverage

| Check | Author recorded | My independent run |
|---|---|---|
| Unit/integration | 12 pass | **12 pass** |
| Security subset (overlaps the 12) | 8 pass | **8 pass** |
| Browser | 34 pass | **34 pass** |
| Lint, typecheck, build | Pass | **Pass** |
| Output hashes | 7 match | **7/7 match the repo build** |
| Clean `npm ci` | Pass | Not run |
| Dependency audit | Not run | Not run |

I also ran 20 targeted source mutations. **15 were detected and 5 survived** (the five in N02). Most used focused test selections. Only the Confirm-lock survivor was checked against all 34 browser tests.

The broker tests now reach production code. The harness still adds host permissions and simulates the lease, as disclosed.

## 5. Security

- The sender gate, strict schemas, document binding, revocation epochs, fail-closed restart and least privilege remain intact.
- There are no new permissions, dependencies or live sources.
- I found no privilege escalation or unauthorized-injection path.
- L04-R is an integrity gap. Its impact is limited because P1a covers owned fixtures and has no extraction.

Fix N01 and L04-R before any later phase consumes `confirmed`.

## 6. Subtasks

| Subtask | Assessment |
|---|---|
| 001.01 | PASS on inspection; no fresh audit |
| 001.02, 001.03 | PASS |
| 001.04 | Source PASS; native pending |
| 001.05 | PASS, with an N02 test gap |
| 001.06 | PARTIAL: L04-R |
| 001.07 | Source PASS, with an N02 test gap |
| 001.08 | **PARTIAL: N01, N01b, M02-R** |
| 001.09 | PARTIAL: native runs, corrections and re-review |

## 7. Native verification, all NOT RUN

- EXT-01 and EXT-02 in Chrome and Brave, including the popup fallback.
- Real activeTab grant, revocation and same-document URL visibility.
- Pointer travel to the panel, scope change followed by lock, and Manual.
- Multiple windows, close/reopen and worker restart.
- EXT-12: zoom, screen reader, contrast, focus restore and keyboard reach.

## 8–10. Decisions

- **Further coding remediation required:** yes. It is bounded to N01, N01b, M02-R, L04-R and the N02 tests, plus the L07-R documentation fix. No plan amendment or new permission is needed.
- **Proceed to Owner verification:** not as the acceptance run. Fixing N01 and N01b changes the interactions the Owner would be verifying. Early checks of toolbar, activeTab and Brave fallback are useful, but must be repeated on the final SHA.
- **Acceptance readiness:** not ready.

**Remaining gates, in order:**
1. Correct the source, tests and docs.
2. Re-review the delta independently.
3. Owner runs the native checks on the exact SHA.
4. Publication under separate authorization and identity.
5. Owner acceptance and merge.

This review is not Owner approval, an acceptance receipt or merge authorization.