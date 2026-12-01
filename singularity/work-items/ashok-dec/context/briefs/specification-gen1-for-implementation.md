# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `ashok-dec`
- Producer: `specification` generation 1
- Consumer: `implementation`
- Source: `singularity/work-items/ashok-dec/artifacts/specification/spec.md`
- Source SHA-256: `d2a743cbd13a5b68c163fca185fe33c8b7e2992081928ed7bbb312108b6e7526`

## Summary from “Agent brief”

The calculator will add a binary-conversion control that converts the decimal integer currently displayed in the calculator result. A user selects the control after entering or obtaining a valid displayed integer; the result area is replaced with the corresponding binary string. Invalid or non-integer displayed values leave conversion unavailable by disabling the control. The change covers general decimal-to-binary conversion, npm test coverage, and screenshot evidence for decimal 2 producing 10.

## Actors

The calculator user is the only actor. The user may enter or obtain a value in the calculator and may activate conversion controls available for the current displayed value.

## User scenarios

### S1 — Convert a valid displayed decimal integer

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator displays a valid decimal integer.

- **Given** the calculator is displaying the decimal integer 2
  **When** the user activates the binary conversion button
  **Then** the calculator replaces the displayed current value with `10`

- **Given** the calculator is displaying another valid decimal integer
  **When** the user activates the binary conversion button
  **Then** the calculator replaces the displayed current value with that integer's binary representation

### S2 — Reject conversion when the displayed value is invalid

**Priority:** P2
**Actor:** Calculator user
**Context:** The calculator displays a value that is not a valid decimal integer.

- **Given** the calculator displays a non-integer or otherwise invalid value
  **When** the user views the binary conversion control
  **Then** the control is disabled

- **Given** a previously valid displayed integer has become invalid
  **When** the invalid state is reflected by the calculator
  **Then** the binary conversion control is disabled and the displayed value is not replaced

## Failure and empty states

- **Empty:** No conversion occurs when no displayed value is available; the binary conversion control is disabled.
- **Failure:** Invalid or non-integer displayed values do not replace the current result and leave the binary conversion control disabled.
- **Partial:** Not applicable: conversion of a single displayed integer is atomic; there is no partial conversion state.

## Permissions

Not applicable: the calculator exposes the conversion control to the user without a role or permission distinction.

## Boundary conditions

The conversion input is the decimal integer currently displayed by the calculator. General decimal-to-binary conversion applies only to valid decimal integers; non-integer values have no conversion action. No numeric magnitude limit is established by the pinned source, so the implementation must use the calculator's supported integer range and must not silently truncate conversion outside that range. The displayed result is replaced only after a valid conversion is produced.

## Requirements

- The calculator shall expose a binary conversion button and convert the decimal integer currently displayed when the button is activated. *(S1)* [ASHOK-DEC:REQ-001]
- Converting a valid decimal integer shall replace the calculator's current result with the integer's binary representation. *(S1)* [ASHOK-DEC:REQ-002]
- The binary conversion button shall be disabled whenever the displayed value is unavailable, invalid, or not an integer. *(S2)* [ASHOK-DEC:REQ-003]
- The pinned acceptance evidence requires npm test coverage and screenshot evidence showing decimal 2 converted to binary `10`. *(S1)* [scope:SRI-0e661187eaf1] [ASHOK-DEC:REQ-004]

- When decimal 2 is the currently displayed value and the enabled binary conversion button is activated, the calculator shall replace it with `10`, with npm test coverage and screenshot evidence for this result. *(S1)* [scope:SRI-0e661187eaf1] [ASHOK-DEC:AC-001]
- When another valid decimal integer is displayed, activating the enabled binary conversion button shall replace it with the correct binary representation. *(S1)* [ASHOK-DEC:AC-002]
- When the displayed value is invalid or non-integer, the binary conversion button shall remain disabled and shall not replace the displayed value. *(S2)* [ASHOK-DEC:AC-003]

## Non-functional requirements

None for this change. The pinned request establishes observable behavior and evidence requirements but no latency, throughput, availability, accessibility, privacy, or retention threshold.

## Assumptions

The calculator already has a displayed current value that can be interpreted as a decimal integer. The new control operates on that existing value rather than on a separate input field. The implementation will use the calculator's supported integer range.

## Out of scope

The change does not add a separate decimal input field, add a distinct read-only output area, or define a custom numeric range beyond the calculator's existing integer support.
