<!-- singularity-flow:record-document sha256:293265a233303a4dd47afad8a7b3d45128adb27492f80afe0164f1236e4bedec -->
# calc-3 — Verification Evidence

> Written by SFlow from its records. Leave it as it is: SFlow writes it again from those records when this step is published.

## Agent brief

Verification records one retained implementation test run with 39 passed tests and no failures. The visual and inspection reviews for `CALC-3:AC-002` are valid and unchanged. `CALC-3:REQ-003` and `CALC-3:AC-001` remain unverified in the retained evidence, so the release should retain those risks rather than infer coverage from source shape or suite totals.

## Commands and environment

| Command | Step | Run | Result | Tests | Environment |
|---|---|---|---|---|---|
| `PATH=/opt/homebrew/opt/node@22/bin:$PATH npm test -- --run src/App.test.jsx src/utils/evaluator.test.js` | implementation | `TA-4446bc8f0181b05553b2` (`.-node-tests`) | passed | 39 passed, 0 failed, 0 skipped | retained record: Node 26.12.0, darwin, arm64 |

The retained execution packet is bound to the current source tree and is reusable for this verification step. The approved implementation summary reports Node 22.14.0 for the diagnostic command, while the retained execution record reports Node 26.12.0; this environment discrepancy is recorded without relabeling either result. No build result is retained. The governed publication check is expected to run the repository's configured fresh verification command.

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

## Upstream discrepancies

- The retained implementation execution record identifies Node 26.12.0, while the approved implementation summary identifies Node 22.14.0 as the pinned diagnostic environment. This is a provenance discrepancy only; neither result is rewritten.
- The planning input calls for the npm test command to prove `CALC-3:AC-001`, but the retained packet does not contain a criterion-specific result for that acceptance clause. This verification report preserves the missing result.

## Constitution articles

None: this Story pinned no constitution.

## Learnings to carry forward

- Keep criterion-specific test-result bindings in the retained execution packet; suite counts alone do not establish an acceptance-clause verdict.
- Record the exact runtime used by governed execution and the planned build outcome so later verification can reconcile environment and build evidence.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=docs/stories/calc-3/specification/spec.md sha256=cd3a0a879f86ab666618ecd768d524be7bbd17309fff559c3f4b13fcac012978 status=captured projection=approved-summary representation-sha256=sha256:b26252a891705c0c6aacd3fe97af5f8e2f79f50287c71fe27e315ba22c3a8378 brief-sha256=b26252a891705c0c6aacd3fe97af5f8e2f79f50287c71fe27e315ba22c3a8378 expansion=sfref:v1:story:calc-3:2109ffd37a87e9c139b4f204ed66e9aaa56f699bde35072230677671a4f2ac3f -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `calc-3`
- Producer: `specification` generation 1
- Consumer: `verification`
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

<!-- source=docs/stories/calc-3/planning/plan.md sha256=d3eb8b690bb5aec33cb516d5dca1b38f0ca1fe6a337ecb724d3fb09609451adc status=captured projection=approved-summary representation-sha256=sha256:fa124ef92fc58aa220ec95ab585ef3a69a22be09f4c461574fce2787590512b5 brief-sha256=fa124ef92fc58aa220ec95ab585ef3a69a22be09f4c461574fce2787590512b5 expansion=sfref:v1:story:calc-3:a3d1c824cc266fa828bddeedb9bf243c742c46f32c2c84a5e76ef42249817b68 -->

# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `calc-3`
- Producer: `planning` generation 1
- Consumer: `verification`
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

<!-- source=docs/stories/calc-3/implementation/implementation-summary.md sha256=4913030d0e856e6c0b9bd5b8d043a2699d72f51d6ebebe258bd4bccc9b5fbd1e status=captured projection=approved-summary representation-sha256=sha256:4617c84efda3f55f92e6a4ce1e93474e3e34e51d534ed3c6ee5b2e6327538d4f brief-sha256=4617c84efda3f55f92e6a4ce1e93474e3e34e51d534ed3c6ee5b2e6327538d4f expansion=sfref:v1:story:calc-3:c260f0ff251a3848c6fb996f534c6bae4b629e08096342edbdb634df709b6604 -->

# Approved agent brief — Implementation

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `calc-3`
- Producer: `implementation` generation 1
- Consumer: `verification`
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
