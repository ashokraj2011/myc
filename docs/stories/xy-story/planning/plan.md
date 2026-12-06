# Implementation plan — xy-story

## Agent brief

Build a React/Vite calculator using the existing keypad, display, evaluator, and utility components to reproduce the screenshot and make the visible controls operational. Verify behavior with Vitest and layout with retained desktop/mobile visual evidence. Principal risk: broad "every labeled key" scope may exceed the behavior of existing components.

## Approach

Use the existing React component structure and evaluator rather than introduce a second implementation. The code step should refine `src/App.jsx`, `src/components/ScientificKeypad.jsx`, `src/components/FinancialCalculator.jsx`, `src/components/StandardKeypad.jsx`, `src/components/Display.jsx`, and `src/utils/evaluator.js` as needed. Keep calculation logic in plain helpers where practical so Vitest can test it deterministically.

## Affected surfaces

Identify the modules, contracts, data, and interfaces this touches. Expected paths are a planning aid; the authority on what actually changed remains reconciliation `[SPK:CON-031]`.

| Surface | Change | Serves |
|---|---|---|
| `src/App.jsx` | Coordinate keypad input, display state, modes, memory, clear/delete, and reset behavior. | [XY-STORY:REQ-002], [XY-STORY:REQ-003], [XY-STORY:REQ-005] |
| `src/components/StandardKeypad.jsx` | Keep arithmetic and primary keypad layout aligned with the screenshot. | [XY-STORY:REQ-001], [XY-STORY:REQ-002] |
| `src/components/ScientificKeypad.jsx` | Wire scientific keys to the evaluator and active angle mode. | [XY-STORY:REQ-003], [XY-STORY:REQ-005] |
| `src/components/FinancialCalculator.jsx` | Preserve operational financial and statistical controls. | [XY-STORY:REQ-003] |
| `src/components/Display.jsx` | Render entered values, formatted results, and explicit errors. | [XY-STORY:REQ-004], [XY-STORY:AC-001], [XY-STORY:AC-005] |
| `src/utils/evaluator.js` | Centralize expression evaluation, formatting, conversion, and error handling. | [XY-STORY:REQ-003], [XY-STORY:REQ-004], [XY-STORY:REQ-005] |
| `src/App.css` | Preserve desktop fidelity and provide responsive mobile layout. | [XY-STORY:REQ-001], [XY-STORY:REQ-006], [XY-STORY:REQ-008] |

## Sequencing

1. Repair expression and formatting behavior in `src/utils/evaluator.js`.
2. Wire keypad, display, clear/delete, memory, scientific, and financial controls through `src/App.jsx` and existing components.
3. Adjust `src/App.css` for desktop fidelity and mobile responsiveness.
4. Add or repair focused Vitest cases in `src/App.test.jsx`, `src/utils/evaluator.test.js`, and `src/build.test.js`.
5. Run tests and build, capture approved visual evidence, and reconcile changed paths through the clause map.

## Test strategy

Vitest proves arithmetic, formatting, invalid inputs, and core controls. Screenshot-style visual acceptance uses retained desktop/mobile captures rather than suite counts.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `XY-STORY:AC-001` | `src/App.jsx` | `src/App.test.jsx` | modified | Entered digits and Enter display the requested arithmetic result. |
| `XY-STORY:AC-002` | `src/App.jsx` | `src/App.test.jsx` | modified | Selecting a valid visible core function updates the display or active state. |
| `XY-STORY:AC-003` | `src/utils/evaluator.js` | `src/utils/evaluator.test.js` | modified | Decimal display rounding leaves the internal value suitable for later operations. |
| `XY-STORY:AC-004` | `src/App.jsx` | `src/App.test.jsx` | modified | DEL and clear reset only the applicable active input and the calculator remains usable. |
| `XY-STORY:AC-005` | `src/utils/evaluator.js` | `src/utils/evaluator.test.js` | modified | Invalid and zero-division input displays an explicit error and can be cleared. |
| `XY-STORY:REQ-001` | `docs/stories/xy-story/evidence/calculator-desktop.png` | `src/App.test.jsx` | evidence | Desktop layout and key groups visually match the pinned screenshot. |
| `XY-STORY:REQ-002` | `src/App.jsx` | `src/App.test.jsx` | modified | Digit, decimal, operator, Enter, clear, and delete controls visibly update state. |
| `XY-STORY:REQ-003` | `src/App.jsx` | `src/App.test.jsx` | modified | Scientific, financial, memory, and conversion controls perform an active operation or mode. |
| `XY-STORY:REQ-004` | `src/utils/evaluator.js` | `src/utils/evaluator.test.js` | modified | Standard decimal entries format cleanly without precision artifacts in later use. |
| `XY-STORY:REQ-005` | `src/utils/evaluator.js` | `src/utils/evaluator.test.js` | modified | Invalid input and division by zero show recoverable error output. |
| `XY-STORY:REQ-006` | `docs/stories/xy-story/evidence/calculator-mobile.png` | `src/App.test.jsx` | evidence | Desktop fidelity is preserved and the mobile viewport has no horizontal overflow. |
| `XY-STORY:REQ-007` | - | `src/App.test.jsx` | test-only | npm test executes focused basic arithmetic and core control coverage. |
| `XY-STORY:REQ-008` | `docs/stories/xy-story/evidence/calculator-mobile.png` | `src/App.test.jsx` | evidence | Pointer and keyboard input remain usable in supported browser viewports. |

## Verification contracts

| Criterion | Slot | Method | Witness | Role | Required assurance |
|---|---|---|---|---|---|
| `XY-STORY:AC-001` | desktop-screen | visual | `docs/stories/xy-story/evidence/calculator-desktop.png` | primary | source-bound |
| `XY-STORY:AC-001` | arithmetic | test | `src/App.test.jsx` | primary | exact-local-observed |
| `XY-STORY:AC-001` | desktop-layout | inspection | `docs/stories/xy-story/evidence/calculator-desktop.png` | primary | source-bound |
| `XY-STORY:AC-002` | core-controls | test | `src/App.test.jsx` | primary | exact-local-observed |
| `XY-STORY:AC-002` | core-controls-screen | visual | `docs/stories/xy-story/evidence/calculator-desktop.png` | primary | source-bound |
| `XY-STORY:AC-003` | decimal-format | test | `src/utils/evaluator.test.js` | primary | exact-local-observed |
| `XY-STORY:AC-004` | clear-controls | test | `src/App.test.jsx` | primary | exact-local-observed |
| `XY-STORY:AC-005` | invalid-input | test | `src/utils/evaluator.test.js` | primary | exact-local-observed |
| `XY-STORY:AC-001` | mobile-screen | visual | `docs/stories/xy-story/evidence/calculator-mobile.png` | supporting | source-bound |

## Prior lessons addressed

- **K-29095c1206d3:** Test and build evidence will record the exact npm runtime and command in retained execution packets.
- **K-8744752e0e28:** AC-specific Vitest bindings will accompany suite counts in `src/App.test.jsx` and `src/utils/evaluator.test.js`.

## Supporting files

- `package.json` — Existing Vitest and build scripts provide npm test and build verification.

## Constitution articles

- None: this Story pinned no constitution.

## Risks and rollback

| Risk | Detection | Rollback |
|---|---|---|
| A visible control does not fit the existing model | Clause tests or visual inspection find an implemented key missing or inactive. | Reconcile the exact control gap in the code step and roll back only files changed for that control. |
| Screenshot fidelity differs on desktop or mobile | Visual evidence differs from the pinned screenshot or mobile layout overflows. | Restore the previous App/CSS changes, then amend only layout and style files. |
| Numeric rounding or errors differ across operations | Evaluator tests expose precision artifacts or non-recoverable errors. | Restore evaluator formatting/error branches and rerun evaluator and App tests. |
| npm test coverage does not reach core controls | Suite passes but AC-001 or AC-002 has no matching tagged test. | Add criterion-specific tagged tests before code publication. |


## Correctness properties

<!-- SFlow prepared one starter row per universal requirement. Fill the input domain and plain helper function, or change Kind to `example: <reason>` / `not-applicable: <reason>`. Shapes: round-trip, invariant, reference-oracle, metamorphic, invalid-input-rejection, action-sequence. -->
| Property | Validates | Kind | Input domain | Invariant |
| --- | --- | --- | --- | --- |
| P1 | `XY-STORY:AC-002` | property | Valid labeled core function keys and a plain `handleCoreFunction` helper | Every valid core-function action updates or retains a consistent display and active mode. |
| P2 | `XY-STORY:AC-003` | property | Decimal values and operations in `formatNumber` | Formatting for display does not change the internal numeric value used by later operations. |
| P3 | `XY-STORY:AC-005` | property | Invalid expressions and zero denominators in `evaluateExpression` | Every invalid input or zero division returns an explicit error and remains clearable. |
| P4 | `XY-STORY:REQ-003` | property | Valid inputs for each implemented visible function key | A supported function key produces a display or active-state change and never silently discards valid input. |
| P5 | `XY-STORY:REQ-005` | property | Invalid expressions and non-finite evaluator outputs | The evaluator returns a recoverable error state rather than a corrupt numeric result. |
| P6 | `XY-STORY:REQ-006` | property | Desktop and mobile viewport widths supported by modern browsers | The layout remains visible without horizontal overflow at each tested viewport width. |

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=docs/stories/xy-story/specification/spec.md sha256=87f0f3584ece4def8449ec7b37e4f4da9cb632a08e4211b5b14429f33836e448 status=captured projection=approved-summary representation-sha256=sha256:02dabf3679e29de4b5c7a9f87f2a16064daffab0579c091025758a796178a2a4 brief-sha256=02dabf3679e29de4b5c7a9f87f2a16064daffab0579c091025758a796178a2a4 expansion=sfref:v1:story:xy-story:2502739c91e722274e62eba2492581c64f34b918e87b2d63035b0ba1109a0f11 -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `xy-story`
- Producer: `specification` generation 1
- Consumer: `planning`
- Source: `docs/stories/xy-story/specification/spec.md`
- Source SHA-256: `87f0f3584ece4def8449ec7b37e4f4da9cb632a08e4211b5b14429f33836e448`

## Summary from “Agent brief”

Create a browser-based financial/business calculator modeled on DOC-001 and the pinned screenshot. The interface is for anonymous visitors and must reproduce the visible calculator layout on desktop while remaining usable on mobile. It must provide operational keypad and display behavior, including basic arithmetic and the visible financial, statistical, conversion, and scientific controls. The product does not require authentication or server-side account behavior.

## Actors

- **Anonymous visitor:** Opens the calculator, enters values, selects operations, and reads results. The visitor has no account or administrative authority.

## User scenarios

### S1 - Enter values and calculate

**Priority:** P1
**Actor:** Anonymous visitor
**Context:** The calculator is open and ready to accept input.

- **Given** the display is ready. **When** the visitor enters digits and a decimal point. **Then** the display shows the entered numeric value.
- **Given** two entered values are available. **When** the visitor selects an arithmetic key and presses enter. **Then** the display shows the calculated result.
- **Given** the visitor selects a scientific or financial function. **When** the function has enough entered or stored values. **Then** the display shows the function result and remains ready for subsequent input.

### S2 - Correct or clear an input

**Priority:** P1
**Actor:** Anonymous visitor
**Context:** A value or operation sequence is on the display.

- **Given** a value or operation is active. **When** the visitor selects DEL or clears the entry. **Then** the applicable input is removed or reset while unrelated state is preserved.
- **Given** the visitor selects a reset action. **When** the reset completes. **Then** the display and active calculation state return to their initial ready state.

### S3 - Handle an invalid calculation

**Priority:** P2
**Actor:** Anonymous visitor
**Context:** The visitor attempts a calculation that the browser calculator cannot evaluate.

- **Given** the visitor divides by zero. **When** the visitor requests the result. **Then** the display shows an explicit error and remains usable after the error is cleared.

## Failure and empty states

- **Empty:** On initial load, the display shows an ordinary ready numeric state rather than previously entered user data.
- **Failure:** Division by zero and other invalid operations show a clear error on the display and do not corrupt unrelated state.
- **Partial:** When a function is awaiting additional operands or mode values, the display remains usable and the next valid input is not silently discarded.

## Permissions

Not applicable: the calculator is anonymous, and no sign-in or role-based authorization is part of this change.

## Boundary conditions

- The display may represent standard JavaScript decimal values; display rounding does not alter the internal value for subsequent operations.
- Dividing by zero produces an explicit error instead of an ordinary numeric result.
- The layout must preserve the screenshot's desktop grouping and remain usable at mobile viewport widths without requiring horizontal page scrolling.
- A reset action restores the active calculation state to its initial ready state.
- Each visible labeled key must have an implemented action or mode, including the screenshot's arithmetic, financial, statistical, conversion, scientific, memory, and reset controls.

## Requirements

- The calculator UI shall reproduce the visible calculator layout and its key groups from DOC-001. *(S1)* [XY-STORY:REQ-001]
- The keypad shall accept digit, decimal, arithmetic, enter, and clear or delete input and update the display visibly. *(S1)* [XY-STORY:REQ-002]
- The visible scientific, financial, statistical, conversion, memory, and related function keys shall perform an implemented operation or mode and update the display or active state. *(S1)* [XY-STORY:REQ-003]
- The calculator shall support standard decimal number entry and display rounding without changing the internal value used for later operations. *(S1)* [XY-STORY:REQ-004]
- Division by zero and invalid function input shall show an explicit error and permit recovery through clear or reset controls. *(S3)* [XY-STORY:REQ-005]
- The calculator shall work in modern desktop and mobile browsers, preserving the screenshot's desktop appearance and avoiding layout overflow on mobile. *(S1)* [XY-STORY:REQ-006]
- The project shall include npm test coverage [scope:SRI-672815fca85c] for basic arithmetic and core calculator controls. [XY-STORY:REQ-007]

- Given a visitor enters a supported numeric sequence, pressing enter shall display the requested arithmetic result. *(S1)* [XY-STORY:AC-001]
- Given a visitor selects a visible core function key with valid input, the display or active state shall change to represent that function. *(S1)* [XY-STORY:AC-002]
- Given a valid decimal calculation is performed, the display shall be rounded only for presentation while later operations retain the internal value. *(S1)* [XY-STORY:AC-003]
- Given a calculation value or key sequence is active, selecting DEL or clear shall remove or reset the applicable input and remain ready for further use. *(S2)* [XY-STORY:AC-004]
- Given division by zero or invalid function input, the calculator shall show an explicit error and allow the user to clear or reset it. *(S3)* [XY-STORY:AC-005]

## Non-functional requirements

- The interface shall remain usable by keyboard and pointer input on supported modern desktop and mobile browsers. *(S1)* [XY-STORY:REQ-008]

## Assumptions

- The screenshot is the visual and functional reference for the calculator layout.
- "Every labeled key operational" means that each visible key is implemented as a control with the calculator behavior implied by its label and group.
- Standard JavaScript decimal behavior and display rounding are acceptable unless a later approved requirement specifies additional numeric rules.

## Out of scope

- User accounts, sign-in, and role-based permissions.
- Server-side persistence or synchronization of calculator state.
- A backend API or hosted service.
- Features outside the visible calculator controls in DOC-001.

> Exact source expansion: `sfref:v1:story:xy-story:2502739c91e722274e62eba2492581c64f34b918e87b2d63035b0ba1109a0f11`. Use `singularity-flow show sfref:v1:story:xy-story:2502739c91e722274e62eba2492581c64f34b918e87b2d63035b0ba1109a0f11 --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->
