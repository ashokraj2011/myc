# Implementation plan — achan-100

## Agent brief

Add a `BIN` control to the existing standard calculator keypad, wire it to an application handler, and replace the current display with the binary form of a whole decimal value. Keep negative and fractional values out of the conversion path and preserve existing validation behavior. Add Vitest coverage in `src/App.test.jsx`, and retain a screenshot at `docs/stories/achan-100/evidence/binary-conversion-2.png` only after a genuine browser capture succeeds. Principal risks are incorrectly converting expressions, placing the control outside the standard keypad, or treating unsupported values as successful conversions.

## Approach

Use the existing React callback pattern: add the control to `src/components/StandardKeypad.jsx`, pass a binary handler from `src/App.jsx`, and implement the handler in the application state layer so it reads the currently displayed result rather than rebuilding an expression. Convert only values that are finite, integral, and non-negative. The existing calculator display and keypad components remain the visual authority; no evaluator or data-contract changes are required for this UI-only feature.

## Affected surfaces

| Surface | Change | Serves |
|---|---|---|
| `src/components/StandardKeypad.jsx` | Add the labelled `BIN` button to the existing keypad grid and route activation through the keypad callback. | [ACHAN-100:REQ-001] |
| `src/App.jsx` | Add the binary conversion handler and apply eligible conversions to the display state while leaving unsupported values under existing validation behavior. | [ACHAN-100:REQ-002] [ACHAN-100:REQ-003] |
| `src/App.test.jsx` | Add focused Vitest interaction assertions for decimal 2 to binary 10 and unsupported negative/fractional values. | [ACHAN-100:REQ-002] [ACHAN-100:REQ-003] [ACHAN-100:AC-001] |

## Sequencing

1. Add the `BIN` control and callback in the standard keypad.
2. Implement display-state conversion and unsupported-value handling in `src/App.jsx`.
3. Add interaction assertions to `src/App.test.jsx`.
4. Run the repository npm test command and, if an existing screenshot workflow is available, capture the 2-to-10 result into the Story evidence path.

## Test strategy

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `ACHAN-100:AC-001` | `docs/stories/achan-100/evidence/binary-conversion-2.png` | `src/App.test.jsx` | evidence | The test displays decimal 2 and observes 10 after pressing `BIN`; the retained screen capture shows 10. |
| `ACHAN-100:REQ-001` | `src/components/StandardKeypad.jsx` | verification: ACHAN-100:AC-001 | modified | The standard keypad visibly contains a `BIN` control in its existing grid. |
| `ACHAN-100:REQ-002` | `src/App.jsx` | `src/App.test.jsx` | modified | A whole decimal display becomes its binary text after `BIN` is pressed, with 2 becoming 10. |
| `ACHAN-100:REQ-003` | - | `src/App.test.jsx` | test-only | Negative and fractional values remain unconverted and follow existing calculator validation behavior. |

## Verification contracts

| Criterion | Slot | Method | Witness | Role | Required assurance |
|---|---|---|---|---|---|
| `ACHAN-100:AC-001` | unit | test | `src/App.test.jsx` | primary | exact-local-observed |
| `ACHAN-100:AC-001` | binary-result-screen | visual | `docs/stories/achan-100/evidence/binary-conversion-2.png` | primary | source-bound |
| `ACHAN-100:AC-001` | keypad-layout | visual | `src/components/StandardKeypad.jsx` | supporting | source-bound |

## Supporting files

No supporting files are planned; this change is limited to existing application source and test surfaces.

## Constitution articles

- None: this Story pinned no constitution.

## Risks and rollback

- **Conversion safety:** An expression or unsupported display could be converted accidentally. Detection is a failing App test for negative, fractional, empty, or nonnumeric display states. Rollback is to remove the handler wiring and `BIN` control from `src/App.jsx` and `src/components/StandardKeypad.jsx`.
- **Keypad layout:** The control could obscure or displace existing buttons. Detection is a visual check of the standard keypad and its existing 4-column grid. Rollback is to restore the keypad grid and remove the `BIN` button.
- **Evidence capture:** A screenshot could be fabricated or stale. Detection requires a genuine browser capture showing the decimal 2-to-10 result; otherwise no evidence file is retained and the screenshot requirement remains open.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=docs/stories/achan-100/specification/spec.md sha256=c379fb0bb59aee6cb6ffa6e82962474a465222b8145454dde1d1785589ead129 status=captured projection=approved-summary representation-sha256=sha256:0c35c4d97655372c51584addd29b25ac4d28df6753f181b37ce8f726e9a25f27 brief-sha256=0c35c4d97655372c51584addd29b25ac4d28df6753f181b37ce8f726e9a25f27 expansion=sfref:v1:story:achan-100:bce3a6e3a6379509a897d91d2939bbcc32654efffee5c9c41d79839556709f4f -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `achan-100`
- Producer: `specification` generation 1
- Consumer: `planning`
- Source: `docs/stories/achan-100/specification/spec.md`
- Source SHA-256: `c379fb0bb59aee6cb6ffa6e82962474a465222b8145454dde1d1785589ead129`

## Summary from “Agent brief”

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

## Non-functional requirements

None: this change does not establish additional measurable non-functional requirements.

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

> Exact source expansion: `sfref:v1:story:achan-100:bce3a6e3a6379509a897d91d2939bbcc32654efffee5c9c41d79839556709f4f`. Use `singularity-flow show sfref:v1:story:achan-100:bce3a6e3a6379509a897d91d2939bbcc32654efffee5c9c41d79839556709f4f --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->
