---
id: TKS-S14-STANDALONE-REFERENCE-VALIDATION
project: DoomParfum-TK_Scraping
type: author-validation-record
status: author-corrected-independent-recheck-and-owner-approval-pending
classification: PUBLIC_SAFE
updated: 2026-11-28
---
# Standalone main plus Class C — F2 validation

Author validation only; independent targeted re-check and Owner approval PENDING. No active
branch switch/merge/rebase or actual approved-file edit. The implementation branch is not
the resolution environment for these checks.

## Reproducible input and snapshot

- Base commit:ca385cb07d64df2e71303df7a003990d4d7bee0f; tree:9737f3a99db57ca7aefced7099a758af684f30f5.
- S14 read-only GitHub main metadata confirms that SHA; local origin/main agrees. PR1/2 merged;
  no open result in the read-only query. No remote Git mutation/publication/settings change.
- Read all61 main blobs directly from Git into a fresh ignored directory; no .git directory
  copied. Apply only TKS_S14_Class_C_Chrome_Only_Corrected.patch to that snapshot after a dry
  applicability check. All paths verified within this scraper's .runtime/s14 before writing.
- Corrected snapshot:.runtime/s14/build-2/standalone;62 Markdown files,25 proposed targets,
  including1 new Browser Support Policy. Every final proposed file matches its recorded hash.
- Patch SHA-256:d6c192a0849923592046321d3889966cf99db35b723129dfcf4d698a6d17d42a.
- Source correction input SHA-256:b01af8a1c5ae949ff3c7b10e90755b05399771a0b6090edffca1c660ddedce5b.

The source documents were reconstructed from main plus exact S13 patch, then the six literal
operations in [[TKS_S14_Targeted_Correction_Source]] were applied. The patch was regenerated
from before/after source documents, not edited in isolation. Twenty-one other proposed files
are unchanged from S13. No implementation history or branch-only supporting file imported.

## Complete reference results

| Check universe | Files | Resolved local references | Unresolved |
|---|---|---|---|
| Main only |61 |128 |0 |
| Main plus original S13 unit |62 |152 |4 |
| Main plus corrected S14 unit |62 |156 |0 |

The four S13 failures are exactly the four branch-only dependencies from independent F2.
All140 wikilinks and16 relative Markdown/reference links in the corrected snapshot resolve;
all4 referenced section anchors exist. No minimum supporting-document expansion needed.
Unresolved targets/ambiguous targets/missing sections/block anchors: **none**.

| Normative source and line | Corrected reference | Resolved snapshot file |
|---|---|---|
| Structure DB Obsidian/06_Engineering/Architecture_Implementation_Spec.md:230 | Source_Registry#Protected Fixture Grant v2 — reviewed future manual capabilities | Structure DB Obsidian/03_Data/Source_Registry.md |
| Structure DB Obsidian/06_Engineering/Architecture_Implementation_Spec.md:344 | Security_and_Source_Policy_Spec#Control3a — scoped manual pilot exception | Structure DB Obsidian/06_Engineering/Security_and_Source_Policy_Spec.md |
| Structure DB Obsidian/06_Engineering/Architecture_Implementation_Spec.md:345 | Security_and_Source_Policy_Spec#2. Mandatory entry packet — all ten conditions required | Structure DB Obsidian/06_Engineering/Security_and_Source_Policy_Spec.md |
| Structure DB Obsidian/06_Engineering/Security_and_Source_Policy_Spec.md:99 | Architecture_Implementation_Spec#6.1 Carried source-administration ban — MEDIUM-2 | Structure DB Obsidian/06_Engineering/Architecture_Implementation_Spec.md |

## Validation semantics and limits

Scan all62 Markdown documents, not merely the four corrected files. Resolve Obsidian file
references inside the snapshot vault, folder-qualified and source-relative paths, local Markdown
and reference-definition destinations, URL-decoded paths, section/header fragments and block
IDs. Validate explicit anchors/header text and standard heading slugs; ambiguity/unavailable
targets fail. Fenced/inline code examples are not active hyperlinks.16 external URLs are
classified and not fetched; this is no source authorization or external-site availability test.
No implementation-branch fallback is permitted for a missing target. The new sections are
within the25-document normative set, with exact headings preserved by source generation.

An intermediate regeneration failed because a reused temporary directory already contained
the new policy file. The check stopped before application. Fresh per-run directories replaced
that approach; no previous evidence/backup was deleted, no active target touched. Final checks
pass. The old S13 branch-only link-check claim remains immutable as historical evidence and
is explicitly superseded by this standalone result.
Source-replay checks initially stopped on root README parsing and a non-unique short F3
reverse-match; the parser/context were corrected, with final25-file reverse replay PASS and
the same corrected patch hash. No runtime failure or skipped validation is inferred.

## Narrow acceptance proof

F1: task002.12 is shared readiness denial tested on Chrome Windows, existing dependencies/
R01.05/UX-02 retained.39 remaining Brave-reference lines across the proposed set have been
reviewed as historical, no-support/no-investigation or proposed OUT OF SCOPE; no mandatory
Brave work remains. F3: duplicated Windows wording scan0. Historical evidence untouched.
No behavioral suite or broad source/architecture/security review run. This record does not
independently close F1/F2/F3 or authorize the amendment/implementation/source/pilot.
