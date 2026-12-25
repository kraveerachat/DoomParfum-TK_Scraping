# TKS-PLAN-006 S2 — Owner synthetic development authorization packet

2026-12-09 · PUBLIC_SAFE · PROPOSED · AUTHORIZATION PENDING

This packet requests one decision for development scope revision 1 under [[Security_and_Source_Policy_Spec#PLAN-006 — bounded synthetic development and protected release]]. The Owner must separately approve exact source rights and scope after the independently reviewed amendment merges. Approval covers ordinary in-scope code changes, builds, tests and a local demonstration throughout the stated window.

| Bound input | Value |
|---|---|
| Normative commit / patch SHA-256 | `8f9a09c87da5abce603123d9cb89276fa4d1f6f0` / `f97ab1c9f11bfbe10ff38c36ff5ea27dc587fd405d17941fdd63adf32c8310fd` |
| Prototype starting checkpoint | `a9214c1b7289769a867bbd0a24284f2d9c2acd0a`, with reviewed runtime `0d7bec665d1a00bf2243f8a0c2b0a30e133b3d4e` in its ancestry |
| Worktree branch / scope | `proto/tks-imp-002-fixture-vertical-slice`, 002.01–002.12 only |
| Origin | `http://127.0.0.1:4173` |
| Exact document paths | `/fixtures/catalogue`, `/fixtures/table`, `/fixtures/single`, `/fixtures/nested`, `/fixtures/mutation`, `/fixtures/navigation`, `/fixtures/alternate`, `/fixtures/large`, `/fixtures/stress` |
| Operations | Visible structure inspection, approved synthetic field extraction, disposable local IndexedDB, explicit CSV/JSON download, browser/integration and denial tests, scoped rebuild/debug/retest, one local functional demo workflow, and isolated in-memory unit/integration tests as specified below |
| Fields | Visible approved recipe fields within selected confirmed records. Card/heading names, descriptions, nested note text, table body cells. Synthetic record ID and provenance for binding. Approved same-origin fixture href values only. |
| Limits | One active workflow, effect and test worker per disposable profile. Per extraction one page, 1,000 records, 16 fields/record, 4 KiB UTF-8/field and 30 seconds. At most 12 starts per rolling 60 seconds. 8 MiB per dataset or download and 32 MiB combined synthetic data and exports per profile. Lower applicable global, grant and recipe limits control. |
| Window | Exact Owner-stated UTC start inclusive and end exclusive, after merge and approval, at most 30 consecutive days and no later than `2027-11-25T00:00:00Z`. Current dates and approval are unset. |
| Retention and revocation | Dispose of dedicated test rows and exports after 24 hours at most or at expiry/revocation, whichever comes first. Stop and invalidate active and pending authority immediately on notice/expiry; quarantine and clean up on next active runner if suspended. Retain only public-safe summaries and hashes. Owner can revoke through a recorded instruction at any time. |

Owned server and fixture source bytes at the preserved baseline:

| Repository-relative file | SHA-256 |
|---|---|
| `scripts/fixture-server.mjs` | `c173e2f2939fa8700a1cb654f04b26d0601d1f00436714b7f54183beb8fc45df` |
| `tests/fixtures/site.mjs` | `0b883fc4e48bb192caeba0275ad5395ab8e116ea548b70fc49cf2e7010e37d32` |

Use a clean disposable browser profile and dedicated namespace/output. Serve only the authorized repository fixtures, with their own `/fixture.css` and `/fixture.js` browser resources. Reject unverified processes, pages or response identity. Deny queries/fragments, arbitrary origins, external requests/assets/uploads, automated multi-page traversal, credential/hidden/unrelated fields, production/personal data and model input. Development data, authority and evidence stay local and separate from release. No protected grant or 002.13 approval follows.

### In-memory synthetic test inputs

Within the authorized development scope, unit/integration tests that never access a browser source may use repository-authored in-memory synthetic inputs without fixture-origin authority. Cover Thai and other Unicode, CSV delimiters, quotes, embedded newlines, spreadsheet formula-injection cases, optional/missing/ambiguous fields, invalid records and cardinality. Isolated effects remain within the same budgets, disposable local destinations, retention and cleanup. Reject arbitrary browser DOM extraction, external websites, personal/production data, unapproved requests, broader browser permissions and protected-release effects. Browser source access still requires current fixture-origin authorization. Changing served fixture bytes, server files or authorized paths requires a new reviewed scope revision and explicit Owner authorization. These unit/integration results carry `SYNTHETIC_DEVELOPMENT` provenance. Mandatory browser end-to-end and protected-release assertions require their own evidence.

### Required Owner decision

After merging the reviewed amendment, record this statement with actual values:

> I confirm ownership of the listed repository-authored synthetic fixtures or authority to approve the exact operations, fields, destinations, retention and cleanup in this packet. I authorize SYNTHETIC_DEVELOPMENT scope revision 1 for TKS-IMP-002 under merged PLAN-006 revision [Git SHA] and exact packet [SHA-256], from [UTC start, inclusive] to [UTC end, exclusive]. I authorize ordinary builds and tests within this scope. I retain revocation and separate approval for any expansion.

Record the authentic Owner message and the exact timestamps before use. An omitted rights confirmation, unknown start/end, changed fixture bytes or revocation blocks admission. Development scope and release custody remain separately evaluated. No private key, credential or protected receipt belongs in the development environment.
