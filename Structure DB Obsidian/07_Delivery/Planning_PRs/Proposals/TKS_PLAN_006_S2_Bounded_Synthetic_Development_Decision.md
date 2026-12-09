# TKS-PLAN-006 S2 — bounded synthetic development decision

2026-12-09 · PUBLIC_SAFE · PROPOSED · targeted independent re-review pending

This package supersedes the S1 candidate for future review and approval. S1 independent review returned FAIL for M1–M3, with PASS for development containment, protected release preservation and acceptance gates. The prior Owner packet was structurally complete. Source-rights approval remains pending. No change to the protected ECDSA verifier or signed Source Registry binding.

| ID | Correction |
|---|---|
| M1 | The IMP-002 out-of-scope clause requires protected Fixture Grant v2 for fixture effects in `PROTECTED_RELEASE`. The current explicitly Owner-authorized PLAN-006 development scope covers only the local 002.01–002.12 path. 002.13 and external-origin restrictions remain. |
| M2 | The PLAN-005 UX workflow accepts the exact applicable profile authority, retains live identity and operation predicates, explicit lock, separate Confirm Selection and later extraction approval, automatic columns and advanced controls. |
| M3 | Unit/integration tests without browser-source access may use repository-authored in-memory synthetic inputs without fixture-origin authority and run isolated test effects within active development bounds. Browser access requires actual fixture-origin authority. Fixture/server/path changes require the reviewed scope revision and explicit Owner approval. In-memory evidence stays modality-scoped. |

The Owner approval flow remains one exact development scope authorization after review and amendment merge, with a maximum 30-day window and 24-hour test-data retention. Ordinary development rebuilds stay inside the approved scope without per-build signing. Protected release uses its independently reviewed exact build, rights, signature and execution boundary. Development evidence stays separate from protected evidence.

| Binding | Value |
|---|---|
| Approved base | `f3315fdf1847b2d752b266bb1f45817facb02207` |
| S1 reviewed normative SHA and supporting HEAD | `26b3e596560f47b4ff97479b3836d3f40ce9941a`, `67bd6557a1837e7e573bab520491eeec617b655e` |
| Revised normative SHA | `8f9a09c87da5abce603123d9cb89276fa4d1f6f0` |
| Full patch SHA-256 | `f97ab1c9f11bfbe10ff38c36ff5ea27dc587fd405d17941fdd63adf32c8310fd` |
| M1–M3 delta patch SHA-256 | `12d5da2abf4c84b6dbf3d4cdaf3a2a193a79a324624fd029cb9902adf5d2decb` |
| Exact revised Owner packet SHA-256 | `3147fb3899fa9f37e9f3c5f63c9e3cb5a0c01cbf44be5f392f48276391e83370` |

Raw LF Git blobs:

| Normative path | Approved base SHA-256 | Revised SHA-256 |
|---|---|---|
| `01_Product/Functional_Requirements_Detail.md` | `2f2b4aa00674d3e87b7fcf3acdac64fe4bd8f0f852aac085d3cf9dbd05f9c15b` | `db4fb8626f4554fc35f26241c21fd8b66f8bb88b227de40fe6b7877bb8a626e0` |
| `05_UX/UX_Interaction_Specification.md` | `3f7d4fe0a745c2db97cbcca2c6c64135c1da05f22de8e81fab339b6158d0a3b5` | `1bd1c41a48f42f90dbe16646821dfb25c5fe95f62618f98a7bdb7b88857d8ee6` |
| `06_Engineering/Architecture_Implementation_Spec.md` | `d6189cb7f7bdce873d93ef571a2b17c24e530007933b98f7260aec1752d9dc4f` | `ee6c342eb80a70f21a4b9520ad7632e5f00ce0d499f93ecfcb86a655b6928956` |
| `06_Engineering/Security_and_Source_Policy_Spec.md` | `22d8a797c5f0be667d164730f045e22f21e990742e041268851eb3a160688671` | `9ba9326fbdf8ce58ed21966404005b9ba3c98ff27cd13748bfcafa6d09005b2a` |
| `07_Delivery/Implementation_Master_Task_Map.md` | `35cc3e7c5bd6630bf26605a81f22943650f166c631cd0112a9bbbc51912d030e` | `b5e36cae47662c7f873e71ec42254f45662cc3001e0f37bd409f8bba9e0ad3d7` |
| `07_Delivery/Requirement_Traceability_Matrix.md` | `266f11a48175f3193ddaae7ccd7c0b23a5ed8710b7f35102040687b228b58a7f` | `349c8b5a03a1b5d30c23ca295a274f2c4e3237acf008ef798f71cb3f8483cf5f` |
| `07_Delivery/Verification_and_Acceptance_Matrix.md` | `c8a867a9ebd7908139b893d1650568e320dba26681a28e162a6eb38a7e85d963` | `3c1e393786275cae7896ae675eee5b7aa3767eedce8a7ca0769d136c4761b6f2` |

Full and delta patches are in `.runtime/tks-plan-006-s2-preparation/Normative.patch` and `.runtime/tks-plan-006-s2-preparation/M1-M3.patch`. The full patch uses approved main as base. The delta uses the S1 reviewed supporting HEAD and contains the same normative differences as a delta from the S1 normative SHA. The unchanged inherited inventory and all seven reviewed-before/revised comparisons are recorded in [[08_Operations/Evidence/TKS-PLAN-006/S2/Normative_Manifest.json]]. Counts are 10 major tasks, 75 requirements, 91 subtasks, 210 cases. The 28 COMP/AUTH/UX entries stay NOT RUN.

[[TKS_PLAN_006_S2_Synthetic_Development_Authorization]] · [[TKS_PLAN_006_S2_Independent_Delta_ReReview]] · [[08_Operations/Reports/TKS-PLAN-006/2026-12-09_TKS-PLAN-006_S1_Independent_Review_PublicSafe.txt]]
