# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `opt-story`
- Producer: `specification` generation 1
- Consumer: `implementation`
- Source: `singularity/work-items/opt-story/artifacts/specification/spec.md`
- Source SHA-256: `bc8753c258d5ee689ddd3f8dfda3fbb2f6ddbbb3b7dd86d3734127b9c05debe1`

## Summary from “Agent brief”

Add a binary conversion button for a calculator user. It converts the current displayed non-negative whole number and displays its binary representation in the same display. Invalid or unsupported input produces an error. Playwright coverage must demonstrate that 2 converts to 10. Negative and fractional conversions are outside the supported domain.

## Actors

The calculator user can enter a value and invoke the binary conversion button. No new roles or permissions are specified.

## User scenarios

### S1 — Convert a displayed whole number

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator displays a non-negative whole number.

- **Given** the display contains 2
  **When** the user activates the binary conversion button
  **Then** the same display shows 10.
- **Given** the display contains 5
  **When** the user activates the binary conversion button
  **Then** the same display shows 101.

### S2 — Convert zero

**Priority:** P1

- **Given** the display contains 0
  **When** the user activates the binary conversion button
  **Then** the same display shows 0.

### S3 — Reject invalid or unsupported input

**Priority:** P1

- **Given** the display contains a negative number
  **When** the user activates the binary conversion button
  **Then** an error is shown.
- **Given** the display contains a fractional number
  **When** the user activates the binary conversion button
  **Then** an error is shown.
- **Given** the display contains an invalid value
  **When** the user activates the binary conversion button
  **Then** an error is shown.

## Failure and empty states

- **Empty:** An empty display is invalid input and results in an error when conversion is requested.
- **Failure:** Invalid, negative, or fractional input produces an error; its wording is not prescribed.
- **Partial:** Not applicable: this is a single conversion action.

## Permissions

Calculator users may invoke conversion. No additional permission or role is specified for this action.

## Boundary conditions

Zero is included. Negative numbers, fractional numbers and invalid values are outside the supported input domain and produce an error. The Story specifies no numeric maximum or timeout.

## Requirements

- A binary conversion button converts the currently displayed non-negative whole number to base two and shows the result in the same calculator display. *(S1, S2)* [OPT-STORY:REQ-001]
- Invoking the conversion button on invalid or unsupported input shows an error. *(S3)* [OPT-STORY:REQ-002]

- A Playwright test exercises the button with displayed input 2 and verifies that the display shows 10. [scope:SRI-4a85034273d9] *(S1)* [OPT-STORY:AC-001]
- With displayed input 0, activating the button shows 0 in the display. *(S2)* [OPT-STORY:AC-002]
- Activating the button with a negative, fractional or invalid displayed value shows an error. *(S3)* [OPT-STORY:AC-003]
- With displayed input 5, activating the button shows 101 in the display. *(S1)* [OPT-STORY:AC-004]

## Non-functional requirements

None for this change.

## Assumptions

The calculator has a display that can provide the current input and show the result.

## Out of scope

Conversion of negative numbers or fractions is not supported. This Story does not prescribe error wording or add new roles.
