---
id: TKS-IMP-001-DEPS
project: DoomParfum-TK_Scraping
type: dependency-review
status: verified-local
updated: 2026-11-25
---
# P1a dependency and platform review

Owner authorized project-local dependency setup in TKS-IMP-001. Registry metadata was
read before installation: exact version, SPDX license, engines, dependency list, scripts
and tarball integrity. Lifecycle hooks disabled by committed `.npmrc` and installation
flags. No global settings, account configuration, API keys or paid services used.
Packaged license/readme and esbuild installer inspection followed installation; the
installer was not executed. Build smoke verifies its pinned optional native binary works
without running postinstall. No arbitrary downloaded shell scripts were executed.

| Component | Exact version | License | Decision / compatibility |
|---|---|---|---|
| Node | 24.22.3 | Node distribution | Existing Windows x64 runtime; approved 24 LTS baseline |
| npm | 11.19.1 | Artistic-2.0 | Existing installation; explicit path needed on this host |
| Git | 2.53.0.windows.2 | GPL-2.0 | Existing CLI; scoped local branch |
| GitHub CLI | 2.97.0 | MIT | Read-only identity/remote checks; Owner identity, publishing exception absent |
| TypeScript | 5.9.3 | Apache-2.0 | Conservative supported compiler baseline; Node >=14.17; typecheck smoke |
| esbuild | 0.28.2 | MIT | Approved minimal bundler alternative; Node >=18; only install hook in lockfile, disabled |
| Zod | 4.6.7 | MIT | Shared strict runtime schemas; jitless MV3 mode; bundled license included |
| @playwright/test | 1.65.1 | Apache-2.0 | Browser testing; Node >=20; playwright/core locked to same version |
| @types/chrome | 0.3.8 | MIT | Compile-time Chrome API types; not shipped |
| ESLint | 10.15.0 | MIT | Node 24 compatible supported major; initially evaluated 9.39.4 but its deprecation notice prompted replacement |
| typescript-eslint | 8.74.0 | MIT | TypeScript-aware lint rules; compiler compatibility checked locally |
| Chromium for Testing | 159.0.8154.6 / revision 1255 | Chromium distribution | Explicit official Playwright download into ignored .runtime/browsers |
| Chrome | 158.0.8127.38 | Vendor distribution | Installed binary version verified; native acceptance NOT RUN |
| Brave | 158.1.100.58 | Vendor distribution | Installed binary version verified; native acceptance NOT RUN |

OS: Windows 10.0.26300, x64. Host runtime paths and account details omitted from public
evidence. Exact transitive versions, integrity and license fields are in package-lock.json.
Lockfile license inventory: MIT 99, Apache-2.0 16, BlueOak-1.0.0 2, BSD-2-Clause 6,
BSD-3-Clause 1, ISC 5 (includes optional platform packages, not just installed packages).
Only esbuild declares hasInstallScript. All install scripts remain disabled. npm audit
returned zero vulnerabilities at review; this is advisory evidence, not independent security certification.

## Official references inspected
- [TypeScript](https://www.npmjs.com/package/typescript)
- [esbuild installation](https://esbuild.github.io/getting-started/)
- [Zod](https://www.npmjs.com/package/zod)
- [Playwright extension testing](https://playwright.dev/docs/chrome-extensions)
- [Chrome activeTab](https://developer.chrome.com/docs/extensions/develop/concepts/activeTab)
- [Chrome Side Panel](https://developer.chrome.com/docs/extensions/reference/api/sidePanel)
- [Chrome scripting](https://developer.chrome.com/docs/extensions/reference/api/scripting)
Package registry manifests and installed LICENSE/NOTICE files are primary dependency evidence.
Chrome's official docs require user activation for activeTab and Side Panel; Playwright
warns that Chromium automation is separate from actual Chrome's extension-loading UI.

## Permission, install and rollback record
Install paths: node_modules and .runtime/browsers only, both ignored. Workspace config:
package.json, package-lock.json, .npmrc, tsconfig.json, eslint.config.mjs. No future-phase
Fastify/SQLite/MCP/AI/crawling packages. Only Zod enters browser bundles. Test harness
permissions exist only in ignored test copies, never the production manifest.
Rollback: close owned test processes, remove only verified project-local generated
directories, and revert this task branch if rejected; no parent/global rollback needed.
GitHub connector/CLI both identify Owner; dedicated identity not available. Main branch
protection endpoint returned 404 'Branch not protected'; repository rulesets are checked
separately before publication. No protection settings changed or bypass attempted.
