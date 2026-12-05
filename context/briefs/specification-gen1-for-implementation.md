# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `achan-2`
- Producer: `specification` generation 1
- Consumer: `implementation`
- Source: `docs/stories/achan-2/specification/spec.md`
- Source SHA-256: `6b059926cc5752f38f3cf4cfc9a5329670546c9941c7e0d99d2d88f8f2438c2b`

## Summary from “Agent brief”

Add a binary-conversion button to the calculator keyboard. A calculator user applies it to the current displayed value; conversion produces that value in binary in the display. Support calculator values generally, with 2→10 as the explicitly required example. Verify the conversion with a test and provide a screenshot showing 10 after converting 2.

## Actors

- Calculator user: enters or otherwise obtains a value in the calculator and activates the binary-conversion button.

## User scenarios

### S1 — Convert the current calculator value to binary

**Priority:** P1  
**Actor:** Calculator user  
**Context:** A current value is displayed by the calculator.

- **Given** the calculator displays the value 2
  **When** the user activates the binary-conversion button
  **Then** the display shows 10.

- **Given** the calculator displays another value
  **When** the user activates the binary-conversion button
  **Then** the display shows that current value in binary.

## Failure and empty states

- **Empty:** No separate empty-state behavior is specified; conversion applies to the current displayed value.
- **Failure:** No conversion-failure behavior is specified by the Story or clarification.
- **Partial:** No partial-completion behavior is specified.

## Permissions

The calculator user may activate the button. No additional roles or authority restrictions are specified.

## Boundary conditions

General calculator values are in scope. The required concrete example is 2 converting to 10. No value range, precision, signed-number, or invalid-input behavior is specified.

## Requirements

- Provide a binary-conversion button in the calculator keyboard that acts on the current displayed value. *(S1)* [ACHAN-2:REQ-001]
- On activation, convert the current displayed calculator value to binary and show the result in the display; support values generally, not only the example 2. *(S1)* [ACHAN-2:REQ-002]
- A test demonstrates that converting displayed value 2 results in displayed value 10, and a screenshot shows 10 after that conversion. This fulfills the Story's explicit acceptance request [scope:SRI-0e661187eaf1]. *(S1)* [ACHAN-2:AC-001]

## Non-functional requirements

None for this change.

## Assumptions

- The calculator's displayed value is the value the user intends to convert.
- The binary result replaces the current display value.

## Out of scope

- Defining behavior for unsupported or invalid values, precision and formatting rules beyond the specified example.
- Other numeral-base conversions or changes to calculator operations unrelated to binary conversion.
