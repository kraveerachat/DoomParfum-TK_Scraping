---
id: TKS-S11-MANUAL-PILOT-GATE
project: DoomParfum-TK_Scraping
type: security-amendment-candidate
status: proposed
decision: PROPOSED — INDEPENDENT RE-CHECK AND OWNER APPROVAL REQUIRED
updated: 2026-11-26
---
# P1b/P2 scoped manual-pilot security gate — PG-MANUAL-1

**PROPOSED — INDEPENDENT RE-CHECK AND OWNER APPROVAL REQUIRED. NOT IMPLEMENTED.**
HIGH-1 remediation. This proposes an explicit bounded amendment to Security_and_Source_Policy_Spec
Control details3/8 and Security gate evidence, not a claim that existing approved text permits
the early pilot. Exact replacement text is in [[TKS_S11_Proposed_Normative_Change_Inventory]].
The current fixture-only runtime and the full automated/live-source gate in TKS-IMP-006 remain unchanged.

## 1. Purpose and hosting model

PG-MANUAL-1 permits only a specifically reviewed, manually operated compatibility experiment
on a dedicated Owner-controlled or explicitly authorized **HTTPS origin and exact approved
path scope**. Prefer an Owner-controlled public HTTPS origin, dedicated synthetic test content,
no accounts/private data and self-contained assets. No actual origin is chosen, approved,
configured, deployed, visited or collected in S11.

No loopback/private-address exception is adopted here. Any future owned-origin loopback
proposal must be a separate explicit exception with independent security review, exact
origin/mode/path rationale and Owner approval. It cannot inherit the fixture exception or
be activated by a Source Management checkbox. An HTTPS certificate alone is not authorization.

The pilot has at most2 origins overall,2 named pages/origin,100 mounted records/page and3
deliberate reloads/page. P1b uses the first origin; P2 the second. Manual operation only:
no pagination automation, auto-scroll harvesting, background crawling, unattended jobs,
daemon, MCP, AI or external asset download. Capabilities/fields/storage/export remain separately
approved; an inspection-only pilot cannot silently exercise extraction or persistence.

## 2. Mandatory entry packet — all ten conditions required

| Gate condition | Required evidence before access | Failure consequence |
|---|---|---|
| G01 exact implementation review | Independent review of the exact implementation SHA/build responsible for source authorization, content bootstrap/document binding and the claimed pilot-containment integration, including002.09 and applicable002.13/003.09 code; server/page/CSP configuration hashes separately bound | BLOCKED; an old generic source review is insufficient |
| G02 source rights | Ownership or written authorization reference, exact actions/fields, local storage/export rights, purpose/retention and expiry; current immutable grant revision and independent source-rights decision | BLOCKED before DOM/data access |
| G03 origin/path | Exact canonical HTTPS scheme/host/port and approved paths/query policy, with redirect destinations and permitted asset destinations explicitly enumerated | BLOCKED for unknown/ambiguous scope; no wildcard origin |
| G04 controlled page/assets | Dedicated controlled page and server build; self-contained approved assets or an independently reviewed restrictive CSP with explicit supported directives, no unreviewed third-party resources | BLOCKED if page/network behavior is uncontrolled |
| G05 observed network evidence | Browser request evidence for the exact pilot page/configuration and proposed operation in each target browser; top-level/subresource/connect/worker/redirect behavior and actual destinations recorded with sanitized hashes/references | BLOCKED if behavior is merely assumed from source/configuration |
| G06 no unexpected destinations | Observed trace has no unapproved redirects, external assets or unexpected destination requests; browser/server/CSP failure reports and deviations assessed | BLOCKED on any violation; stop further pilot actions and preserve failure evidence |
| G07 manual bounded operation | Exact manual procedure and budgets, no automatic page turning, navigation jobs, scraping loops or unattended execution | BLOCKED if automation is required or activated |
| G08 no later-system dependency | Pilot works without daemon, MCP or AI, using only reviewed manual extension and controlled page/environment | BLOCKED for that pilot; do not pull later phases forward |
| G09 explicit Owner pilot approval | Owner approval bound to implementation SHA, grant revision, page/server/CSP hashes, network evidence, exact scope/actions and budgets for this pilot | BLOCKED; plan approval, UI event or source ownership alone is not pilot approval |
| G10 continuous admission/stop rule | Current wall-clock validity, actual document/grant revision and all entry packet bindings checked before each applicable operation; stop procedure and retained audit evidence defined | BLOCKED on any missing/expired/changed binding; no new privileged work |

Approval records distinguish independent implementation/security review, source authorization,
network evidence review and Owner pilot approval. They are not one blanket authorization.
The entry packet consumes evidence from a separately authorized qualification run supplied by
the page Owner or independent reviewer. That run needs its own explicit Owner qualification
authorization, rights and reviewed code/configuration limits; it is not provisional permission
for an agent to visit a site. Its bounded procedure must cover the proposed manual operation
in each target browser. Final G09 pilot approval follows review of that evidence. If no such
authorized evidence exists, G05 is PENDING and pilot entry is BLOCKED. This proposal grants
neither qualification access nor pilot access, and no qualification run occurs in S11.
Material code/page/CSP/grant/scope change invalidates the packet; repeat only affected review/
evidence plus required regression and obtain a new explicit decision. No automatic approval
from a test report, imported recipe or agent request. Grant-administration restrictions in
[[TKS_S10_Generic_DOM_Identity_and_Source_Authorization]] still apply.

## 3. Control ownership — never attribute host-page containment to activeTab

| Control owner | Enforced/verified responsibility | Not a claimed capability |
|---|---|---|
| Extension | Deny unapproved DOM injection/inspection/commands, actual URL/path/capability/document/revision checks, bounded work, cleanup, no extension-initiated unapproved fetch/asset downloads | Cannot guarantee interception/prevention of all host-page or browser-initiated requests/redirects |
| Pilot page/application | Dedicated reviewed content/client code, explicit allowed links/actions and no unreviewed network integrations | A benign source-code claim is not a substitute for observed browser behavior |
| Pilot server | Approved page/assets/redirect configuration, origin/path ownership and controlled responses | Does not control arbitrary destinations outside that server |
| CSP | Independently reviewed, actually delivered/enforced restrictive resource/connect/frame/worker/form policies supported by the browser | Do not assume unsupported directives or universal top-level navigation prevention |
| Browser environment | Actual TLS/CSP enforcement and attributable bounded request evidence in each designated browser/profile | Not a general network sandbox merely because it is a test profile |
| Independent reviewer / Owner | Verify exact evidence/limits and approve the bounded packet; stop/reject unsupported claims | No agent/source UI may self-certify human approval or general live-job security |

Record the precise control that prevented a request, or that only observed it. An unexpected
request is a gate failure even if the extension later denies DOM access; do not relabel a
request that already occurred as prevented. Stopping extension work cannot retract an outbound
request or prove unobserved traffic never occurred. Only the reviewed pilot page/run is covered.
Unrelated browser-service traffic must be distinguished rather than hidden; if attribution
cannot establish the required page boundary, block the pilot.

## 4. Operation, expiry and incident behavior

Evaluate status/revision/expiry against wall clock at every applicable privileged command,
after asynchronous boundaries and before DOM access or storage/export effect. Cached approval,
scheduled alarm or an active MV3 worker is not sufficient. Sleeping/restarted worker, stale
document, expired grant or changed pilot packet denies before further work; content clears
unsafe selection on its next active check/resume. No promise that a suspended process executes
cleanup at a precise real-time deadline. See AUTH-03's lifecycle matrix in the architecture.

On any failed entry/runtime condition: stop, invalidate the pilot lease/confirmation, remove
overlays where the content context can run, suppress new extraction/write/export, record
BLOCKED with exact condition/evidence and seek fresh review. Preserve already-permitted
results according to retention policy; do not delete Owner data or backups automatically.
No fallback to permissive host rules, fixture-mode grants or unaudited external browsing.

## 5. Acceptance and dependency consequences

- PG-MANUAL-1 is a bounded early gate, **not completion of006**. It depends on exact002/003
  implementation/page/security review and source rights, not daemon/MCP/AI or all later tasks.
  No dependency edge002→006→002 is introduced.
- In the default proposed early-pilot path, a failed gate means the pilot parts of002.13 or
 003.09 and corresponding COMP-13 remain BLOCKED/NOT RUN; the task's full proposed pilot
  acceptance cannot be marked passed from fixture success.
- Fixture-only development may continue under its separately approved grant. If an early
  pilot cannot be established, Owner must explicitly choose a docs-reviewed offline-only
  scope/acceptance alternative before accepting/merging that reduced deliverable. Mark live
  compatibility NOT VERIFIED and defer its pilot cases to the appropriate later security
  gate. This is not an automatic waiver or a false PASS, and is not chosen by the agent now.
- The full automated/live-source gate remains TKS-IMP-006, including network/DNS/IP/redirect/
  subresource controls and independent review before later automation. No early-pilot evidence
  is substituted for that gate or for007's separate agent-approval boundary review.

## 6. Proposed verification

AUTH-02 verifies canonical app scope/denial plus the **observed controlled pilot model**, not
universal host-traffic prevention. COMP-13 cannot run on a real origin until PG-MANUAL-1
passes. New AUTH-09 independently checks all ten entry conditions, packet version/hash
bindings, expiry/change/violation stop behavior and the offline/BLOCKED acceptance branch.
Each missing condition is a negative control. All cases are PROPOSED/NOT RUN in S11.
