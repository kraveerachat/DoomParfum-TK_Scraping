# TKS-IMP-002 S7 — execution report

Classification: PUBLIC_SAFE
Date 2026-12-26, Asia/Bangkok. Agent: Claude Code. Class A continuation of TKS-IMP-002 under merged TKS-PLAN-007, local only.

## TOOL DECISION

Task: build subtasks 002.14, 002.15 and 002.16, the first extension build the Owner can use on a site they have approved. Tools: Git, GitHub CLI for reads, Node 24, the pinned toolchain, Playwright Chromium, installed Google Chrome over the DevTools Protocol, and a separate read-only review agent. Local Git and vault writes. Production NO, parent repository writes NO, installs NONE.

## Scope and initial state

- The Owner merged PR 9 on GitHub as `7de680b2f499e2f49b4dbcdd252f5ef423f8de6b`. The merge, its parents and the Owner as merger were verified. TKS-PLAN-007 is in force.
- Main was merged into `feat/tks-imp-002` as `0a1fb2abe5066588d6ab7d529addd82b578d2819` without rewriting history.
- No push, no PR and no external site. Agents tested only on repository-authored fictional pages.

## Work performed

1. **002.14, Owner-approved sites.** A third build, `OWNER_SITE`, made with `npm run build:site`. The Owner approves one host at a time by typing its name, with the terms address, reading date, reason, permissions and an expiry of at most 90 days. Every read, save and export checks the live approval again. Fragrantica hosts cannot be approved.
2. **002.15, counts.** The workspace shows how many different values each column has and how many records hold each one.
3. **002.16, DoomParfum CSV.** The Owner chooses which column is the brand, the perfume name and the link. Rows that lack a value are reported, never filled in. TKS writes a file only.
4. **Reading rules.** Columns are found automatically. When the values of a column may belong to different things, its name ends with "(check)", it starts unticked, and every file keeps the mark.
5. Owner guide in Thai: [[TKS_IMP_002_S7_Owner_Install_and_Check]].

The protected and synthetic builds keep their own authority. The shared picker gained one optional message that only the site build uses.

## Findings and fixes

Six independent review rounds were needed. Each failed round is recorded as it was.

| Round | Commit | Result | Main findings |
|---|---|---|---|
| 1 | `30fc6e8` | FAIL, 6 mandatory | positions trusted, glued text, save could differ from preview, hidden text read, brand link used as key, missing storage tests |
| 2 | `57f9ece` | FAIL, 3 mandatory | specification tables read by position, struck price glued, off-page text read on scrolling pages |
| 3 | `183776e` | FAIL, 4 mandatory | raised cents multiplied the price, stacked cell lines unmarked, schema.org names mixed up, brands lost as labels |
| 4 | `4d1a5b1` | FAIL, 2 mandatory | layout class names taken for meaning, label-like values dropped |
| 5 | `2d61a5c` | FAIL, 1 mandatory | price joined with a review count |
| 6 | `a8ec0e2` | PASS, 0 mandatory | none |

Some findings came from the author's own earlier fixes, in rounds 3, 4 and 5. Each fix started with a failing test.

## Tests and evidence

| Check | Result on `a8ec0e2` |
|---|---|
| Lint, typecheck, three builds | exit 0 |
| Unit and integration | 92/92 |
| Site browser suite | 44/44 |
| Protected browser suite | 127/127 |
| Development browser suite | 3/3 |
| Breaking one reading rule at a time | 49/49 caught. 43 ran just before the last small simplification and 6 after it; four needed an extra test or a simplification first |
| Installed Chrome 159.0.8154.113 | all flows observed, no failure |

| ID | Evidence | Status |
|---|---|---|
| SITE-01 to SITE-07 | unit, broker and browser tests; SITE-01 also in installed Chrome | VERIFIED on fixtures |
| SITE-08 | gold dataset with Thai, missing, duplicate and formula-like values | VERIFIED on fixtures |
| SITE-09 | gold DoomParfum file, including separate exports | VERIFIED on fixtures |
| 002.13 holdout | 44 page layouts written by the reviewer, not by the author | Independent part done |
| 002.13 live page | the Owner collects one page on an approved site | **NOT VERIFIED** |

### 002.08 carry-forwards, final site build

| Item | Observed | Status |
|---|---|---|
| R03 nested Enter | Enter on a link inside a card locked the group and did not navigate | Closed under PLAN-007 |
| R10 keyboard only | Every control reached by Tab with a visible ring | Closed under PLAN-007 |
| R12 zoom | 80, 100 and 125 percent without panel overflow; page selection correct at 80 and 125 | Closed under PLAN-007 |
| R13 width | Measured through zoom. Dragging the panel edge was not tested | Closed under PLAN-007 |
| R14 contrast | Lowest text ratio 5.14 light and 4.83 dark; focus ring 3.61 and 4.14 | Closed under PLAN-007 |
| R11 screen reader | Only the accessibility tree was read | Moved to IMP-010, open, not a PASS |

Input was injected, not made by a human hand. Evidence: [[08_Operations/Evidence/TKS-IMP-002/S7/Verification.json]].

NOT RUN: any real website; the Owner live page; screen reader; right-to-left pages; closed shadow roots; `npm audit`.

## Independent review

Range `0a1fb2a..a8ec0e2`: **PASS, zero mandatory findings.** The reviewer is a separate read-only agent of the same model family, not a human or third party. It rebuilt the site build with identical hashes, repeated the fast checks and the site browser suite, swept storage faults and revocations over every approval read, and scored its own holdout layouts. No value was in a wrong column without a mark. Its scoring still lists two cells where an old and a new price stand together, readable, with the old price also in its own column; the reviewer does not count them as a defect. The reviewer did not rerun the protected, development or installed-Chrome checks.

Known limitations and open optional observations:

- MEDIUM: cents in a plain part, such as 29 and 99, are saved as two unmarked columns without the currency.
- LOW: the preview of 1,000 rich records took 3.4 s against a limit of 4.5 s. A slower computer would get a "took too long" message, not wrong data. Not tested.
- LOW: a few rare size names, such as size-xxl, still count as meaning.
- LOW: touching words or prices may join in a combined text while their own columns are right and marked.
- LOW: a raised two-digit footnote after a price reads like cents, and a footnote after a letter joins the word.
- LOW: a currency can be lost in rare spacings, such as 1 299 followed by the euro sign.
- A name column that mixes plain numbers and words, such as 212 and Kite, is marked although it is right.
- Pages wrapped in one form cannot be selected. Autoplay sliders and fade-in content can end a selection. Tables with merged rows give two sets of columns.
- One unnamed line that is always present but holds different kinds of words cannot be recognized as mixed.
- Tests do not separately protect three small conditions: the exact length of cents, the limit of four price parts, and an icon class in second place.

## Source rights, security, privacy

No real site was opened, inspected or collected. No real customer or perfume data was used. Fragrantica stays blocked without written permission. The extension sends no request, has no host permission and is not allowed in incognito windows. Disposable profiles were removed.

## TOOL EXECUTION REPORT

Branch `feat/tks-imp-002`, reviewed `a8ec0e220179fa9944359698ed7b28a5ba1054fa`. The commit holding this record is reported separately. No push, PR, installation or global change.

## Final state

Session result PASS for 002.14, 002.15 and 002.16 on fixtures. Task state IN PROGRESS. No receipt. Remaining before IMP-002 acceptance:

- Owner authorization for one push and one Draft PR.
- One page the Owner collects on an approved site. Without it, live compatibility stays NOT VERIFIED and the Owner may still merge on that stated basis.
- Owner merge.

Before 009.01, add the `brand_source` and `row_status` columns to the handoff specification table.
