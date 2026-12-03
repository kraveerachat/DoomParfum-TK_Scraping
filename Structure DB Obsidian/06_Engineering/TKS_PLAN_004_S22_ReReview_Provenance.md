---
id: TKS-PLAN-004-S22-REVIEW-PROVENANCE
project: DoomParfum-TK_Scraping
type: independent-review-provenance
status: recovered-fail-two-mandatory
classification: PUBLIC_SAFE
updated: 2026-12-01
---
# Actual S22 independent re-review provenance
Recovered read-only from the existing task-specific Claude journal; no new review performed.
Reviewer Claude Code, stored model `claude-opus-5-5`; CLI version NOT AVAILABLE.
Session `9e90788c-05b4-4b92-8f3f-5fa5c8183dfa`, assistant UUID `35365de8-87a0-4783-a2b1-32b71c022b17`;
parent `0c14129e-75fb-45dc-8fd6-31b287062035`, journal line 392, UTC `2026-12-01T13:57:48.965Z`.
Reviewed runtime `b4f3e5d9c057dcfd0436db22537a91ba8d8446c7`, implementation checkpoint `096d35a4629a58e0c0a5334162bdd58ad2ac4ec6`.
Observed journal SHA-256 `edf8c0d4ae8eeb331a48e369d66e77987f4fa1045e8273a21f90b65dd9142664`. Journal is unchanged and
not published; no private source path or journal mirror. PRIVATE_RETENTION_NOT_CONFIGURED.

Exact original decoded UTF-8 review: 8069 bytes,
SHA-256 `21b364f162fe40be13fa303d53836626b7da8087e00d88bb5ccc5eaf8c9465c7`. Public original has zero redactions, no added
newline; file hash identical. [[08_Operations/Reports/TKS-PLAN-004/2026-12-01_TKS-PLAN-004_Claude_S22_ReReview_Original.txt]].
Metadata/hash recovery proves content binding, not independent custody/identity isolation.

## Actual verdict, never rewritten as PASS
F1 REMEDIATION REVIEW: FAIL; MANDATORY FINDINGS: 2. F1 MEDIUM: `pointerBoundary` at
content/index.ts325–349 sees a shadow host DIV, so `.closest('iframe,object,embed')` misses
open/closed shadow frames. Cached inside LI remains authority. F2 MEDIUM: synthetic
cross-origin OOPIF may send no observable parent boundary event, leaving stale inside authority.
Original S20 race/plain frames fixed; S21 remediation preserved; no unrelated lifecycle
regression found. Native post-fix verification was NOT READY; no acceptance authorized.

Independent reviewer reported browser85/85 exit0, unit/integration13/13, security subset9/9,
lint/typecheck0 and all seven build hashes reproduced. Retained full.log also has85 passed
and full exit0. Machine manifest binds that log, structured probe traces and tool-use/result
hashes; no private command paths/raw journal are copied. Unit/security claims are reviewer
attestation unless linked to a recovered original tool result; not a new Codex test run.

F1 open/closed shadow rapid/rested failed4/4; F2 rapid/rested/stepped failed under synthetic
headless fulfilled-response conditions, no external network. Reviewer removed parent CSP
only in scratch response for that probe; production fixture CSP/runtime unchanged. Headed
Chrome/OOPIF NOT RUN. Loaded embed/object independently passed, distinguished from Codex's
earlier unloaded-object/EMBED-not-run coverage. Other untested/nested-shadow/fencedframe
boundaries stay NOT RUN. Preserve optional/setup failures as setup, not product assertions.

No re-execution of completed architecture/source reviews. This evidence motivates the new
Class C interaction proposal, whose independent review remains PENDING.
[[Explicit_Selection_Lock_Authority_Decision_Package]], [[TKS_PLAN_004_Targeted_Review_Handoff]].
