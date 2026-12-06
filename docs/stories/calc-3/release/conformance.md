<!-- singularity-flow:record-document sha256:e534671a60c25e19d73756ce6d5aa5c2491ea3ea658b3f0ff5e47038f109d379 -->
# Release conformance — calc-3

> Written by SFlow from its records. Leave it as it is: SFlow writes it again from those records when this step is published.

## Requirement trace

| Clause | Evidence | Verdict |
|---|---|---|
| `CALC-3:REQ-001` | through `CALC-3:AC-002`; source `docs/stories/calc-3/evidence/calculator-layout.png` | matched |
| `CALC-3:REQ-002` | through `CALC-3:AC-001`; source `src/App.jsx`, `src/utils/evaluator.js` | matched |
| `CALC-3:REQ-003` | through `CALC-3:AC-001`; source planned in `src/components/Display.jsx`, not observed | deviated (accepted at convergence) |
| `CALC-3:REQ-004` | through `CALC-3:AC-001`; source `src/App.jsx`, `src/utils/evaluator.js` | matched |
| `CALC-3:REQ-005` | through `CALC-3:AC-001`; source `src/App.jsx` | matched |
| `CALC-3:AC-001` | no tagged test; source no source path | missing (no evidence is recorded) |
| `CALC-3:AC-002` | visual sign-off `WIT-001` (`docs/stories/calc-3/evidence/calculator-layout.png`), confirmed by a person; inspection sign-off `WIT-002` (`src/App.css`), confirmed by a person; source `docs/stories/calc-3/evidence/calculator-layout.png` | matched |
| `CALC-3:REQ-006` | through `CALC-3:AC-001`; source `src/App.jsx`, `src/utils/evaluator.js` | matched |
| `CALC-3:REQ-007` | through `CALC-3:AC-002`; source `docs/stories/calc-3/evidence/calculator-layout.png` | matched |

Statements of the Story's sources that its scope decisions keep out of its clauses:

- `DOC-001`, informative: Screenshot 2026 12 06 at 9.53.21 AM is attached (kept on one machine)

## Constitution conformance

No constitution article requires evidence in this Story.

## Exceptions

None recorded.

## Deviations

- GF-d3a8be038163: , accepted by ashokraj2011: asdasd asd asdas fasf asfaafasf
- GF-d705b3868964: `CALC-3:REQ-003`, accepted by ashokraj2011: werwer ew rewr were ewr ewrew

## Self-approval disclosures

Recorded from the retained approvals. Keep every line.

- `planning`: self-approved by ashokraj2011; not an independent review.
- `implementation`: self-approved by ashokraj2011; not an independent review.
- `convergence`: self-approved by ashokraj2011; not an independent review.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: convergence

<!-- source=docs/stories/calc-3/convergence/convergence.md sha256=40ebb3d6e90fcf8a2cc86dd699a8db18a651b6e71bd4344d108d7612f9ed555a status=captured projection=full representation-sha256=sha256:27b602ba0ef571d6bed12b55f6e8a4714b5bd70a01df6edd4dc7049620d9d20d expansion=sfref:v1:story:calc-3:0f0978a4b1642955753fca2a6025b6299902121a0f7bb69928ee8652d3af3cf6 -->

# Convergence — calc-3

> Deterministically rendered from the kernel-owned convergence projection. No model authored this artifact.

## Iteration

- Iteration: **1**
- Projection SHA-256: `c87ffa8bdae871fe93abf8e3ef12bad6bb383e669ec3ba1a04cd016750889f4e`
- Reconciliation SHA-256: `76d198bdb51ff26875d55be1aa7fddc08091885ef908be0e361a1244b5313996`
- Source target: `45cacd785686a4f2717c4fb4eba2a35bf6978097`

## Deterministic facts

- **CF-017719359af6** · absent-observed-claim · CALC-3:REQ-003: the observed claim for CALC-3:REQ-003 records verdict 'missing', so trace evidence is incomplete
- **CF-0c0616ecd958** · unclaimed-changed-path: src/components/StandardKeypad.jsx changed and no observed claim cites it; this is missing trace evidence, not a finding that the change was unplanned

## Settled by the approved plan

These changed paths no claim cites are ones the approved plan already accounts for, so no person is asked about them again.

- **CF-fcfa04dc67b1** · .nvmrc · Settled decision STL-001 · build-configuration: Pinned Node 22 in .nvmrc for Implementation's tests: Node 26.12.0 here breaks tests that use localStorage under Vitest, and Node 22.14.0 is installed.

## Assisted candidates

- No assisted candidates are bound to this iteration.

## Findings and dispositions

| Finding | Item | Clauses | Disposition | Reason |
|---|---|---|---|---|
| GF-d3a8be038163 | CF-0c0616ecd958 | — | accepted-deviation | asdasd asd asdas fasf asfaafasf |
| GF-d705b3868964 | CF-017719359af6 | CALC-3:REQ-003 | accepted-deviation | werwer ew rewr were ewr ewrew |

## Unresolved blockers

- None.

## Allowed next actions

- `advance-to-verification`

> Exact source expansion: `sfref:v1:story:calc-3:0f0978a4b1642955753fca2a6025b6299902121a0f7bb69928ee8652d3af3cf6`. Use `singularity-flow show sfref:v1:story:calc-3:0f0978a4b1642955753fca2a6025b6299902121a0f7bb69928ee8652d3af3cf6 --section "<heading>"` only when exact wording is needed.

## Approved phase input: verification

<!-- source=docs/stories/calc-3/verification/test-evidence.md sha256=9f0360d92c378915dea90e7d2c48918147998b0f6b8bcd0ec96767ee9c83d161 status=captured projection=approved-summary representation-sha256=sha256:73e4b25a8e1a773ff589ea2b91c16cecd4dd962d5c926eddebc57346b790adab brief-sha256=73e4b25a8e1a773ff589ea2b91c16cecd4dd962d5c926eddebc57346b790adab expansion=sfref:v1:story:calc-3:f670bf16e733848a5c68aba7cfa12582a8195c5286e122429578ab9b4c73201b -->

# Approved agent brief — Verification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `calc-3`
- Producer: `verification` generation 1
- Consumer: `release`
- Source: `docs/stories/calc-3/verification/test-evidence.md`
- Source SHA-256: `9f0360d92c378915dea90e7d2c48918147998b0f6b8bcd0ec96767ee9c83d161`

## Summary from “Agent brief”

Verification records one retained implementation test run with 39 passed tests and no failures. The visual and inspection reviews for `CALC-3:AC-002` are valid and unchanged. `CALC-3:REQ-003` and `CALC-3:AC-001` remain unverified in the retained evidence, so the release should retain those risks rather than infer coverage from source shape or suite totals.

## Acceptance and specification results

| Clause | Test evidence | Source | Result |
|---|---|---|---|
| `CALC-3:REQ-001` | through `CALC-3:AC-002` | `docs/stories/calc-3/evidence/calculator-layout.png` | verified |
| `CALC-3:REQ-002` | through `CALC-3:AC-001` | `src/App.jsx`, `src/utils/evaluator.js` | verified |
| `CALC-3:REQ-003` | planned through `CALC-3:AC-001`; no observed claim in convergence evidence | `src/utils/evaluator.js`, `src/components/Display.jsx` | missing |
| `CALC-3:REQ-004` | through `CALC-3:AC-001` | `src/App.jsx`, `src/utils/evaluator.js` | verified |
| `CALC-3:REQ-005` | through `CALC-3:AC-001` | `src/App.jsx` | verified |
| `CALC-3:AC-001` | no retained criterion-specific tagged result establishes the required aggregate acceptance behavior | `src/App.test.jsx`, `src/utils/evaluator.test.js` | missing |
| `CALC-3:AC-002` | visual sign-off `WIT-001` (`docs/stories/calc-3/evidence/calculator-layout.png`), confirmed by a person; inspection sign-off `WIT-002` (`src/App.css`), confirmed by a person | `docs/stories/calc-3/evidence/calculator-layout.png` | verified |
| `CALC-3:REQ-006` | through `CALC-3:AC-001` | `src/App.jsx`, `src/utils/evaluator.js` | verified |
| `CALC-3:REQ-007` | through `CALC-3:AC-002` | `docs/stories/calc-3/evidence/calculator-layout.png` | verified |

The implementation test summary reports coverage for invalid-operation recovery, RESET, the eleventh-digit rejection, and deterministic action sequences, but the retained packet establishes only the run counts. Therefore those claims are not upgraded to criterion-specific passes without a matching retained criterion result.

The visual review `WIT-001` is bound to the unchanged `docs/stories/calc-3/evidence/calculator-layout.png` and satisfies the visual slot for `CALC-3:AC-002`. Inspection review `WIT-002` is bound to unchanged `src/App.css` and satisfies the inspection slot. The reviewed screenshot was captured at 900x1100 and covers the compact frame, display, memory strip, and four-column primary keypad structure.

Statements of the Story's sources that its scope decisions keep out of its clauses:

- `DOC-001`, informative: Screenshot 2026 12 06 at 9.53.21 AM is attached (kept on one machine)

A source tag binds a requirement to its code; only a test result or a person's recorded sign-off above verifies it.

## Negative, regression, security, and non-functional checks

- Negative behavior is represented in the implementation test summary for divide-by-zero, negative square root, incomplete expressions, invalid-operation recovery, and post-error reuse, but no separate retained criterion result establishes `CALC-3:AC-001`.
- Boundary behavior is represented in the implementation test summary for the ten-position display limit and 200 deterministic display-limit iterations, but `CALC-3:REQ-003` remains missing because its observed claim is absent.
- Regression evidence: the retained implementation run passed 39 tests with 0 failures and 0 skipped on a matching source tree. No separate build result is retained.
- Security: not applicable to the approved scope; this is a client-side calculator with no authentication, protected resources, or external service boundary.
- Non-functional visual evidence: `WIT-001` and `WIT-002` satisfy the recorded visual and inspection review slots for `CALC-3:AC-002`; no additional viewport run is retained.
- Existing scanner findings: 4 findings are on lines this Story did not change and are not attributed to this work.
- Residual risks: `CALC-3:REQ-003` and `CALC-3:AC-001` remain missing in the retained verification evidence. The Node version discrepancy and absent build result should be resolved or accepted by the responsible reviewers.

> Exact source expansion: `sfref:v1:story:calc-3:f670bf16e733848a5c68aba7cfa12582a8195c5286e122429578ab9b4c73201b`. Use `singularity-flow show sfref:v1:story:calc-3:f670bf16e733848a5c68aba7cfa12582a8195c5286e122429578ab9b4c73201b --section "<heading>"` only when exact wording is needed.

## Approved phase input: implementation

<!-- source=docs/stories/calc-3/implementation/implementation-summary.md sha256=4913030d0e856e6c0b9bd5b8d043a2699d72f51d6ebebe258bd4bccc9b5fbd1e status=captured projection=full representation-sha256=sha256:60b2b8f93f07f8ff0bd134252cb8331340f62ce3553ddc878b7116a1d03a1752 expansion=sfref:v1:story:calc-3:c260f0ff251a3848c6fb996f534c6bae4b629e08096342edbdb634df709b6604 -->

# calc-3 — Implementation Summary

## Agent brief

The calculator keeps its existing multi-mode React structure while making standard-mode
entry and error behavior match the approved calculator contract. Digit entry now enforces
the ten-digit operand limit, invalid math results are explicit and recoverable, and the
standard clear control exposes the RESET name used by the acceptance behavior. Visual
evidence was captured from the running Vite application at the authorized Story path.

## Changed components and decisions

- `src/utils/evaluator.js`: added the pure `appendDisplayInput` guard for
  `@clause:CALC-3:REQ-003`, and normalized complex/non-real math results to an explicit
  error for `@clause:CALC-3:REQ-004`. This keeps the display rule testable without coupling
  it to React and prevents `sqrt(-1)` from becoming a misleading numeric-looking result.
- `src/App.jsx`: applies the display guard and clears the stale expression after an invalid
  evaluation for `@clause:CALC-3:REQ-003`, `@clause:CALC-3:REQ-004`, and
  `@clause:CALC-3:REQ-005`; operators cannot append to an error state.
- `src/components/StandardKeypad.jsx`: labels the existing AC action as RESET for
  `@clause:CALC-3:REQ-005` while retaining the existing visible AC label and callback.
- `docs/stories/calc-3/evidence/calculator-layout.png`: captured at 900x1100 from the
  local Vite application; it verifies the compact frame, display, memory strip, and
  four-column primary keypad structure for `@clause:CALC-3:REQ-001`,
  `@clause:CALC-3:REQ-007`, and `@clause:CALC-3:AC-002`.

### Changes outside the plan

None.

## Tests and operational notes

`src/App.test.jsx` adds `@ac:CALC-3:AC-001` coverage for invalid-operation recovery,
RESET, the eleventh-digit rejection, and deterministic action sequences. The action
sequence runs 67 samples, including zero, signed values, and boundary-sized values.
`src/utils/evaluator.test.js` adds `@ac:CALC-3:AC-001` coverage for divide-by-zero,
negative square roots, incomplete expressions, and 200 deterministic display-limit
iterations covering empty, Unicode, negative, zero, and large inputs.

Diagnostic command run from the verified checkout:

`PATH=/opt/homebrew/opt/node@22/bin:$PATH npm test -- --run src/App.test.jsx src/utils/evaluator.test.js`

Result: 2 test files passed and 38 tests passed. The full repository lint command was
also run; it remains red on pre-existing unused imports and hook-rule violations in
unrelated files, plus the repository's existing evaluator escape warning. Publication
must run the governed fresh test command on the pinned Node 22 runtime.

## Learnings to carry forward

None.

## Constitution articles

None: this Story pinned no constitution.

> Exact source expansion: `sfref:v1:story:calc-3:c260f0ff251a3848c6fb996f534c6bae4b629e08096342edbdb634df709b6604`. Use `singularity-flow show sfref:v1:story:calc-3:c260f0ff251a3848c6fb996f534c6bae4b629e08096342edbdb634df709b6604 --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->

## Verdict summary

<!-- singularity-flow:verdict-summary:start -->
Engine-written from the clause table; keep it. The table is the only place a verdict is stated.

- `CALC-3:REQ-003`: deviated; no issue raised yet; specification owns it.
- `CALC-3:AC-001`: missing; no issue raised yet; implementation owns it.
<!-- singularity-flow:verdict-summary:end -->
