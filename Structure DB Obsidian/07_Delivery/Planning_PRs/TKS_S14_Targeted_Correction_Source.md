---
id: TKS-S14-TARGETED-CORRECTION-SOURCE
project: DoomParfum-TK_Scraping
type: amendment-correction-source
status: proposed-independent-recheck-and-owner-approval-pending
classification: PUBLIC_SAFE
updated: 2026-11-28
---
# Exact source corrections — F1, F2, F3 only

This is the reviewable source input for S14 regeneration, not an edit to approved files.
Start with mainca385cb07d64df2e71303df7a003990d4d7bee0f plus the exact S13 patch whose SHA-256 is
58fc9e6502cc1423d5374d584f66a0df72a1492e8e58f1f6a5e74fc2d13a2bab. Apply the six exact source-text
replacements below to the temporary proposed documents, then regenerate the patch. Each old
text must occur exactly once in its named document. No manual patch-only correction.

All paths are repository-relative inside the temporary proposed result. Four proposed files
change; the other21 proposed targets remain byte-identical. Counts/IDs/dependencies/security
definitions remain unchanged. Links use included normative sections, not branch-only proposals.
The JSON block is data consumed by the documentation generator; it is not executable code.

```json
[
  {
    "finding": "F1",
    "path": "Structure DB Obsidian/07_Delivery/Implementation_Master_Task_Map.md",
    "old": "Seven-state readiness UX including Brave pre-authorization Error presentation; capability-specific disabled actions",
    "new": "Seven-state readiness UX, including shared pre-authorization denial presentation, validated in Google Chrome on Windows; capability-specific disabled actions"
  },
  {
    "finding": "F2",
    "path": "Structure DB Obsidian/06_Engineering/Architecture_Implementation_Spec.md",
    "old": "[[TKS_S11_Fixture_Grant_v2_Capability_Matrix]]",
    "new": "[[Source_Registry#Protected Fixture Grant v2 — reviewed future manual capabilities]]"
  },
  {
    "finding": "F2",
    "path": "Structure DB Obsidian/06_Engineering/Architecture_Implementation_Spec.md",
    "old": "[[TKS_S11_Proposed_Normative_Change_Inventory]]",
    "new": "[[Security_and_Source_Policy_Spec#Control3a — scoped manual pilot exception]]"
  },
  {
    "finding": "F2",
    "path": "Structure DB Obsidian/06_Engineering/Architecture_Implementation_Spec.md",
    "old": "[[TKS_S11_Scoped_Manual_Pilot_Security_Gate]]",
    "new": "[[Security_and_Source_Policy_Spec#2. Mandatory entry packet — all ten conditions required]]"
  },
  {
    "finding": "F2",
    "path": "Structure DB Obsidian/06_Engineering/Security_and_Source_Policy_Spec.md",
    "old": "[[TKS_S10_Generic_DOM_Identity_and_Source_Authorization]]",
    "new": "[[Architecture_Implementation_Spec#6.1 Carried source-administration ban — MEDIUM-2]]"
  },
  {
    "finding": "F3",
    "path": "Structure DB Obsidian/08_Operations/Release_and_Operations_Plan.md",
    "old": "Actual install/upgrade/uninstall smoke for Google Chrome on Windows Windows.",
    "new": "Actual install/upgrade/uninstall smoke for Google Chrome on Windows."
  }
]
```

F1 preserves002.12, its dependency and R01.05/UX-02 mappings, all seven states and denied-action
behavior. Brave observations remain historical only. F2 changes references, never deletes the
Fixture v2, identity/SelectionRef, PG/G01–G10, protected pilot configuration, Owner authority,
agent isolation, expiry/revocation or full006 requirements. No supporting-document expansion
is needed if the standalone section checks pass. F3 removes only the duplicated word.

Validate by materializing verified main in a new ignored snapshot and applying only the
regenerated25-document Class C patch there. Inspect all local normative wikilinks, relative
Markdown/reference links and target section/block anchors in that snapshot; report every
unresolved reference. External URLs are classified, not fetched. Never use the implementation
branch as the sole link universe. Author results do not grant independent approval.
