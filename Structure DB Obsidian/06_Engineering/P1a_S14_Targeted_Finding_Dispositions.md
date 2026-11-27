---
id: TKS-IMP-001-S14-FINDINGS
project: DoomParfum-TK_Scraping
type: finding-dispositions
status: author-corrected-independent-recheck-pending
classification: PUBLIC_SAFE
updated: 2026-11-28
---
# F1/F2/F3 — author remediation, not independent closure

Exact independent review/provenance: [[P1a_S14_Class_C_Review_Provenance]]. Mandatory findings2
(F1/F2), F3 LOW/nonblocking; LOW-5 clauses independently PASS. S14 changes only six source-text
occurrences across four proposed documents and regenerates the same25-target unit. Approved
baseline/runtime and historical evidence unchanged. Chrome scope is still not effective.

| Finding | Author correction | Mapping/evidence | Disposition |
|---|---|---|---|
| F1 MEDIUM mandatory |002.12 now requires shared pre-authorization denial presentation validated in Google Chrome on Windows; capability-specific disabled actions retained. No Brave implementation duty. ID/dependencies/seven states/authorization unchanged. |R01.05,UX-02,002.12; corrected patch/task map and39-line historical/OOS Brave-reference audit | ADDRESSED IN PROPOSAL; independent re-check PENDING |
| F2 MEDIUM mandatory | Four branch-only references now target included Source Registry Fixture v2, Security Control3a/G01–G10 and Architecture§6.1 definitions. No requirement deleted or supporting document added. | Standalone main+only-Class-C snapshot:62 Markdown files,156 local references resolved including4 section anchors; unresolved0 | ADDRESSED IN PROPOSAL; independent re-check PENDING |
| F3 LOW nonblocking | Release checklist says Google Chrome on Windows once; equivalent duplicated wording scan0. | Release_and_Operations_Plan; source replacement manifest | ADDRESSED IN PROPOSAL; independent re-check PENDING |

Exact source input: [[TKS_S14_Targeted_Correction_Source]]. Six replacements are data, replayed
against main+S13 proposed source documents before diff regeneration. Twenty-one other proposed
targets are byte-identical to S13. Underlying Fixture v2/capability/revision, live/durable identity,
SelectionRef, protected pilot config, PG/G01–G10, Owner/agent/expiry/revocation/full006 clauses
are preserved. Retired Brave-only EXT-02 stays historically preserved/proposed OUT OF SCOPE.

## Standalone F2 proof and prior validation limitation

The fresh main snapshot is61 files; the complete proposed unit yields62 files. S13-in-main
reproduction found the four exact unavailable references from the review; no baseline unresolved
local link. The corrected standalone snapshot has no unresolved local link/anchor. Resolution
uses only that snapshot, not the implementation branch or its reports/proposals.16 external URLs
are classified, not fetched. All local references in all62 Markdown files are scanned, with
code examples excluded from hyperlink semantics. Full methods/results in
[[TKS_S14_Standalone_Reference_Validation]].

An initial generation reused a temporary source directory containing the already-created
proposed browser-policy file, so Git refused the old patch's new-file hunk. Validation stopped.
The generator now creates a fresh isolated directory for each run. No backup/evidence directory
was deleted; no active target was touched. Final applicability/reference checks passed.
Two source-replay validator assertions also caught a root README parsing omission and a
non-unique short F3 reverse-match. Both were corrected using full table parsing and the exact
checklist sentence; all25 proposed files now reverse-replay to their S13 hashes. Corrected
patch content/hash is unchanged by this validator refinement. No ignored failure or runtime edit.

The old S13 branch-tree link check was insufficient for standalone Class C. This is corrected
by checking main plus only the unit and verifying referenced headings there, not by changing
the old immutable report's historical claim.

## Review boundary

Prepared for focused verification of these three findings and regenerated hashes only. No
new source/security/architecture or behavioral review executed. Original generic7/7 closure
and LOW-5 PASS remain unchanged. Owner amendment approval PENDING until required re-check/
approval/merge gates; no final acceptance receipt, source approval or IMP-002 instruction.
