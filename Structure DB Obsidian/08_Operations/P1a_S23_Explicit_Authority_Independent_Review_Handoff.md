---
id: TKS-IMP-001-S23-INDEPENDENT-REVIEW
type: scoped-independent-review-handoff
status: ready-for-source-review
classification: PUBLIC_SAFE
date: 2026-12-04
---
# Explicit lock authority — targeted runtime review
Review target `2ca0d8b31fa02504675d10afebd96658cf71773f` on feat/tks-imp-001. Compare integration `1937ae67099325b5b8db15dcb6c012bb84113f65` to target; exactly2 executable/test paths below. Prior runtime `b4f3e5d9c057dcfd0436db22537a91ba8d8446c7` remains in history. Reviewer Class D/read-only; no edits, install, commit, publication, native-profile action or grants. Do not repeat the passed architecture/planning review.

Effective authority: Owner-merged PR5/main `57c0c304ac85fb9b891024d4c00e286b9ebfef26`. Actual final planning re-review source `532c178db04a843b98a594d147fa8db64b4f2946`, Claude message `1dc32064-e608-40fe-85b7-e51e4b45218a`, UTC2026-12-03T14:30:26.624Z, original text SHA256 `365b1fdb6279cb5ca166f02d15467612497a8c98d672bbe8924cdcfc3b5cc42d`.
[[TKS_PLAN_004_S2_ReReview_Provenance]] preserves actual provenance/PASS mandatory0 at DESIGN level. New runtime is not independently approved.

| Path | Before SHA-256 | After SHA-256 |
|---|---|---|
| apps/extension/src/content/index.ts | 076a2d38e6cac9c667a3730601fee19541872348ca1fb4053e19cdc6595ff450 | f7ea8098fb1fa9ce05a59872759eda87098ca687e7be30d496f98e83021b9b9f |
| tests/e2e/extension.spec.mjs | af2f049d3065c7e5e8c07995ed46041f6ac7969894c6bfd801369ecc6272e508 | af191a439fb8841d3d0c29e4547c1d8fc92a6c4f66f837de2c10235cb21907f0 |

## Inspect the actual source and assertions
1. F1/F2: content binding/validDocument lines50/56, lockFromEnter237, generic boundaries346. Hover and cached coordinates are preview only. No frame allow-list or child DOM reads; no parent-event assumption for Enter. Open/closed shadow, real synthetic OOPIF target, loaded object/embed, rapid/rested/stepped, return/fresh click and zero-parent-event valid keyboard cases.
2. Pointer authority: selectClick385, pointerdown415, pointerup/cleanup. Exact trusted primary mouse/pen/touch press+release+activation; target,pointer ID/type/button,tab/document/generation,URL,scope,exclusions and unused proof match. Activation revalidates connectivity/authorization. Exact release/click packet timeStamp is additional transaction correlation, not a timeout or sole authority. Reject incomplete/mismatched/stale/consumed/masked activation. Review browser compatibility/fail-closed behavior directly.
3. A1/keyboard: focusin365, lockFromEnter237, keydown. Genuine Tab default navigation/current focus/event target independently authorize keyboard path; script/redirected/prevented-Tab focus, Enter alone and generated trusted click cannot mint proof. Window-capture recorder proves actual native-generated click before picker capture, including positive intercepted Enter. Minor movement and press-only revoke focus authority; fresh Tab restores. Direct Enter plus browser click yields one lock; separate Confirm still mandatory.
4. Pen compatibility: Chrome emits mouse-pointer boundaries during a held pen press. Only matching pending pointer ID/type cancels that press at a boundary. Other actual presses/moves still invalidate. Dedicated test asserts real compatibility event between pen down/up, plus deliberate pre-fix RED.
5. Security/lifecycle preservation: message/Confirm566 source+stale checks; pending frames/abort/navigation, denied source, Cancel/Escape, detached target, exact identities/exclusion/Undo, tab/window isolation. No background/manifest/permissions/CSP/source-policy edits. Check all30 unchanged executable/config paths.
6. Test migrations: approved pointer-hover Enter positives became negative then fresh click, or verified Tab positive; exact scope/filter assertions retained. Unsafe script-focus positive intentionally rejected. No historical evidence overwritten. One consumed-proof assertion now settles legitimate Reselect preview before identity comparison; retained negative lock/Confirm assertions must remain meaningful.

## Actual execution evidence and limits
Final123 browser PASS,0 fail/skip/flaky/global errors;13 unit/integration PASS; overlapping9 security PASS; lint/type/build exit0. All38 added S23 cases pass; existing85 case identities retained with approved semantic migrations.
RED10 on preserved b4:2pass/8fail (F1shadow4,F2OOPIF2,A1script/redirected2). Stepped OOPIF already safe in old build, not mislabeled RED. Pen pre-fix candidate RED1/1; matched final positives mouse/pen/touch pass. All intermediate failures recorded in report.
Tests are automated headless Chromium159.0.8154.6, Playwright1.65.1/Node24.22.3. Harness uses explicit synthetic lease/host permissions instead of real activeTab and panel; native isolation/permission/recovery not proven anew. Pen/touch use trusted CDP emulation, not physical devices. Synthetic OOPIF host fulfilled locally with no external egress; test-only parent response CSP change enables frame harness, production CSP unchanged. Actual iframe target and loaded frames asserted.

| Build file | Before SHA-256 | After SHA-256 |
|---|---|---|
| background.js | f9f55a360e9081adc31c74b89df4ea177b338e380eae0ffb93dc940d380efd7a | f9f55a360e9081adc31c74b89df4ea177b338e380eae0ffb93dc940d380efd7a |
| content.js | 621fd812e760c09c62b678c7bc7077588412b42bfd5a340ca2578f9912f6bc7d | 206f36629d00485937296ae4a44080f53424b66838bfbad0b15cf36ffbc533dd |
| manifest.json | fa4855d86943d615d4dc576d0ac088f3f66af570b932614834f5d1c71732e18a | fa4855d86943d615d4dc576d0ac088f3f66af570b932614834f5d1c71732e18a |
| sidepanel.css | e4aeb6cf868ce8f415bd3118d94987ace95d316369f467c91dd463a8ae97ac27 | e4aeb6cf868ce8f415bd3118d94987ace95d316369f467c91dd463a8ae97ac27 |
| sidepanel.html | e369bcd754ba12cf52dc92b00695287d4b0121a5fc2139ccf30825b152a8c246 | e369bcd754ba12cf52dc92b00695287d4b0121a5fc2139ccf30825b152a8c246 |
| sidepanel.js | 2f282830c87f1ed664e7571356be17f2d4819268b438344b9dbf8696f4f8cfe7 | 2f282830c87f1ed664e7571356be17f2d4819268b438344b9dbf8696f4f8cfe7 |
| THIRD_PARTY_NOTICES.txt | 3f1189b28e3866e0d979968d466b78f813f76827cfdca1fbb124cc0a5c8841f8 | 3f1189b28e3866e0d979968d466b78f813f76827cfdca1fbb124cc0a5c8841f8 |

Seven-file scratch reproduction uses raw LF source and scratch-local four workspace package junctions. All32 source/config bytes exact; physically copied pinned dependencies, no install/hooks/global changes. Evidence [[08_Operations/Evidence/TKS-IMP-001/S23/Verification_and_Preservation.json]] has per-case results, before/after inventories, RED/GREEN summaries and raw report/log digests.

## Required verdict and boundary
Report concrete findings with severity/path/line/requirement/test, reproduction, minimal correction/regression. Decide F1/F2/A1 and pointer/keyboard/mixed-input/lifecycle compliance from source and tests; do not rely solely on author report. Return PASS/FAIL and mandatory count for exact SHA. Planning PASS does not pre-decide runtime review.
R01/R06/R09 native PARTIAL and R04 post-fix NOT RUN remain acceptance gates; no source PASS substitutes for them. Six carries/full EXT-12 PARTIAL and D02/D03/LOW Undo retained. Physical native devices NOT RUN. [[P1a_S23_Minimal_Native_Acceptance_Proposal]] is proposal only, gated on independent runtime PASS. No receipt or IMP-002 authorization.
