# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `love-gem`
- Producer: `specification` generation 1
- Consumer: `implementation`
- Source: `singularity/work-items/love-gem/artifacts/specification/spec.md`
- Source SHA-256: `d9a60228fbcb244f63147c27571a02a57a647606362f152e8164ec7b881f19c7`

## Summary from “Agent brief”

The calculator keyboard currently lacks a direct binary conversion control; this Story adds a user-facing keyboard control labeled `BIN`. A calculator user may activate it while an integer is shown in the display; the control converts the current integer value to its binary representation and displays that result. The accepted integer boundary includes zero, while fractional or nonnumeric display states, other number bases, separate input modes, and signed-number formatting are out of scope. The Story requires npm tests and screenshot evidence showing that decimal 2 displays as 10.

## Actors

The calculator user can view the display and activate controls in the calculator keyboard. No separate role or authority is specified.

## User scenarios

### S1 — Convert a displayed integer to binary

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator display contains an integer.

- **Given** the calculator display shows 2
  **When** the user activates the BIN control
  **Then** the displayed value is 10

- **Given** the calculator display shows 0
  **When** the user activates the BIN control
  **Then** the displayed value remains 0 in binary

### S2 — Verify the keyboard control and conversion evidence

**Priority:** P2
**Actor:** Calculator user
**Context:** The calculator keyboard is visible.

- **Given** the keyboard is displayed
  **When** the user inspects its controls
  **Then** a control labeled BIN is present for binary conversion

- **Given** a test suite run and a visual capture of the 2-to-10 conversion
  **When** the accepted npm test and screenshot evidence are reviewed
  **Then** the evidence shows the binary value 10 for decimal 2 [scope:SRI-0e661187eaf1]

## Failure and empty states

- **Empty:** When no integer is available in the display, no conversion result is established.
- **Failure:** No dependency or runtime failure behavior is specified; the interaction depends on the calculator display and keyboard being available.
- **Partial:** Partial conversion behavior is not specified.

## Permissions

Not applicable: the calculator keyboard is available to the user without a separate permission or authority model.

## Boundary conditions

- The conversion applies only to an integer currently in the calculator display.
- Zero is an accepted integer and converts to 0.
- Decimal 2 converts to 10.
- Fractional, nonnumeric, and display states outside the integer boundary are not specified by this Story.

## Requirements

- The calculator keyboard shall provide a control labeled `BIN` that converts the current integer display value to binary. *(S1, S2)* [LOVE-GEM:REQ-001]
- When the current integer is 0, activation of the BIN control shall leave the displayed binary value as 0. *(S1)* [LOVE-GEM:REQ-002]
- Verification of the binary conversion control shall include npm tests and a screenshot showing binary value 10 for decimal 2 [scope:SRI-0e661187eaf1]. *(S2)* [LOVE-GEM:REQ-003]
- Conversion shall apply to the currently displayed integer rather than an unspecified later or separately entered value. *(S1)* [LOVE-GEM:REQ-004]

- With decimal 2 in the display, activating BIN shall change the display to 10 [scope:SRI-0e661187eaf1]. *(S1)* [LOVE-GEM:AC-001]
- npm tests and a screenshot shall verify and show the binary value 10 for decimal 2 [scope:SRI-0e661187eaf1]. *(S2)* [LOVE-GEM:AC-002]
- With 0 in the display, activating BIN shall keep the display at 0. *(S1)* [LOVE-GEM:AC-003]
- The conversion operation shall replace the currently displayed integer with its binary result. *(S1)* [LOVE-GEM:AC-004]

## Non-functional requirements

None: the pinned request specifies behavior and evidence obligations only.

## Assumptions

- The calculator display contains a usable integer value before BIN is activated.
- `BIN` is the human-facing label for the binary conversion control.
- The binary conversion result replaces the current integer shown in the display.

## Out of scope

- Binary conversion is not extended to fractional or nonnumeric display states.
- This phase does not define other number bases, input modes, or signed-number formatting.
