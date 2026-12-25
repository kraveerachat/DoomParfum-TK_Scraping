# TKS-PLAN-007 — Owner-approved sites

Classification: PUBLIC_SAFE. Class C planning amendment. **PROPOSED until independent review and Owner merge.** The normative text is in the files listed below; it governs if this summary differs.

## Goal

On 2026-12-26 the Owner asked for an extension that works in an ordinary browser on real sites: select a box, list the matching items, see how many there are of each kind, and save CSV. The Owner allowed a better route than the current plan if the result is usable. The Owner named a perfume reference site as the wanted source. The same day, after reading the choice, the Owner told the agent to choose the best route and continue, to finish quickly, and to make the result usable with DoomParfum. This draft is that choice.

The picker, field preview, local table and CSV export already work on fixture pages. The approved plan has no practical route to a real site. Release needs an Owner signing key and an isolated machine, and the only external exception is a pilot on a few controlled pages.

## Proposed product

1. **Installable build.** One unpacked extension for the Owner's normal Chrome. It keeps `activeTab`: no permanent host access, and nothing runs until the Owner clicks the toolbar button.
2. **Site approval.** A site is denied until the Owner approves it on the extension's own page. The record holds the exact HTTPS origin, path prefix, terms URL, date read, basis for use, allowed actions and expiry of at most 90 days. The basis is one of: own site, written permission, or terms or licence that allow it.
3. **Collection.** One open page per click, up to 1,000 records. Select, lock, preview, confirm, save.
4. **Value summary.** For a chosen column, the workspace lists each distinct value with its count and can export that list as CSV.
5. **Method.** Ordinary code reads the page structure. No AI, MCP, API subscription or cloud service. Agent and MCP access stay in IMP-004 and IMP-007.
6. **DoomParfum CSV.** A preset exports fixed columns that match the DoomParfum catalogue and provenance tables. TKS never writes to that database. An approval covers collection and local export only: DoomParfum may not show the data to users until its own rights assessment allows display.
7. **Shorter order.** After IMP-003 the DoomParfum handoff comes next. The daemon, runner and AI tasks follow it.

## Limits kept

- No paging, automatic scrolling, crawling or unattended runs. IMP-005 and IMP-006 still govern those.
- No CAPTCHA, login, rate-limit or access-denial bypass. Collection stops there.
- No passwords, form values, hidden content or asset downloads. Query strings are removed from saved links by default.
- Data stays in the browser until the Owner exports it.
- Pages, imports, recipes, agents, MCP and AI cannot create, widen or renew an approval.

## Fragrantica

Fragrantica stays blocked in the build. The block covers every host whose name contains `fragrantica`. The approval page cannot unblock it. Unblocking needs written permission that covers the intended use, then a reviewed change that cites it.

Evidence on 2026-12-26:

- [[Source_Registry]] records terms that prohibit automated access without express written permission.
- The terms page refused an automated read with HTTP 403, so the current text was **not verified** in this session.
- A competitor's summary says the terms effective 2026-01-14 require a separate written agreement for programmatic access. This is second-hand.

Alternative sources, none approved:

| Source | Known | Open |
|---|---|---|
| Written permission from Fragrantica | Direct route to the wanted data | Whether it is granted, price, scope |
| Scento dataset | DoomParfum already holds one file, recorded there as CC BY 4.0 | Its own import is governed by that repository |
| Scento API | States 1,400+ perfumes with note pyramids, free, no key | Terms not read; it asks users not to rebuild a competing database |
| Aromatheca | Page states CC BY 4.0 and a JSON API | Early data; origin and completeness not stated |
| Brand sites and the Owner's suppliers | Per-site terms or direct permission | Each site needs its own check |

## Normative changes

| Place | Change |
|---|---|
| R13.06, R13.07, new R13.09 | Add profile `OWNER_SITE`. A site approval made by the Owner on the extension page is valid for that profile only. |
| Security policy, new PLAN-007 section | `OWNER_SITE` manual use does not need PG-MANUAL-1. The gate stays for any other pilot. |
| AUTH-06, protected v2 | The signature route is not required for `OWNER_SITE`. Expiry and revocation checks at each effect remain. Independent review of the exact build and Owner installation replace the signature for this profile. Protected v2 stays disabled. |
| Source Registry | Points to the approval record and the built-in block list. |
| 002.08 | Five carry-forwards may close on repeated installed-Chrome evidence. The screen-reader check moves to IMP-010 as an open limitation. |
| R16.04, 002.13 | The live check becomes one Owner-run page on an approved site. |
| Task map | Add 002.14 site approval and installable build, 002.15 value summary and 002.16 DoomParfum CSV. Move 009.01–009.07 after IMP-003. Totals: 78 requirements, 94 subtasks, 219 cases. |
| R04.06, R12.05 | New requirements for the value summary and the DoomParfum CSV. |
| Verification matrix | Add SITE-01 to SITE-09. |

## Security cost

This is weaker than the signed release it replaces. Software cannot prove that a person clicked Approve, so a program that controls the Owner's browser could create an approval. The Owner also becomes responsible for reading each site's terms, noticing when they change, and not collecting personal data or pages behind a login. The limits that reduce the harm are manual single-page use, no permanent host access, the built-in block list and expiry.

## Delivery order

1. Independent review and one planning PR.
2. Owner merges the plan.
3. Build 002.14, 002.15 and 002.16 test-first on `feat/tks-imp-002`, using fixtures and mocked origins.
4. Independent security review of the exact build.
5. Owner installs it and checks one page on a site the Owner has approved.
6. Owner merges IMP-002. IMP-003 adds perfume detail sections such as notes and accords, then 009.01–009.07 deliver the DoomParfum files.

## Alternatives not recommended

- **Keep the current plan.** Stronger control, but the Owner must supply a signing key, an isolated machine and a controlled HTTPS page before any real use.
- **Offline-only acceptance.** Closes IMP-002 sooner but does not give the Owner a usable tool.
- **Allow every site without approval.** Simplest, but removes the source-rights control.
