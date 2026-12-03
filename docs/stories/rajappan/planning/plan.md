# Implementation plan - rajappan

## Agent brief

Implement a `BIN` control through the existing calculator UI and state handlers. The standard and scientific keypads share `StandardKeypad`, so both modes can expose the control consistently. Add an App-level binary conversion handler that uses the current display/result state, updates the display on supported values, and leaves unsupported or empty states in validation behavior. Prove success and failure with `src/App.test.jsx`, and retain the 2-to-10 screenshot under the Story evidence directory.

## Approach

Reuse the existing React keypad and App state model rather than adding a separate conversion subsystem. Add `onBinary` to `StandardKeypad` props and pass a handler from `App`; route the label `BIN` through the shared keypad used by both standard and scientific modes. Implement conversion in `App` or a small local helper, with no changes to the evaluator or existing arithmetic semantics. Use the existing test helpers and Vitest setup for UI behavior and visual acceptance evidence.

## Affected surfaces

| Surface | Change | Serves |
|---|---|---|
| `src/App.jsx` | Add the `BIN` handler, pass it to shared keypad components, and update the current display for a valid decimal value or validation state for empty/unsupported input. | [RAJAPPAN:REQ-001], [RAJAPPAN:REQ-002], [RAJAPPAN:REQ-003] |
| `src/components/StandardKeypad.jsx` | Add the `BIN` button and invoke `onBinary` without changing the existing keypad layout contract beyond adding the control. | [RAJAPPAN:REQ-001] |
| `src/components/ScientificKeypad.jsx` | Continue forwarding shared keypad props so `BIN` is available wherever `StandardKeypad` is rendered. | [RAJAPPAN:REQ-001] |
| `src/App.test.jsx` | Add tests for `BIN`, `2` to `10`, empty/unsupported behavior, and the shared keypad integration. | [RAJAPPAN:AC-001], [RAJAPPAN:AC-002], [RAJAPPAN:REQ-002], [RAJAPPAN:REQ-003] |

## Sequencing

1. Add the binary conversion callback to `App` and connect it through the keypad props.
2. Add `BIN` to `StandardKeypad`, which also serves the scientific keypad through existing composition.
3. Add Vitest coverage for current-value conversion, empty/unsupported validation, and display update behavior.
4. Run the npm test command, capture the 2-to-10 screenshot, and place it at the evidence path.

## Test strategy

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `RAJAPPAN:AC-001` | `src/App.jsx`, `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | modified | With the display set to `2`, pressing `BIN` shows `10` and a screenshot records that result. |
| `RAJAPPAN:AC-002` | `docs/stories/rajappan/evidence/binary-2-result.png` | `src/App.test.jsx` | evidence | npm tests execute the binary conversion; the retained screenshot shows `10` for input `2`. |
| `RAJAPPAN:REQ-001` | `src/components/StandardKeypad.jsx`, `src/components/ScientificKeypad.jsx` | `src/App.test.jsx` | modified | Both shared-keypad modes render a button labeled `BIN`. |
| `RAJAPPAN:REQ-002` | `src/App.jsx`, `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | modified | Pressing `BIN` replaces the displayed supported decimal value with its binary representation. |
| `RAJAPPAN:REQ-003` | `src/App.jsx`, `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | modified | Empty or unsupported input produces a clear validation message and no binary result is displayed. |

## Verification contracts

| Criterion | Slot | Method | Witness | Role | Required assurance |
|---|---|---|---|---|---|
| `RAJAPPAN:AC-001` | app-bin-2 | test | `src/App.test.jsx` | primary | module-observed |
| `RAJAPPAN:AC-001` | bin-result-screen | visual | `Standard calculator display with 10` | primary | source-bound |
| `RAJAPPAN:AC-002` | npm-bin-tests | test | `src/App.test.jsx` | primary | exact-local-observed |
| `RAJAPPAN:AC-002` | bin-result-evidence | visual | `docs/stories/rajappan/evidence/binary-2-result.png` | primary | source-bound |
| `RAJAPPAN:AC-002` | bin-validation-screen | visual | `Standard calculator validation message for empty or unsupported input` | supporting | source-bound |

## Supporting files

None.

## Constitution articles

None: this Story pinned no constitution.

## Risks and rollback

- **Risk:** A decimal expression or unsupported display may be mistaken for an integer. **Detection:** Add focused tests for empty and unsupported display states in `src/App.test.jsx`. **Rollback:** Remove the `BIN` callback and keypad button while leaving existing arithmetic handlers unchanged.
- **Risk:** A screenshot is captured before the final `10` display is visible. **Detection:** Review the retained evidence against the exact 2-to-10 scenario. **Rollback:** Replace the evidence through a fresh local run before implementation publication.
- **Risk:** The shared keypad change affects both standard and scientific modes. **Detection:** Run the full Vitest suite and inspect both keypad modes. **Rollback:** Restrict the control to the standard composition only if the approved behavior is materially changed through the approved authority route.

## Upstream discrepancies

None.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=docs/stories/rajappan/specification/spec.md sha256=3af5f4dcefeb956fb770d5bd36f03235183d3125f381c7691dcf6f127c283f80 status=captured projection=approved-summary representation-sha256=sha256:1d04b47cdced161b6f65227ec902de249029232c4b5ec565564e959317cbaed5 brief-sha256=1d04b47cdced161b6f65227ec902de249029232c4b5ec565564e959317cbaed5 expansion=sfref:v1:story:rajappan:6b97fb2cb6e2d55af0c46d7aba699b0ced3ccfa8ad8613e2e9c3a788b255446a -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `rajappan`
- Producer: `specification` generation 1
- Consumer: `planning`
- Source: `docs/stories/rajappan/specification/spec.md`
- Source SHA-256: `3af5f4dcefeb956fb770d5bd36f03235183d3125f381c7691dcf6f127c283f80`

## Summary from “Agent brief”

Add a `BIN` button to the calculator keyboard. When the user activates it, the calculator converts the current displayed value from decimal to binary and replaces the displayed value with the binary representation. Empty or unsupported values produce a clear validation message and leave the result state unambiguous. The change does not add unrelated calculator operations or alter existing arithmetic behavior.

## Actors

- **Calculator user:** May enter or display a value and activate the `BIN` control; this actor holds no elevated authority.
- **Application:** Performs the conversion and validation and updates the calculator display.

## User scenarios

### S1 - Convert the current value

**Priority:** P1

**Actor:** Calculator user

**Context:** The calculator has a valid current numeric value displayed.

- **Given** the calculator displays `2`
  **When** the user presses `BIN`
  **Then** the calculator replaces the displayed value with `10`

- **Given** the calculator displays a valid supported decimal value
  **When** the user presses `BIN`
  **Then** the calculator replaces the displayed value with that value's binary representation

### S2 - Reject an unsupported or empty value

**Priority:** P1

**Actor:** Calculator user

**Context:** The calculator has no value or a value that cannot be converted to binary.

- **Given** the displayed value is empty or unsupported
  **When** the user presses `BIN`
  **Then** the calculator shows a clear validation message

- **Given** conversion is not performed because the value is empty or unsupported
  **When** the validation message is shown
  **Then** the calculator does not claim a binary conversion result

## Failure and empty states

- **Empty:** With no current value, `BIN` shows a clear validation message and does not replace the display with a result.
- **Failure:** With an unsupported value, `BIN` shows a clear validation message and does not claim a binary result.
- **Partial:** This change has no partial-conversion state; a conversion either replaces the displayed value or it does not.

## Permissions

- The calculator user may use the `BIN` button with no elevated permission.
- The application owns and may update the current display and validation message.
- Not applicable: no remote service or privileged actor is involved.

## Boundary conditions

- The button label is `BIN`.
- Conversion applies to the calculator's current displayed value.
- Empty and unsupported values enter the validation failure behavior.
- No decimal precision, maximum value, or conversion timeout is specified by the pinned request; implementation must not invent a limit in this specification.

## Requirements

- The calculator keyboard provides a `BIN` button. *(S1)* [RAJAPPAN:REQ-001]
- Activating `BIN` converts the current calculator value to binary and replaces the displayed value with the binary representation. *(S1)* [RAJAPPAN:REQ-002]
- Activating `BIN` with an empty or unsupported value shows a clear validation message and does not claim a binary result. *(S2)* [RAJAPPAN:REQ-003]
- When the current value is `2`, activating `BIN` produces the displayed binary value `10`. *(S1)* [scope:SRI-0e661187eaf1] [RAJAPPAN:AC-001]
- npm tests cover the `BIN` conversion behavior and a screenshot records the `10` result for the current value `2`. *(S1)* [scope:SRI-0e661187eaf1] [RAJAPPAN:AC-002]

## Non-functional requirements

None for this change.

## Assumptions

- The current displayed value is the value to be converted.
- The label `BIN` is the requested button label.
- “Unsupported” means a displayed value the calculator cannot validly convert to binary.

## Out of scope

- Changing existing arithmetic operations.
- Adding labels or conversion controls other than `BIN`.
- Defining decimal precision or conversion limits not present in the pinned request.
- Changing persisted state or account behavior.

> Exact source expansion: `sfref:v1:story:rajappan:6b97fb2cb6e2d55af0c46d7aba699b0ced3ccfa8ad8613e2e9c3a788b255446a`. Use `singularity-flow show sfref:v1:story:rajappan:6b97fb2cb6e2d55af0c46d7aba699b0ced3ccfa8ad8613e2e9c3a788b255446a --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->
