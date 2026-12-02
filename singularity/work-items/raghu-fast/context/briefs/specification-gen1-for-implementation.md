# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `raghu-fast`
- Producer: `specification` generation 1
- Consumer: `implementation`
- Source: `singularity/work-items/raghu-fast/artifacts/specification/spec.md`
- Source SHA-256: `976eefc79878edb76388319ac2186060427fc9a03b2d660b50b2f0ba7d355941`

## Summary from “Agent brief”

The calculator keyboard gains a binary-conversion action for the user. When a non-negative whole-number integer is displayed, the user activates the action and the display changes to that integer's binary representation. Unsupported displayed values leave the display unchanged and produce a clear validation message. Verification includes npm tests and a visual screenshot showing that decimal 2 is represented as 10.

## Actors

- **Calculator user:** may select calculator keyboard actions and trigger binary conversion of the current display.
- **Calculator application:** validates and transforms the displayed value.

## User scenarios

### S1 — Convert a valid decimal display to binary

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator display contains a non-negative whole-number integer.

- **Given** the displayed value is 2
  **When** the user activates the binary conversion action
  **Then** the displayed value changes from 2 to 10

- **Given** the displayed value is 0
  **When** the user activates the binary conversion action
  **Then** the displayed value changes to 0

### S2 — Reject an unsupported displayed value

**Priority:** P2
**Actor:** Calculator user
**Context:** The calculator display is not a non-negative whole-number integer.

- **Given** the displayed value is negative or non-integer
  **When** the user activates the binary conversion action
  **Then** the display remains unchanged and a clear validation message is shown

## Failure and empty states

- **Empty:** With no displayed numeric value, treat the state as unsupported input: leave the display unchanged and show a clear validation message.
- **Failure:** If binary conversion cannot validate or transform the current display, leave the display unchanged and show a clear validation message.
- **Partial:** No partial conversion is accepted; the display changes only after the complete displayed integer has been validated and converted.

## Permissions

Every calculator user may activate the binary conversion action. No role-restricted UI or authorization behavior is specified; the action is available in the calculator keyboard to each user of the application.

## Boundary conditions

The supported input domain is non-negative whole-number integers. 0 is valid and converts to 0. Negative integers and non-integer values are unsupported and leave the display unchanged; no numeric precision, upper bound, or timeout was specified by the pinned source.

## Requirements

- When the binary conversion action is activated with a valid non-negative whole-number integer displayed, the calculator replaces the display with the integer's binary representation. *(S1)* [RAGHU-FAST:REQ-001]
- When the binary conversion action is activated with a negative integer or non-integer displayed, the calculator leaves the display unchanged and shows a clear validation message. *(S2)* [RAGHU-FAST:REQ-002]
- 0 is a supported boundary value and converts to 0. *(S1)* [RAGHU-FAST:REQ-003]
- Automated npm tests verify binary conversion behavior and a visual screenshot verifies that decimal 2 is shown as 10. [scope:SRI-0e661187eaf1] *(S1)* [RAGHU-FAST:REQ-004]

- Given a display of 2, activating the binary conversion action produces 10. *(S1)* [RAGHU-FAST:AC-001]
- Given an unsupported negative or non-integer display, activating the binary conversion action leaves the display unchanged and presents a clear validation message. *(S2)* [RAGHU-FAST:AC-002]
- Automated npm tests and a visual screenshot establish that 2 converts and appears as 10. [scope:SRI-0e661187eaf1] *(S1)* [RAGHU-FAST:AC-003]

## Non-functional requirements

None for this change. No latency, throughput, availability, accessibility, privacy, or retention requirement is established by the pinned source.

## Assumptions

- The action is presented in the existing calculator keyboard UI.
- "Decimal" means the currently displayed numeric value is parsed for base-10 conversion.
- The recorded npm test and screenshot are the required evidence forms for the binary conversion behavior.

## Out of scope

The Story does not add binary input, other numeric bases, persistent conversion history, or conversion of values outside the clarified non-negative whole-number domain.
