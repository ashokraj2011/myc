# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `achan`
- Producer: `specification` generation 1
- Consumer: `implementation`
- Source: `docs/stories/achan/specification/spec.md`
- Source SHA-256: `902a91abe13d1a84199619151722cff0d1de78f7c04e21a118b2ccdd48641fd4`

## Summary from “Agent brief”

Add a binary conversion control to the calculator keyboard. A calculator user can convert the currently displayed non-negative whole number to its base-2 representation, replacing the displayed value. The control is disabled for negative or fractional values. Acceptance requires the npm test suite and a screenshot showing 2 converted to 10. Conversion of unsupported values is excluded.

## Actors

The calculator user enters or views a value and invokes the binary conversion control. No separate administrative role or authorization is specified.

## User scenarios

### S1 — Convert a supported displayed value to binary

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator displays a non-negative whole number.

- **Given** the calculator displays the non-negative whole number 2
  **When** the user taps the binary conversion control on the calculator keyboard
  **Then** the displayed value is replaced by its binary representation, 10

### S2 — Unsupported displayed values

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator displays a negative or fractional value.

- **Given** the calculator displays a negative or fractional value
  **When** the calculator keyboard presents the binary conversion control
  **Then** the control is disabled

## Failure and empty states

- **Empty:** No record collection is involved; behavior for an empty calculator display is not specified by this Story.
- **Failure:** No external dependency or user-facing failure behavior is specified.
- **Partial:** Not applicable; the operation changes one displayed value and no multi-step partial operation is specified.

## Permissions

No separate access-control rules are specified. The calculator user may use the control as part of ordinary calculator interaction.

## Boundary conditions

The supported input domain is non-negative whole numbers. The control is disabled when the displayed value is negative or fractional. No further numeric limit or timing guarantee is specified.

## Requirements

- The calculator keyboard provides an enabled binary conversion control while the displayed value is a non-negative whole number. *(S1)* [ACHAN:REQ-001]
- When invoked for a non-negative whole number, the control replaces the displayed value with that value's base-2 representation; for example, 2 becomes 10. *(S1)* [ACHAN:REQ-002]
- The calculator keyboard disables the binary conversion control while the displayed value is negative or fractional. *(S2)* [ACHAN:REQ-003]

- The repository's npm test suite passes, and a screenshot shows the calculator's binary value 10 for input 2. *(S1)* [ACHAN:AC-001] [scope:SRI-0e661187eaf1]

## Non-functional requirements

None for this change.

## Assumptions

The calculator has a current displayed numeric value and a keyboard control surface. Binary conversion applies to the current displayed value.

## Out of scope

Conversion of negative or fractional values is not supported; the control is disabled for those values. No conversion format other than binary is requested.
