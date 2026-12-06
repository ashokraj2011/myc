<!-- singularity-flow:record-document sha256:af2afc941c36597cb5d3d0c099a3f31cf8b7b0aade39c8ca57d2df320d7b400f -->
# Release conformance — xy-story

> Written by SFlow from its records. Leave it as it is: SFlow writes it again from those records when this step is published.

## Requirement trace

| Clause | Evidence | Verdict |
|---|---|---|
| `XY-STORY:REQ-001` | through `XY-STORY:AC-001`; source `docs/stories/xy-story/evidence/calculator-desktop.png` | matched |
| `XY-STORY:REQ-002` | planned test `src/App.test.jsx` (run `TA-d74f056bb1bb711dc097`: passed); source `src/App.jsx` | matched |
| `XY-STORY:REQ-003` | through `XY-STORY:AC-002`; source `src/App.jsx` | matched |
| `XY-STORY:REQ-004` | through `XY-STORY:AC-003`; source `src/utils/evaluator.js` | matched |
| `XY-STORY:REQ-005` | through `XY-STORY:AC-005`; source `src/utils/evaluator.js` | matched |
| `XY-STORY:REQ-006` | through `XY-STORY:AC-001`; source `docs/stories/xy-story/evidence/calculator-mobile.png` | matched |
| `XY-STORY:REQ-007` | through `XY-STORY:AC-001`; source no source path | matched |
| `XY-STORY:AC-001` | 'xy-story calculator acceptance › updates the display for keypad input and evaluates arithmetic' in src/App.test.jsx, run `TA-d74f056bb1bb711dc097`: passed; signed off by ashokraj2011 without a screenshot (`WIT-001`): "i am find iwh ti i ok j"; source `src/App.jsx` | missing (no evidence is recorded) |
| `XY-STORY:AC-002` | 'xy-story calculator acceptance › runs a visible scientific function from the scientific keypad' in src/App.test.jsx, run `TA-d74f056bb1bb711dc097`: passed; source `src/App.jsx` | missing (no evidence is recorded) |
| `XY-STORY:AC-003` | 'formatNumber (display formatting regression) › invariant property (200 runs): formatting preserves raw values for later operations' in src/utils/evaluator.test.js, run `TA-d74f056bb1bb711dc097`: passed; source `src/utils/evaluator.js` | matched |
| `XY-STORY:AC-004` | 'xy-story calculator acceptance › clears entered state and accepts new input afterward' in src/App.test.jsx, run `TA-d74f056bb1bb711dc097`: passed; source `src/App.jsx` | matched |
| `XY-STORY:AC-005` | 'formatNumber (display formatting regression) › invariant property (200 runs): zero denominators return recoverable errors' in src/utils/evaluator.test.js, run `TA-d74f056bb1bb711dc097`: passed; source `src/utils/evaluator.js` | matched |
| `XY-STORY:REQ-008` | through `XY-STORY:AC-001`; source `docs/stories/xy-story/evidence/calculator-mobile.png` | matched |

## Constitution conformance

No constitution article requires evidence in this Story.

## Exceptions

None recorded.

## Deviations

- GF-074572a87f76 (`src/index.css`), accepted by ashokraj2011: i am fnd with it afds dsfd
- GF-7173dee6b42a (`src/components/Header.jsx`), accepted by ashokraj2011: i am fnd with it afds dsfd
- GF-d3a8be038163 (`src/components/StandardKeypad.jsx`), accepted by ashokraj2011: i am fnd with it afds dsfd
- GF-f960de0879b7 (`src/components/Display.jsx`), accepted by ashokraj2011: i am fnd with it afds dsfd

## Self-approval disclosures

Recorded from the retained approvals. Keep every line.

- `convergence`: self-approved by ashokraj2011; not an independent review.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: convergence

<!-- source=docs/stories/xy-story/convergence/convergence.md sha256=e0aa06c6ef7c4ba115f71ba96c07baec3b5af2a7935608b0a0a532688a878fc7 status=captured projection=full representation-sha256=sha256:5dafa02d746ff461f565d20b482a2dc8583fff1796e5d6bd181a84dae92b42a9 expansion=sfref:v1:story:xy-story:11e0764cfc41558282c808c3c58875fc1956295d4f1aa79c9e97b52f85af3dbb -->

# Convergence — xy-story

> Deterministically rendered from the kernel-owned convergence projection. No model authored this artifact.

## Iteration

- Iteration: **1**
- Projection SHA-256: `8fa2951399e50cb563f173e67fb754d818b0905f5550f39db4fafe5103146d71`
- Reconciliation SHA-256: `237ce01d6129bcfebf670aa22eede64d85ccf838fca3dd1667eacef73be516c5`
- Source target: `659ef18fcf1d0a0b586de75f5f6bed9c0f9c32a3`

## Deterministic facts

- **CF-0c0616ecd958** · unclaimed-changed-path: src/components/StandardKeypad.jsx changed and no observed claim cites it; this is missing trace evidence, not a finding that the change was unplanned
- **CF-922548b6c893** · unclaimed-changed-path: src/index.css changed and no observed claim cites it; this is missing trace evidence, not a finding that the change was unplanned
- **CF-c8eb26ec954e** · unclaimed-changed-path: src/components/Display.jsx changed and no observed claim cites it; this is missing trace evidence, not a finding that the change was unplanned
- **CF-ee0010c17ba4** · unclaimed-changed-path: src/components/Header.jsx changed and no observed claim cites it; this is missing trace evidence, not a finding that the change was unplanned

## Settled by the approved plan

These changed paths no claim cites are ones the approved plan already accounts for, so no person is asked about them again.

- **CF-fcfa04dc67b1** · .nvmrc · Settled decision STL-001 · build-configuration: Pinned Node 22 in .nvmrc for Implementation's tests: Node 26.12.0 here breaks tests that use localStorage under Vitest, and Node 22.14.0 is installed.

## Assisted candidates

- No assisted candidates are bound to this iteration.

## Findings and dispositions

| Finding | Item | Clauses | Disposition | Reason |
|---|---|---|---|---|
| GF-074572a87f76 | CF-922548b6c893 | — | accepted-deviation | i am fnd with it afds dsfd |
| GF-7173dee6b42a | CF-ee0010c17ba4 | — | accepted-deviation | i am fnd with it afds dsfd |
| GF-d3a8be038163 | CF-0c0616ecd958 | — | accepted-deviation | i am fnd with it afds dsfd |
| GF-f960de0879b7 | CF-c8eb26ec954e | — | accepted-deviation | i am fnd with it afds dsfd |

## Unresolved blockers

- None.

## Allowed next actions

- `advance-to-verification`

> Exact source expansion: `sfref:v1:story:xy-story:11e0764cfc41558282c808c3c58875fc1956295d4f1aa79c9e97b52f85af3dbb`. Use `singularity-flow show sfref:v1:story:xy-story:11e0764cfc41558282c808c3c58875fc1956295d4f1aa79c9e97b52f85af3dbb --section "<heading>"` only when exact wording is needed.

## Approved phase input: verification

<!-- source=docs/stories/xy-story/verification/test-evidence.md sha256=ca0a315006eb7457955582084982d1fab749d0c205f387d6c807fb2550941708 status=captured projection=approved-summary representation-sha256=sha256:30fb9e8e99d54d0c852dc8608780f115e43dc71cb7c83e900ac08ca624cc590f brief-sha256=30fb9e8e99d54d0c852dc8608780f115e43dc71cb7c83e900ac08ca624cc590f expansion=sfref:v1:story:xy-story:ad03f67320a1ffb2e61c9e8a16d5a8cb13410c412f50f36a8cc6e26e71e5c931 -->

# Approved agent brief — Verification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `xy-story`
- Producer: `verification` generation 1
- Consumer: `release`
- Source: `docs/stories/xy-story/verification/test-evidence.md`
- Source SHA-256: `ca0a315006eb7457955582084982d1fab749d0c205f387d6c807fb2550941708`

## Summary from “Agent brief”

11 of 13 requirements verified; 1 of 1 test run passed. Recommendation: hold the release until 2 requirements are verified or decided.

## Acceptance and specification results

| Clause | Test evidence | Source | Result |
|---|---|---|---|
| `XY-STORY:REQ-001` | through `XY-STORY:AC-001` | `docs/stories/xy-story/evidence/calculator-desktop.png` | verified |
| `XY-STORY:REQ-002` | planned test `src/App.test.jsx` (run `TA-d74f056bb1bb711dc097`: passed) | `src/App.jsx` | verified |
| `XY-STORY:REQ-003` | through `XY-STORY:AC-002` | `src/App.jsx` | verified |
| `XY-STORY:REQ-004` | through `XY-STORY:AC-003` | `src/utils/evaluator.js` | verified |
| `XY-STORY:REQ-005` | through `XY-STORY:AC-005` | `src/utils/evaluator.js` | verified |
| `XY-STORY:REQ-006` | through `XY-STORY:AC-001` | `docs/stories/xy-story/evidence/calculator-mobile.png` | verified |
| `XY-STORY:REQ-007` | through `XY-STORY:AC-001` | no source path | verified |
| `XY-STORY:AC-001` | 'xy-story calculator acceptance › updates the display for keypad input and evaluates arithmetic' in src/App.test.jsx, run `TA-d74f056bb1bb711dc097`: passed; signed off by ashokraj2011 without a screenshot (`WIT-001`): "i am find iwh ti i ok j" | `src/App.jsx` | missing |
| `XY-STORY:AC-002` | 'xy-story calculator acceptance › runs a visible scientific function from the scientific keypad' in src/App.test.jsx, run `TA-d74f056bb1bb711dc097`: passed | `src/App.jsx` | missing |
| `XY-STORY:AC-003` | 'formatNumber (display formatting regression) › invariant property (200 runs): formatting preserves raw values for later operations' in src/utils/evaluator.test.js, run `TA-d74f056bb1bb711dc097`: passed | `src/utils/evaluator.js` | verified |
| `XY-STORY:AC-004` | 'xy-story calculator acceptance › clears entered state and accepts new input afterward' in src/App.test.jsx, run `TA-d74f056bb1bb711dc097`: passed | `src/App.jsx` | verified |
| `XY-STORY:AC-005` | 'formatNumber (display formatting regression) › invariant property (200 runs): zero denominators return recoverable errors' in src/utils/evaluator.test.js, run `TA-d74f056bb1bb711dc097`: passed | `src/utils/evaluator.js` | verified |
| `XY-STORY:REQ-008` | through `XY-STORY:AC-001` | `docs/stories/xy-story/evidence/calculator-mobile.png` | verified |

A source tag binds a requirement to its code; only a test result or a person's recorded sign-off above verifies it.

## Negative, regression, security, and non-functional checks

- Scanners: 4 existing finding(s) on lines this Story did not change count for nothing.
- Tests: every tagged test asserts what it checks.
- Failed runs: none.
- Residual risk: `XY-STORY:AC-001` reads missing; `XY-STORY:AC-002` reads missing

> Exact source expansion: `sfref:v1:story:xy-story:ad03f67320a1ffb2e61c9e8a16d5a8cb13410c412f50f36a8cc6e26e71e5c931`. Use `singularity-flow show sfref:v1:story:xy-story:ad03f67320a1ffb2e61c9e8a16d5a8cb13410c412f50f36a8cc6e26e71e5c931 --section "<heading>"` only when exact wording is needed.

## Approved phase input: implementation

<!-- source=docs/stories/xy-story/implementation/implementation-summary.md sha256=a81bb871548e194af08b50fa5d0b58bf90da9a8e86ab28c055bf7c59f5f957a1 status=captured projection=full representation-sha256=sha256:c10224173bef1ed07e031cc9bf1c494a09642655a58c09a480b640f264f5ec48 expansion=sfref:v1:story:xy-story:e98bd6bcdf680a372cf6b453b1ab894f5afd93b80b59ffaac56e3be5e5fa564e -->

# xy-story — Implementation Summary

## Agent brief

The calculator now uses a BA II Plus-inspired keypad and display while retaining the existing React/Vite application modes. It supports raw-result retention, calculator controls, memory and financial registers, cash-flow NPV/IRR, and responsive presentation. Use Node 22.14.0 for local Vitest runs; screenshot evidence is retained for desktop and mobile layouts.

## Changed components and decisions

* `src/App.jsx` — added calculator input/result handling, register and cash-flow actions, display-precision preservation, and powered/secondary-key actions including delete, hyperbolic/inverse trig, rounding, and date (`@clause:XY-STORY:REQ-002`, `@clause:XY-STORY:REQ-003`, `@clause:XY-STORY:REQ-004`, `@clause:XY-STORY:REQ-005`).
* `src/components/StandardKeypad.jsx` — replaced the previous keypad with the five-column BA II Plus-style grid and secondary legends (`@clause:XY-STORY:REQ-001`, `@clause:XY-STORY:REQ-003`).
* `src/components/Display.jsx` — added calculator status and powered-off presentation (`@clause:XY-STORY:REQ-002`, `@clause:XY-STORY:REQ-003`).
* `src/utils/evaluator.js` — retained raw evaluation values and added reusable core-function, viewport, NPV, and IRR helpers (`@clause:XY-STORY:REQ-004`, `@clause:XY-STORY:REQ-005`).
* `src/App.test.jsx` and `src/utils/evaluator.test.js` — added tagged interaction and deterministic generated-input checks for arithmetic, controls, precision, errors, function input, and viewport containment.

The display rounds values for presentation; subsequent operations use the raw result. Financial register and cash-flow state is held in the browser session only, consistent with the anonymous, no-server scope.

### Changes outside the plan

* `src/components/Header.jsx` — updated the visible branding to match the requested BA II Plus calculator.
* `src/index.css` — added the utility-class subset and responsive calculator styles required because the repository has no utility CSS runtime; this makes the planned layout render as an actual grid.

## Constitution articles

None: this Story pinned no constitution.

## Tests and operational notes

* `src/App.test.jsx` — tagged calculator acceptance cases cover arithmetic, scientific and secondary function use, initial-zero and raw-result retention through memory, powered-off input blocking, clear/re-entry, division-by-zero recovery, financial register storage/recall, IRR, delete, rounding, and date.
* `src/utils/evaluator.test.js` — deterministic generated values cover core-function input, display formatting, invalid/zero-denominator errors, viewport containment, and rejected NPV/IRR boundaries.
* `npm test` — 52 tests passed on Node 22.14.0 in the diagnostic run. Publication will execute the configured fresh test run.
* `npm run build` — succeeded; Vite reports a 897.59 kB minified JavaScript chunk. `npm run lint` reports repository-wide existing lint errors; no unrelated lint cleanup was included.
* Browser verification — `73 + 2 = 75`; desktop capture at 1440px and mobile capture at 375px. Mobile document width matched the viewport (375px), with no horizontal overflow.
* `.nvmrc` pins Node 22.14.0 for the configured publication test runtime.

## Learnings to carry forward

None.

> Exact source expansion: `sfref:v1:story:xy-story:e98bd6bcdf680a372cf6b453b1ab894f5afd93b80b59ffaac56e3be5e5fa564e`. Use `singularity-flow show sfref:v1:story:xy-story:e98bd6bcdf680a372cf6b453b1ab894f5afd93b80b59ffaac56e3be5e5fa564e --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->

## Verdict summary

<!-- singularity-flow:verdict-summary:start -->
Engine-written from the clause table; keep it. The table is the only place a verdict is stated.

- `XY-STORY:AC-001`: missing; no issue raised yet; implementation owns it.
- `XY-STORY:AC-002`: missing; no issue raised yet; implementation owns it.
<!-- singularity-flow:verdict-summary:end -->
