# Specification — cfa-branch

## Agent brief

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

## Scenario coverage

| Clause | Scenario | Outcome |
|---|---|---|
| `CFA-BRANCH:REQ-001` | S1 | success |
| `CFA-BRANCH:REQ-002` | S1 | success |
| `CFA-BRANCH:REQ-002` | S2 | success |
| `CFA-BRANCH:REQ-003` | S2 | boundary |
| `CFA-BRANCH:REQ-004` | S3 | failure |
| `CFA-BRANCH:REQ-005` | S1 | success |
| `CFA-BRANCH:AC-001` | S1 | success |
| `CFA-BRANCH:AC-001` | S2 | success |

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

## Verification intent

| Clause | Methods | Criterion |
|---|---|---|
| `CFA-BRANCH:REQ-001` | test | - |
| `CFA-BRANCH:REQ-002` | test | - |
| `CFA-BRANCH:REQ-003` | test | - |
| `CFA-BRANCH:REQ-004` | test | - |
| `CFA-BRANCH:REQ-005` | test | - |
| `CFA-BRANCH:AC-001` | test | `CFA-BRANCH:AC-001` |

## Non-functional requirements

- None beyond the behavior, reliability, and testability requirements listed above. [CFA-BRANCH:REQ-005]

## Constitution articles

- None: this Story pinned no constitution.

## Assumptions

- “CFA type operators” is interpreted as the complete operator set visibly implemented by the existing scientific and standard keypads evidenced in the repository.
- Operator behavior is driven by the existing expression and evaluator layer; no new operator syntax or external service is assumed.

## Out of scope

- Adding new operator categories not represented in the existing scientific or standard keypad.
- Redesigning the calculator layout, adding a new mode, or changing the existing history UI.
- Modifying approved pinned Story intent or inventing a replacement meaning for CFA.

## Sources

- DOC-001 — Pinned Story source in `.sflow-state/source.json`: “Have all the CFA type operators in the calucator”; acceptance: “You need to map each of buttons and test it out”.
- DOC-002 — Repository scientific keypad: `src/components/ScientificKeypad.jsx`.
- DOC-003 — Repository standard keypad: `src/components/StandardKeypad.jsx`.
- DOC-004 — Repository expression evaluator: `src/utils/evaluator.js`.
