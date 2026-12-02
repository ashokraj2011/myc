# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `r-story`
- Producer: `specification` generation 1
- Consumer: `implementation`
- Source: `singularity/work-items/r-story/artifacts/specification/spec.md`
- Source SHA-256: `687773080bf88566d33eb6b062d548359f189a0610f63bd09d9820e64f8089b8`

## Summary from “Agent brief”

The calculator shall provide an additional keyboard control that converts the currently displayed non-negative base-10 integer to its binary representation when pressed. The principal actor is a calculator user. The P1 success case is that a displayed value of 2 becomes 10. Unsupported displayed values leave the display unchanged. This change does not alter the existing calculator operations or add conversion behavior for other value types.

## Actors

- **Calculator user:** May use the binary conversion control and the calculator's existing keyboard controls. No elevated role or permission is defined.
- **Automated test and screenshot reviewer:** May verify observable test output and the visible value in an application screenshot; this role has no runtime authority.

## User scenarios

### S1 — Convert a displayed integer

**Priority:** P1
**Actor:** Calculator user
**Context:** A non-negative base-10 integer is visible in the calculator display.

- **Given** the calculator display shows 2
  **When** the calculator user presses the binary conversion button
  **Then** the display shows 10

- **Given** the calculator display shows another supported non-negative base-10 integer
  **When** the calculator user presses the binary conversion button
  **Then** the display shows that value's binary representation

### S2 — Unsupported displayed value

**Priority:** P2
**Actor:** Calculator user
**Context:** The current display is not a non-negative base-10 integer supported by the conversion behavior.

- **Given** a displayed value that is unsupported for binary conversion
  **When** the calculator user presses the binary conversion button
  **Then** the existing display remains unchanged

### S3 — Verification of 2

**Priority:** P1
**Actor:** Automated test and screenshot reviewer
**Context:** The implementation is running and the calculator can display 2.

- **Given** the binary conversion flow is exercised for the displayed value 2
  **When** the npm test suite and screenshot verification run
  **Then** the test evidence covers the 2 to 10 conversion and the screenshot shows 10

## Failure and empty states

- **Empty:** There is no displayed value to convert; the binary conversion control may be present, but no conversion result is specified.
- **Failure:** When the current display is unsupported for conversion, the display remains unchanged and no new error text is added.
- **Partial:** Not applicable; conversion is a single display-state operation.

## Permissions

The calculator user may press the binary conversion control. A user with no special role has the same permitted behavior as the calculator user. No control or state is restricted to an administrative role. Supporting test and screenshot artifacts do not grant runtime permissions.

## Boundary conditions

The Story specifies only non-negative base-10 integer values as supported input. At a supported value, pressing the control replaces the display with the corresponding binary representation. Unsupported displayed values leave the display unchanged. No maximum input size, timeout, or count limit is defined by the pinned evidence.

## Requirements

- The calculator keyboard shall include an additional binary conversion control. *(S1)* [R-STORY:REQ-001] [scope:SRI-0e661187eaf1]
- When pressed, the control shall convert the currently displayed non-negative base-10 integer to its binary representation. *(S1)* [R-STORY:REQ-002] [scope:SRI-0e661187eaf1]
- When the current display is unsupported for binary conversion, pressing the control shall leave the display unchanged and shall not add new error text. *(S2)* [R-STORY:REQ-003]
- A binary conversion shall not alter any existing calculator operation or keyboard behavior outside the display value selected by the new control. *(S1, S2)* [R-STORY:REQ-004] [scope:SRI-0e661187eaf1]

- With 2 displayed, pressing the binary conversion control shall change the visible display to 10. *(S1, S3)* [R-STORY:AC-001] [scope:SRI-0e661187eaf1]

## Non-functional requirements

None for this change: the pinned evidence does not state a latency, throughput, availability, accessibility, privacy, retention, or other measurable non-functional requirement.

## Assumptions

- The existing calculator display represents the source value for conversion.
- A control in the existing calculator keyboard is the intended interface.
- Non-negative base-10 integers are supported for conversion; unsupported display values leave the display unchanged.

## Out of scope

The change does not add a general number-base mode, add conversion for fractions or negative values, add a separate conversion endpoint or API, or change existing arithmetic operations.
