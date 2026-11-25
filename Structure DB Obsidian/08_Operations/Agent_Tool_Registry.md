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
