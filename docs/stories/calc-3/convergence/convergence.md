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


<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=docs/stories/calc-3/specification/spec.md sha256=cd3a0a879f86ab666618ecd768d524be7bbd17309fff559c3f4b13fcac012978 status=captured projection=approved-summary representation-sha256=sha256:60fef4df15a32e68746b8e02d5882fbf26f2bc9a16c1ac656039f858ad9e437d brief-sha256=60fef4df15a32e68746b8e02d5882fbf26f2bc9a16c1ac656039f858ad9e437d expansion=sfref:v1:story:calc-3:2109ffd37a87e9c139b4f204ed66e9aaa56f699bde35072230677671a4f2ac3f -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `calc-3`
- Producer: `specification` generation 1
- Consumer: `convergence`
- Source: `docs/stories/calc-3/specification/spec.md`
- Source SHA-256: `cd3a0a879f86ab666618ecd768d524be7bbd17309fff559c3f4b13fcac012978`

## Summary from “Agent brief”

Create a calculator that closely matches the supplied BA II Plus-style screenshot. The user-facing result is a compact calculator with the screenshot's keypad layout, basic arithmetic behavior, a 10-digit display, clear error handling, and RESET-based state clearing. The page is available to all users with no role or permission distinction. The first implementation must keep the full visible keypad layout and provide basic arithmetic plus the clarified error, digit-limit, and reset behavior. Advanced financial and scientific calculations shown on the keypad are outside the implementation behavior unless separately specified.

## Actors

- **Calculator user:** May enter values, select calculator operations, view results, clear input or state, and use the RESET control. No authentication or elevated authority is required.
- **Automated test runner:** May execute the project's npm test command and verify observable behavior. It does not interact with the calculator through a privileged interface.

## User scenarios

### S1 — Perform a basic calculation

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator is open and the display is ready for entry.

- **Given** no calculation is in progress
  **When** the user enters a number, chooses basic arithmetic, enters another number, and confirms the operation
  **Then** the compact display shows the calculated result within the agreed 10-digit boundary.

- **Given** the display already contains a result
  **When** the user enters RESET
  **Then** the display and in-progress calculation state return to a usable initial state.

### S2 — Reuse the calculator after an invalid operation

**Priority:** P1
**Actor:** Calculator user
**Context:** The user requests an operation that cannot produce a valid result.

- **Given** a division operation has a zero divisor
  **When** the user confirms the calculation
  **Then** the display presents a clear error and no valid numeric result is retained as the answer.

- **Given** the user requests a square root of a negative number or reverses an operation without enough entries
  **When** the user confirms or executes the request
  **Then** the display presents a clear error and remains available for a subsequent entry or RESET.

### S3 — Enter at or beyond the display limit

**Priority:** P2
**Actor:** Calculator user
**Context:** The user is typing a number into the display.

- **Given** fewer than 10 significant display positions are occupied
  **When** the user enters another digit
  **Then** the display accepts the digit and updates the entered value.

- **Given** the display is at 10 positions
  **When** the user enters another digit
  **Then** the extra digit is rejected and the existing 10-position value remains visible.

## Failure and empty states

- **Empty:** Before the first entry, the display presents the calculator's idle state and there is no in-progress result.
- **Failure:** Division by zero, square root of a negative number, or an operation without enough entries produces a visible error and leaves the calculator usable.
- **Partial:** Not applicable: the pinned requirement defines no multi-stage external operation that can partially succeed.

## Permissions

Not applicable: this is a single-page, client-side calculator with no actor roles, protected resources, or administrative authority.

## Boundary conditions

- The display holds at most 10 visible digit positions. Digits entered beyond that limit are rejected and the existing display remains unchanged.
- The behavior of decimal points, number sign, and result precision follows the implementation's existing calculator conventions; no additional precision rule is specified in the pinned evidence.
- RESET clears the display and in-progress calculation state.
- Invalid operations produce an error state without retaining a bogus numeric answer.
- The advanced financial, scientific, statistical, and engineering functions printed on the screenshot keypad require separate implementation requirements; their presence in the layout does not imply behavior.

## Requirements

- The calculator interface shall closely match the supplied screenshot, including the compact TI BA II Plus-style frame, display area, and visible keypad layout. *(S1)* [CALC-3:REQ-001]
- The calculator shall support basic arithmetic entry and calculation for the operations represented by the primary keypad. *(S1)* [CALC-3:REQ-002]
- The numeric display shall show no more than 10 digit positions and shall reject an additional digit once that limit is reached. *(S3)* [CALC-3:REQ-003]
- Invalid calculations shall display a clear error and return the calculator to a usable state rather than retaining a bogus numeric result. *(S2)* [CALC-3:REQ-004]
- The RESET control shall clear the display and active calculation state. *(S1)* [CALC-3:REQ-005]
- The project's npm test command shall verify the basic calculation, error, display-limit, visual-layout, and reset acceptance behaviors. [CALC-3:AC-001] [scope:SRI-672815fca85c]
- The implementation shall preserve the supplied keypad arrangement as the visual structure of the calculator. *(S1)* [CALC-3:AC-002]

## Non-functional requirements

- The calculator shall remain usable after an invalid operation and shall not require a page reload. *(S2)* [CALC-3:REQ-006]
- The displayed interface shall remain legible and maintain the compact keypad structure across the supported viewport sizes. *(S1)* [CALC-3:REQ-007]

## Assumptions

- “npm tests” means the project's npm test script or the repository-defined equivalent that executes the test suite.
- Advanced keypad labels do not require implemented calculation behavior in this Story.
- The screenshot is a visual reference and content source; the implementation does not require textual branding assets beyond visual fidelity.

## Out of scope

- Implemented financial functions such as NPV, IRR, amortization, bonds, and payment calculations.
- Implemented scientific, statistical, and engineering programs beyond the screenshot layout.
- External API integration, persisted accounts, authentication, and server-side calculation state.
- New precision, timeout, accessibility, or localization rules not stated by pinned evidence or clarification.

> Exact source expansion: `sfref:v1:story:calc-3:2109ffd37a87e9c139b4f204ed66e9aaa56f699bde35072230677671a4f2ac3f`. Use `singularity-flow show sfref:v1:story:calc-3:2109ffd37a87e9c139b4f204ed66e9aaa56f699bde35072230677671a4f2ac3f --section "<heading>"` only when exact wording is needed.

## Approved phase input: planning

<!-- source=docs/stories/calc-3/planning/plan.md sha256=d3eb8b690bb5aec33cb516d5dca1b38f0ca1fe6a337ecb724d3fb09609451adc status=captured projection=approved-summary representation-sha256=sha256:6a379425865cd98166df24e265541c3a6642b4182742a34ffbea61c65712ac93 brief-sha256=6a379425865cd98166df24e265541c3a6642b4182742a34ffbea61c65712ac93 expansion=sfref:v1:story:calc-3:a3d1c824cc266fa828bddeedb9bf243c742c46f32c2c84a5e76ef42249817b68 -->

# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `calc-3`
- Producer: `planning` generation 1
- Consumer: `convergence`
- Source: `docs/stories/calc-3/planning/plan.md`
- Source SHA-256: `d3eb8b690bb5aec33cb516d5dca1b38f0ca1fe6a337ecb724d3fb09609451adc`

## Summary from “Agent brief”

Implement the BA II Plus-style calculator within the existing React/Vite application. Preserve the visible keypad structure, add or correct basic arithmetic and 10-position display behavior, keep invalid operations recoverable, and prove behavior through existing Vitest coverage plus visual/inspection evidence. Principal risks are degrading the existing richer calculator UI and missing visual fidelity or reset behavior.

## Test strategy

Prove each authoritative clause with the approved test or visual method. Exact test files and source paths are listed below; retained visual evidence is placed under this Story's evidence directory only after the code step produces it.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `CALC-3:AC-001` | - | `src/App.test.jsx` `src/utils/evaluator.test.js` | test-only | The test suite proves basic arithmetic, invalid-operation recovery, display limits, keypad/reset behavior. |
| `CALC-3:AC-002` | `docs/stories/calc-3/evidence/calculator-layout.png` | verification: CALC-3:AC-002 | evidence | A visual review confirms the rendered keypad arrangement matches the screenshot structure. |
| `CALC-3:REQ-001` | `docs/stories/calc-3/evidence/calculator-layout.png` | verification: CALC-3:AC-002 | evidence | The rendered calculator presents a compact calculator frame, display, and visible keypad similar to the screenshot. |
| `CALC-3:REQ-002` | `src/App.jsx` `src/utils/evaluator.js` | `src/App.test.jsx` `src/utils/evaluator.test.js` | new | Basic arithmetic entered in the keypad yields the expected result. |
| `CALC-3:REQ-003` | `src/components/Display.jsx` | `src/App.test.jsx` `src/utils/evaluator.test.js` | modified | At 10 visible positions the next digit is rejected and the existing value remains. |
| `CALC-3:REQ-004` | `src/App.jsx` `src/utils/evaluator.js` | `src/App.test.jsx` `src/utils/evaluator.test.js` | modified | Invalid operations show an error and do not retain a bogus answer. |
| `CALC-3:REQ-005` | `src/App.jsx` | `src/App.test.jsx` | modified | RESET clears the display and active calculation state. |
| `CALC-3:REQ-006` | `src/App.jsx` `src/utils/evaluator.js` | `src/App.test.jsx` `src/utils/evaluator.test.js` | modified | After an error, a subsequent entry or RESET remains usable without reload. |
| `CALC-3:REQ-007` | `docs/stories/calc-3/evidence/calculator-layout.png` | verification: CALC-3:AC-002 | evidence | The compact layout remains legible and keeps its keypad structure at supported viewport sizes. |

## Risks and rollback

- Visual changes may not match the screenshot. Detect by the captured screenshot and human visual review; roll back the CSS/component styling changes or adjust only the admitted layout.
- Rejecting the 11th digit or an invalid operation may accidentally leave stale state. Detect by Vitest interaction cases and restore the prior display state on reset or rejected input.
- Replacing existing calculator behavior beyond the pinned basic arithmetic scope could regress unrelated modes. Detect by existing suites and limit implementation changes to basic arithmetic, display, error, and reset surfaces; roll back affected evaluator/UI edits if broader regressions appear.

> Exact source expansion: `sfref:v1:story:calc-3:a3d1c824cc266fa828bddeedb9bf243c742c46f32c2c84a5e76ef42249817b68`. Use `singularity-flow show sfref:v1:story:calc-3:a3d1c824cc266fa828bddeedb9bf243c742c46f32c2c84a5e76ef42249817b68 --section "<heading>"` only when exact wording is needed.

## Approved phase input: implementation

<!-- source=docs/stories/calc-3/implementation/implementation-summary.md sha256=4913030d0e856e6c0b9bd5b8d043a2699d72f51d6ebebe258bd4bccc9b5fbd1e status=captured projection=approved-summary representation-sha256=sha256:173b6a1b3360e576b7cca1a7649cc4605cdda90c72b106683980eefef4025009 brief-sha256=173b6a1b3360e576b7cca1a7649cc4605cdda90c72b106683980eefef4025009 expansion=sfref:v1:story:calc-3:c260f0ff251a3848c6fb996f534c6bae4b629e08096342edbdb634df709b6604 -->

# Approved agent brief — Implementation

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `calc-3`
- Producer: `implementation` generation 1
- Consumer: `convergence`
- Source: `docs/stories/calc-3/implementation/implementation-summary.md`
- Source SHA-256: `4913030d0e856e6c0b9bd5b8d043a2699d72f51d6ebebe258bd4bccc9b5fbd1e`

## Summary from “Agent brief”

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

> Exact source expansion: `sfref:v1:story:calc-3:c260f0ff251a3848c6fb996f534c6bae4b629e08096342edbdb634df709b6604`. Use `singularity-flow show sfref:v1:story:calc-3:c260f0ff251a3848c6fb996f534c6bae4b629e08096342edbdb634df709b6604 --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->
