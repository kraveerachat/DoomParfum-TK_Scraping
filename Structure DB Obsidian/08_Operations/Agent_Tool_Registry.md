# Agent tool registry — TKS governance bootstrap
Status PROPOSED. Actual availability and installation verified per task; no installation claimed.
| Tool | Role | Status at governance S1 |
|---|---|---|
| GitHub connector | remote docs/PR operations | used for TKS planning; dedicated publishing identity and main protection NOT VERIFIED |
| Codex | bounded implementation | owner intends use; local version/setup NOT VERIFIED |
| Claude Code | architecture/security/coding | owner intends use; local version/setup NOT VERIFIED |
| LM Studio | optional local model | design candidate; actual endpoint/model NOT VERIFIED |
| Playwright / MCP | extraction/agent tooling | candidates in PR #1; not installed |
| Other upstream dependencies | master-plan registry | review and pin before setup |
No token values, secret paths or unsupported claims. Record source URL/version/license, scope, installation path safe for publication, smoke, permissions and rollback in usage log when actual setup occurs. Owner approval for credentials/global config/fees. Normal publication uses dedicated restricted agent identity; current connector attribution may be Owner, not proof of dedicated identity. Ruleset enforcement NOT VERIFIED. See Git_PR_Lifecycle.


## 2026-11-25 — TKS-IMP-001 S1
Code 663d5a1fc0b2057a5a77d6a67b71b06b5efa6cd7, branch feat/tks-imp-001; plan/governance merges verified.
001.01–08 source complete; 001.09 partial. Clean ci/lint/type/build, 8 unit/integration and
21 browser tests pass; zero fail/skip. Security subset 4/4, audit zero vulnerabilities.
Node 24.22.3/npm 11.19.1; pinned local TypeScript/esbuild/Zod/ESLint/Playwright. Hooks disabled.
See [[P1a_Dependency_Review]] for exact versions/licenses/install paths/rollback,
[[P1a_Implementation_Notes]] for design decisions and [[P1a_Install_and_Verify]] for native checks.
Used GitHub connector/CLI read-only; Owner identity only, no publication exception.
Main protection absent, listed ruleset disabled; no setting change. LOCAL_ONLY/NOT_PUSHED/PR_NOT_CREATED.
Computer Use inventory only; native install/Side Panel acceptance and independent review pending.
Report [[2026-11-25_TKS-IMP-001_S1_Report]], summary [[2026-11-25_TKS-IMP-001_S1_Summary]];
hashes in [[TKS-IMP-001_Extension_Foundation]]. No final receipt, live source, parent, production or merge.


## 2026-11-25 — TKS-IMP-001 S2 directory correction
Independent TK-Web-Scraping project only; same feat/tks-imp-001/code 663d5a1fc0b2057a5a77d6a67b71b06b5efa6cd7.
S1 records preserved in b648a6523ee39fcec65839e86c2ebaaed72ac98d. 129 migrated files hash-verified, complete Git bundle intact.
Exact misplaced nested checkout removed after ownership inventory; both original DoomParfum
HEAD/status/staging/worktree snapshots unchanged; unrelated untracked paths left untouched.
Backup retained and not yet recommended for deletion while local-only. No source changes.
Existing pinned Chromium copied locally; locked npm ci repeated, hooks remain disabled.
Post-migration ci/lint/typecheck/build pass; 8 unit/integration + 21 browser tests pass,
security subset 4/4, zero fail/skip/flaky; audit zero vulnerabilities; fixture start/stop
and loopback HTTP 200 verified. Native browsers/review still pending. Owner identity only;
main protection absent, ruleset disabled, no settings changed. LOCAL_ONLY/NOT_PUSHED/PR_NOT_CREATED.
See [[2026-11-25_TKS-IMP-001_S2_Report]], [[2026-11-25_TKS-IMP-001_S2_Summary]],
[[TKS-IMP-001_Extension_Foundation]] and [[P1a_Install_and_Verify]]. Report/summary hashes
in canonical task. Production/merge/next-task NO. Final acceptance receipt NOT CREATED.


## 2026-11-25 — TKS-IMP-001 S3 local completion
Continued from b72c30b559fc2c9412a9b0858018eeee3f366211; tested source cd5ccc534172ddd3c4c0cc8d250049004e0e0956. Finished interrupted preparation
records and author self-review. Fixed stale hover boxes, old candidate over page controls,
and untrusted synthetic selection input. 3 focused regressions; actual RED/GREEN retained.
Final offline ci/lint/typecheck/build exit0; unit/integration8, browser24 (79.025s), security
subset4 pass; zero fail/skip/flaky; seven build outputs byte-identical after clean install.
No dependency/permission expansion. Existing fixture verified and stopped for tests; final
loopback fixture restarted/HTTP200 for Owner. Native consent received earlier, but Computer
Use stopped before installation; native Chrome/Brave and independent review NOT RUN.
No GitHub/push/PR/security/merge/production/original-parent/backup operations in local
completion. Prior migration and immutable reports preserved. See [[P1a_S3_Self_Review]],
[[2026-11-25_TKS-IMP-001_S3_Report]], [[2026-11-25_TKS-IMP-001_S3_Summary]], canonical
task hash register and [[P1a_Install_and_Verify]]. Overall acceptance pending; no receipt.

## TKS-IMP-001 S4 verified use (2026-11-25)
Existing Node24.22.3, npm11.19.1, TypeScript5.9.3, esbuild0.28.2, Playwright1.65.1 and pinned
project dependencies used; no version/permission/dependency changes. Existing Chromium1255
registry version159.0.8154.6/runtime directories inspected; this is the automated harness,
not native Chrome/Brave acceptance. Context Mode healthy after explicit PowerShell fallback.
GitHub connector read-only: PR1/2 merged, open-PR search returned none; no identity/security
settings revalidation or mutation. Claude Code2.1.330/Opus5.5 provenance belongs to prior
independent review, not a new S4 invocation. No candidate tool claimed installed.

## TKS-IMP-001 S5 verified tool use (2026-11-25)
Project verification utility scripts/verify-targeted-mutations.mjs: AVAILABLE/VERIFIED, authored
repository test code, not an external/global installation or product feature. Uses pinned existing
TypeScript AST parser, Node FS/process and existing synthetic Chromium in an isolated Temp copy.
Exact twenty original substitutions recovered; final20 detected, zero survivor/invalid; normal
before/after56 browser+13 unit PASS and production fingerprint unchanged. No dependency download,
new browser install or native profile mutation. Same existing dependency versions; fresh audit0.
Second-review model claude-opus-5-5 verified from historical session; its CLI version NOT established
for that session and no new independent review executed in S5. Native/delta review remain pending.

## 2026-11-25 / TKS-IMP-001 S6
scripts/verify-targeted-mutations.mjs --session=s6 AVAILABLE/VERIFIED, bounded repository verification code using existing pinned tools. Default S5 path retained; S6 evidence path separate, exact original20 parsed inertly plus exact pre-fix choose from local Git object. All21 detected; baseline66+13 before/after and actual source fingerprint match. No new tool/browser/dependency/global install. Historical third-review model claude-opus-5-5 verified; no new Claude review executed. Native/independent re-check pending.
No push/PR/update/merge/security/production/original-parent/backup mutation, acceptance receipt or TKS-IMP-002.

## 2026-11-26 / TKS-IMP-001 S8
Computer Use skill and @oai/sky AVAILABLE/VERIFIED for import, returned app/window enumeration and read-only text observation. Actual native extension interaction NOT VERIFIED in S8; no suitable Owner-selected test-profile window yet. No pointer-move API in supported sky surface. Node/Git existing build/evidence hash and loopback HTTP checks VERIFIED. Chrome/Brave binary versions observed; native About versions PENDING. No new install, native profile mutation or alternate-control bypass.
No push/PR/update/merge/security/production/original-parent/backup mutation, receipt or TKS-IMP-002.
