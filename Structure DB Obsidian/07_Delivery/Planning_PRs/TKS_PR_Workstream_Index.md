# TKS PR workstream index — current verified state
Verified 2026-11-25 by GitHub connector and fetched Git history.

| Task | PR | Branch | State / exact evidence | Next |
|---|---|---|---|---|
| TKS-PLAN-001 | [#1](https://github.com/kraveerachat/DoomParfum-TK_Scraping/pull/1) | plan/tks-001-system-blueprint | MERGED ca385cb07d64df2e71303df7a003990d4d7bee0f | Approved baseline for P1a |
| TKS-GOV-001 | [#2](https://github.com/kraveerachat/DoomParfum-TK_Scraping/pull/2) | plan/tks-gov-001-agent-workflow | MERGED ffb9468dad7e383232fa7144e9cbfdbde58835ac | Governs implementation/publication |
| TKS-IMP-001 | NOT CREATED | feat/tks-imp-001 | LOCAL_ONLY; implementation and automated checks complete; Owner browser verification and independent review pending | Dedicated scoped identity or explicit Owner exception before Draft publication |

Do not assume PR #3. No implementation remote branch yet. Current main equals plan merge;
no other open implementation PR at intake. Historical planning reports remain unchanged.
GitHub CLI and connector both use Owner login. Main branch-protection endpoint says
Branch not protected; sole listed Ruleset-X01 is disabled. No settings changed or merge
attempted. See [[TKS-IMP-001_Extension_Foundation]] and session evidence for exact checkpoint.

## S2 directory correction — 2026-11-25
Task continues Class A in the independent TK-Web-Scraping project, same branch and code
checkpoint. S1 records committed locally at b648a6523ee39fcec65839e86c2ebaaed72ac98d.
Post-migration regression: 8 unit/integration + 21 browser tests pass; security subset 4/4.
Fresh GitHub readback: no open PRs; no remote feat/tks-imp-001 branch. Both approved merges
remain ancestors of current origin/main. Connector and CLI still identify Owner; no scoped
agent identity or explicit task-bounded Owner-login exception established. Publication remains
LOCAL_ONLY / NOT_PUSHED / PR_NOT_CREATED / AGENT_CREDENTIAL_REQUIRED. Native browser checks
and independent review pending. No assumption that the eventual PR number will be 3.

## S3 manual verification preparation — 2026-11-25
Fresh readback still has no open implementation PR or remote task branch. Current
connector/CLI uses Owner identity. Branch protection absent. Disabled ruleset targets
default branch with deletion/non-fast-forward rules only and administrator always-bypass;
PR/restricted-update rules are absent. [[P1a_Publishing_Prerequisites]] gives exact Owner
actions; no settings or remote writes performed. [[P1a_Install_and_Verify]] is ready for
native checks against the existing build. Fixture server left running; installation
consent later received, but Computer Use stopped before installation; native extension
tests remain PENDING. No readiness promotion or receipt.

## S3 local-only instruction
Current Owner instruction forbids all push, PR create/update, merge and repository-security
changes. Earlier metadata is historical read-only evidence; no new GitHub operation is
needed for local completion. Author review and regression fixes remain on feat/tks-imp-001.
Future publication requires a separate explicit authorization, governance-compliant identity
and protection verification. Native evidence and independent review still gate acceptance.
