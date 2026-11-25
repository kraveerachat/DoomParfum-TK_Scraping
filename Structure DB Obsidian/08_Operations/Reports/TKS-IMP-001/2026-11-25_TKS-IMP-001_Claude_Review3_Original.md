# TKS-IMP-001: Independent Delta Review After S5

**Result: not passed, because of one new MEDIUM regression.** The S5 fix for N01 keeps the reviewed scope, but it also stops inner groups from being detected once the pointer has crossed their parent record. Every other source, test and documentation finding is closed.

```
INDEPENDENT SOURCE REVIEW: NOT PASSED
FURTHER CODING REMEDIATION REQUIRED: YES (one bounded correction)
READY FOR OWNER NATIVE VERIFICATION: NO
OWNER NATIVE VERIFICATION: PENDING
FINAL ACCEPTANCE: PENDING
```

## TOOL DECISION

Class D, read-only. I used Git, read-only `gh`, Node and the existing Playwright runtime. All execution, builds and mutants ran in a scratch export outside the repo, with a copy of the existing dependencies. No Git, Obsidian or production writes.

## 1. Repository and SHAs

| Check | Result |
|---|---|
| Remote and branch | `kraveerachat/DoomParfum-TK_Scraping`, `feat/tks-imp-001` |
| HEAD | `6394a388…`, clean before and after |
| Ancestry | `3b0837f`, `07f8733`, `c62f5ed` and `ca385cb` are all ancestors |
| `c62f5ed..6394a38` | Vault files and `README.md` only, **no runtime change** |
| Remote state | Task branch not pushed; PRs 1 and 2 merged; no implementation PR |
| Registered hashes | **18/18 match** the worktree and the Git blobs |
| Earlier reports and summaries | None modified or deleted since `692bfda`; S1–S4 and both reviews preserved |
| My original mutation definitions and log | Preserved byte-identical (`881518a7…`, `b73bd3ce…`) |

## 2. Reviewed delta

- **Runtime:** only `apps/extension/src/content/index.ts` changed.
- **Tests and tooling:** extension, picker and broker tests, `tests/fixtures/site.mjs` (`tabindex` added), and `scripts/verify-targeted-mutations.mjs`.
- **Unchanged:** manifest, permissions, dependencies, lockfile, source policy, broker, panel and picker source.

## 3. Dispositions

### Original findings

| ID | Disposition | Basis |
|---|---|---|
| M01 | **PARTIALLY RESOLVED** | Lock, revision, pointer travel and synthetic-input guards all verified. The scope-preservation part now causes **D01**. |
| M02 | RESOLVED | Includes icon, Ctrl-click, Shift-click and middle-click |
| L01 | RESOLVED | Added-member test now effective |
| L02 | RESOLVED (source) | Native Side Panel pending |
| L03 | RESOLVED | Reply `documentId` check now tested |
| L04 | RESOLVED | Relocation, removal and hiding are rejected |
| L05 | RESOLVED (source) | Native activeTab pending |
| L06 | RESOLVED | Regression test now effective |
| L07 | RESOLVED | One authoritative Current Task |

### Residual findings

| ID | Disposition | Basis |
|---|---|---|
| N01 | **PARTIALLY RESOLVED** | Once the 3-item Child scope is reached, click, Enter, same-target movement and moving to a sibling `li` all keep 3. Parent stays 20. Invalid candidates fail closed. Reaching that scope by normal pointer travel is now broken (**D01**). |
| N01b | RESOLVED | Enter locks the displayed preview with body focus and with unrelated focus. Restoring the old behavior fails 2 tests. Native accessibility is not inferred. |
| M02-R | RESOLVED | Removing link ancestry fails 3 tests and removing `auxclick` fails 1. Real buttons work during selection. After cancel, navigation and middle-click work again. |
| L04-R | RESOLVED | Parent, style and geometry are checked by the watchdog and on every command. Scroll, resize and gutter cause no false rejection. |
| N02 | RESOLVED | All five survivors now detected, on behavioral assertions |
| L07-R | RESOLVED | Status, task, ledger and hash register match Git. The old "server left running" line is under a Historical heading. |

## 4. Independent test results

| Check | Author | My run |
|---|---|---|
| Build reproducibility | 7/7 | **7/7 identical to the repo build** |
| Lint and typecheck | Pass | **No errors reported** |
| Unit and integration | 13 | **13 pass** |
| Security subset (overlaps the 13) | 9 | **9 pass** |
| Browser | 56 | **56 pass** (2.4 min) |
| Original mutations | 20/20 | **20/20**, my own runner and the same substitutions |
| Dependency audit | 0 | Not rerun; recorded JSON shows 0 |
| Clean `npm ci` | Pass | Not run |
| Native Chrome and Brave | Not run | **Not run** |

The author's final mutation record agrees: 20 detected, 0 invalid, and 56 browser tests passing before and after. This is targeted detection. The S5 documents correctly say it is not overall coverage.

## 5. The five previous survivors

Substitutions were checked identical to my originals. Only the test selectors changed. Every mutant compiled, and none failed on setup.

| ID | Mutation | Detecting test | Observed failure |
|---|---|---|---|
| MUT-05 | Confirm without lock | S5 N02.2 | Expected `false`, received `true` |
| MUT-06 | Live view instead of snapshot | S5 N02.3 | Expected `false`, received `true` |
| MUT-08 | Membership always valid | S5 N02.4 | Expected `false`, received `true` |
| MUT-14 | History kept after Manual | S4 M01/L06 (revised) | Deep-equality difference in exclusions |
| MUT-18 | Reply `documentId` unchecked | S5 N02.5 | Assertion error |

I also mutated the **new S5 guards** (8 mutants):
- **6 were detected:** Enter target, expected focus, overlay check, `auxclick`, alternative revalidation and link ancestry.
- **2 survived:** one removed lock-time preservation, the other removed the parent-node checks. Both appear redundant with another retained check (`choose()` preservation, and style/geometry). I do not count them as defects.

## 6. New findings

### D01, MEDIUM: an inner group cannot be reached after the pointer crosses its parent record
*Demonstrated defect and S5 regression.*

- **Location:** `apps/extension/src/content/index.ts:119-130`. The same retention occurs at lock time in `:147-152`.
- **IDs:** R02.03, EXT-06, ALG-04, 001.08, N01.
- **Cause:** `choose()` keeps the old candidate list whenever the new target is inside a selected item. Detection walks upward from the first target. After hovering the `article` or its heading, the list holds only the outer group and never learns about the inner `li` group.
- **Reproduction on `/fixtures/nested`:** move gradually from the article edge, its heading or the page's left edge onto the first `li`, then press Child.

| Start point | S4 at the `li` | S4 after Child | S5 at the `li` | S5 after Child |
|---|---|---|---|---|
| Article edge | 20, 2 candidates | **3** | 20, **1 candidate** | **20** (no effect) |
| Heading | 20, 2 candidates | **3** | 20, **1 candidate** | **20** |
| Page left | 20, 2 candidates | **3** | 20, **1 candidate** | **20** |

- **After locking:** S4 can still narrow to 3. S5 cannot.
- **Impact:** a person moving a real mouse cannot choose the nested group, which is an explicit P1a requirement. They could still lock an item and use Manual for a single record.
- **Why not HIGH:** the count stays truthful, nothing is confirmed unseen, and no privilege boundary is affected.
- **Why the tests pass:** Playwright's `hover()` jumps straight onto the `li`, so the pointer never crosses the article.
- **Correction:**
  - When the target changes inside a selected item, re-run `detect(target)`.
  - If the currently selected root and items appear in the new list, keep that candidate selected and update its index. Preserve exclusions.
  - Remap or clear Undo history, because it stores candidate indexes.
  - If the current candidate is absent from the new list, define the outcome explicitly. For example, a candidate seen from `li` is absent when detected from the article, so the user's chosen scope needs a deliberate rule.
- **Tests:** stepped `mouse.move` from article and heading to `li`, then Child = 3, then click and Enter = 3. Also cover Parent, exclusion and Undo after travel.

### D02, LOW: keyboard preview silently stops on very large pages
*Demonstrated in a synthetic page; optional within the current fixtures.*

- **Location:** `content/index.ts:205-212`. `nextFocus()` returns null above 1,200 focusable elements.
- **IDs:** EXT-12, R02.04.
- **Observed:** with more than 1,200 links, Tab gives no preview (count 0). S4 previewed 8 nav links.
- **Also likely, not executed:** controls missing from the list, such as `summary`, and Tab starting from a clicked non-focusable position can skip a preview.
- **Recommendation:** show a clear message when the limit applies. **Not an acceptance blocker**, as no approved fixture reaches the limit.

### Theoretical or pending only
- Clip, filter, near-zero opacity or top-layer tricks on the page root could obscure the overlay. Not executed.
- A link that is itself `aria-hidden` still navigates. It is ineligible by the approved rule, so this is not a defect.

## 7. Security and scope

- No new permission, dependency, source or data channel. Broker and sender boundaries are unchanged.
- Confirm now returns an explicit `INVALID_SELECTION` when unlocked or tampered with.
- Candidate revision checks remain effective.
- I found no security weakness in the delta and no scope expansion. The mutation script parses the old definitions as inert literals and mutates only in a temp copy.

## 8. Subtasks

| Subtask | Status |
|---|---|
| 001.01 | PASS (install and audit are author evidence) |
| 001.02, 001.03 | PASS |
| 001.04 | Source PASS; native pending |
| 001.05, 001.06, 001.07 | Source and automated PASS |
| 001.08 | **PARTIAL: D01** |
| 001.09 | PARTIAL: D01 re-check, native runs and Owner acceptance |

## 9. Additional coding remediation

**Yes, D01 only.** It is limited to candidate retention in `content/index.ts` plus pointer-travel tests. D02 is optional. No plan amendment is needed. A short re-check of that delta would be enough.

## 10. Owner native verification

**Not ready.** The native checklist includes realistic pointer travel and child-scope locking, which D01 would fail. Toolbar, activeTab and Brave fallback could be explored early, but must be repeated on the final SHA.

**Remaining gates:** D01 fix, bounded delta re-check, Owner native verification on the exact SHA, separately authorized publication, then Owner acceptance and merge.

## TOOL EXECUTION REPORT

- **Scratch commands:** build, lint, typecheck, test, security test, full Playwright, probes, 20 original mutations and 8 additional mutations.
- **My setup errors:** several probe and mutation-runner scripts failed on shell quoting or a missing helper before I corrected them. An early Child probe used a stale panel snapshot. I reran it with waits on S5 and S4, and only those results are reported.
- **Final state:** repo clean, HEAD unchanged, no listener on port 4173, scratch source restored. No push, PR, merge, install, live scraping or production action.

This review does not authorize publication, Owner acceptance or merge.