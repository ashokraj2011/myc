# Specification — base-5

## Agent brief

Add a Base 5 button beside the existing calculator controls. When activated, it displays the calculator's current value in base 5. Unit tests must cover zero, positive and negative values, and fractional values when supported. This Story does not request arithmetic using base-5 operands.

## Actors

- Calculator user: enters or views a value and activates the Base 5 button.

## User scenarios

### S1 — Display the current value in base 5

**Priority:** P1  
**Actor:** Calculator user  
**Context:** A current value is displayed by the calculator.

- **Given** the calculator displays a current value  
  **When** the user activates the clearly labeled Base 5 button beside the existing calculator controls  
  **Then** the current value is displayed in base 5.

### S2 — Verify supported numeric values

**Priority:** P1  
**Actor:** Calculator user  
**Context:** The calculator and its unit-test environment support the value being tested.

- **Given** the current value is zero, positive, or negative  
  **When** the Base 5 conversion is exercised  
  **Then** unit tests verify the displayed base-5 value for that input.

- **Given** the calculator supports fractional values  
  **When** a fractional current value is converted  
  **Then** a unit test verifies its displayed base-5 value.

## Failure and empty states

- **Empty:** Not specified by the Story; behavior when there is no current value is not changed by this specification.
- **Failure:** Not specified by the Story; no new error behavior is required.
- **Partial:** Not applicable; the requested outcome is a single conversion and display.

## Scenario coverage

| Clause | Scenario | Outcome |
|---|---|---|
| `BASE-5:REQ-001` | S1 | success |
| `BASE-5:REQ-002` | S1 | success |
| `BASE-5:AC-001` | S2 | success |

## Permissions

Not applicable: this is a calculator UI action available to its user; no distinct permission model is requested.

## Boundary conditions

- Unit tests cover zero, positive and negative values.
- Fractional values are covered only if the existing calculator supports them; unsupported numeric cases are deferred.
- Other numeric limits and special values are not specified by the Story.

## Requirements

- The calculator provides a clearly labeled Base 5 button beside its existing controls; activating it displays the current value in base 5. *(S1)* [BASE-5:REQ-001]
- The conversion represents the calculator's current value in base 5, rather than performing arithmetic with base-5 operands. *(S1)* [BASE-5:REQ-002]
- Unit tests verify conversion of zero, positive and negative values, and fractional values if supported by the existing calculator. *(S2)* [BASE-5:AC-001] [scope:SRI-302075ced360]

## Executable rules

None: this Story specifies UI behavior and test coverage, not a public calculation invariant or a complete numeric input domain.

## Verification intent

| Clause | Methods | Criterion |
|---|---|---|
| `BASE-5:REQ-001` | test | - |
| `BASE-5:REQ-002` | test | - |
| `BASE-5:AC-001` | test | `BASE-5:AC-001` |

## Non-functional requirements

None: the Story specifies no non-functional requirement.

## Constitution articles

None: this Story pinned no constitution.

## Assumptions

- The existing calculator has controls and a current-value display to which the requested button and conversion can be added.
- Existing calculator support determines whether fractional values are supported.

## Out of scope

- Performing arithmetic with base-5 operands.
- Defining fractional conversion behavior where the existing calculator does not support fractional values.
- Defining behavior for an absent current value or numeric limits not stated in the Story.

## Sources

- Pinned Story `base-5`: “need a button for base 5 operator”; acceptance criterion: “unit tests”.
- Recorded specification clarification, generation 1: convert the current calculator value to base 5; place a clearly labeled button beside existing controls and display the converted value on activation; test zero, positive, negative and supported fractional values, deferring unsupported cases.

<!-- singularity-flow:planning-clarifications:start -->
## Planning clarifications

> Answers people gave during `planning` (through version 1), recorded with `clarification record`. SFlow writes this block; a new answer is a new clarification, never an edit here.

- **Q-001:** The Standard keypad is reused in Scientific mode; this determines whether the button is wired in both modes or only Standard. _(version 1)_
  - **Answer:** Standard and Scientific modes (recommended: use the shared keypad)
- **Q-002:** When an expression is being edited, the display shows that expression and a separate result. Which value should the button convert? _(version 1)_
  - **Answer:** The displayed result value (recommended)
- **Q-003:** How should the app represent the converted value while preserving ordinary calculator behavior? _(version 1)_
  - **Answer:** Show the base-5 value in the result display until the next calculator action (recommended)
- **Q-004:** This determines the conversion contract and corresponding unit-test expectations: how should the conversion display fractional base-5 values, given that some decimal fractions have repeating base-5 expansions (for example, 0.1)? _(version 1)_
  - **Answer:** Show up to 10 base-5 fractional digits, rounding the last digit (recommended for bounded output)
<!-- singularity-flow:planning-clarifications:end -->
