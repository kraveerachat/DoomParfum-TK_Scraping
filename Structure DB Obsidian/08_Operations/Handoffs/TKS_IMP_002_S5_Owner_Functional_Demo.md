# TKS-IMP-002 S5 — Owner functional demonstration

Reviewed runtime `99096bfdb0c5e7669223ae7686ff664f4e42069e`. Synthetic development independently verified, M1 CLOSED. Scope revision 1 expires at **2027-01-13T11:00:00Z (18:00 Bangkok)**, exclusive.

Working directory from the repository root is `.runtime/worktrees/tks-imp-002-prototype`. Open PowerShell there. The reviewed `apps/extension/dist-development` output is already verified. The existing build command is `node scripts/build-development.mjs` if a rebuild is needed. Launch with:

```powershell
node scripts/run-development.mjs
```

The runner opens the catalogue fixture at `http://127.0.0.1:4173/fixtures/catalogue` in its disposable Chromium profile. Port 4173 needs to be free.

1. Activate **Tk-Web-Scraper · DEVELOPMENT / FIXTURE ONLY** via its toolbar icon or Alt+Shift+Y on the catalogue.
2. Click **Start Selection**, then click a catalogue card's heading to lock the repeating group of 20 records. Click **Confirm Selection**.
3. Review the automatic Name, Description and Fixture link fields and the preview sample. When enabled, click **Confirm / Extract** as the separate extraction approval. Expect confirmation that 20 records were saved.
4. Click **Open Data Workspace**, inspect the table, optionally search for Quiet Orbit, sort a column or inspect a record. Click **Download CSV** and **Download JSON**. Open the files from the runner's displayed exports directory while it is active.
5. Reload the Workspace to observe persistence. Close the disposable browser or stop the runner with Ctrl+C and wait for its cleanup to finish. The profile and exports are disposable. For abandoned revoked or expired runs, the existing `node scripts/run-development.mjs --cleanup` command handles eligible owned directories.

O11 remains optional. The independent S4 headed catalogue test encountered a race after changing a field label. If the panel requests a fresh preview, click **Refresh preview**, review the displayed fields, then approve extraction. A single functional demonstration is sufficient for this handoff. Formal acceptance remains outstanding.
