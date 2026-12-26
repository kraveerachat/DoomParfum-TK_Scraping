# TKS-IMP-002 S3 — local synthetic demonstration

Development scope revision 1 applies only from 2026-12-14T11:00:00Z inclusive to 2027-01-13T11:00:00Z exclusive under the recorded Owner decision. Use the local prototype worktree. The commands use existing pinned dependencies and the installed Playwright Chromium.

```powershell
node scripts/build-development.mjs
node scripts/run-development.mjs
```

The build output is `apps/extension/dist-development`. The runner loads its disposable copy under `.runtime/synthetic-development/<run-id>/extension` and opens its clean Chromium profile. It starts the pinned fixture server at `http://127.0.0.1:4173/fixtures/catalogue`, verifies its PID and expected response bytes, and applies the local proxy allowlist. Port 4173 must be free. The base build remains inactive when loaded outside the runner.

1. In the launched browser, click **Tk-Web-Scraper · DEVELOPMENT / FIXTURE ONLY** or press Alt+Shift+Y on the fixture.
2. Click **Start Selection**. Click an article heading to lock the 20-card group, then click **Confirm Selection**.
3. Review the automatically populated Name, Description and Fixture link columns and the five-record sample. Click **Confirm / Extract** and wait for the 20-record confirmation.
4. Click **Open Data Workspace**. Search for Quiet Orbit, sort a column or inspect a record. Download CSV and JSON and open the files from the runner's displayed `exports` folder.
5. Reload Data Workspace while the run is active. The saved dataset remains available. Close the development browser or stop the runner to dispose of its profile and exports.

The runner prints a direct Data Workspace URL for that disposable extension identity. **Delete dataset** requires confirmation. Scope expiry removes authority and the owned runner cleans its files. A stopped runner's expired temporary artifacts can be disposed with `node scripts/run-development.mjs --cleanup`. A separate explicit Owner scope revocation is supported with `node scripts/run-development.mjs --revoke-scope`. Stored data and downloads are disposable and remain local.

Use independent review and existing Owner-native, protected release and acceptance gates separately from the synthetic demonstration.
