---
id: TKS-IMP-002-S4-REPORT
classification: PUBLIC_SAFE
type: execution-report
date: 2026-12-14
status: targeted-m1-re-review-pending
---
# TKS-IMP-002 S4 — retention after development revocation

2026-12-14 Asia/Bangkok · Codex · Class A · existing local prototype

## TOOL DECISION

Use the existing prototype worktree and branch. Context Mode filtered the actual Claude Code review. GitHub CLI verified the approved merge/read-only repository state. Local Git, pinned Node, TypeScript, ESLint, esbuild and Playwright Chromium used. Local Git and Obsidian writes only. No implementation publication, protected activation, parent or production mutation. The existing exact synthetic development permission covers disposable fixture tests through `2027-01-13T11:00:00Z`.

## S3 independent review provenance

Claude Code `2.1.345` / `claude-opus-5-5`, session `feeae873-b9d1-4414-bfbd-09c52477001f`, final record `f25674ac-9b1c-4113-ad4c-0f3244352418`, line 667, timestamp `2026-12-14T11:42:34.020Z`. It reviewed `dd36e73dda2cc50e8a4e38e46ed6fe1c3f35d996` and verified documentation HEAD `563b6cfddb4a755933f1d0c9a5f7a44829ac2ba7`. Decoded final SHA-256 `193a52a7464ffe7cbc089f9ac9ea0d5f01b1176a968c37ab873103ee876a3987`. Public-safe archive SHA-256 `dd35db2ee094840afe87a1f80b383fc54d1841664633fab7b879cbb60e247e5f`; one private scratch path redacted and trailing whitespace lines normalized as recorded. [[08_Operations/Reports/TKS-IMP-002/2026-12-14_TKS-IMP-002_S3_Claude_Review_PublicSafe.txt]] · [[08_Operations/Evidence/TKS-IMP-002/S4/M1_Retention_Verification.json]]

Overall independent review **FAIL**, one mandatory M1. Reviewer PASS for automatic column detection, extraction correctness, IndexedDB, Data Workspace, CSV/JSON, identity/selection integrity, development authorization and protected-release separation. Development containment PASS except M1. Independently reproduced protected 7/7 and development 10/10 builds, protected picker 127/127, development browser 3/3, unit/integration 31/31, overlapping security 27/27 and additional probes 22/22. Exact gold resolved for catalogue 20, table 4, nested 3 and large 100. Eight real downloads across reviewer reproduction and probes. The reviewer observed a Windows long-path failure in the first scratch setup and reproduced tests successfully from a shorter copy.

The reviewer marked Owner attachment digest and Codex journal line as reported only. Owner-native acceptance, protected AUTH-06, protected grant activation, 002.13 and PG-MANUAL-1 were NOT RUN. Windows Owner execution isolation remains BLOCKED. The reviewer distinguished browser automation from the popup used for testing and from unexecuted browser budget or scope expiry checks. R01/R06/R09 remain PARTIAL and the six 002.08 carry-forwards stay tracked.

### Preserved optional observations

- O1. Protected builds retain an inert development flag branch that could be compiled out.
- O2. Long scratch paths can prevent Chromium IndexedDB setup.
- O3. The default-off message can surface a fetch error.
- O4. Table column labels could derive from headers.
- O5. Candidate field discovery samples the first 20 records.
- O6. Heartbeat rename and revocation can race for about one refresh cycle.
- O7. CSV uses an empty cell for missing and invalid values, while JSON preserves the distinction.
- O8. Mixed number and missing values can sort as strings.
- O9. Implementation and protected picker checks began before the window. The first authorized development effect was after the start.

All nine remain optional and unchanged in S4.

## M1 remediation

At `dd36e73` a dead-run directory with its own marker, future deadline, synthetic profile storage and CSV survived actual scope revocation and explicit cleanup. The regression imported the exact reviewed Git blobs inside a dedicated test root. It failed at the expected missing-directory check. No actual Owner scope revocation was invoked.

Cleanup now checks the earliest of the run deadline, explicit run revocation, explicit scope revocation and scope expiry. It requires the exact rooted UUID directory and a valid marker for this decision. The final recursive removal requires a still-matching path and an absent PID. Live and foreign data remain with their owners. Both revocation paths invoke cleanup, and startup runs cleanup before rejecting revoked or expired admission. The independent reviewer should assess these two changed paths only.

## TOOL EXECUTION REPORT

- Verified active prototype branch/HEAD, PR #7 merged at protected approved main `3ccbbb71fed1e94b7ef5e9d6f5409df821e88d98`, packet digest `3147fb3899fa9f37e9f3c5f63c9e3cb5a0c01cbf44be5f392f48276391e83370`, unchanged fixture/server, Source Registry, protected verifier and historical evidence. 32 IMP-001 source/config and seven build artifacts, 282 tracked IMP-001 paths and 135 migration backup hashes preserved.
- `node --test --test-name-pattern "M1 scope cleanup" tests/integration/development-retention.test.mjs` against the independently reviewed archived runner produced RED, 0/1 with the expected retained-directory assertion. `node --test tests/integration/development-retention.test.mjs` produced GREEN 4/4. Includes direct cleanup, immediate scope revocation, startup denial after cleanup, expiry, and live/unowned/foreign controls.
- `node --test tests/unit/*.test.mjs tests/integration/*.test.mjs` PASS 35/35. ESLint and TypeScript PASS. `node scripts/build.mjs` and `node scripts/build-development.mjs` produced seven protected and ten development hashes identical to S3.
- Existing targeted headed Chromium `--config tests/development/playwright.config.mjs -g "COMP identity"` stopped twice because its focus guard could not verify the disposable window as foreground. No keyboard input or pass inferred. Headless runner-only Chromium check passed with an actual synthetic profile: run-specific revoke led to closure and verified removal. The first exploratory headless assertion expected a session ID from one browser fetch and did not get it. The successful probe verified the pinned local admission record, actual Chromium closure and absence of the disposable directory. S4 headed assertion remains unverified. Independent S3 baseline results are preserved as reviewer evidence.

## Handoff

Targeted M1 re-review candidate `99096bfdb0c5e7669223ae7686ff664f4e42069e`. Review diff `563b6cfddb4a755933f1d0c9a5f7a44829ac2ba7..99096bfdb0c5e7669223ae7686ff664f4e42069e` and reproduce the scoped cleanup tests against the prior and fixed runner. Verify exact eligibility and no removal of active, foreign or unverified directories. Confirm startup and both revocation entry points trigger disposal without granting scope authority. Preserve the original S3 findings and acceptance states. No full architecture or protected release review is needed for this delta. No remote push, PR, merge or final acceptance receipt.
