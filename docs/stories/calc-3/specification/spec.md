# Specification — calc-3

## Agent brief

Create a calculator that closely matches the supplied BA II Plus-style screenshot. The user-facing result is a compact calculator with the screenshot's keypad layout, basic arithmetic behavior, a 10-digit display, clear error handling, and RESET-based state clearing. The page is available to all users with no role or permission distinction. The first implementation must keep the full visible keypad layout and provide basic arithmetic plus the clarified error, digit-limit, and reset behavior. Advanced financial and scientific calculations shown on the keypad are outside the implementation behavior unless separately specified.

## Actors

- **Calculator user:** May enter values, select calculator operations, view results, clear input or state, and use the RESET control. No authentication or elevated authority is required.
- **Automated test runner:** May execute the project's npm test command and verify observable behavior. It does not interact with the calculator through a privileged interface.

## User scenarios

### S1 — Perform a basic calculation

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator is open and the display is ready for entry.

- **Given** no calculation is in progress
  **When** the user enters a number, chooses basic arithmetic, enters another number, and confirms the operation
  **Then** the compact display shows the calculated result within the agreed 10-digit boundary.

- **Given** the display already contains a result
  **When** the user enters RESET
  **Then** the display and in-progress calculation state return to a usable initial state.

### S2 — Reuse the calculator after an invalid operation

**Priority:** P1
**Actor:** Calculator user
**Context:** The user requests an operation that cannot produce a valid result.

- **Given** a division operation has a zero divisor
  **When** the user confirms the calculation
  **Then** the display presents a clear error and no valid numeric result is retained as the answer.

- **Given** the user requests a square root of a negative number or reverses an operation without enough entries
  **When** the user confirms or executes the request
  **Then** the display presents a clear error and remains available for a subsequent entry or RESET.

### S3 — Enter at or beyond the display limit

**Priority:** P2
**Actor:** Calculator user
**Context:** The user is typing a number into the display.

- **Given** fewer than 10 significant display positions are occupied
  **When** the user enters another digit
  **Then** the display accepts the digit and updates the entered value.

- **Given** the display is at 10 positions
  **When** the user enters another digit
  **Then** the extra digit is rejected and the existing 10-position value remains visible.

## Failure and empty states

- **Empty:** Before the first entry, the display presents the calculator's idle state and there is no in-progress result.
- **Failure:** Division by zero, square root of a negative number, or an operation without enough entries produces a visible error and leaves the calculator usable.
- **Partial:** Not applicable: the pinned requirement defines no multi-stage external operation that can partially succeed.

## Scenario coverage

| Clause | Scenario | Outcome |
|---|---|---|
| `CALC-3:REQ-001` | S1 | success |
| `CALC-3:REQ-002` | S1 | success |
| `CALC-3:REQ-003` | S3 | boundary |
| `CALC-3:REQ-004` | S2 | failure |
| `CALC-3:REQ-005` | S1 | success |
| `CALC-3:AC-001` | S1 | success |
| `CALC-3:AC-001` | S2 | failure |
| `CALC-3:AC-001` | S3 | boundary |
| `CALC-3:AC-002` | S1 | success |
| `CALC-3:REQ-006` | S2 | success |
| `CALC-3:REQ-007` | S1 | success |

## Permissions

Not applicable: this is a single-page, client-side calculator with no actor roles, protected resources, or administrative authority.

## Boundary conditions

- The display holds at most 10 visible digit positions. Digits entered beyond that limit are rejected and the existing display remains unchanged.
- The behavior of decimal points, number sign, and result precision follows the implementation's existing calculator conventions; no additional precision rule is specified in the pinned evidence.
- RESET clears the display and in-progress calculation state.
- Invalid operations produce an error state without retaining a bogus numeric answer.
- The advanced financial, scientific, statistical, and engineering functions printed on the screenshot keypad require separate implementation requirements; their presence in the layout does not imply behavior.

## Requirements

- The calculator interface shall closely match the supplied screenshot, including the compact TI BA II Plus-style frame, display area, and visible keypad layout. *(S1)* [CALC-3:REQ-001]
- The calculator shall support basic arithmetic entry and calculation for the operations represented by the primary keypad. *(S1)* [CALC-3:REQ-002]
- The numeric display shall show no more than 10 digit positions and shall reject an additional digit once that limit is reached. *(S3)* [CALC-3:REQ-003]
- Invalid calculations shall display a clear error and return the calculator to a usable state rather than retaining a bogus numeric result. *(S2)* [CALC-3:REQ-004]
- The RESET control shall clear the display and active calculation state. *(S1)* [CALC-3:REQ-005]
- The project's npm test command shall verify the basic calculation, error, display-limit, visual-layout, and reset acceptance behaviors. [CALC-3:AC-001] [scope:SRI-672815fca85c]
- The implementation shall preserve the supplied keypad arrangement as the visual structure of the calculator. *(S1)* [CALC-3:AC-002]

## Verification intent

| Clause | Methods | Criterion |
|---|---|---|
| `CALC-3:REQ-001` | visual, inspection | `CALC-3:AC-002` |
| `CALC-3:REQ-002` | test | `CALC-3:AC-001` |
| `CALC-3:REQ-003` | test | `CALC-3:AC-001` |
| `CALC-3:REQ-004` | test | `CALC-3:AC-001` |
| `CALC-3:REQ-005` | test | `CALC-3:AC-001` |
| `CALC-3:AC-001` | test | `CALC-3:AC-001` |
| `CALC-3:AC-002` | visual, inspection | `CALC-3:AC-002` |
| `CALC-3:REQ-006` | test | `CALC-3:AC-001` |
| `CALC-3:REQ-007` | visual, inspection | `CALC-3:AC-002` |

## Non-functional requirements

- The calculator shall remain usable after an invalid operation and shall not require a page reload. *(S2)* [CALC-3:REQ-006]
- The displayed interface shall remain legible and maintain the compact keypad structure across the supported viewport sizes. *(S1)* [CALC-3:REQ-007]

## Constitution articles

- None: this Story pinned no constitution.

## Assumptions

- “npm tests” means the project's npm test script or the repository-defined equivalent that executes the test suite.
- Advanced keypad labels do not require implemented calculation behavior in this Story.
- The screenshot is a visual reference and content source; the implementation does not require textual branding assets beyond visual fidelity.

## Out of scope

- Implemented financial functions such as NPV, IRR, amortization, bonds, and payment calculations.
- Implemented scientific, statistical, and engineering programs beyond the screenshot layout.
- External API integration, persisted accounts, authentication, and server-side calculation state.
- New precision, timeout, accessibility, or localization rules not stated by pinned evidence or clarification.

## Sources

- DOC-001 — Screenshot 2026 12 06 at 9.53.21 AM (image; SHA-256 `91a126f9cc4db1b29ddf61e719fd08b7c7705e57d3f40b837bfbe7d809953f89`). The screenshot establishes the desired calculator appearance and visible keypad layout.
- Pinned Story source for calc-3: Create a calculator like the supplied screenshot.
- Pinned acceptance statement: `- npm tests` [scope:SRI-672815fca85c].
