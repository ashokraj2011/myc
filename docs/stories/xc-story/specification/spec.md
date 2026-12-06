# Specification — xc-story

## Agent brief

Create a calculator inspired by the supplied BA II Plus screenshot. A calculator user can perform basic arithmetic and use the core time-value-of-money (TVM), NPV, and IRR functions. The interface should take inspiration from the screenshot without requiring a pixel-perfect replica. The existing npm test command must pass. Memory, statistical, bond, depreciation, date, and other secondary functions are not included.

## Actors

Calculator user: enters values and invokes calculator operations; no separate roles or access authorities are specified.

## User scenarios

### S1 — Perform basic arithmetic

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator is available for input.

- **Given** the calculator is ready for input
  **When** the user enters operands and selects addition, subtraction, multiplication, or division followed by equals
  **Then** the display presents the computed result.

- **Given** the user has entered a value
  **When** the user enters a decimal or changes the value's sign
  **Then** the display reflects the entered value.

### S2 — Use core financial calculations

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator is ready for financial inputs.

- **Given** the user has entered TVM values
  **When** the user invokes a TVM calculation for N, I/Y, PV, PMT, or FV
  **Then** the display presents the calculated value.

- **Given** the user has entered the inputs required for NPV or IRR
  **When** the user invokes NPV or IRR
  **Then** the display presents the calculated result.

### S3 — Use a calculator-inspired interface

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator is displayed.

- **Given** the calculator is displayed
  **When** the user views it
  **Then** its layout and styling are calculator-inspired, drawing on the supplied screenshot without requiring an exact replica.

## Failure and empty states

- **Empty:** Before input, the calculator is ready for the user to enter a value.
- **Failure:** No specific failure wording or recovery behavior is defined by the supplied request.
- **Partial:** No partial-completion behavior is defined by the supplied request.

## Scenario coverage

| Clause | Scenario | Outcome |
|---|---|---|
| `XC-STORY:REQ-001` | S1 | success |
| `XC-STORY:REQ-002` | S2 | success |
| `XC-STORY:REQ-003` | S3 | success |
| `XC-STORY:AC-001` | S3 | success |
| `XC-STORY:AC-002` | S1 | success |

## Permissions

Not applicable: the Story specifies a calculator with one user role and no authority distinctions.

## Boundary conditions

No limits, sizes, counts, or timeouts are specified by the pinned request or clarification.

## Requirements

- The calculator accepts numeric input, decimal and sign changes, and performs addition, subtraction, multiplication, and division, presenting the result after equals. *(S1)* [XC-STORY:REQ-001]
- The calculator provides TVM calculations for N, I/Y, PV, PMT, and FV, and provides NPV and IRR calculations from the inputs those operations require. *(S2)* [XC-STORY:REQ-002]
- The calculator interface uses a calculator-inspired layout and styling informed by DOC-001 — Screenshot 2026 12 06 at 9.53.21 AM; it is not required to be pixel-identical. *(S3)* [XC-STORY:REQ-003]

- The screenshot-inspired layout and styling are observable in the calculator interface. *(S3)* [XC-STORY:AC-001]
- The repository's existing npm test command completes successfully [scope:SRI-672815fca85c]. *(S1, S2)* [XC-STORY:AC-002]

## Verification intent

| Clause | Methods | Criterion |
|---|---|---|
| `XC-STORY:REQ-001` | test | - |
| `XC-STORY:REQ-002` | test | - |
| `XC-STORY:REQ-003` | visual | `XC-STORY:AC-001` |
| `XC-STORY:AC-001` | visual | `XC-STORY:AC-001` |
| `XC-STORY:AC-002` | test | `XC-STORY:AC-002` |

## Non-functional requirements

None for this change.

## Constitution articles

None: this Story pinned no constitution.

## Assumptions

The existing npm test command is available to run and covers the basic and financial calculator behavior.

## Out of scope

The secondary financial, statistical, bond, depreciation, date, memory, and other non-core functions visible in the screenshot are excluded. Pixel-perfect reproduction of the screenshot is excluded.

## Sources

DOC-001 — Screenshot 2026 12 06 at 9.53.21 AM (visually inspected).
