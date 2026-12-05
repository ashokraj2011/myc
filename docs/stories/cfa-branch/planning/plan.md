# Implementation plan — cfa-branch

## Agent brief

Use the existing React keypad callbacks and evaluator rather than introducing a new operator model. Verify or complete button-to-expression mappings, then verify evaluation semantics and error handling through the existing App and evaluator tests. Main risks are the high-complexity App keyboard path, evaluator edge cases, and angle-unit behavior.

## Approach

Inspect existing keypad labels and callback values, preserve the current UI shape, and make only the smallest mapping or evaluator corrections needed for the approved clauses. Add focused Vitest coverage for every displayed operator family, 2nd-function pairs, standard controls, angle units, invalid expressions, and history behavior. This reuses the established callback and evaluator contracts.

## Affected surfaces

The change is limited to calculator UI-to-expression mappings, evaluation behavior, and tests. No new data store, network contract, permission model, or calculator mode is planned.

| Surface | Change | Serves |
|---|---|---|
| `src/components/ScientificKeypad.jsx` | Verify scientific, grouped, constant, power/root, factorial, absolute-value, and 2nd-function callback mappings. | [CFA-BRANCH:REQ-001] |
| `src/components/StandardKeypad.jsx` | Verify digits, decimal, arithmetic, percent, negate, clear, backspace, equals, and memory mappings. | [CFA-BRANCH:REQ-002] |
| `src/App.jsx` | Verify callback integration, angle-unit propagation, history insertion, and error recovery. | [CFA-BRANCH:REQ-002], [CFA-BRANCH:REQ-003], [CFA-BRANCH:REQ-004] |
| `src/utils/evaluator.js` | Verify scientific syntax normalization, angle handling, and invalid/non-finite results. | [CFA-BRANCH:REQ-003], [CFA-BRANCH:REQ-004] |
| `src/App.test.jsx` | Test keypad mappings, display state, history, and recovery. | [CFA-BRANCH:REQ-002], [CFA-BRANCH:REQ-004], [CFA-BRANCH:AC-001] |
| `src/utils/evaluator.test.js` | Test scientific operators, angle units, and invalid expressions. | [CFA-BRANCH:REQ-001], [CFA-BRANCH:REQ-003], [CFA-BRANCH:REQ-004], [CFA-BRANCH:AC-001] |

## Sequencing

1. Verify and, if needed, correct keypad component mappings; this unblocks deterministic UI mapping tests.
2. Verify or correct App callback wiring and evaluator normalization, including angle units and error/history behavior; this unblocks end-to-end assertions.
3. Add focused tests and run the repository test and build commands; this unblocks delivery review.

## Test strategy

The authoritative proof is automated Vitest behavior coverage, with `npm run build` as a compatibility check. Each row names exact product and test files and preserves the approved test method.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `CFA-BRANCH:AC-001` | `src/components/ScientificKeypad.jsx` `src/components/StandardKeypad.jsx` `src/App.jsx` `src/utils/evaluator.js` | `src/App.test.jsx` `src/utils/evaluator.test.js` | existing | Every displayed operator maps to insertion or execution and produces the expected display or result. |
| `CFA-BRANCH:REQ-001` | `src/components/ScientificKeypad.jsx` `src/utils/evaluator.js` | `src/utils/evaluator.test.js` | existing | Scientific buttons insert expected syntax and evaluate grouped, constant, power/root, factorial, absolute, and 2nd functions. |
| `CFA-BRANCH:REQ-002` | `src/components/StandardKeypad.jsx` `src/App.jsx` | `src/App.test.jsx` | existing | Standard buttons update expression/display state, memory controls operate, and equals records successful results. |
| `CFA-BRANCH:REQ-003` | `src/App.jsx` `src/utils/evaluator.js` | `src/utils/evaluator.test.js` | existing | Trigonometric and inverse-trigonometric results follow the selected degree/radian unit. |
| `CFA-BRANCH:REQ-004` | `src/App.jsx` `src/utils/evaluator.js` | `src/App.test.jsx` `src/utils/evaluator.test.js` | existing | Invalid, incomplete, non-finite, and out-of-domain expressions show an error and create no successful history entry. |
| `CFA-BRANCH:REQ-005` | - | `src/App.test.jsx` `src/utils/evaluator.test.js` | test-only | The listed behavior and reliability constraints are covered by focused tests. |

## Verification contracts

| Criterion | Slot | Method | Witness | Role | Required assurance |
|---|---|---|---|---|---|
| `CFA-BRANCH:AC-001` | operator-mapping | test | `src/App.test.jsx` | primary | module-observed |

## Supporting files

None planned; existing package and test configuration are reused without modification.

## Constitution articles

None: this Story pinned no constitution.

## Risks and rollback

Potential regressions include incorrect callback values, degree/radian conversion errors, and changed error/history behavior. Detect these with the clause-tagged App and evaluator tests plus `npm run build`; if a test or build fails, restore the smallest changed mapping or evaluator branch and rerun targeted checks. No data migration or external rollback is required.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=docs/stories/cfa-branch/specification/spec.md sha256=558514b78c216d5943c4101dbac623311ea7b4e71fbfc81f2d320239d6edcf78 status=captured projection=approved-summary representation-sha256=sha256:bd326950a5e01cd1bbc9a3febe0096b1bbd2574f2786f851375249ca99b989b8 brief-sha256=bd326950a5e01cd1bbc9a3febe0096b1bbd2574f2786f851375249ca99b989b8 expansion=sfref:v1:story:cfa-branch:01abfdb83d99de7922d87bb7858f77e8d31f816aa425bf0474d4970916f09cc9 -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `cfa-branch`
- Producer: `specification` generation 1
- Consumer: `planning`
- Source: `docs/stories/cfa-branch/specification/spec.md`
- Source SHA-256: `558514b78c216d5943c4101dbac623311ea7b4e71fbfc81f2d320239d6edcf78`

## Summary from “Agent brief”

The calculator shall include the complete operator set already represented in the scientific keypad and standard-keypad controls. The user can enter numbers, constants, grouped expressions, trigonometric and inverse-trigonometric functions, logarithms, powers, roots, factorial, absolute value, arithmetic operators, memory controls, percent, negate, clear, backspace, and equals. Each control shall map to the existing expression/evaluation path, and every operator mapping shall have a testable observable result. This Story does not add a new calculator mode or new user roles.

## Actors

- **Calculator user:** May enter expressions and activate any calculator control. This actor needs no special role or permission.
- **Test runner:** May verify operator mappings and evaluation outcomes. It has no UI authority beyond executing and reporting tests.

## User scenarios

### S1 — Enter and evaluate a scientific expression

**Priority:** P1
**Actor:** Calculator user
**Context:** Scientific mode is open and the display has no current expression.

- **Given** no expression is present
  **When** the user selects a scientific function button and supplies its operand
  **Then** the expression includes the corresponding function syntax and equals produces the evaluated result.

- **Given** an expression is partially entered
  **When** the user selects parentheses or the 2nd toggle
  **Then** the expression or alternate function label is updated without clearing unrelated input.

### S2 — Use every keypad operator mapping

**Priority:** P1
**Actor:** Calculator user
**Context:** Standard or scientific keypad controls are visible.

- **Given** a control is displayed
  **When** the user activates that control
  **Then** it performs the action assigned to that control and leaves the display in a valid, observable state.

- **Given** a calculation is complete
  **When** the user activates equals
  **Then** the result is displayed and a successful history entry is retained.

### S3 — Recover from an invalid or incomplete expression

**Priority:** P2
**Actor:** Calculator user
**Context:** An expression cannot be evaluated.

- **Given** the expression is incomplete or invalid
  **When** the user activates equals
  **Then** the calculator displays an error state and does not add a successful history entry.

- **Given** the display is in an error state
  **When** the user activates AC or starts a new expression
  **Then** the expression and result return to normal entry behavior.

## Failure and empty states

- **Empty:** With no expression, equals does not create a result or history entry.
- **Failure:** An invalid, incomplete, non-finite, or out-of-domain expression produces the existing error state and no successful history entry.
- **Partial:** A scientific or inverse function may be inserted before its operand; it remains incomplete until the operand and closing parenthesis are present.

## Permissions

- Calculator and test-runner actions require no application permissions.
- Any actor can see normal expressions and results.
- No role is permitted to bypass validation or suppress evaluation errors.

## Boundary conditions

- The scientific keypad includes parentheses, π, e, sin/cos/tan, sin⁻¹/cos⁻¹/tan⁻¹, log/ln, 10ˣ/eˣ, x², xʸ, square root, factorial, and absolute value.
- The 2nd toggle changes the paired controls: sin to sin⁻¹, cos to cos⁻¹, tan to tan⁻¹, log to 10ˣ, and ln to eˣ.
- The standard keypad includes digits 0-9, decimal point, plus, minus, multiply, divide, percent, negate, equals, clear, backspace, and MC/MR/M+/M- memory controls.
- Invalid, incomplete, NaN, infinite, or out-of-domain evaluations have no successful history entry.
- The configured history limit remains 50 entries; a successful new entry replaces the oldest entry after that limit.

## Requirements

- The scientific keypad shall map each displayed button to the expression syntax expected by the evaluator, including grouped and alternate 2nd-function modes. *(S1)* [CFA-BRANCH:REQ-001] [scope:SRI-026cd3acc287]
- The standard keypad shall map digits, decimal point, arithmetic operators, percent, negate, equals, clear, backspace, and memory controls to observable expression or display behavior. *(S1, S2)* [CFA-BRANCH:REQ-002]
- Angle-based trigonometric functions shall use the selected degree/radian angle unit, and inverse trig functions shall return in the selected mode. *(S1)* [CFA-BRANCH:REQ-003]
- Invalid or incomplete expressions shall produce an error state and shall not be recorded as successful history entries. *(S3)* [CFA-BRANCH:REQ-004]
- Every operator mapping represented by the scientific and standard keypad shall have a passing behavior test covering insertion or execution and the resulting display or result. *(S1, S2)* [CFA-BRANCH:AC-001]

## Non-functional requirements

- None beyond the behavior, reliability, and testability requirements listed above. [CFA-BRANCH:REQ-005]

## Assumptions

- “CFA type operators” is interpreted as the complete operator set visibly implemented by the existing scientific and standard keypads evidenced in the repository.
- Operator behavior is driven by the existing expression and evaluator layer; no new operator syntax or external service is assumed.

## Out of scope

- Adding new operator categories not represented in the existing scientific or standard keypad.
- Redesigning the calculator layout, adding a new mode, or changing the existing history UI.
- Modifying approved pinned Story intent or inventing a replacement meaning for CFA.

> Exact source expansion: `sfref:v1:story:cfa-branch:01abfdb83d99de7922d87bb7858f77e8d31f816aa425bf0474d4970916f09cc9`. Use `singularity-flow show sfref:v1:story:cfa-branch:01abfdb83d99de7922d87bb7858f77e8d31f816aa425bf0474d4970916f09cc9 --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->
