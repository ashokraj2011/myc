# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `xx-story`
- Producer: `specification` generation 1
- Consumer: `implementation`
- Source: `singularity/work-items/xx-story/artifacts/specification/spec.md`
- Source SHA-256: `35af6e3932ac22ee3184f840d976f0956e8ae1f947ddfdbed2351d8679b6319a`

## Summary from “Agent brief”

Add a binary-conversion button to the calculator keyboard. A calculator user presses it to convert the current decimal value to its binary representation without changing the existing calculation flow. The specified example is 2 converting to 10; verification includes the npm test suite and a screenshot demonstrating that result. Binary conversion beyond the current calculator value is out of scope.

## Actors

Calculator user: may use the calculator keyboard and its binary-conversion button. No separate roles or permission levels are specified.

## User scenarios

### S1 — Convert the current decimal value to binary

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator has a current decimal value.

- **Given** the calculator's current decimal value is 2
  **When** the user presses the binary-conversion button on the calculator keyboard
  **Then** the calculator presents the binary value 10.

- **Given** the calculator has a current decimal value
  **When** the user presses the binary-conversion button
  **Then** that current value is converted to its binary representation without changing the existing calculation flow.

## Failure and empty states

- **Empty:** No current calculator value; behavior is not specified by the request.
- **Failure:** Conversion failure behavior is not specified by the request.
- **Partial:** Not applicable: this request specifies conversion of the current value, not a multi-part operation.

## Permissions

The calculator user may press the conversion button. No restricted role or behavior for an unauthorized user is specified.

## Boundary conditions

The request specifies the example value 2 and its binary result 10. It does not specify a supported numeric range, precision, or behavior at limits; this specification adds none.

## Requirements

- Pressing the calculator keyboard's binary-conversion button converts the current decimal value to its binary representation without changing the existing calculation flow. *(S1)* [XX-STORY:REQ-001]

- The calculator's npm test suite passes, and a screenshot demonstrates that converting the decimal value 2 displays the binary value 10. *(S1)* [XX-STORY:AC-001] [scope:SRI-0e661187eaf1]

## Non-functional requirements

None specified for this change.

## Assumptions

The calculator exposes a current decimal value when the conversion button is pressed. This follows the recorded clarification and is not a claim about unsupported input values.

## Out of scope

This change does not specify binary input/toggle behavior, conversion of values other than the calculator's current value, or a new numeric range, precision, or error policy.
