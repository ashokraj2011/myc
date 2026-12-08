# Specification — codex-story

## Agent brief

Build a calculator resembling the user-provided Texas Instruments BA II Plus screenshot. It must support standard arithmetic, time-value-of-money fields and solving, NPV and IRR, plus the financial ratios defined below. Verify these behaviors with npm tests; treat the attached image as the visual reference.

## Actors

The calculator user enters values and invokes calculations. No additional roles or authority levels are in scope.

## User scenarios

### S1 — Use the calculator interface

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator is open.

- **Given** the calculator is open
  **When** the user enters operands and chooses an arithmetic operation
  **Then** the display shows the calculated result and the visible keypad layout resembles the attached BA II Plus reference.

### S2 — Solve a time-value-of-money problem

**Priority:** P1
**Actor:** Calculator user
**Context:** The user has values for a time-value-of-money calculation.

- **Given** values for any four of N, I/Y, PV, PMT, and FV
  **When** the user selects the remaining field to solve
  **Then** the calculator displays the value satisfying the standard time-value-of-money equation for the entered period and payment timing.

### S3 — Calculate cash-flow results and financial ratios

**Priority:** P1
**Actor:** Calculator user
**Context:** The user has an ordered cash-flow series or the financial statement values required by a ratio.

- **Given** an ordered cash-flow series and a discount rate
  **When** the user requests NPV or IRR
  **Then** the calculator displays the corresponding net present value or internal rate of return.

- **Given** the required financial statement values
  **When** the user selects a supported ratio
  **Then** the calculator displays that ratio according to its defined formula.

## Failure and empty states

- **Empty:** A new calculation has no user-entered values; no default numeric result is specified.
- **Failure:** Invalid or insufficient inputs must not be presented as a valid financial result; exact error wording and presentation are unspecified.
- **Partial:** Persistence and partial completion across calculations are not specified.

## Scenario coverage

| Clause | Scenario | Outcome |
|---|---|---|
| `CODEX-STORY:REQ-001` | S1 | success |
| `CODEX-STORY:REQ-002` | S1 | success |
| `CODEX-STORY:REQ-003` | S2 | success |
| `CODEX-STORY:REQ-004` | S3 | success |
| `CODEX-STORY:REQ-005` | S3 | success |
| `CODEX-STORY:REQ-006` | S3 | success |
| `CODEX-STORY:AC-001` | S1 | success |
| `CODEX-STORY:AC-002` | S1 | success |
| `CODEX-STORY:AC-003` | S2 | success |
| `CODEX-STORY:AC-004` | S3 | success |
| `CODEX-STORY:AC-005` | S3 | success |

## Permissions

Not applicable: this single-user calculator has no role-based permissions or account authority in scope.

## Boundary conditions

No numeric limits, input-size limits, or timeouts were specified. The calculation fields and supported ratios are listed below; invalid-input presentation remains unspecified.

## Requirements

- The calculator presents a screen and keypad modeled on the user-attached BA II Plus image, including its visible key arrangement and labels. *(S1)* [CODEX-STORY:REQ-001]
- The user can enter numbers, change sign, clear the current entry, and perform addition, subtraction, multiplication, and division, with the result shown on the calculator display. *(S1)* [CODEX-STORY:REQ-002]
- The user can set N, I/Y, PV, PMT, and FV and solve any one field from the other four using the standard time-value-of-money equation, period rate, and payment timing. *(S2)* [CODEX-STORY:REQ-003]
- The user can calculate NPV and IRR for an entered ordered cash-flow series; NPV uses the entered discount rate and IRR is the rate that makes NPV zero. *(S3)* [CODEX-STORY:REQ-004]
- The calculator provides these ratios using the stated definitions: current ratio = current assets / current liabilities; quick ratio = (cash + marketable securities + accounts receivable) / current liabilities; debt-to-equity = total liabilities / shareholders' equity; gross margin = (revenue - cost of goods sold) / revenue; net profit margin = net income / revenue; ROA = net income / average total assets; ROE = net income / average shareholders' equity. *(S3)* [CODEX-STORY:REQ-005]
- The npm test suite includes automated assertions for the listed arithmetic, time-value-of-money, NPV, IRR, and ratio outcomes and reports success only when those assertions pass. This covers the pinned “- npm tests” statement [scope:SRI-672815fca85c]. *(S3)* [CODEX-STORY:REQ-006]

- The interface is visually consistent with the attached BA II Plus screenshot, and representative arithmetic and financial-calculation inputs produce the expected results. *(S1, S2, S3)* [CODEX-STORY:AC-001]
- For representative operands, each of addition, subtraction, multiplication, and division displays the mathematically correct result. *(S1)* [CODEX-STORY:AC-002]
- With N=2, I/Y=10% per period, PV=-1000, PMT=0, and end-of-period timing, solving FV returns 1210; solving any selected field uses the same standard equation. *(S2)* [CODEX-STORY:AC-003]
- For an ordered cash-flow series, NPV equals the sum of each cash flow discounted to period zero at the entered rate, and IRR is a rate for which that NPV is zero. *(S3)* [CODEX-STORY:AC-004]
- Each ratio result matches its formula in REQ-005 for representative inputs with nonzero denominators. *(S3)* [CODEX-STORY:AC-005]

## Verification intent

| Clause | Methods | Criterion |
|---|---|---|
| `CODEX-STORY:REQ-001` | visual | `CODEX-STORY:AC-001` |
| `CODEX-STORY:REQ-002` | test | - |
| `CODEX-STORY:REQ-003` | test | - |
| `CODEX-STORY:REQ-004` | test | - |
| `CODEX-STORY:REQ-005` | test | - |
| `CODEX-STORY:REQ-006` | test | - |
| `CODEX-STORY:AC-001` | visual | `CODEX-STORY:AC-001` |
| `CODEX-STORY:AC-002` | test | `CODEX-STORY:AC-002` |
| `CODEX-STORY:AC-003` | test | `CODEX-STORY:AC-003` |
| `CODEX-STORY:AC-004` | test | `CODEX-STORY:AC-004` |
| `CODEX-STORY:AC-005` | test | `CODEX-STORY:AC-005` |

## Non-functional requirements

None for this change.

## Constitution articles

None: this Story pinned no constitution.

## Assumptions

The supplied screenshot is the intended visual reference. The specified calculator behavior follows the standard definitions stated in REQ-003 through REQ-005; no additional BA II Plus functions are implied.

## Out of scope

Functions visible in the reference image but not explicitly included above (such as amortization, bond, depreciation, date, statistical, breakeven, and memory functions) are out of scope. Persistent storage and account features are also out of scope.

## Sources

DOC-001 — User-attached screenshot, “Screenshot 2026-12-06 at 9.53.21 AM.png” (Texas Instruments BA II Plus visual reference; supplied in this Story conversation). No other supporting documents.
