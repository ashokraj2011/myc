# Specification — achan-100

## Agent brief

Add a `BIN` control to the calculator keyboard. Any calculator user may press it to convert the whole decimal value currently displayed into binary and replace the display with that result. The control must leave negative and fractional values unconverted and preserve the calculator's existing validation behavior. The pinned acceptance evidence requires npm test coverage and a screenshot showing decimal 2 displayed as binary 10.

## Actors

**Calculator user:** May enter values, operate the keyboard, and invoke the binary conversion control. No additional role or permission is required.

## User scenarios

### S1 — Convert a displayed decimal value

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator keyboard is available and its display contains a whole decimal value.

- **Given** the display contains the decimal value 2
  **When** the calculator user presses the `BIN` control
  **Then** the display contains the binary value 10

### S2 — Avoid unsupported binary conversions

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator keyboard is available.

- **Given** the display contains a negative or fractional decimal value
  **When** the calculator user presses the `BIN` control
  **Then** the display is not replaced with a binary result and the calculator's existing validation behavior applies

### S3 — Locate the binary control

**Priority:** P2
**Actor:** Calculator user
**Context:** The calculator keyboard is displayed.

- **Given** the calculator keyboard grid is visible
  **When** the calculator user inspects the available controls
  **Then** a control labelled `BIN` is available in the existing keyboard grid

## Failure and empty states

- **Empty:** When no whole decimal value is available on the display, the `BIN` control does not produce a result and does not replace the display.
- **Failure:** Negative or fractional values do not convert; the existing calculator validation behavior applies.
- **Partial:** Not applicable: the conversion is a whole-display state change with no partial-result state.

## Scenario coverage

| Clause | Scenario | Outcome |
|---|---|---|
| `ACHAN-100:REQ-001` | S3 | success |
| `ACHAN-100:REQ-002` | S1 | success |
| `ACHAN-100:REQ-003` | S2 | boundary |
| `ACHAN-100:AC-001` | S1 | success |

## Permissions

Any person using the calculator may view and operate the `BIN` control. No role, account, or permission-specific view is required.

## Boundary conditions

- **Whole decimal value:** A whole non-negative decimal currently shown in the display is eligible for conversion.
- **Negative value:** A negative value is not converted.
- **Fractional value:** A fractional value is not converted.
- **Pinned example:** Decimal 2 converts to binary 10.
- **No current value:** An empty display does not produce a conversion or replaceable result.

## Requirements

- The calculator keyboard includes a control labelled `BIN` in the existing keyboard grid. *(S3)* [ACHAN-100:REQ-001]
- Pressing `BIN` converts the whole decimal value currently displayed into binary and replaces the displayed value with the binary result. The pinned acceptance evidence covers decimal 2 becoming 10. [scope:SRI-0e661187eaf1] *(S1)* [ACHAN-100:REQ-002]
- Pressing `BIN` does not convert negative or fractional values and leaves existing validation behavior to handle those values. *(S2)* [ACHAN-100:REQ-003]

- When decimal 2 is displayed and the user presses `BIN`, the calculator display shows 10, with npm test coverage and screenshot evidence for that result. [scope:SRI-0e661187eaf1] *(S1)* [ACHAN-100:AC-001]

## Verification intent

| Clause | Methods | Criterion |
|---|---|---|
| `ACHAN-100:REQ-001` | visual | `ACHAN-100:AC-001` |
| `ACHAN-100:REQ-002` | test, visual | `ACHAN-100:AC-001` |
| `ACHAN-100:REQ-003` | test | - |
| `ACHAN-100:AC-001` | test, visual | `ACHAN-100:AC-001` |

## Non-functional requirements

None: this change does not establish additional measurable non-functional requirements.

## Constitution articles

- None: this Story pinned no constitution.

## Assumptions

- The calculator already provides a display and an existing keyboard grid.
- `BIN` is the selected button label and the existing grid is the selected placement.
- Negative and fractional values follow the calculator's existing validation behavior; no new error wording is specified.
- A screenshot workflow will be captured only if the repository already supports one; otherwise the screenshot requirement remains pending rather than inventing a workflow.

## Out of scope

- Other numeric bases or conversion controls.
- Display-format changes unrelated to binary conversion.
- New input rules or error text for unsupported values.
- Supporting conversion of values outside the whole decimal values currently representable by the calculator.
- Application implementation in this specification phase.

## Sources

- Pinned Story source: `achan-100` — “Create binary conversion button in the calculator keyboard.”
- Supporting documents: None.
