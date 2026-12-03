# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `state-story`
- Producer: `specification` generation 2
- Consumer: `implementation`
- Source: `docs/stories/state-story/specification/spec.md`
- Source SHA-256: `8b94cd880f04ff345867f2168664e0fdb1c43282632006b04bf398b4c8ff27af`

## Summary from “Agent brief”

Add a binary-conversion button to the calculator keyboard. When used with a displayed nonnegative whole number, it replaces the displayed value with that number's binary representation. The required example is 2 becoming 10. Verification includes the npm test suite and a screenshot showing 10 after converting 2.

## Actors

**Calculator user:** uses the calculator keyboard and can activate the binary-conversion button.

## User scenarios

### S1 — Convert the displayed value

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator displays the value 2.

- **Given** the calculator display is 2
  **When** the calculator user activates the binary-conversion button
  **Then** the display shows 10

## Failure and empty states

- The pinned request and clarification do not specify failure, empty, or partial-conversion behavior.

## Permissions

No role-based permission or authorization behavior is specified for the calculator user or this action.

## Boundary conditions

- The clarified conversion scope is nonnegative whole numbers currently shown on the display.
- Behavior for negative, fractional, or absent display values is not specified by this Story.

## Requirements

- The calculator keyboard provides a button for binary conversion. When activated while a nonnegative whole number is displayed, the button replaces the displayed value with its binary representation. *(S1)* [STATE-STORY:REQ-001] [scope:SRI-0e661187eaf1]

- The npm test suite verifies that converting the displayed value 2 produces 10, and a screenshot shows 10 on the calculator display after that conversion. *(S1)* [STATE-STORY:AC-001]

## Non-functional requirements

None for this change.

## Assumptions

The calculator already displays the numeric value that the user will convert.
The control's exact label and placement within the keyboard are not specified.

## Out of scope

- Conversion of negative or fractional values.
- Behavior when the display has no value.
- Conversion formats other than binary.
