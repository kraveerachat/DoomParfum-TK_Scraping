# TKS-IMP-001: Final Bounded S6 Independent Review

```
INDEPENDENT SOURCE REVIEW: PASS
MANDATORY SOURCE FINDINGS REMAINING: 0
FURTHER CODING REMEDIATION REQUIRED: NO
READY FOR OWNER NATIVE VERIFICATION: YES
OWNER NATIVE VERIFICATION: PENDING
FINAL ACCEPTANCE: PENDING
```

I found one new LOW regression (D03). It fails closed, breaks no P1a requirement and is not reachable on the approved fixtures, so it does not block.

## TOOL DECISION

Class D, read-only. I used Git, read-only `gh`, Node and the existing Playwright runtime. All builds, tests, probes and mutants ran in an isolated scratch export.

## 1. Reviewed source and preflight

| Check | Result |
|---|---|
| Repository and branch | `kraveerachat/DoomParfum-TK_Scraping`, `feat/tks-imp-001` |
| Reviewed source | **`1496b73cf063806c4d728bac1fa696f9feb46c53`** |
| Final checkpoint | `29c688452c3b7625e8e2bbb81b31d602fe8b7542`, clean before and after |
| Ancestry | `c62f5ed`, `1496b73` and `ca385cb` verified |
| Changes after the source commit | Vault and `README.md` only, **no runtime change** |
| Runtime delta | `apps/extension/src/content/index.ts` only |
| Evidence hashes | **23/23 match** the worktree and the Git blobs |
| Earlier reports and summaries | Unmodified |
| Publication | Task branch not on the remote; no open PR |

I read the S6 report, dispositions and review provenance. One authoritative Current Task exists.

## 2. Dispositions

| ID | Disposition | Basis |
|---|---|---|
| **D01** | **RESOLVED** | All three original stepped reproductions now reach Child and lock it |
| **M01** | **RESOLVED** | Its only remaining part was D01. Lock, revision and pointer-travel guards still hold. |
| **N01** | **RESOLVED** | Reviewed scope survives travel, click and Enter |
| **D02** | **DEFERRED, NONBLOCKING** | Documented in the S6 dispositions and task. The 1,200-focusable limit is unchanged. |

With these closures, all nine original findings and all six residual findings are resolved at source level. Earlier ones were not reopened.

## 3. D01 verification

My original reproductions, rerun on S6 with stepped movement onto the `li`:

| Start point | S5 | S6 at the `li` | S6 after Child | S6 after click |
|---|---|---|---|---|
| Article edge | 1 candidate, stuck at 20 | 2 candidates, 20 | **3** | **3 locked** |
| Heading | 1 candidate, stuck at 20 | 2 candidates, 20 | **3** | **3 locked** |
| Page left | 1 candidate, stuck at 20 | 2 candidates, 20 | **3** | **3 locked** |

| Behavior | Independent observation |
|---|---|
| Parent/Child after moving to another record | The old Child scope stays visible. Enter outside it does not lock. Parent then Child selects the **hovered** record's group, confirmed by outline position. |
| Child chosen from a deeper target | Parent then Child on another record again selects the hovered record |
| Exclusions | Survive travel to a sibling `li` |
| Undo after travel | Cannot restore an incompatible earlier scope |
| Undo after lock | Child then Undo returns to 20 |
| Candidate revision | An action with the pre-travel revision is rejected with `STALE_DOCUMENT` |
| Locked pointer travel | Revision unchanged |
| Retained scope, click elsewhere | No navigation and no lock; Reselect then picks the other group |
| Manual after lock | One item, confirms |

**Retention rule:** an explicitly chosen scope is kept until the user presses Parent/Child inside containment, or Reselect. I agree with this choice. It never silently replaces a reviewed group, and the message explains it.

## 4. Independent test results

| Check | Author-reported | My run |
|---|---|---|
| Build outputs | 7/7 | **7/7 identical to the repo build** |
| Lint and typecheck | Pass | **Pass** |
| Unit and integration | 13 | **13 pass, 0 fail** |
| Security subset (overlaps the 13) | 9 | **9 pass, 0 fail** |
| Browser | 66 | **66 pass** (3.2 min) |
| D01 exact mutation | Detected | **Detected: all 10 S6 tests fail** |
| Original 20 mutations on S6 | 20/20 | Not rerun on S6; I reproduced 20/20 on S5 |
| Clean `npm ci` | Pass | Not run |
| Dependency audit | Not run in S6 | Not run |
| Native Chrome and Brave | Not run | **Not run** |

The author's S6 result file agrees: 21 of 21 detected, none invalid, 66 browser tests passing before and after.

**D01 mutation.** I extracted the real S5 `choose()` from `c62f5ed` and substituted it. It compiled. The three stepped tests observed the original defect: 1 candidate, count 20, Child without effect. The first recorded failure was "Expected 2, received 1".

**The ten new tests.** They use real stepped movement and cover discovery, click and Enter, Parent/Child, exclusions, Undo, stale revisions, invalidation and locked alternatives. My additional S6 mutations:

| Mutation | S6 tests | Result |
|---|---|---|
| Explicit scope not retained | 1 fails | Detected |
| Undo history kept after refresh | 2 fail | Detected |
| Outside-lock guard removed | 1 fails | Detected |
| Revision not advanced on refresh | 0 fail | Detected by the existing S4 M01 test in the extension suite |

The last row is a minor observation. The S6 "old revision" test alone does not isolate the refresh step, because Child and lock also advance the revision. The suite does catch it.

## 5. Findings

**Mandatory: none.**

### D03, LOW, nonblocking: leaving a hover-revealed group ends selection
*Demonstrated S6 regression on a synthetic page.*

- **Location:** `apps/extension/src/content/index.ts:136-140`, in `choose()`.
- **IDs:** R02.03, EXT-06 (robustness only).
- **Observed:** I added a menu whose list appears only while hovered. Hovering it previews 3 items. Moving away hides the list, so the old preview is no longer intact and selection ends with "Selection no longer matches. Reselect." On S5 the same movement went on to preview the 20-item group. With an always-visible menu, S6 behaves normally.
- **Impact:** the user must start again. Nothing wrong is locked or confirmed.
- **Why nonblocking:** it fails closed, and no approved fixture has hover-revealed groups.
- **Recommendation for a later change:** end the operation only for an explicit scope. Discard a stale automatic preview and detect again.

### D02, LOW, nonblocking
Unchanged and documented. Show an explicit limit message in a future UX change.

## 6. Security and scope

- No change to permissions, manifest, dependencies, source policy, broker, panel, contracts or picker algorithms.
- Trusted-input, lock, revision, integrity and overlay guards remain in place. I found no security weakness in the delta.
- At most one retained candidate is added to the bounded candidate list.
- No P1a scope expansion.

## 7. Subtasks

| Subtask | Status |
|---|---|
| 001.01 | PASS (install and audit are author evidence) |
| 001.02, 001.03 | PASS |
| 001.04 | Source PASS; native pending |
| 001.05, 001.06, 001.07 | Source and automated PASS |
| 001.08 | **Source and automated PASS** |
| 001.09 | PARTIAL: native verification and Owner acceptance remain |

## 8. Readiness for native verification

**Ready**, against source `1496b73` at checkpoint `29c6884`. The Owner's remaining checks, all **NOT RUN**:

- EXT-01 and EXT-02 in Chrome and Brave: toolbar, Side Panel and popup fallback.
- Real activeTab grant, revocation and same-document URL visibility.
- Real mouse travel with Parent/Child, lock, Manual, exclusions and Undo.
- Link prevention during selection, and normal navigation after cancel.
- Multiple windows, panel close/reopen and worker restart.
- EXT-12: keyboard, zoom, screen reader, focus restore and contrast.

**Later gates:** Owner acceptance, then separately authorized publication and merge. A runtime change would need re-verification on the new SHA.

## TOOL EXECUTION REPORT

- **Run in scratch:** build, lint, typecheck, unit, security, full Playwright, stepped reproductions, 5 probe groups, the exact D01 mutation and 4 additional mutations.
- **Final state:** scratch source restored, repo clean at `29c6884`, no listener on port 4173.
- **Not performed:** repository or Obsidian writes, installs, push, PR, merge, live scraping or production changes. TKS-IMP-002 was not started.

This review is not Owner acceptance, publication approval or merge authorization.