---
id: TKS-IMP-001-PUBLISH
project: DoomParfum-TK_Scraping
type: owner-runbook
status: pending-owner-action
updated: 2026-11-28
---

## S15 current publication gate — supersedes old settings below

PR #3 is MERGED at `cde0623efd2288d768bd3c2c68841b22a8303705`. Main protected true; Ruleset-X01 active, required PR,
deletion/non-fast-forward blocked, no bypass actors; Owner-Only-Merge active restricted updates,
administrator bypass `pull_request`; auto-merge false. Protection is no longer the old disabled
ruleset blocker. Shared Owner login is procedural, not technical identity isolation.
TKS-PLAN-002 exception EXPIRED; IMP-001 publication is explicitly NOT AUTHORIZED in S15.
Native001.09 remains PARTIAL; no receipt/PR created. Future Owner must separately authorize
exact IMP-001 branch/Draft PR with verified dedicated scoped identity or bounded Owner-login
exception. No token/scope/expiry is inferred from prior exception or existing client availability.
Prepare only [[P1a_S15_IMP001_Publication_Handoff]]; no push/PR/remote merge/settings changes.


# TKS-IMP-001 publishing prerequisites

## S12 current read-only verification —2026-11-27
LOCAL_ONLY remains mandatory; no push/PR/update/merge/security-setting authorization. Main
SHAca385cb07d64df2e71303df7a003990d4d7bee0f, public repository; PR1/2 merged, no open result.
Connector identifies Owner kraveerachat; no dedicated scoped agent identity/task exception
is established. Repository role metadata reports admin, but the integration cannot read the
detailed protection endpoint:403 Resource not accessible by integration. Branch metadata
reports protected=false. Ruleset-X01 still disabled, only deletion/non-fast-forward rules,
administrator always-bypass; auto-merge false. Do not infer detailed protection contents
from403 or reuse historical404 as a fresh result. Effective required-PR/Owner-only-main-update
protection is not verified/satisfied. No settings changed.
Owner actions1–3 below remain applicable templates. Future Class C publication is a separately
authorized scope from001 publication. Authenticate/setup securely outside chat, then request
read-only identity/effective-policy verification; do not paste credentials. No action by S12.

## Current local-only instruction
The local-completion request explicitly authorizes local commits and vault records, and
forbids push, PR creation/update, merge and repository security changes for this session.
Those prohibitions apply even if credentials become available. Historical S3 read-only
observations and possible future Owner setup actions below do not grant publication authority.

## Verified S3 state
GitHub connector and GitHub CLI both identify Owner `kraveerachat`. Repository permissions
include admin; availability does not authorize agent use. No dedicated scoped agent identity
or explicit task-bounded Owner-login exception has been established. No implementation PR
or remote feat/tks-imp-001 branch exists. Main remains the approved plan merge.
Classic branch protection endpoint returns 404 "Branch not protected". Repository ruleset
`Ruleset-X01` (ID 28023684) is disabled. Auto-merge is already false.
Readback of that ruleset targets `~DEFAULT_BRANCH`; it contains only deletion and
non-fast-forward protections. Its current always-bypass actor is RepositoryRole 5
(administrator role). It has no pull-request or restricted-update rule. Merely activating
this existing configuration would not satisfy the complete governance policy.
These are read-only observations; S3 has not changed security settings or published Git data.

## Owner action 1 — choose and authorize a publishing identity
Preferred: configure a dedicated GitHub App limited to this repository, or a dedicated
machine user with repository Write. Minimum permissions: Contents read/write, Pull requests
read/write and Metadata read. Do not grant Admin, Secrets, Actions/Workflows, Environments
or account-wide access for this task. Use an expiry and supported secure client credential
storage outside the repository. Complete authentication yourself; never paste a token/key
into chat, source, reports or Git config tracked by the repository.

Then explicitly authorize that identity to push `feat/tks-imp-001` and create/update one
Draft implementation PR targeting main in `kraveerachat/DoomParfum-TK_Scraping`. Authority
does not cover main writes, merge, auto-merge, protection changes or other repositories.
Read back the selected identity/scope before publication. Local commit authorship is not
proof of the authenticated publishing identity.

Alternative permitted by Governance: explicitly authorize the existing Owner-login exception
for this task only. Example wording for the Owner to decide whether to adopt:

> I authorize the current Owner GitHub identity to push feat/tks-imp-001 and create or update
> one Draft PR for TKS-IMP-001 in kraveerachat/DoomParfum-TK_Scraping. This exception expires
> at this task boundary. No direct main writes, merge, auto-merge or repository security changes.

This is a template, not an authorization already given. The S3 request explicitly forbids
push/security changes without separate authorization. Agent will not publish merely because
an available credential can do so.

## Owner action 2 — protect main in the scraper repository only
1. Open this repository's Settings > Rules > Rulesets; inspect Ruleset-X01. Confirm the
   selected repository is DoomParfum-TK_Scraping, not either DoomParfum-By-TK repository.
2. Create or edit an appropriate branch ruleset targeting exactly main (or default branch).
   Set enforcement Active only after reviewing the actual existing conditions/rules.
3. Require a pull request before merging. Do not configure a self-approving agent workflow.
4. Block branch deletion and force pushes. Restrict main updates/merge authority to Owner;
   a dedicated publishing agent may push its task branch but must not be a bypass actor for main.
   Where restricted updates require a bypass entry, scope it to Owner only and review its mode.
5. Keep auto-merge disabled. Do not add nonexistent required CI checks; add checks only once
   their names and successful execution are verified in the repository.
6. Save as Owner, then request read-only verification of active target, effective rules,
   bypass actors and authenticated publishing identity. If a GitHub plan/role prevents a rule,
   report that limitation for Owner decision; do not silently weaken the governance gate.

The agent will not change these settings under the current S3 instruction. Current ruleset
details are inspected read-only; do not blindly activate rules that do not protect main.

## Owner action 3 — verification, review and later publication
Complete native Brave/Chrome checklist in [[P1a_Install_and_Verify]] and retain actual
outcomes. Arrange independent review against the exact implementation checkpoint plus
current documentation. Publication may be a Draft with truthful pending native/review
status once separately authorized and protection prerequisites are verified. Never claim
Ready to merge or create final acceptance receipt before required evidence exists.
Owner alone decides readiness and merge. No TKS-IMP-002 until predecessor acceptance/merge.
