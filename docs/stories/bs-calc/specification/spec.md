# Specification — bs-calc

## Agent brief

Create a calculator in the existing project interface modeled on the supplied Texas Instruments BA II Plus image. A calculator user must be able to enter values, perform basic arithmetic, and use the scientific and financial/data-oriented functions represented by the visible controls. The interface should resemble the reference display and keypad. The project's npm tests must verify key calculations and their visible results or state. No privileged roles, extra limits, or additional non-functional requirements were specified.

## Actors

The calculator user may enter values, perform calculations, and edit or clear calculator input. No other actors or authority levels are specified.

## User scenarios

### S1 — Use the calculator for a calculation

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator is open in the existing project interface.

- **Given** the calculator is ready for input
  **When** the user enters numbers and chooses a basic arithmetic operation and equals
  **Then** the calculator displays the resulting value.

- **Given** the calculator is ready for input
  **When** the user enters a decimal value or changes its sign
  **Then** the displayed entry reflects that input.

### S2 — Use a labeled BA II Plus function

**Priority:** P2
**Actor:** Calculator user
**Context:** The calculator is open in the existing project interface.

- **Given** the calculator is ready for input
  **When** the user selects a scientific or financial function shown on the reference calculator and supplies its required input
  **Then** the calculator displays the function's calculated result.

- **Given** the user has entered a value or intermediate calculation
  **When** the user clears or edits the entry using the corresponding visible control
  **Then** the displayed entry or calculation state reflects that action.

## Failure and empty states

- **Empty:** On first opening, the calculator is ready for a numeric entry and shows no prior calculation result.
- **Failure:** No dependency or failure behavior is specified by the pinned sources; do not add an invented error message or dependency state.
- **Partial:** No partial-operation behavior is specified by the pinned sources.

## Scenario coverage

| Clause | Scenario | Outcome |
|---|---|---|
| `BS-CALC:REQ-001` | S1 | success |
| `BS-CALC:REQ-001` | S2 | success |
| `BS-CALC:REQ-002` | S1 | success |
| `BS-CALC:REQ-003` | S2 | success |
| `BS-CALC:REQ-004` | S2 | success |
| `BS-CALC:AC-001` | S1 | success |
| `BS-CALC:AC-002` | S1 | success |
| `BS-CALC:AC-002` | S2 | success |

## Permissions

Not applicable: the pinned sources describe a calculator user and no privileged roles or restricted actions.

## Boundary conditions

No numeric limits, input sizes, or timeouts are specified by the pinned sources.

## Requirements

- The existing project interface presents a calculator modeled on the reference image's BA II Plus calculator, including its calculator display and visible keypad arrangement. *(S1, S2)* [BS-CALC:REQ-001]
- The user can enter numeric values, including decimal values, change the sign, clear or edit an entry, and perform the basic arithmetic operations shown in the reference image; the displayed result reflects the entered operation. *(S1)* [BS-CALC:REQ-002]
- The visible scientific controls on the reference image (including percent, square root, square, reciprocal, power, parentheses, trigonometric, logarithmic, hyperbolic, inverse, factorial and combinatorial controls) perform their correspondingly labeled calculations and display the result. *(S2)* [BS-CALC:REQ-003]
- The visible financial and data-oriented controls on the reference image (including N, I/Y, PV, PMT, FV, CF, NPV, IRR, amortization, depreciation, statistics, bond and date controls) perform their correspondingly labeled calculations or operation on entered values and display the result. *(S2)* [BS-CALC:REQ-004]

- The calculator's display and keypad arrangement visibly resemble the supplied BA II Plus reference image. *(S1, S2)* [BS-CALC:AC-001]
- The project's `npm tests` verify key calculations within the agreed calculator scope and assert the resulting visible value or state. [scope:SRI-672815fca85c] *(S1, S2)* [BS-CALC:AC-002]

## Verification intent

| Clause | Methods | Criterion |
|---|---|---|
| `BS-CALC:REQ-001` | visual | `BS-CALC:AC-001` |
| `BS-CALC:REQ-002` | test | - |
| `BS-CALC:REQ-003` | test | - |
| `BS-CALC:REQ-004` | test | - |
| `BS-CALC:AC-001` | visual | `BS-CALC:AC-001` |
| `BS-CALC:AC-002` | test | `BS-CALC:AC-002` |

## Non-functional requirements

None for this change; no non-functional requirement was specified.

## Constitution articles

None: this Story pinned no constitution.

## Assumptions

The existing project provides the application interface and npm test setup to which this calculator change will be added.

## Out of scope

The Story does not request additional calculator features, operating modes, exact error messages, numerical precision or input limits beyond the controls and outcome described here.

## Sources

- Pinned Story source `.sflow-state/source.json`: “Create a caluclator like the one given in the screenshot”; acceptance criterion “npm tests”.
- DOC-001 — Screenshot 2026 12 06 at 9.53.21 AM (reviewed): reference image of a Texas Instruments BA II Plus calculator.
