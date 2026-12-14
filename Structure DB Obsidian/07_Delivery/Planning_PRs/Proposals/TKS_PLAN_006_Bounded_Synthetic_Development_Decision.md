# TKS-PLAN-006 — bounded synthetic development decision

2026-12-09 · PUBLIC_SAFE · PROPOSED · independent amendment review pending

Approve a one-time, fixture-only development scope for agent-led P1b builds and actual extraction, storage and export tests. S2's independently reviewed signature verifier requires a protected exact build. Re-signing each disposable development build would require Owner custody and execution for every iteration. This proposal separates the source of development authority and its evidence from protected release without altering the verifier, candidate, Source Registry or release gates.

- **Development** uses a distinct build, clean browser profile and disposable local data. The Owner approves one exact scope with a maximum 30-day window. Within that scope, ordinary in-bounds rebuilds may run the test workflow without per-build signatures.
- **Protected release** retains exact independent review, build/configuration/rights binding, Owner signature and verified execution isolation. The local administrator environment leaves that gate BLOCKED.
- **Order** independent PLAN-006 review → conditional planning publication → Owner merge → separate exact Owner development authorization → history-preserving local integration and 002.09 implementation → 002.10 and the remainder of the consolidated fixture workflow. Source approval, acceptance, publication and production remain separate.

Base `f3315fdf1847b2d752b266bb1f45817facb02207`, normative commit `26b3e596560f47b4ff97479b3836d3f40ce9941a`. Exact binary/full-index patch SHA-256 `08852f5e033a01f9676ad731b6e6caad6316f7db822df852da482c4b1321af08`, 38096 bytes, generated using Git with `core.autocrlf=false`, `core.quotepath=false`, and `diff --binary --full-index --no-ext-diff --no-color <base> <normative-commit> -- <six paths>`. The local patch is in `.runtime/tks-plan-006-preparation/Normative.patch`. The hash covers the raw patch bytes. Exact before/after are SHA-256 of raw LF Git blobs.

| Normative target | Before | After |
|---|---|---|
| `01_Product/Functional_Requirements_Detail.md` | `2f2b4aa00674d3e87b7fcf3acdac64fe4bd8f0f852aac085d3cf9dbd05f9c15b` | `db4fb8626f4554fc35f26241c21fd8b66f8bb88b227de40fe6b7877bb8a626e0` |
| `06_Engineering/Architecture_Implementation_Spec.md` | `d6189cb7f7bdce873d93ef571a2b17c24e530007933b98f7260aec1752d9dc4f` | `ee6c342eb80a70f21a4b9520ad7632e5f00ce0d499f93ecfcb86a655b6928956` |
| `06_Engineering/Security_and_Source_Policy_Spec.md` | `22d8a797c5f0be667d164730f045e22f21e990742e041268851eb3a160688671` | `5e31a6266e526268bbe10d59be39272710d020342a47512f144921de4c5a4fa1` |
| `07_Delivery/Implementation_Master_Task_Map.md` | `35cc3e7c5bd6630bf26605a81f22943650f166c631cd0112a9bbbc51912d030e` | `63cb8e72450f5fcab4eabea59d000309fcfb1cd1a008e5e1f59ed0cb4e64fe62` |
| `07_Delivery/Requirement_Traceability_Matrix.md` | `266f11a48175f3193ddaae7ccd7c0b23a5ed8710b7f35102040687b228b58a7f` | `349c8b5a03a1b5d30c23ca295a274f2c4e3237acf008ef798f71cb3f8483cf5f` |
| `07_Delivery/Verification_and_Acceptance_Matrix.md` | `c8a867a9ebd7908139b893d1650568e320dba26681a28e162a6eb38a7e85d963` | `3c1e393786275cae7896ae675eee5b7aa3767eedce8a7ca0769d136c4761b6f2` |

75 requirements, 91 subtasks, 210 cases, ten major tasks, 002 has 13 and 003 has 11. All 28 COMP/AUTH/UX cases retain NOT RUN. IMP-001 acceptance/merge, R01/R06/R09 PARTIAL, six 002.08 carries, explicit lock and separate Confirm, identity/filter/staleness/lifecycle and PG-MANUAL-1 remain. This delta adds no task or test ID.

Decision pending. [[TKS_PLAN_006_Synthetic_Development_Authorization]] exact SHA-256 `6efaf5b45585815ecefebbfb94b8a8caec4a50ba689243af493fe1d4f51b02b4`. [[TKS_PLAN_006_Independent_Delta_Review]] · [[08_Operations/Evidence/TKS-PLAN-006/S1/Amendment_Verification.json]]
