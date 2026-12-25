---
id: TKS-IMP-001-S13-BROWSER-EVIDENCE
project: DoomParfum-TK_Scraping
type: scope-decision-and-evidence-reconciliation
status: amendment-and-acceptance-pending
classification: PUBLIC_SAFE
updated: 2026-11-28
---

## S15 effective-scope reconciliation
Owner merged PR #3 at `cde0623efd2288d768bd3c2c68841b22a8303705`. Chrome Windows is the sole mandatory target;
Brave/EXT-02 is OUT OF SCOPE, not a new PASS. Prior proposal-era or dual-browser wording below
is historical and imposes no current Brave test obligation. Existing evidence is preserved;
unverified Chrome assertions remain pending, unavailable execution NOT RUN. Use [[P1a_S15_Chrome_Owner_Walkthrough_TH]]
and the effective S15 ledger in [[P1a_S7_Owner_Native_Verification]]. No runtime/build change,
new source approval or full native acceptance follows from the amendment merge.


# Chrome evidence and browser-scope reconciliation — S13

Owner explicitly discontinues Brave support for the current roadmap and selects Google
Chrome on Windows as the sole mandatory native target. Rationale: reduce duplicated browser
implementation/maintenance/testing and prioritize practical scraping; four Chrome picker
workflows succeeded, while Brave later failed to activate reliably despite attempted recovery.
This is an explicit Owner direction to prepare a Class C amendment, **not an effective merged
baseline**. Until that amendment is approved/merged, existing two-browser acceptance remains;
IMP-001 acceptance stays pending. No further Brave investigation or remediation is authorized.

## 1. Evidence provenance and environment

The S13 Owner request relays genuine screenshot observations from the ChatGPT conversation.
Only its pasted text is accessible in the supplied attachment directory. No original image
file is available here; Codex has not independently viewed the images or captured a browser.
No screenshot bytes, hash, capture time, profile identity or filename is invented. Recorded
below as **Owner-supplied screenshot observations relayed through ChatGPT**, distinct from
source inspection, prior automated evidence and local image evidence. Capture dates UNKNOWN.

| Environment assertion | S13 evidence result | Remaining boundary |
|---|---|---|
| Chrome About158.0.8127.89, official64-bit | PASS, Owner-relayed screenshot observation | Use this as current reported About version;158.0.8127.38 remains historical |
| Developer Mode enabled; extension installed/enabled; Fixture Workbench0.1.0 | PASS, Owner-relayed observation | Installed ID, exact loaded folder and complete permissions/build binding still PENDING |
| Service Worker entry visible | PASS, Owner-relayed observation | Does not establish worker restart/recovery |
| Native Side Panel operational | PASS for visible functionality, Owner-relayed observation | Final Chrome fallback applicability/profile binding still PENDING; do not repeat panel opening just for proof |
| Owned fixtures reachable at127.0.0.1:4173 | PASS, Owner-reported environment recovery and completed workflows | No new server probe/start/stop by Codex |
| Dedicated clean test-profile identity | PENDING | Other installed extensions do not prove a clean profile; preserve actual provenance |

Owner encountered node/npm not recognized and where.exe with no matches. Confirmed existing
Program Files node.exe/npm.cmd. A temporary PowerShell PATH update and npm.cmd fixtures:start
resolved access. This is Owner-reported local troubleshooting, not Node reinstallation or a
Codex server action. No permanent environment changes or termination of the working server.

If needed in a future terminal only, the successful Owner command sequence was:

```powershell
$env:Path = "C:\Program Files\nodejs;" + $env:Path
npm.cmd run fixtures:start
```

Do not start another listener while the current server works. Existing server lifecycle is
preserved. No Brave profile inspection, browser interaction or external-site access in S13.

## 2. Four demonstrated Chrome mouse workflows

PASS applies only to the specified assertions. It does not complete an entire logical test
or native matrix row containing other required assertions.

| Fixture | Demonstrated assertions: PASS, Owner-relayed screenshot observations | Still unverified |
|---|---|---|
| /fixtures/catalogue | Count20, High, section > article, green group/item outlines, displayed sidebar suggestions excluded, mouse Lock and Confirm; overlay20 matched items · locked · confirmed · Esc cancels; explicit confirmation/no extraction message | Exact p01–p20/aside exclusion IDs, retained-scope pointer travel and cleanup where required |
| /fixtures/table | Count4, High, tbody > tr, visible Fiction a/b/c/d, header/footer excluded, mouse Lock and Confirm; overlay4 matched items · locked · confirmed · Esc cancels | Exact row-a–row-d identities and separate keyboard path |
| /fixtures/single | Initial0/None/no group, item locked and Manual available with Confirm disabled; then Manual singleton+Confirm gives1/Manual, article > h2, locked/confirmed and explicit message; overlay1 manual item · locked · confirmed · Esc cancels | Exact selected record identity; Count1 does not establish only-record |
| /fixtures/nested | Amber Kite Child3, High, ul > li, Imaginary leaf/wood/cloud, other cards/suggestions excluded from displayed group, mouse Lock and Confirm; overlay3 matched items · locked · confirmed · Esc cancels | Parent20, all physical travel origins, Parent/Child/Parent, explicit retention, Enter lock, outside-scope negative, filtering/Undo and exact child IDs |

All four basic mouse-selection/confirmation workflows are successful. Initial singleton0
was an incomplete interaction before Manual activation, not a runtime defect. Do not redo
these four successes just to recreate screenshots or diagnose the prior incomplete step.

## 3. Singleton relationship — static contract verification only

Inspected actual source, with no code edit or behavioral suite:

- tests/fixtures/site.mjs:15 puts data-record-id=only-record on article, which contains h2
  “One fictional record”. The heading has no data-record-id.
- packages/picker/src/index.ts:63–72 manual(target) selects the exact target as the single
  item and its parent as root; stableRecordId reads the item's own attribute, never its ancestor.
- apps/extension/src/content/index.ts:89 builds the breadcrumb from root/item tags and omits
  null IDs. MANUAL at417–427 uses the locked hover target.
- tests/e2e/extension.spec.mjs:101–111 deliberately clicks the article's padded edge because
  clicking child text intentionally selects that child; the existing test asserts only-record.
  This test was read, not rerun.

Thus reported article > h2 is consistent with a valid heading singleton inside the only-record
article; it is not proof that the article itself was the selected member. Static code predicts
no stable fixture ID for that heading target. Native exact article identity remains PENDING;
this is neither inferred only-record PASS nor evidence of a mandatory runtime defect.
Combine the remaining article-identity check with the unverified keyboard path rather than
repeating the successful heading mouse workflow. No Manual runtime remediation.

## 4. C01–C17 and N01–N20 assertion reconciliation

Historical worksheet remains available. Current N-row Chrome cells are updated only for
specific demonstrated assertions; every old Brave result is preserved byte-for-byte.

| Existing work item | New Chrome evidence | Remaining assertions / native rows |
|---|---|---|
| C01 | PASS About158.0.8127.89/64-bit, Developer Mode, enabled0.1.0/worker entry | Profile/extension ID/folder/permission/build binding; N01 PARTIAL |
| C02 | PASS native Side Panel visible/operational | Chrome fallback applicability and environment binding; N03 PARTIAL |
| C03 | Prior toolbar/Start PASS preserved | Real activeTab negative/revocation/fresh document; N04 PENDING |
| C04 | PASS catalogue20/High/scope/outlines/displayed sidebar exclusion/mouse Lock/Confirm | Exact member IDs, retained-scope travel and cleanup; N05 PARTIAL |
| C05 | PASS table4/High/tbody/header-footer exclusion/mouse Lock/Confirm | IDs and keyboard; N06 PARTIAL |
| C06 | PASS displayed nested Child3 scope/isolation | Parent20 and all physical travel/retention transitions; N07 PARTIAL,N08 PENDING |
| C07 | PASS Child3 mouse Lock/Confirm | Enter, Parent alternatives/lock and outside-retained-scope negative; N09 PARTIAL |
| C08 | PASS singleton heading Manual1/locked/confirmed | Exact article only-record identity and keyboard; N10 PARTIAL |
| C09 | No new filtering evidence | Include/Exclude/Undo and stale history; N11 PENDING |
| C10 | PASS visible outlines in screenshots only | Link interception/restoration, cancel/Escape, geometry/cleanup and focus; N12/13/18 PENDING |
| C11 | No new mutation evidence | Relevant DOM replacement and stale Confirm denial/recovery; N14 PENDING |
| C12 | No new isolation evidence | Multiple tabs/windows; N15 PENDING |
| C13 | No new navigation evidence | Full/reload/same-document transitions; N16 PENDING |
| C14 | PASS worker entry exists only | Panel/worker recovery; N17 PENDING |
| C15 | No new denial evidence | Both local negative controls; N19 PENDING |
| C16 | No new keyboard evidence | Enter, scope keys, focus restoration/traps; N20 PENDING |
| C17 | No new assistive/visual evidence | Screen reader, zoom/width/contrast; N20 PENDING |

N02 retains the prior Owner activation PASS. Neither C/N labels nor four successful workflows
are new verification IDs. Do not infer every Parent/Child transition, exact IDs, keyboard,
revocation, cancellation or accessibility from an overlay count or confirmation message.
D02/D03 remain explicitly Owner-accepted LOW/nonblocking deferrals with unchanged dispositions.

## 5. Historical Brave evidence and proposed disposition

Preserve earlier Brave Side Panel/toolbar/Start,20/High/section > article, overlay/sidebar and
recovery observations. Owner now reports later unreliable activation despite recommended
recovery attempts. Record that recent activation attempt as FAIL (Owner report), with exact
version/profile/message/cause and screenshot artifact NOT PROVIDED. Do not overwrite historical
N02 PASS, fabricate a diagnosis, or mark all Brave cases failed. No further Brave test or triage.

All Brave acceptance obligations are **PROPOSED OUT OF SCOPE — effective only after Class C
Owner approval/merge**, never PASS. Before that event their approved requirement is not waived;
task acceptance remains pending instead of demanding more Brave work. Shared Chromium runtime
is retained. Security/source authorization/isolation/expiry/revocation and full006 requirements
are unchanged. Seven original architecture findings remain independently resolved; mandatory
generic planning findings before this scope change0. LOW-5 remains nonblocking/proposed, with
targeted clause verification/Owner approval pending. Chrome scope delta is not independently
reviewed merely because prior generic architecture/security reviews passed.

## 6. Image artifact transfer — no fabricated local evidence

Proposed public-safe vault location:08_Operations/Evidence/TKS-IMP-001/S13/ (not created here).
Transfer existing genuine images, cropped/redacted to fixture/extension UI, rather than rerun
successful workflows. Exclude unrelated tabs, bookmarks, accounts, identifiers and unrelated
extension details. Actual filenames/capture metadata/hashes remain unavailable until transfer.

| Existing screenshot subject to transfer | Why needed / limit |
|---|---|
| Chrome About158.0.8127.89 and official64-bit | Environment corroboration; remove personal profile data |
| Enabled Fixture Workbench0.1.0/Developer Mode/worker entry | Corroborates only visible assertions; complete permissions/folder may still need separate observation |
| Catalogue confirmed20 | Group/scope/Lock/Confirm/displayed sidebar corroboration, not unseen ID proof |
| Table confirmed4 | Body rows/header-footer exclusion and mouse confirmation |
| Singleton confirmed Manual1/article > h2 | Successful heading workflow; do not relabel as article identity |
| Amber Kite Child3 confirmed | Child labels/scope/isolation and mouse confirmation |

Initial singleton0 image may be retained as historical interaction context, not a failure.
Private originals remain outside public Git unless sanitized/shareable; no sensitive retention
location is configured by this session. Codex created no image files or screenshot hashes.

## 7. Noncyclic publication/acceptance sequence — prepare only

1. Obtain separately authorized Class C identity/branch/PR scope and effective GitHub protections.
   Verify actual main at that future time; S13 performs no remote operations or branch change.
2. Prepare the docs-only scope+generic compatibility unit from main independently of001
   acceptance. Review Chrome applicability, EXT-02 retirement/history, unchanged security,
   counts and LOW-5 affected clauses. Publish only under future authorization; Owner merges.
3. Verify actual Class C merge SHA and effective Chrome scope. Only now formally mark Brave
   OUT OF SCOPE. No conversion to PASS or deletion of historical outcomes.
4. Under separate explicit authorization, reconcile approved main/amendment into feat/tks-imp-001
   through a history-preserving merge. No reset, rebase, squash or history rewrite. Preserve
   all implementation commits/evidence; resolve documentation conflicts to effective scope,
   never restore an old baseline over the amendment. Verify source1496b73/build hashes and
   effective requirements after integration; retain both-parent/integration SHA evidence.
5. Close only remaining mandatory Chrome assertions and evidence under that effective scope.
   Reuse these four mouse successes where code/build/context bindings remain valid. Do not
   repeat source/architecture reviews absent a demonstrated material change. Receipt only
   after every mandatory gate is satisfied.
6. Separately authorized implementation publication/review, Owner acceptance and Owner001 merge.
   No agent merge. No currently authorized push/PR/security-setting action.
7. Only after effective amendment, Chrome acceptance,001 merge, governance/identity gates and
   a separate explicit002 instruction may002 begin. Actual source/pilot grants remain separate.

Dependency direction: Class C effective scope precedes001 acceptance, then001 merge, then002.
There is no001 acceptance/merge prerequisite for the Class C unit. The S12 “prefer amendment
after001 merge” route is superseded for this scope change; the old report/patch remain historical.
