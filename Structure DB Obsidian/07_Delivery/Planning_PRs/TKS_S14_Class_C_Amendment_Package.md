---
id: TKS-S14-CLASS-C-PACKAGE
project: DoomParfum-TK_Scraping
type: corrected-amendment-package
status: author-corrected-independent-recheck-and-owner-approval-pending
classification: PUBLIC_SAFE
updated: 2026-11-28
---
# Corrected Class C successor — F1/F2/F3 only

**PROPOSED — TARGETED INDEPENDENT RE-CHECK AND OWNER APPROVAL/MERGE PENDING.** No runtime,
approved baseline, source/pilot grant or implementation authorization. This supersedes the
S13 proposal artifact for future Class C preparation; preserve the previous patch/report.

## Exact base, source and artifact chain

- Verified main:ca385cb07d64df2e71303df7a003990d4d7bee0f; tree:9737f3a99db57ca7aefced7099a758af684f30f5.
- Fresh S14 read-only GitHub main/PR metadata and local objects agree. No remote mutation.
- Previous S13 patch SHA-256:58fc9e6502cc1423d5374d584f66a0df72a1492e8e58f1f6a5e74fc2d13a2bab.
- Corrected artifact:TKS_S14_Class_C_Chrome_Only_Corrected.patch in this folder.
- Corrected patch SHA-256:d6c192a0849923592046321d3889966cf99db35b723129dfcf4d698a6d17d42a.
- Source input:[[TKS_S14_Targeted_Correction_Source]], SHA-256:b01af8a1c5ae949ff3c7b10e90755b05399771a0b6090edffca1c660ddedce5b.
- Six exact source replacements across four files, then full diff regeneration. Other21
  proposed files byte-identical to S13. No isolated patch edit or hidden supporting-file import.

| Exact normative target | Base Git blob (new=proposed file) | Corrected after-content SHA-256 |
|---|---|---|
| README.md | e92a3daeac450d6c683e12cbf270d90053dfa97c | 565ea18b88115c3dffd320d5304f701c2620c8600a77133756acf893c4c8395b |
| Structure DB Obsidian/00_Home/Master_Specification.md | 86e7e73011da4b904a5f8b81704f404dfe8acb03 | c937f831c34d77c1b234839b3a54d5c598f3f523051d26d88acff0d9b669652d |
| Structure DB Obsidian/01_Product/Functional_Requirements_Detail.md | 710e5a9e49b2a9cedadb4e93e589e388c42bbe72 | 932ae59672f82a4cac2941cccf8db79b1cb4fccb3b6c9eae7cf5dfa734e6d240 |
| Structure DB Obsidian/01_Product/Requirements_Register.md | 3abfee45ae9298bd411327dfa54fa73ce8b0583d | 923f002e5305d6b2a5785c772881486a3e12f1283a5cde2987de93bf36335935 |
| Structure DB Obsidian/03_Data/Recipe_Schema_Specification.md | 56119d912dc224d0e8f3b96068b2e4e9f7546a9a | 816bf6a2d8460548ec98c378a38d59a092785cbae07f4826cc5ce8933c922ef9 |
| Structure DB Obsidian/03_Data/Source_Registry.md | cd81addb22c61fac404569c661ac034cea57316c | 90e5030728aac3f552cd37db25a86929d842487d8eaa898d1f51756622d7e474 |
| Structure DB Obsidian/05_UX/UX_Interaction_Specification.md | 3bab33f46342ed44848e645ed9c41c0556e4bd22 | 53a6ab5e497c06578b59946e82b2e18752889bc764e4d95c3cab02f2cf93a864 |
| Structure DB Obsidian/06_Engineering/Architecture_Decisions_and_Open_Items.md | 796f4a262e740e43510cdf74499a69950c0b0f80 | 36b1d92742fbb2ab082f14da254931f72b17f008f672549b84fe1276f887ce65 |
| Structure DB Obsidian/06_Engineering/Architecture_Implementation_Spec.md | f28af3c1819a1a355e9e706860f5a96368408631 | d6189cb7f7bdce873d93ef571a2b17c24e530007933b98f7260aec1752d9dc4f |
| Structure DB Obsidian/06_Engineering/Daemon_Storage_and_Job_Spec.md | 40fbc7b742be6439377ff2860b23a88ef1ef5d4a | 2b2e5e44be0ed46360a5127ef61f5224fcfafc8136e3436b0af79ef88cfa83e9 |
| Structure DB Obsidian/06_Engineering/Local_AI_Provider_Spec.md | 121ebe87c199c84c681ee6532fce90c9c724ebed | 89419b3e595071092bf11e4d4891c0b466ea309a03064b98be0e87c2248080e4 |
| Structure DB Obsidian/06_Engineering/MCP_and_Agent_Integration_Spec.md | 8d3f75b1c8e6ba0d03c3bd10c6160ae10bde3ea4 | 1f0da760f022b0ded6906754e709143bbfcc8f79df8cb8dc08351aacad0457fb |
| Structure DB Obsidian/06_Engineering/Picker_and_Extraction_Algorithms.md | 55a479567875cfe8a1871743f2cd3be4e258906b | 864600b08128de97f73e5b9302cbabdeb0e7b00d51c1263430d455ea57849323 |
| Structure DB Obsidian/06_Engineering/Security_and_Source_Policy_Spec.md | 28690e70fa2798c287040ddf848f658a9ccfc4a4 | 22d8a797c5f0be667d164730f045e22f21e990742e041268851eb3a160688671 |
| Structure DB Obsidian/06_Engineering/Skill_Packaging_and_Usage_Modes.md | f75a34eaef0d0d2382c3ca810f82c11e382e6cfb | 2df13c3ebe318cee6f3b6c8084519a8edaa187dd39cb73f83f574e7ccdd6c6b6 |
| Structure DB Obsidian/06_Engineering/System_Architecture.md | fcbdbbab5a82264b0c003f5df7a6a6fc32116ed6 | 5d20d57372811dc90d18e4894a9ea1458638d06c4d1657cd8166b2b0452f65e2 |
| Structure DB Obsidian/06_Engineering/Threat_Model_and_Test_Plan.md | 3dfc58fcd1618e951ee9a62e58aa66e89cd3d6f4 | f6a685a06bc502b80a19dabb51a647011d59037953237254cc9b1d8cb9c51896 |
| Structure DB Obsidian/07_Delivery/Implementation_Master_Task_Map.md | 4138e36095db0621e1247fd1f8aa2e57dcd0a529 | d05319aefb821161810febc1332433107a2e0628010818ad8cdacff9981ab3f2 |
| Structure DB Obsidian/07_Delivery/Owner_and_Agent_Review_Checklist.md | 1a79094c2bf841e0642a53077248b7877d5209ca | c0c3c3d444b9e788e8af3801f3ccb958ee94f94300baaefb369d294f7aa36c43 |
| Structure DB Obsidian/07_Delivery/Requirement_Traceability_Matrix.md | a0a48f034d9d0f61c27a498c5bad089babf8de6a | b1e30e6542e94112e4ac049dd38d6273f4203d46dd01e175a9bb35e0d5ff1aa2 |
| Structure DB Obsidian/07_Delivery/Roadmap_and_Backlog.md | 1239ad9af7bac8ec9aba463414860f8ae24d5d2c | be0abb9690961717c5e1656ccf37aee5bbedeac4a15e73914bf7079452c77bba |
| Structure DB Obsidian/07_Delivery/Verification_and_Acceptance_Matrix.md | ccff52beabebd1044138bb9ac9d55b6a30a80001 | 813f35b5f7d82d4ead12b27df58d4f6e9b7eadcbd0ade60213799e3584ad595e |
| Structure DB Obsidian/08_Operations/Release_and_Operations_Plan.md | 549850efc6f7c57043f6ff7fe9aa0863cad7ed32 | a4dd0509329e67c59fdbdbefc729815fb612fa749b70b053888f966242d2241e |
| Structure DB Obsidian/09_References/Browser_Support_Policy.md | new proposed file | 298b7cdc626bf94c7235e4745df699bc739d42fa4b014d4e008b7bbf7097e1f2 |
| Structure DB Obsidian/09_References/Dependency_and_Platform_Plan.md | b3af08ae68c9a45078f9135711b7d3dac1a8fc96 | c844b449b397069f75e43d2d09aeedb75eafa6aba90c6f8442e960060ebc61e0 |

## Standalone usability, counts and scope

[[TKS_S14_Standalone_Reference_Validation]] checks fresh main plus only this25-document unit:
62 Markdown files,156 resolved local references,4 anchors,0 unresolved. No branch-only proposal
dependency. [[TKS_S14_Proposed_Normative_Change_Inventory]] enumerates all targets/traceability.
External URLs classified, not fetched. All mandatory policy definitions retained.

Counts unchanged:17 groups/10 major tasks,75 detailed requirements,91 subtasks,210 registry
IDs;00213/00311. All28 new COMP/AUTH/UX cases NOT RUN; retained Brave-only EXT-02 proposed OOS,
not a pass/deletion/reassigned test. All applicable source/security requirements preserved.
Chrome Windows sole target only after effective Class C Owner merge. Shared runtime and
historical Brave evidence remain. No Brave investigation or behavioral/review rerun here.

## Future authorized route

This is a local review artifact on feat/tks-imp-001, not a new branch/PR or approval. Future
Class C preparation must freshly reverify applicable main, use a separate reviewable docs-only
unit with required bookkeeping, validate the exact regenerated SHA and obtain focused review/
Owner approval/merge. It has no001 acceptance/merge prerequisite. Under separate authorization
then integrate approved main/amendment into001 without history rewrite, preserve code/evidence,
verify runtime/build and close remaining mandatory Chrome acceptance before Owner001 merge.
Only then may a separately instructed002 begin; actual grant/rights/PG/full006/007 gates remain.
Publishing identity/effective main protection and explicit scoped authorization are separate;
current push/PR/merge prohibited. No final receipt or source/pilot approval from author checks.
