# TKS-IMP-002 S2 — targeted independent issuance review

2026-12-06 · PUBLIC_SAFE · Read-only review · S2 verdict PENDING

Base `4c050f62a15bc8d572c940faa8fe0e7999096cc6`, exact review target `0d7bec665d1a00bf2243f8a0c2b0a30e133b3d4e`, approved main `f3315fdf1847b2d752b266bb1f45817facb02207`. S1 independent foundation PASS applies to `1ddcb28f186511de0982053efefc9ebbcd5c4a36` only. See [[08_Operations/Reports/TKS-IMP-002/2026-12-06_TKS-IMP-002_Claude_S1_Review_PublicSafe.txt]] and [[08_Operations/Evidence/TKS-IMP-002/S2/Issuance_Verification.json]] for authentic review provenance. Restrict review to 002.09, R13.07, AUTH-01/03/04/05/10 and future AUTH-06 prerequisites. Compare [[Source_Registry]], [[Security_and_Source_Policy_Spec]], [[Verification_and_Acceptance_Matrix]] and [[Implementation_Master_Task_Map]].

## Changed files

- `apps/extension/src/background/index.ts`
- `apps/extension/src/content/index.ts`
- `packages/source-policy/package.json`
- `packages/source-policy/src/fixture-grant-v2-issued-candidate.json`
- `packages/source-policy/src/fixture-owner-authority.ts`
- `packages/source-policy/src/protected-fixture.ts`
- `scripts/build.mjs`
- `tests/integration/broker.test.mjs`
- `tests/unit/fixture-authority.test.mjs`
- `tests/unit/fixture-owner-authority.test.mjs`

| Exact binding | Value |
|---|---|
| S2 source review target | `0d7bec665d1a00bf2243f8a0c2b0a30e133b3d4e` |
| S2 issued-candidate SHA-256 | `543b5f6c3507b49b072ecd7ac7fbe3cefccb7e127a10e40f63ed38e1bf96873e` |
| Source Registry raw LF SHA-256 | `5c0a2aafabe6425ddea814e4135609c57ba9210bc831e4b2a096f06e209e115e` |
| Current unprovisioned build manifest SHA-256 | `2307f32923a9623d86d3c3dfe3e663a422638c51eb4da4963bab4bdb44d0f30f` |
| Actual Owner public key / rights decision / detached approval | ABSENT |

The current seven-artifact digest identifies the inert S2 build. Pin provisioning requires a separately reviewed release delta, and the eventual signature binds the seven outputs of that release. Artifact paths relative to `apps/extension/dist`:

| Artifact | SHA-256 |
|---|---|
| `THIRD_PARTY_NOTICES.txt` | `3f1189b28e3866e0d979968d466b78f813f76827cfdca1fbb124cc0a5c8841f8` |
| `background.js` | `cde3b5d2428748ee34bd71d54639b494e239b94c79e064c7df7cdbb4fd4b608a` |
| `content.js` | `3df56294b1bb2c791b27e810af1dcf4dfbd20891a03ddb26eeea52709cc65ef3` |
| `manifest.json` | `fa4855d86943d615d4dc576d0ac088f3f66af570b932614834f5d1c71732e18a` |
| `sidepanel.css` | `e4aeb6cf868ce8f415bd3118d94987ace95d316369f467c91dd463a8ae97ac27` |
| `sidepanel.html` | `e369bcd754ba12cf52dc92b00695287d4b0121a5fc2139ccf30825b152a8c246` |
| `sidepanel.js` | `2f282830c87f1ed664e7571356be17f2d4819268b438344b9dbf8696f4f8cfe7` |

## Verify the boundary

- Check that the unprovisioned fixture-only release returns v1 inspect-only, reads no approval file, and cannot acquire v2 authority by command, import, editable note, forged receipt or inherited lease. The v2 code has no effect commands. Check that the artifact path reader only consumes packaged files from this extension origin and that the candidate hash is verified from raw LF source at build and canonical serialized embedded bytes during approval verification.
- Verify the pure protocol. The envelope has precisely `payload` and `signature`. Encode UTF-8 `TKS protected fixture Owner approval v1`, LF, compact JSON array fields in this order, LF: schema, decision, reviewedImplementationSha, configurationSha256, buildManifestSha256, rightsEvidenceSha256, ownerRightsDecisionSha256. Values start with `tks.fixture-owner-decision.v1` and `approve-fixture-rights`. Signature is unpadded base64url of the 64-byte IEEE P1363 ECDSA P-256/SHA-256 signature. Trust uses pinned unpadded base64url DER SPKI and the reviewed core revision. Input carries no trust anchor. The exact candidate digest binds the grant tuple, nine paths, capabilities, operation conditions and exclusive UTC end. The seven-artifact digest hashes UTF-8 compact JSON array of [filename, lowercase SHA-256] pairs in lexicographic order, plus LF. The receipt file `fixture-v2-owner-approval.json` is excluded from those pairs.
- Check rejection of wrong signature, stale expiry/revision, scope change, revoked/withdrawn receipt, malformed or missing context and mismatched reviewed implementation, config, artifact or rights binding. Check the stamp is scoped to the signed payload and existing v1/foreign lease cannot authorize v2. Reverify worker reset, exact frame/document, fresh toolbar, epoch checks, watched selection, asynchronous broker checkpoints and no v1 fallback in a provisioned deployment with an invalid receipt. Receipt presence is reread at broker boundaries. Content expiry and heartbeat fail closed between broker checks. Artifact digest is cached per worker under the protected deployment assumption. Verify real revocation, filesystem permissions and key custody in the actual future pinned deployment.
- A passing predicate with ephemeral test keys demonstrates cryptographic verification only. Require independent evidence of authentic Owner custody, separate execution identity or machine and protected artifact/receipt delivery before approving an installed authorization. A signing key cannot fix a shared unrestricted same-user runtime. Do not create a grant, exercise extraction/storage/export or mark AUTH-06 passed. For future effects recheck live authorization immediately before the actual effect, after applicable awaits and under operation-specific capability, document, recipe, field, destination and budget checks.

Baseline author commands and results are recorded in [[08_Operations/Evidence/TKS-IMP-002/S2/Issuance_Verification.json]]. Review falls back to BLOCKED until both a targeted S2 verdict and an actual protected Owner deployment/approval exist. [[TKS_IMP_002_S2_Fixture_V2_Owner_Authorization]] contains the precise issuance parameters.
