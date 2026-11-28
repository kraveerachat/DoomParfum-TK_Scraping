---
id: TKS-IMP-001-S16-R2-EVIDENCE
project: DoomParfum-TK_Scraping
type: native-evidence-register
status: reconciled-acceptance-pending
classification: PUBLIC_SAFE
updated: 2026-11-28
---
# S16_r2 — native evidence register
2026-11-28 Asia/Bangkok / Codex / Class A / LOCAL_ONLY. Current register supersedes the
initial S16 availability checkpoint for current evidence only. Old committed reports and
Owner observations remain immutable. Chrome Windows is mandatory; Brave/EXT-02 OUT OF SCOPE.

## Provenance and count definitions
13 genuine native JPEG files, total **1,877,126 bytes**; all inspected as local images
during reconciliation, signatures/byte counts/SHA-256 checked. No capture regenerated, cropped,
edited or fabricated. Native fixture and extension UI only; bookmark bar hidden before retained
captures; no email/profile popup/private filesystem path in these images. Green pointer halo is
present in native tool captures, not a fabricated extension overlay.

[Native_Assertions.jsonl](Native_Assertions.jsonl) is a byte-exact copy of the incremental structured
execution journal: 10893 bytes, SHA-256 `87bda08213f5e3baab3a88572486e966a2b53a6809afbc1d34f26070b9d82746`.
42 records =33 PASS assertions +4 EVIDENCE entries +3 NOT RUN entries +1 OBSERVATION +1 EXCLUDED.
These are journal entries, not42 or33 distinct acceptance cases. Four metadata attestations below
are separate provenance records; they are not silently added to the journal or its PASS count.
Journal timestamps are original UTC; filenames/report date use Asia/Bangkok. Hashes prove byte
identity, not independent reviewer custody or completeness. A screenshot of a final count does
not by itself prove the keyboard path, exact ID list, prior action or isolation sequence.
Those assertions rely on actual earlier tool observations and contemporaneous journal entries.

## Native metadata and Owner authorization
| Record | Evidence type | Exact supported observation / limit |
|---|---|---|
| META-01 | VERIFIED — Owner attestation plus earlier native window observation | Owner explicitly confirmed kra is a separate dedicated test profile and authorized fixture-only input. It is signed in; do not relabel it unsigned-in or newly created. No personal account identifier retained. |
| META-02 | VERIFIED — earlier native About observation, confirmed in continuation request | Chrome158.0.8127.89 official64-bit. Not newly rechecked during reconciliation. |
| META-03 | VERIFIED — earlier native extension Details observation, confirmed in continuation request | Enabled Tk-Web-Scraper0.1.0; ID cccbognjfglpdeedbdnnhbnhmokomfai; loaded apps/extension/dist in the independent scraper repository. No retained metadata screenshot file. Errors-badge outcome was not separately recorded. |
| META-04 | VERIFIED — earlier rendered loaded extension manifest, confirmed in continuation request | MV3; activeTab, scripting, sidePanel, storage; no host_permissions. Disk hashes separately verified; disk metadata is not substituted for native installation evidence. |

## Retained image inventory
| Native JPEG | Bytes | SHA-256 |
|---|---|---|
| [cancel_cleanup_no_overlay.jpg](cancel_cleanup_no_overlay.jpg) | 175017 | e41db2df884a7dc743eaab8cdd1fe77e2620f7da35056d4c5a94e522ebd9c320 |
| [cancel_focus_restored_start.jpg](cancel_focus_restored_start.jpg) | 176324 | 3ea731a943f59376b89c2419d3c7291967ecb54fa593b6ed584f8c4180fcc6b8 |
| [catalogue_locked20.jpg](catalogue_locked20.jpg) | 143355 | 33c944d48482c4c4b12448e688b58dd04dd78692c82f1eebc510c308de33904e |
| [catalogue_scrolled_resized_confirmed.jpg](catalogue_scrolled_resized_confirmed.jpg) | 212023 | d9aa8fd527e93e2b75501c37d834d56e9cd5e43b79f2b1340865c6da837153b4 |
| [mutation_stale_confirm_rejected.jpg](mutation_stale_confirm_rejected.jpg) | 169182 | 7418d61a477568e5b6b7db24cd1f89f84a8a3e1d067abb96c0c501cf94bd1966 |
| [nested_exclude_note_a_two.jpg](nested_exclude_note_a_two.jpg) | 142698 | 95764442de6ba8bc0abd097776bbade7830079b22c1d1573a284b8e0d76b3190 |
| [nested_parent20_confirmed.jpg](nested_parent20_confirmed.jpg) | 146796 | 78d803fb99c9e23e14a39412821b4048b0d7b9a67aab229b45e8a774f0e36ecb |
| [panel_closed_settled_cleanup.jpg](panel_closed_settled_cleanup.jpg) | 108495 | 554c5fae91796839a9915237e636afa1f7961f919809b18ea6d8ae59b3f80bad |
| [singleton_article_keyboard_confirmed.jpg](singleton_article_keyboard_confirmed.jpg) | 106478 | b9639994b20677149876bf13ab88326d323fd74f858a0031d48b18d81fd6d557 |
| [source_denied_local_path.jpg](source_denied_local_path.jpg) | 91188 | 21e76f18a7235a378140698a5a47cc46777589d0a2c3803c622f79dfeb9cd6f9 |
| [table_keyboard_confirmed.jpg](table_keyboard_confirmed.jpg) | 117057 | 56fd6137f3ad376da48463a4fb40ae5118a9d4bfa5aff352739a0c8309540021 |
| [unactivated_tab_start_denied.jpg](unactivated_tab_start_denied.jpg) | 172517 | 2bc2eac57186a3b60e00205d5e6c3d32d61bb6f3a20111abca3d491e6250c9d2 |
| [windowB_table4_isolated.jpg](windowB_table4_isolated.jpg) | 115996 | cedabcec3ef5d0ece215c82aa18e942141023f5d73a211aec468c1aa2f323e87 |

The table/singleton/Parent images show confirmed state, counts and breadcrumbs; input paths
and IDs are supported by journal observations. The exclude image shows note-a(excluded),2,
ul > li. WindowB image alone shows4; the A20/B4 switching and independent confirmation claims
also require journal entries N15-multiwindow-distinct/N15-window-local-confirm. No original
historical Owner screenshots were recovered or manufactured.

## Complete original assertion ledger
| Original UTC | Assertion | Result | Actual recorded observation |
|---|---|---|---|
| 2026-11-28T09:40:24.412Z | TOOL-CAPTURE | EXCLUDED | Screenshot did not depict target Chrome although accessibility tree did. No screenshot-based input used; capture not saved. |
| 2026-11-28T09:40:54.749Z | N02-toolbar-before-Start | PASS | Direct toolbar click changed source-authority error to Idle with Fixture authorized, before Start. Native Side Panel remains open. |
| 2026-11-28T09:42:08.723Z | N05-exact-IDs | PASS | Native Stable record ID dropdown contains exactly p01 through p20, no aside IDs; locked20/High/section > article. |
| 2026-11-28T09:42:29.904Z | N16-full-navigation | PASS | Catalogue locked20 then address-bar navigation to table settled to count0/No group, disabled Confirm, fresh-toolbar authorization required; old catalogue IDs removed. |
| 2026-11-28T09:44:46.254Z | N06-exact-IDs-keyboard-lock | PASS | F6 then9 Tabs visibly focused Fiction a body row; Enter locked4/High/tbody > tr. Native dropdown exactly row-a,row-b,row-c,row-d, no header/footer. |
| 2026-11-28T09:45:47.074Z | N06-keyboard-confirm | PASS | Native Enter-locked table selection confirmed4/High/tbody > tr; message Selection confirmed for this document; Confirm disabled afterwards. |
| 2026-11-28T09:46:17.384Z | N06-native-screenshot | EVIDENCE | Unmodified native JPEG table_keyboard_confirmed.jpg; SHA256 56fd6137f3ad376da48463a4fb40ae5118a9d4bfa5aff352739a0c8309540021 |
| 2026-11-28T09:48:13.742Z | N10-article-identity-keyboard | PASS | F6+9 Tabs visibly focused outer article; no repeating group0/None; Enter locked; Manual singleton yielded1/Manual/section > article and native Stable record ID only-record. |
| 2026-11-28T09:48:24.318Z | N10-keyboard-confirm | PASS | Outer article only-record Manual1/section > article successfully Confirmed; Confirm disabled; no mouse heading substitute. |
| 2026-11-28T09:48:32.107Z | N10-native-screenshot | EVIDENCE | singleton_article_keyboard_confirmed.jpg SHA256 b9639994b20677149876bf13ab88326d323fd74f858a0031d48b18d81fd6d557 |
| 2026-11-28T09:50:03.180Z | N07-parent-child-transitions | PASS | From Amber Kite LI context: explicit Child3/ul > li, Parent20/section > article, Child3, Parent20; locked scope count changes only via deliberate controls. |
| 2026-11-28T09:50:12.132Z | N09-parent-lock-confirm | PASS | Native Parent20 High section > article confirmed; screenshot SHA256 78d803fb99c9e23e14a39412821b4048b0d7b9a67aab229b45e8a774f0e36ecb |
| 2026-11-28T09:50:52.860Z | N08-stepped-pointer-travel | NOT RUN | Documented sky API has no pointer-move method. Click/drag/teleport is not the required natural intermediate pointer travel; Owner must perform the3 approach paths and retained travel. |
| 2026-11-28T09:51:52.956Z | N09-nested-Enter-and-outside-pointer | NOT RUN | Table/article Enter paths passed. Nested Enter/outside-retained-UL pointer assertions require moving pointer without clicking; sky exposes no move API. Do not substitute a click that locks first. |
| 2026-11-28T09:52:20.030Z | N07-exact-child-IDs | PASS | Amber Kite Child3 native dropdown contains exactly note-a,note-b,note-c under ul > li. |
| 2026-11-28T09:52:50.494Z | N11-exclude | PASS | note-a marked excluded; count2/ul > li, retained wood/cloud outlines; screenshot SHA256 95764442de6ba8bc0abd097776bbade7830079b22c1d1573a284b8e0d76b3190 |
| 2026-11-28T09:53:29.405Z | N11-include-undo-same-scope | PASS | Exact note-a Exclude3->2, Include2->3, Undo3->2 with excluded label, second Undo2->3 with inclusion restored; same ul > li scope and confirmation requires review. |
| 2026-11-28T09:53:29.406Z | N09-notice-after-scope-change | OBSERVATION | Earlier Parent20 Confirm then Child3 re-enabled Confirm and changed count/scope, but prior Selection confirmed message remained. No inherited Confirm disable/approval observed; record wording anomaly for scoped UX disposition, no source change. |
| 2026-11-28T09:54:07.289Z | N11-explicit-target-reset-history | PASS | After Amber Kite note-a exclusion2, Reselect cleared scope/history. Quiet Orbit LI then Child showed3, no inherited exclusion; Undo returned new target Parent20, not Amber2. Natural hover-refresh variant remains NOT RUN. |
| 2026-11-28T09:55:09.649Z | N12-normal-link | PASS | Native normal click on Amber Kite href /fixtures/single while selecting locked20; remained /fixtures/catalogue with one tab, no navigation. |
| 2026-11-28T09:55:31.853Z | N12-middle-link | PASS | Documented native middle-click on Amber Kite during fresh selection remained catalogue with exactly one tab, locked20; no new tab. |
| 2026-11-28T09:55:31.854Z | N12-Ctrl-click | NOT RUN | sky.click has no modifier parameter and no documented key-hold API; Ctrl+Enter would be a different assertion. Owner must perform genuine Ctrl+click. |
| 2026-11-28T09:55:54.627Z | N05-native-screenshot | EVIDENCE | catalogue_locked20.jpg SHA256 33c944d48482c4c4b12448e688b58dd04dd78692c82f1eebc510c308de33904e |
| 2026-11-28T09:56:06.163Z | N18-scroll-geometry | PASS | Native page wheel scroll520 moved cards and aligned outlines together; no stale boxes at old positions; locked20/section > article retained while pointer was in outside right margin. |
| 2026-11-28T09:56:36.823Z | N18-resize-geometry | PASS | Chrome resized from1039px-wide to2048px-wide; cards reflowed2 to4 columns, outlines stayed aligned,20/section > article retained and confirmation succeeded; screenshot SHA256 d9aa8fd527e93e2b75501c37d834d56e9cd5e43b79f2b1340865c6da837153b4 |
| 2026-11-28T09:57:06.818Z | N13-cancel-cleanup | PASS | Cancel returned Idle/count0/No group, disabled Confirm and removed every visible outline/HUD; notice normal page controls restored; screenshot SHA256 e41db2df884a7dc743eaab8cdd1fe77e2620f7da35056d4c5a94e522ebd9c320 |
| 2026-11-28T09:57:30.160Z | N20-focus-restoration | PASS | After panel Cancel, Tab visibly focused Reproducible include/exclude; Shift+Tab visibly returned to Start Selection. Orange focus ring shown, no trap; screenshot SHA256 3ea731a943f59376b89c2419d3c7291967ecb54fa593b6ed584f8c4180fcc6b8 |
| 2026-11-28T09:57:51.163Z | N13-Escape-cleanup | PASS | Keyboard Return started selection from focused Start; page link click locked20; genuine Escape returned Idle0/No group/disabled controls and removed outlines/HUD. |
| 2026-11-28T09:58:08.164Z | N13-restored-navigation | PASS | After Escape, normal click on the same Amber Kite link navigated from catalogue to /fixtures/single; no picker interception remained. |
| 2026-11-28T09:58:57.341Z | N14-stale-confirm | PASS | Locked20 without Confirm, then Replace first card. Native message DOM changed. Selection invalidated; reselect explicitly; count0, Confirm/Reselect disabled, outlines removed. No stale success; screenshot SHA256 7418d61a477568e5b6b7db24cd1f89f84a8a3e1d067abb96c0c501cf94bd1966 |
| 2026-11-28T09:59:25.542Z | N14-explicit-recovery | PASS | After DOM invalidation, explicit Start then new Amber Kite node locked20/High/section > article again; no automatic stale recovery. |
| 2026-11-28T10:00:09.689Z | N04-unactivated-tab | PASS | New catalogue tab without toolbar grant: Start remained error/count0/No group, Confirm disabled, no overlay; notice Unsupported page. Open an owned HTTP fixture and Tab access unavailable. No authority borrowed from locked mutation tab. Screenshot SHA256 2bc2eac57186a3b60e00205d5e6c3d32d61bb6f3a20111abca3d491e6250c9d2 |
| 2026-11-28T10:01:28.475Z | N04-revocation-reentry-recovery | PASS | Real toolbar-granted catalogue locked20; navigate about:blank -> error0/disabled Confirm; return catalogue and Start without toolbar denied0; fresh toolbar restored Idle authorized and Start Selecting. No injected lease or persistent host grant. |
| 2026-11-28T10:02:12.010Z | N15-tab-switch-reset | PASS | Switch catalogue locked20 to original mutation tab: error0/disabled Confirm/no overlays. Return catalogue: still error0/no revived lock/disabled Confirm. Each tab requires its own fresh toolbar; no cross-tab control. |
| 2026-11-28T10:23:09.469Z | N15-windowB-setup | EVIDENCE | Created test window B has table locked4/High/tbody > tr. Window A isolation comparison follows. |
| 2026-11-28T10:23:42.357Z | N15-multiwindow-distinct | PASS | A catalogue20/section > article and B table4/tbody > tr remain distinct across window activation; no catalogue20 copied into B. Screenshot windowB_table4_isolated.jpg SHA256 cedabcec3ef5d0ece215c82aa18e942141023f5d73a211aec468c1aa2f323e87 |
| 2026-11-28T10:23:52.771Z | N15-window-local-confirm | PASS | B confirmed table4; returning A retains unconfirmed catalogue20 with Confirm enabled and its own review message. |
| 2026-11-28T10:23:59.464Z | N16-reload | PASS | Native Ctrl+R on locked catalogue20 cleared outlines, count0/None/no group, disabled Confirm/Reselect, required new toolbar authorization. |
| 2026-11-28T10:24:21.341Z | N19-denied-local-path | PASS | /not-authorized after explicit toolbar and Start remains Source denied,0,None,Confirm disabled,no overlays. source_denied_local_path.jpg SHA256 21e76f18a7235a378140698a5a47cc46777589d0a2c3803c622f79dfeb9cd6f9 |
| 2026-11-28T10:24:42.084Z | N19-restricted-aboutblank | PASS | about:blank explicit toolbar then Start: Unsupported page,0/None,Confirm disabled,no selection. No permission prompt bypassed. |
| 2026-11-28T10:25:26.622Z | N17-panel-close-cleanup | PASS | Panel X initially left transient outlines; separate settled read removed HUD/outlines. panel_closed_settled_cleanup.jpg SHA256 554c5fae91796839a9915237e636afa1f7961f919809b18ea6d8ae59b3f80bad |
| 2026-11-28T10:25:32.494Z | N17-panel-reopen | PASS | Toolbar reopened native Side Panel Idle0/None/no group, Confirm disabled, no stale lock/approval. |

## Execution stop and excluded evidence
At the read-only worker inspector step the tool ended Computer Use with:
> Computer Use has been stopped for this turn because it could not determine the current browser URL on Windows with enough confidence to enforce policy. Stop your work and send a final message noting why Computer Use ended.

No targeted worker Stop or restart was observed. The inspector document's accessibility tree
was truncated; target worker absence from that tree is not proof that the worker was absent.
No further Computer Use calls or browser input occurred during this reconciliation. Do not
retry or bypass the stop via another automation route, CDP, injected events or process control.
The one EXCLUDED capture did not depict the target Chrome although accessibility text did;
it was not saved or used for screenshot-based input. A later screenshot result was accidentally
forwarded as serialized data, then corrected; no new test claim follows from that serialization.

## Reviewed production build — unchanged
Runtime reference `1496b73cf063806c4d728bac1fa696f9feb46c53`; build path apps/extension/dist. All seven existing bytes match
the retained reviewed build manifest and original S16 preservation snapshot. No rebuild/install.
| Build file | Bytes | SHA-256 |
|---|---|---|
| THIRD_PARTY_NOTICES.txt | 1072 | 3f1189b28e3866e0d979968d466b78f813f76827cfdca1fbb124cc0a5c8841f8 |
| background.js | 766877 | f9f55a360e9081adc31c74b89df4ea177b338e380eae0ffb93dc940d380efd7a |
| content.js | 822859 | 0a0413fc5ca781c806512183dfd38ab73dac0b4bd835f1d50c25eccccb89b77c |
| manifest.json | 558 | fa4855d86943d615d4dc576d0ac088f3f66af570b932614834f5d1c71732e18a |
| sidepanel.css | 3576 | e4aeb6cf868ce8f415bd3118d94987ace95d316369f467c91dd463a8ae97ac27 |
| sidepanel.html | 2823 | e369bcd754ba12cf52dc92b00695287d4b0121a5fc2139ccf30825b152a8c246 |
| sidepanel.js | 762130 | 2f282830c87f1ed664e7571356be17f2d4819268b438344b9dbf8696f4f8cfe7 |

## Open observations and limits
- Parent20 Confirm followed by explicit Child3 changed count/scope and re-enabled Confirm,
  while the earlier confirmed notice remained. OBSERVATION, not a fabricated whole-test PASS
  or demonstrated approval reuse. No source change; Owner disposition/scoped UX follow-up needed.
- An unactivated approved catalogue tab said Unsupported page and Tab access unavailable;
  the grant boundary failed closed, but the explanation is imprecise. Keep authorization-state
  UX follow-up within its separately authorized scope; do not claim a native wording fix.
- Panel X initially retained outlines transiently; a separate settled read showed HUD/outlines
  gone. Only settled cleanup PASS is claimed, not instantaneous cleanup or an exact latency.
- Natural intermediate pointer travel, genuine Ctrl+click, nested Enter negatives, same-document
  invalidation, worker restart and complete assistive/zoom/contrast checks remain unresolved.
- A test window may remain open and the test profile bookmark bar may remain hidden after the
  enforced stop. Owner may close only the created fixture window or restore the bar manually;
  no current browser state was re-inspected or modified during reconciliation.

Current applicability/status: [[P1a_S7_Owner_Native_Verification]]. Remaining-only Thai actions:
[[P1a_S16_Remaining_Owner_Walkthrough_TH]]. No final receipt or source grant.
