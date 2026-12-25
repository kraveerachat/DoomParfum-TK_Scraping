# TKS-IMP-001: supplemental independent review addendum (read-only)

**Basis:** I reviewed source `cd5ccc5` and checkpoint `692bfda`. I created or changed no files and ran no commands, tests or Git actions. Plan mode asked for a plan file, but your instruction was no plan file, so I didn't write one. This is reviewer evidence, not Owner approval.

## 1. Documents read
- **Root and vault guidance:** root `AGENTS.md`, `Structure DB Obsidian/README.md`, `00_Home/Master_Specification.md`, `06_Engineering/Governance/02_Coding_Agent_Workflow/AGENTS.md`.
- **Session records:** the S1 and S2 reports and their summaries; S3 report lines 44–87, cross-checked.
- **Data and traceability:** `03_Data/Source_Registry.md`, `07_Delivery/Requirement_Traceability_Matrix.md` (the R01/R02/R13/R16 rows).
- **Spec excerpts:** `UX_Interaction_Specification.md:16-45` (picker flow and state table), `Picker_and_Extraction_Algorithms.md:5-15,44-45`, `Security_and_Source_Policy_Spec.md:11-17,37,41`.
- **Source re-read:** `content/index.ts`, `sidepanel/index.ts`, `sidepanel.html`, `background/index.ts`, `guards.ts`, `picker/src/index.ts`, `contracts/src/index.ts`, `manifest.json`, `tests/e2e/*.mjs`, `tests/integration/broker.test.mjs`, `tests/fixtures/site.mjs`.

## 2. Do S1, S2 or the approved plan change the first verdict?
The verdict stands: **not acceptance-ready**. Three things change the framing:
- **S1/S2 evidence is for older code.** It covers `663d5a1` with 21 e2e tests. The final source was changed by `cd5ccc5`, so only S3 (24 e2e, 8 unit/integration, `S3_Report.md:84-86`) applies to the reviewed SHA. S3 itself says the audit was not rerun (`:75`).
- **The plan permits Confirm while still selecting.** The state table says `selecting | confirm group | locked | freeze candidate` (`UX_Interaction_Specification.md:34`). So a locked-only Confirm is not required by the contract. What is required is that the candidate the user reviewed is the one that gets frozen. H1 is re-based on that.
- **Two claims are only narrowly true.** "No page-supplied privileged command channel" (`S1_Report.md:47`) and "synthetic click/Enter do not lock" (`S3_Report.md:52-54`) hold for messages and for locking. They do not cover what the preview shows or what a selecting-state Confirm acts on.

## 3. Withdrawn, downgraded or qualified

| ID | Revised | Reason (exact lines) |
|---|---|---|
| H1 | **MEDIUM, must fix before acceptance** (see §4) | `confirmed` is never used in P1a ("Extraction is not implemented", `content/index.ts:278`). The reply shows the actually-confirmed count and scope (`sidepanel/index.ts:65-66`). Most outcomes fail closed (`content/index.ts:274-276`). It becomes HIGH if P1b consumes `confirmed` before binding is added. |
| M1 | **LOW on its own; folded into H1** | Hover and focus handlers have no trusted-event check (`content/index.ts:154-164`). But `element.focus()` generates trusted focus events, so an `isTrusted` check can't fix focusin. A hostile page already controls its own DOM. The real risk is what a selecting-state Confirm or Manual commits, which is H1. |
| M2 | **LOW (qualified)** | Membership does depend on the hovered item (`picker/src/index.ts:40-41`). But `:51-55` rebuilds a scoped selector from tags common to all items and drops any candidate whose resolved set ≠ items. **Mixed optional-field fixture** (`picker.spec.mjs:29-43`): hovering a full card or the card missing `<p>` gives the same 7-item set (similarity 0.8), and the ad scores 0.4, so it is excluded. Divergence needs ≥2 different optional-child patterns. Example: {div,h2,p}, {div,h2,p,ul,span} and {div,h2}. Each set that results is internally consistent and its count is shown. `intact()` re-anchoring to `items[0]` (`:79-83`) requires exact equality with the stored items, so it can only **fail closed** (false invalidation). It can't accept a different set. This is a recipe-stability risk for P1b, not a P1a defect. |
| M3 | **LOW (availability; API reasoning, NOT RUN)** | The panel targets the active tab of `lastFocusedWindow` (`sidepanel/index.ts:47`). The broker still requires that tab's own lease (`background/index.ts:93-95`), so it can't drive an unauthorized tab. Focusing another window resets the panel view (`sidepanel/index.ts:57-58`) and starves the original tab's heartbeat. That tab then cleans itself up after 4.5 s (`content/index.ts:209-212`). Fails closed. |
| M5 | **LOW (coverage and evidence labelling)** | `panelSender` *is* unit-tested (`broker.test.mjs:4-8`) and wired in (`background/index.ts:69`). `scopeMatches` is unused, but the equivalent check exists inline (`background/index.ts:116`, with tabId fixed by the lease key, plus `content/index.ts:229-236`). The e2e check at `extension.spec.mjs:116` sends from the worker to itself, which is not delivered to its own listener (API reasoning). So it says nothing about the sender gate. The postMessage check on `:114-115` is a valid smoke test only. |
| L (URL mismatch) | **LOW, qualified** | On a lease URL mismatch the broker returns DENIED without revoking (`background/index.ts:94-95`). `tabs.onUpdated` revokes on `status==='loading'` or `change.url` (`:62-63`). The content watchdog checks only that the URL is still allowed, not that it equals the lease URL (`content/index.ts:210`). So a same-document move between two allowed paths depends on `change.url` reaching the extension. In e2e that is guaranteed by the injected `host_permissions` (`extension.spec.mjs:13`). In production it depends on activeTab/permission visibility, which is **unproven**. Worst case is bounded at about 4.5 s by the watchdog, because mismatched requests never reach the content script. |
| Other LOWs | confirmed, LOW | **Over-broad mutation invalidation:** any attribute change anywhere ends the selection (`content/index.ts:201-207`), whereas the spec says to invalidate the relevant subtree only (`Picker_and_Extraction_Algorithms.md:45`). Fails closed. **Open shadow root:** the overlay is reachable from the page (`content/index.ts:147`), so the page can spoof or remove it. The panel stays authoritative. **Manual history:** MANUAL skips `save()` and UNDO can leave `candidateIndex` inconsistent (`content/index.ts:259-271, 297-306`). |
| Notes, not defects | as you instructed | Tiny fonts, panel accessibility (only `#message` is `aria-live`, `sidepanel.html:8`), redo/reset wording, workspace packages without their own tests, audit not rerun, and possibly stale `dist/` or `.runtime` artifacts. Each is an evidence, UX or coverage note. |

## 4. Validated MEDIUM findings

**H1 (now MEDIUM): selecting-state Confirm and Manual commit whatever is hovered at the moment of the click, not what the user reviewed.**
- **Code facts:**
  - Confirm is enabled whenever the state is `selecting` or `locked` and count > 0 (`sidepanel/index.ts:12,15`).
  - The request carries only tabId, documentId and generation (`contracts/src/index.ts:4-8`). Generation changes only on begin/end, not on hover (`content/index.ts:63,143`).
  - CONFIRM and MANUAL act on the live `selected`/`hover` (`content/index.ts:259-262, 273-278`).
  - The panel's view can be up to about 1 s old (`sidepanel/index.ts:90`).
- **New concrete evidence (code and layout reasoning, not executed):**
  - In a native Side Panel the pointer must leave the page across its right edge, and the last pointer position sets `hover`. In the fixture that edge is the body margin (`site.mjs:22`, `body{margin:32px}`), where `elementFromPoint` returns the `html` element.
  - `detect(html)` returns nothing (`picker/src/index.ts:33`), so Confirm ends in an error (`content/index.ts:274-276`).
  - `manual(html)` returns null (`picker/src/index.ts:64`), so Manual silently does nothing.
  - If the pointer instead crosses the sidebar, the 3-item sidebar group becomes the one confirmed.
  - The automated tests can't see this: they hover via a locator and then click the panel with `el.click()` (`extension.spec.mjs:32,150-152`), so the pointer never moves.
- **Why it matters:**
  - The mouse path to the Manual singleton fallback (R02.03, EXT-06) is likely unusable in native use. The keyboard path (Tab on the page, then focus the panel) may work.
  - "Freeze candidate" (`UX_Interaction_Specification.md:34`) and "new matches not silently accepted" (RTM R02.05) are not met for selecting-state Confirm.
- **Remedy direction:** either bind a candidate token or record-ID digest from the displayed view into CONFIRM and MANUAL, or allow Confirm only after a page lock. The current page and panel wording already instructs "Click the page to lock… then Confirm" (`content/index.ts:113`). Also capture the Manual target on lock rather than from live hover.

**M4 (stays MEDIUM, qualified as code reasoning; not executed): clicking a link inside an eligible singleton navigates the page while the picker is active.**
- The click handler returns before `preventDefault` when `!selected` (`content/index.ts:166`). Selection is null when no repeating group exists (`:109-110`).
- This conflicts with "prevents normal link/navigation … while picker active" (`UX_Interaction_Specification.md:21`) and with "No unintended navigation" (RTM R02.04).
- The outcome fails closed: `pagehide` ends the selection (`content/index.ts:200`) and `onUpdated` revokes the lease (`background/index.ts:62-63`).
- Deliberately letting *ineligible* controls click through (`extension.spec.mjs:200-215`) is a separate, reasonable choice.

## 5. Acceptance implications
- 001.09 stays **PARTIAL**, and the task is not acceptance-ready.
- Fix H1 and M4 on the same branch.
- Add e2e cases that move the real mouse to the viewport edge before clicking in the panel, and that click a link inside a singleton during selection.
- Rerun the S3 command set and get an independent re-review of the new SHA.
- LOW items can be fixed now or recorded as tracked P1b prerequisites. The ones to carry forward explicitly are M2 recipe stability, mutation scoping and URL-mismatch revocation.

## 6. Remaining manual gates (all NOT RUN)
- **EXT-01/02 on Chrome 158.0.8127.38 and Brave 158.1.100.59:** Load unpacked, the real activeTab toolbar gesture, Side Panel open and the popup fallback.
- **Native permission behaviour:** revocation, and `onUpdated` behaviour under activeTab without host permissions.
- **Interaction:** multi-window behaviour; mouse-driven Manual and Confirm from `selecting`; clicking a link inside a singleton.
- **EXT-12 display and accessibility:** zoom, screen reader, light/dark and narrow width.
- **Process:** a fresh dependency audit (optional, advisory) and publication identity (AGENT_CREDENTIAL_REQUIRED).
- **Owner review and merge.**