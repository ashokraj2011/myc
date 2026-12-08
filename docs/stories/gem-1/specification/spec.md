# Specification — gem-1

## Agent brief

Create a user-facing financial calculator inspired by the supplied Texas Instruments BA II Plus screenshot. It supports time-value calculations for N, I/Y, PV, PMT, and FV: the user enters four known values, selects the unknown, and calculates the result. The interface follows the screenshot's portrait calculator layout, with a display and grouped labeled keys. The repository's existing `npm test` script must pass. Advanced financial functions and behaviors not confirmed by the user are outside this specification.

## Actors

The calculator user may enter financial values, select a time-value variable to solve, and view the result. No separate privileged role is specified.

## User scenarios

### S1 — Solve for a time-value variable

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator is open and the user has four known values for N, I/Y, PV, PMT, and FV.

- **Given** four of the five time-value values are entered
  **When** the user selects the remaining variable and calculates
  **Then** the calculator displays the computed value for that variable

### S2 — Run the repository test suite

**Priority:** P2
**Actor:** Project maintainer
**Context:** The calculator change is present in the repository.

- **Given** the repository's existing `npm test` script is available
  **When** the maintainer runs it
  **Then** the script completes successfully

## Failure and empty states

- **Empty:** No previously entered or saved values are required to begin a calculation.
- **Failure:** No external service dependency or specific invalid-input error behavior is established by the available requirements.
- **Partial:** Not applicable: the requested calculation produces one result from the supplied values.

## Scenario coverage

| Clause | Scenario | Outcome |
|---|---|---|
| `GEM-1:REQ-001` | S1 | success |
| `GEM-1:REQ-002` | S1 | success |
| `GEM-1:AC-001` | S2 | success |
| `GEM-1:AC-002` | S1 | success |

## Permissions

Not applicable: no privileged actions or role-specific access are specified; the calculator is for its user.

## Boundary conditions

No numeric input limits, display precision, rounding rules, or response-time thresholds are specified. The supported time-value variables are N, I/Y, PV, PMT, and FV.

## Requirements

- The user can enter values for four of N, I/Y, PV, PMT, and FV, select the fifth variable to solve, and view its calculated value. *(S1)* [GEM-1:REQ-001]
- The calculator interface presents a portrait calculator-inspired arrangement with a display above grouped, labeled keys, using the supplied screenshot as its visual reference. *(S1)* [GEM-1:REQ-002]

- The repository's existing `npm test` script completes successfully; this covers the pinned test-suite obligation [scope:SRI-672815fca85c]. *(S2)* [GEM-1:AC-001]
- A screenshot of the rendered calculator shows the portrait display-and-keypad arrangement and grouped labels corresponding to the supplied reference. *(S1)* [GEM-1:AC-002]

## Verification intent

| Clause | Methods | Criterion |
|---|---|---|
| `GEM-1:REQ-001` | test | - |
| `GEM-1:REQ-002` | visual | `GEM-1:AC-002` |
| `GEM-1:AC-001` | test | `GEM-1:AC-001` |
| `GEM-1:AC-002` | visual | `GEM-1:AC-002` |

## Non-functional requirements

None specified for this change.

## Constitution articles

None: this Story pinned no constitution.

## Assumptions

The calculator is a user-facing interface, and a time-value calculation solves one selected variable from the other four. Payment timing, financial sign conventions, rate/period conversion, precision, and rounding are not specified.

## Out of scope

NPV, IRR, amortization, bond calculations, data persistence, and other advanced financial functions are not included in the confirmed functional scope. The requirements do not prescribe exact branding, numeric limits, or unconfirmed financial conventions.

## Sources

No governed supporting documents are attached to this phase. The user-supplied calculator screenshot in the conversation is used as the visual reference.
