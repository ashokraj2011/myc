# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `base-5`
- Producer: `specification` generation 1
- Consumer: `implementation`
- Source: `.sflow-state/artifacts/specification/spec.md`
- Source SHA-256: `4ccc596241aa6fe1b4b56fa84ffd2c3ab4b33504a458c37ac88a28de074beab2`

## Summary from “Agent brief”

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

## Non-functional requirements

None: the Story specifies no non-functional requirement.

## Assumptions

- The existing calculator has controls and a current-value display to which the requested button and conversion can be added.
- Existing calculator support determines whether fractional values are supported.

## Out of scope

- Performing arithmetic with base-5 operands.
- Defining fractional conversion behavior where the existing calculator does not support fractional values.
- Defining behavior for an absent current value or numeric limits not stated in the Story.
