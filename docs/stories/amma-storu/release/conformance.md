<!-- singularity-flow:record-document sha256:f0aff6d1ba9c4555336ca2a6a52fc1387e6febc0a7855e75cbc3b9e308819f6f -->
# Release conformance — amma-storu

> Written by SFlow from its records. Leave it as it is: SFlow writes it again from those records when this step is published.

## Requirement trace

| Clause | Evidence | Verdict |
|---|---|---|
| `AMMA-STORU:REQ-001` | planned test `src/App.test.jsx` (run `TA-46c1c04bf0b229011cd0`: passed); source `src/App.jsx`, `src/components/StandardKeypad.jsx` | matched |
| `AMMA-STORU:REQ-002` | planned test `src/App.test.jsx` (run `TA-46c1c04bf0b229011cd0`: passed); source `src/App.jsx`, `src/components/StandardKeypad.jsx` | matched |
| `AMMA-STORU:AC-001` | 'App functional regression (all modes/features unchanged) › converts a displayed 2 to binary and continues from the converted value' in src/App.test.jsx, run `TA-46c1c04bf0b229011cd0`: passed; visual sign-off `WIT-001` (`docs/stories/amma-storu/evidence/binary-value-2.png`), confirmed by a person; source `docs/stories/amma-storu/evidence/binary-value-2.png` | matched |

## Constitution conformance

No constitution article requires evidence in this Story.

## Exceptions

None recorded.

## Deviations

- GF-074572a87f76: , accepted by ashokraj2011: ggjhgj
- GF-5ee4d1b64ce8: , accepted by ashokraj2011: ggjhgj

## Self-approval disclosures

Recorded from the retained approvals. Keep every line.

- `convergence`: self-approved by ashokraj2011; not an independent review.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: convergence

<!-- source=docs/stories/amma-storu/convergence/convergence.md sha256=93e9a2db0a7c6c9ec1fb87df3e6620f126daf2c62c9cd6e6287397ea8d966199 status=captured projection=full representation-sha256=sha256:20d209e0b1bb9d61cdf3def0fcb1b19cd9df55cbef31ec115682b44f114045f0 expansion=sfref:v1:story:amma-storu:6ef0478ea6ef3ba5631e651612142ec5394856d34a81fa9046b01f74f66e2682 -->

# Convergence — amma-storu

> Deterministically rendered from the kernel-owned convergence projection. No model authored this artifact.

## Iteration

- Iteration: **1**
- Projection SHA-256: `433fe4112368e4a35d0e6a256404c2e3adb66ed6d758f10c56c85e793cd9fcc7`
- Reconciliation SHA-256: `d18876e3e1ba300a7449aa3f4b4f39b965c1c2e1dc7e8d926f4cd6a4d4c45eb9`
- Source target: `d666a9114ac40eb906e369b452bb05b5fde486fd`

## Deterministic facts

- **CF-922548b6c893** · unclaimed-changed-path: src/index.css changed and no observed claim cites it; this is missing trace evidence, not a finding that the change was unplanned
- **CF-fcfa04dc67b1** · unclaimed-changed-path: .nvmrc changed and no observed claim cites it; this is missing trace evidence, not a finding that the change was unplanned

## Assisted candidates

- No assisted candidates are bound to this iteration.

## Findings and dispositions

| Finding | Item | Clauses | Disposition | Reason |
|---|---|---|---|---|
| GF-074572a87f76 | CF-922548b6c893 | — | accepted-deviation | ggjhgj |
| GF-5ee4d1b64ce8 | CF-fcfa04dc67b1 | — | accepted-deviation | ggjhgj |

## Unresolved blockers

- None.

## Allowed next actions

- `advance-to-verification`

> Exact source expansion: `sfref:v1:story:amma-storu:6ef0478ea6ef3ba5631e651612142ec5394856d34a81fa9046b01f74f66e2682`. Use `singularity-flow show sfref:v1:story:amma-storu:6ef0478ea6ef3ba5631e651612142ec5394856d34a81fa9046b01f74f66e2682 --section "<heading>"` only when exact wording is needed.

## Approved phase input: verification

<!-- source=docs/stories/amma-storu/verification/test-evidence.md sha256=ef0538c20ea98e289785748bc600ca93ce4aac0a9300983fe5a4be8e3ffe92ac status=captured projection=approved-summary representation-sha256=sha256:1b813f26b8b384c1b4b7f673e725aea8b4e4f632a59737c3d54e0eab838706c1 brief-sha256=1b813f26b8b384c1b4b7f673e725aea8b4e4f632a59737c3d54e0eab838706c1 expansion=sfref:v1:story:amma-storu:4c89e3009e0a587713337f97c6563c9fd61ff8a89e5497e589f02496067859ba -->

# Approved agent brief — Verification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `amma-storu`
- Producer: `verification` generation 1
- Consumer: `release`
- Source: `docs/stories/amma-storu/verification/test-evidence.md`
- Source SHA-256: `ef0538c20ea98e289785748bc600ca93ce4aac0a9300983fe5a4be8e3ffe92ac`

## Summary from “Agent brief”

3 of 3 requirements verified; 1 of 1 test run passed. Recommendation: release: every requirement is verified by a passing run.

## Acceptance and specification results

| Clause | Test evidence | Source | Result |
|---|---|---|---|
| `AMMA-STORU:REQ-001` | planned test `src/App.test.jsx` (run `TA-46c1c04bf0b229011cd0`: passed) | `src/App.jsx`, `src/components/StandardKeypad.jsx` | verified |
| `AMMA-STORU:REQ-002` | planned test `src/App.test.jsx` (run `TA-46c1c04bf0b229011cd0`: passed) | `src/App.jsx`, `src/components/StandardKeypad.jsx` | verified |
| `AMMA-STORU:AC-001` | 'App functional regression (all modes/features unchanged) › converts a displayed 2 to binary and continues from the converted value' in src/App.test.jsx, run `TA-46c1c04bf0b229011cd0`: passed; visual sign-off `WIT-001` (`docs/stories/amma-storu/evidence/binary-value-2.png`), confirmed by a person | `docs/stories/amma-storu/evidence/binary-value-2.png` | verified |

A source tag binds a requirement to its code; only a test result or a person's recorded sign-off above verifies it.

## Negative, regression, security, and non-functional checks

- Scanners: 3 existing finding(s) on lines this Story did not change count for nothing.
- Tests: every tagged test asserts what it checks.
- Failed runs: none.
- Residual risk: none the records show.

> Exact source expansion: `sfref:v1:story:amma-storu:4c89e3009e0a587713337f97c6563c9fd61ff8a89e5497e589f02496067859ba`. Use `singularity-flow show sfref:v1:story:amma-storu:4c89e3009e0a587713337f97c6563c9fd61ff8a89e5497e589f02496067859ba --section "<heading>"` only when exact wording is needed.

## Approved phase input: implementation

<!-- source=docs/stories/amma-storu/implementation/implementation-summary.md sha256=6505cf5234e589b8245c274b6644300681b3cde36ec611650abbc2a508799f3a status=captured projection=full representation-sha256=sha256:ae557eaaa7c972e2cc0cc3a5649034221ac96cfbe9469d8f464bbdc7abf665dd expansion=sfref:v1:story:amma-storu:b5c060f082fea8055cc498795c28f28adf6fd007bd9db1fecc098d5df0fe98f7 -->

# amma-storu — Implementation Summary

## Agent brief

Added a binary-conversion button to the shared keypad and wired it to convert the displayed integer result, including negative integers, while clearing the old expression so subsequent operations use the converted display. The calculator tests cover the requested 2-to-10 example, negative values, continued calculations, and availability in Scientific mode; a browser screenshot records the requested visual result.

## Changed components and decisions

### Planned changes

- `src/App.jsx` — Added the conversion handler and passed it to the shared keypad, preserving result/expression flow; tagged for `AMMA-STORU:REQ-001` and `AMMA-STORU:REQ-002`.
- `src/components/StandardKeypad.jsx` — Added the accessible BIN control using existing utility-button styling; tagged for `AMMA-STORU:REQ-001`.
- `src/App.test.jsx` — Added rendered-app checks for conversion, continued calculation, negative values, and Scientific mode; the 2-to-10 acceptance test carries `@ac:amma-storu:AC-001`.
- `docs/stories/amma-storu/evidence/binary-value-2.png` — Captured the calculator showing 10 after converting 2 for `AMMA-STORU:AC-001`.

### Changes outside the plan

- `src/index.css` — Changed the existing memory strip to five columns so BIN fits alongside its utility controls; this is a presentation-only extension of `AMMA-STORU:REQ-001`, tagged in the stylesheet.
- `.nvmrc` — SFlow created this untracked Node 22 pin when opening Implementation because the default Node 26 runtime breaks Vitest localStorage tests. SFlow notes it can be undone on the Story decisions card; no decision was made here.

## Tests and operational notes

`src/App.test.jsx` covers the 2-to-10 conversion, conversion of a negative integer, operation after conversion, and the button in Scientific mode. Full `npm test` passed (3 test files, 34 tests); `npm run build` succeeded with Vite's large-chunk advisory. Both ran from the repository root with Node 22.14.0. The screenshot at `docs/stories/amma-storu/evidence/binary-value-2.png` was captured from the running local app and visually confirmed to show 10. SFlow will run its configured fresh test command at publication.

> Exact source expansion: `sfref:v1:story:amma-storu:b5c060f082fea8055cc498795c28f28adf6fd007bd9db1fecc098d5df0fe98f7`. Use `singularity-flow show sfref:v1:story:amma-storu:b5c060f082fea8055cc498795c28f28adf6fd007bd9db1fecc098d5df0fe98f7 --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->

## Verdict summary

<!-- singularity-flow:verdict-summary:start -->
Engine-written from the clause table; keep it. The table is the only place a verdict is stated.

- No clause in the table is partial, missing, deviated or unplanned.
<!-- singularity-flow:verdict-summary:end -->
