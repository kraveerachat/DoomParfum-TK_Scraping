# Visual workbench — interaction and state specification
Original UI using reference screenshots for interaction concepts only. Design for Google Chrome on Windows side panels approximately 320–480 CSS px; responsive at 280 px where possible, larger standalone data tab. Actual dimensions tested after install. Light/dark system theme, accessible contrast, restrained accent; color alone not sole status indicator.

## Navigation and persistent shell
| Screen | Entry | Contents | Primary action | Empty/error state |
|---|---|---|---|---|
| Home | Toolbar action / side panel | Logo, active origin, permission/connection status, tool cards | Choose List or Detail | No permitted tab: explain and disable picker |
| List | Home > List | Select group, fields, preview, load strategy, run | Preview then Extract | No group/matches: choose ancestor/manual |
| Detail | Home > Detail | Sections tree, field inspector, preview JSON | Add section / save draft | Missing required fields shown, no valid run |
| Recipes | Top navigation | Name, revision, type, source, validation, actions | New / open / import | No recipes: create from permitted fixture |
| Data | Top navigation / completion | Dataset list, row counts, provenance, warnings | Open standalone table | No rows: distinguish never run from zero matches |
| Jobs | Top navigation | Queue, state, budgets, counters, reason | Cancel or open result | Offline: last known stale state labelled |
| Settings | Gear | Pairing, source registry, local AI, storage, logs | Save validated settings | Invalid URL/token/model, no implicit network |
| Standalone table | Data > Open | Grid, filters, detail drawer, export, validation | Export selected/all | Missing dataset: recover or return to Data |

## Picker interaction
1. User clicks extension toolbar, selects tool. Extension checks tab identity and source policy before content script injection.
2. Start selection: show mode indicator and Esc instruction. Record tab ID, document identity, origin, selection generation; no background all-tabs scan.
3. Pointer enters page: candidate geometry computed relative to viewport; display solid parent border, dashed record borders, count and confidence. Do not modify host layout; overlay root separated from page style. Limit overlay rendering for huge groups; count still calculated within budget.
4. Candidate group list: user can move up/down ancestor with controls or keyboard, inspect counts, toggle singleton mode. Repeated group found only if matching scope passes threshold; otherwise propose manual selection.
5. Pointer lock requires a valid matched trusted mouse/pen/touch press-to-activation sequence under the authority contract below, never a trusted click alone. Validate the actual current target, document/tab/selection session, retained scope, connectivity, authorization and current state at lock time. Keyboard-generated activation without pointer authority must pass verified keyboard-focus checks or be rejected. Hover is preview only; unsupported embedded targets and changed documents fail closed. Suppress normal/link navigation only while picker active; no frame injection/broader access. Confirm Selection remains separate and rechecks authorization/stale selection.
6. User may exclude irrelevant candidate or choose narrower group; recipe stores a reproducible filter, not ephemeral ordinal exclusion. If not reproducible mark draft invalid.
7. Default list workflow and review follow the PLAN-005 clause below when effective. Show actual sample values and null/ambiguous warnings. Required fields and duplicate keys block approval; rename or change type without changing original acquisition evidence.
8. Preview is bounded; show sample count versus total matched count, truncation and rule revision.
9. Extract button enabled only for valid source grant, current document, valid recipe and explicit confirmation. Preview mismatch after navigation invalidates selection.
10. On complete, dataset summary shows rows, warnings, source, time, open data button; cancel returns to safe idle; release listeners and overlays.

## Explicit selection-lock authority
This Class C delta becomes effective only on Owner merge of TKS-PLAN-004. It changes lock
authority, not source rights, architecture, accessibility obligations or evidence timing.
Pointer motion discovers/previews candidates; a click's event.isTrusted, click.detail or event
class alone proves no pointer-device authority. Pointer lock requires a matching trusted
pointer-device interaction from mouse, pen or touch: a valid press-to-activation sequence
bound to the same current selectable target identity, pointer interaction, document, tab,
selection session/generation and retained scope. A press alone does not lock. At activation,
recheck actual target identity/connectivity, authorization, current selection state and the
whole binding; incompatible press/activation targets or stale presses must not authorize.
Consume authority for its one matching activation or invalidate it; it cannot authorize a
later unrelated event. Invalidate pending authority on cancellation, navigation, document
replacement, selection reset, sequence termination without a matching activation or other
incompatible interaction. Correlation uses verified interaction state, not timing heuristics.

A browser-generated trusted click from keyboard activation must not enter the pointer path
without that pointer-device authority. With no valid pointer sequence, route activation
through independently established, currently valid keyboard authority where applicable;
otherwise reject. Fail closed if input authority cannot be safely classified. Enter alone,
script-driven/redirected focus and browser-generated trusted clicks cannot mint authority.
Do not fall back to cached hover, cached pointer coordinates or an inferred pointer target.

Keyboard authority is explicitly established by verified trusted Tab/Shift+Tab navigation
to a selectable current-document target. At Enter or generated activation click, require
recorded keyboard target, actual current focus and activation event-target consistency,
connectivity, retained scope, current document/tab/session/generation and authorization.
Preserve legitimate verified Tab then Enter activation, including when a page consumes the
Enter event and a generated click reaches the picker. Direct Enter handling plus its generated
click cannot produce an additional incompatible lock or restore approval: correlate/consume
the one keyboard activation. Focus redirection/departure, cancellation, scope/document changes
and observable incompatible pointer interaction invalidate that keyboard lock authority.

For mixed input, any observable trusted pointer-device movement or press that switches the
picker to pointer mode invalidates prior keyboard authority, including small trackpad motion.
Enter after invalidation rejects; merely stopping motion or pressing Enter cannot restore
authority. Fresh verified Tab/Shift+Tab navigation can re-establish keyboard authority.
Do not infer continued pointer authority from absent parent-document events. This rule is
about pointer authority only: independently valid current keyboard focus can authorize a
keyboard activation even if OOPIF pointer entry is unobservable. Do not require detecting an
event the parent cannot receive; still recheck all current focus/document/scope predicates.

Accessible instructions/visible focus distinguish pointer preview from keyboard authority.
Preserve Alt+Up/Down, Escape, Cancel and labelled controls. Screen-reader activation and
announcements are explicitly assessed under existing R11/002.08 carry-forward; pointer
classification does not prove assistive authority. No additional accessibility deferral or
waiver; keyboard implementation and all P1a authority-safety checks remain required.

Apply these rules regardless of whether parent pointer boundary events are observable:
plain/shadow-hosted (open or closed) iframe, object and embed are unsupported selection
surfaces. No child-document reads, cross-origin access, frame injection or permissions
expansion. Generic boundary invalidation may protect preview integrity, but cannot substitute
for explicit click/focus authority or rely on an OOPIF event the parent may never receive.
Rejected input must not corrupt reviewed membership/exclusions or replay incompatible Undo
history; no stale approval is restored. This adds no new Undo-availability requirement.
Confirm is separately explicit after a valid lock.
The six approved002.08 carry-forwards/deadlines remain; the carried positive nested Enter
path means verified keyboard-focused Enter, never pointer-hover Enter. Historical observations
retain their original semantics and are not relabelled as proof of the revised contract.

## Picker state machine
| State | Event | Next | Behavior |
|---|---|---|---|
| idle | START with policy pass | selecting | inject once, register listeners |
| idle | START denied | error | no injection / clear reason |
| selecting | hover | selecting | update bounded candidates |
| selecting | matched pointer-device press-to-activation or verified keyboard-focus activation | locked | validate current target/document/tab/session/scope; consume one activation; Confirm remains separate |
| selecting | activation without valid pointer-device or keyboard-focus authority | selecting | reject ambiguous/keyboard-generated/stale activation; no hover fallback or stale approval |
| selecting | Esc/close/tab switch | idle | cleanup |
| locked | add field | field-select | scope to locked record or section |
| field-select | confirm | locked | validate field and sample |
| locked | preview | previewing | acquire bounded sample |
| previewing | valid response | preview-ready | show actual data and warnings |
| previewing | timeout/document change | error | discard stale response |
| preview-ready | edit | locked | invalidate old preview |
| preview-ready | extract approved | extracting | recheck source and generation |
| extracting | done | result | persist dataset, remove picker |
| extracting | cancel | result or idle | label partial, do not claim complete |
| any active | navigation/revoke | error | cleanup, clear authorization |
| error | dismiss/restart | idle | no retry without appropriate checks |

## List extractor layout
- Step 1 Select List: button, candidate count, scope breadcrumb, selector display, change/reselect, include/exclude.
- Step 2 Fields: editable name, extraction kind, relative scope, sample, coverage, required flag; detect common text/link/image URL; no hidden form data.
- Step 3 Preview: rows and columns, actual count, null highlights, invalid/duplicate badge, explicit consent to persist.
- Step 4 Load More: None in P1; Pagination, Load More, Auto-scroll enabled only when P4 installed/paired and permitted. Explain disabled state, select control via scoped picker.
- Footer: primary Start extraction, stop/cancel, status, open table, save recipe. No cloud paywall or advertised fake button.

## Detail extractor layout
- Section tree with Add section, Rename, Remove, reorder display, kind Scalar/Object/List.
- Each section specifies root selector, cardinality, required flag, nested fields, per-field preview.
- Example page fixture: Hero object, Accords list, Ratings object + distribution list, Wear list, Pyramid object with Top/Middle/Base lists, optional performance.
- Field inspector displays observed value, raw/normalized representation, evidence URL, missing reason, ambiguity count, and selector alternatives.
- Array previews show independent row groups; do not flatten every section by index. Root detail record ID connects related children.
- JSON preview rendered as text; export table tab with separate child table view; no arbitrary HTML rendering.
- Recipe version saved as draft, validation summary and differences required before approval.

## Data window
Header: dataset name, mode, source origin, recipe revision, job ID, observed time, row count, validation count, truncation status. Toolbar: search, filters, sort, visible column controls, selected row export, export all, validation/quarantine, delete confirmation. Row drawer: raw/normalized fields, field evidence, nested arrays, missing/ambiguous warnings, open source link only on explicit user action. Local-only preview; remote thumbnails default disabled unless allowed by policy and consent. CSV warnings distinguish formula-neutralized cells from raw JSON.
Editing column mapping creates derived view/export, never overwrites original observations. Deletion warns if dataset referenced by export manifest; delete local data only with user confirmation. Job output may outlive browser tab; no dependency on injected script.

## Agent UX
Show disconnected/paired/leased/running/revoked; active origin and lease expiry; Agent proposal panel with recipe diff, highlighted candidates and confidence; Accept/Reject/Edit. Display exact scope, approved revision, max pages/rows/time, source status before run. Cancel/revoke immediately disables further commands; do not hide agent mode or silently execute new scope. Agent-generated values never labelled verified until deterministic preview. LM Studio settings shows model ID, capability status, last error, budgets and manual fallback.

## Accessibility and usability acceptance
Keyboard navigation, visible focus, labelled controls, Esc cancel, focus restored after picker, reduced motion, no color-only alerts, semantic table headers, screen-reader count announcement throttled. Test browser zoom 80/100/125%, resize, scroll, multiple tabs, keyboard-only workflow, dark/light, UTF-8 labels. Empty states, denied source, daemon offline, storage full, invalid recipe, zero matches and partial export all have explicit messaging. No copied panda logo, copyrighted site imagery or original extension assets.

## Class C compatibility amendment — approval packet pending
This exact documentation payload is PROPOSED, not implementation or source authorization. S11 independent architecture/security review PASS applies to its reviewed design; LOW-5 protected issuance requires the affected-clause check and Owner decision. All28 added cases are NOT RUN. Approved status changes only through Owner merge of the separately authorized Class C unit.

## Authorization-state projection and protected Sources behavior
## 8. Proposed user-facing states

Use typed authorization/deny reasons, not substring matching of error messages. The following
is a proposed UI projection/contract change for002.12; it does not modify current P1a enums.

| State | Entry/meaning | Enabled behavior and exit |
|---|---|---|
| Idle | Source inspection and actual tab lease verified; no active selection | Start available; do not show readiness before STATUS establishes it |
| Awaiting Authorization | Typed reason=checking before authoritative source/tab status; or reason=browserGesture/leasePending when required authorization is absent | Checking has no privileged actions and is not an eighth state; explain gesture/pending step; validated status can lead Idle |
| Source Not Authorized | Current source/path/capability required for inspection is pending/denied/expired/revoked | Show reason and Source Management review path; no DOM access; approval still requires fresh toolbar activation |
| Selecting | Valid current context and reviewed candidate preview | Scope/filter/reselect/cancel allowed; Confirm disabled until trusted lock |
| Locked | Current exact member snapshot is frozen | Explicit review/Confirm; any accepted edit invalidates confirmation and advances revision |
| Confirmed | Explicit current-context confirmation succeeded | Confirmation is not permission for extraction/storage/export; document/grant/member/edit change clears it |
| Runtime Error | Actual transport/timeout/injection/protocol failure or unexpected safety failure | Specific safe recovery message, no stale success or implicit reauthorization |

Exactly one checking model: **Awaiting Authorization with reason=checking**. Initial pending
STATUS renders “Checking current source and tab authorization…” and enables no privileged
operation. It does not assert that the source is approved or the tab authorized. Resolution
is Idle only after valid readiness, Source Not Authorized for policy denial/expiry/revocation,
Awaiting Authorization with a specific gesture/lease reason for normal prerequisites, or
Runtime Error for actual transport/injection/protocol failure. No eighth Checking state and
no message-substring authority. UX-01/02/03 assert these exact transitions/semantics.

Expected DOM drift clears confirmation and unsafe state with a reselection notice; denial of
a storage/export capability is action-specific and does not fabricate inspection denial or
permission success. No old response/grant/selection survives expiry or revision changes.

Historical Brave authorization-label observations remain in immutable reports. Proposed002.12 fixes shared typed readiness presentation and tests UX-02 in Chrome on Windows; no Brave-specific investigation or new deferral. A demonstrated mandatory001 defect would require separate
scoped authorization; none is established by the existing message alone.



Sources UI shows pending requests and protected Fixture/pilot grants read-only. It cannot administer/approve/expand/extend protected grants, including through automated UI workflows. Event trust is not Owner identity. The protected pilot issuance route is reviewed configuration plus exact packet/Owner decisions, not an enabling checkbox. UX-01–04 and AUTH-04/09/10 remain NOT RUN.

## S13 browser-scope amendment — pending Owner approval/merge

Google Chrome on Windows is the proposed sole mandatory native browser. Brave obligations
are proposed OUT OF SCOPE, not PASS; prior observations remain historical. This is effective
only on Class C Owner merge. All applicable source/security/lifecycle/accessibility controls
remain. Shared Chromium-compatible runtime is preserved. See [[Browser_Support_Policy]].
The Class C unit is independent of001 acceptance and must become effective first; it is not
blocked on001 acceptance/merge. Later integration into001 requires separate explicit authority,
preserved history/source/build/evidence and then remaining mandatory Chrome acceptance.

## P1a mouse-first acceptance timing
Mouse-first is the primary P1a acceptance workflow. Existing keyboard functionality must
remain implemented; accessibility requirements remain required. Only named non-security native
evidence moves to P1b UI hardening; no PASS is inferred from deferral. Follow the exact
scope, before002-acceptance/affected002.13-pilot deadline and unchanged safety gates in
[[Verification_and_Acceptance_Matrix#P1a acceptance timing — mouse-first milestone; limited evidence carry-forward]].

## PLAN-005 — default fixture-first list workflow

After Owner merge, under the [[Implementation_Master_Task_Map#PLAN-005 — bounded local P1b prototype entry]], the default path is **Start Selection → Select Group → Automatic Field Detection → Data Preview → Confirm / Extract → Data Workspace → Export CSV or JSON**. Select Group retains explicit picker lock and separate Confirm Selection. Confirm / Extract is a subsequent explicit approval of the validated current recipe and preview, followed by capability checks; export is separate user action. Discovery or inspection alone never authorizes values, a run, local persistence or export. Require independently reviewed, Owner-authorized Fixture Grant v2 in `PROTECTED_RELEASE` or the current explicitly Owner-authorized PLAN-006 scope in `SYNTHETIC_DEVELOPMENT`. Enforce exact live identity and all applicable operation predicates in both profiles. If authorization, scope, document or recipe changes, disable the affected operation and require fresh review/approval.

Suggest fields deterministically from repeated relative DOM structures and permitted visible text, link/image references and attributes across bounded samples. Show meaningful provisional names/types, actual row and column counts (label sampled or partial results), coverage/cardinality, optional/missing values and ambiguity warnings. Display only verified extracted values as data. Users can rename/edit and manually pick fields, with revalidation and approval invalidation. Retain Parent, Child, Exclude, Undo and manual relative selectors as advanced options, with existing safety and accessibility contracts. Support the ordinary list path without per-field configuration or paid service, cloud AI, backend, MCP or local model dependency. Later optional semantic labeling and agent workflows remain in their approved phases.

PandaExtract and Ultimate Web Scraper are workflow references only. Produce an original interface and independent implementation. No proprietary code, copied assets, product automation or permission inferred from those references.

## PLAN-007 — Owner-approved site flow

Effective with TKS-PLAN-007. On a new site the panel says the site is not approved and offers **Review this site**. That opens the approval form with the origin filled in. The Owner enters the terms address and basis, types the host name and approves. The Owner then returns to the page and clicks the toolbar button again.

After that the flow is unchanged: select, lock, confirm, preview, extract, workspace. The panel always shows the approved site and expiry. This form is the only approval surface; other Sources screens still cannot approve. The workspace adds **Summary by column** and **DoomParfum CSV**. A blocked site shows the reason and no approve button. Policy: [[Security_and_Source_Policy_Spec#PLAN-007 — Owner-approved sites]].
