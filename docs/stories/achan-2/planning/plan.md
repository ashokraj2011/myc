# Implementation plan — achan-2

## Agent brief

Add the conversion action to the shared standard keypad so it is available in both standard and scientific calculator modes, and connect it to App's displayed-value state. Cover the button and conversion results with focused App tests. Capture and retain a screenshot of the standard calculator showing 10 after converting 2 at `docs/stories/achan-2/evidence/binary-conversion-2.png`. No new dependencies or configuration changes are planned.

## Approach

Keep the conversion UI in `src/components/StandardKeypad.jsx`, which is already rendered directly in standard mode and nested in `src/components/ScientificKeypad.jsx` for scientific mode. Add a callback prop from `src/App.jsx` that converts the current displayed value and updates the result, preserving existing digit, arithmetic, and display flows. Use the existing App-level React Testing Library/Vitest suite for interaction and output coverage; use a browser screenshot for the explicitly required visual evidence. This reuses the shared keypad and existing app state rather than duplicating controls or introducing a separate conversion subsystem.

## Affected surfaces

The shared calculator keypad and App state are the affected UI surfaces; there are no new data or external contracts. Expected paths are a planning aid; the authority on what actually changed remains reconciliation `[SPK:CON-031]`.

| Surface | Change | Serves |
|---|---|---|
| `src/components/StandardKeypad.jsx` | Add the binary-conversion button and invoke an App-supplied action; the shared keypad appears in standard and scientific modes. | `ACHAN-2:REQ-001` |
| `src/App.jsx` | Implement conversion from the displayed value and pass the action to the standard keypad. | `ACHAN-2:REQ-001`, `ACHAN-2:REQ-002` |

## Sequencing

1. Add the App conversion handler and pass it through the standard keypad props; this establishes the behavior consumed by the control.
2. Add the button to the shared keypad and add focused interaction tests for the control and conversion, including 2→10 and another value; this covers both shared-mode availability and general conversion behavior.
3. Run the existing test suite, start the app in a browser, convert 2, and capture the resulting display as the required retained screenshot.

## Test strategy

Test the App interaction and conversion using Vitest and Testing Library in `src/App.test.jsx`; include the 2→10 acceptance case and at least one other value for the general-value requirement. Run `npm test` for the repository-declared test suite. For the visual acceptance criterion, run the app using the repository's Vite development server, enter 2, activate the conversion button, and capture the displayed 10. Save the retained screenshot once at the planned evidence path after capture; the test runner must not write directly to that retained path.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `ACHAN-2:AC-001` | `docs/stories/achan-2/evidence/binary-conversion-2.png` | `src/App.test.jsx` | evidence | Test verifies 2 converts to 10; screenshot shows 10 after conversion. |
| `ACHAN-2:REQ-001` | `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | new | The binary-conversion button is available in the shared calculator keypad. |
| `ACHAN-2:REQ-002` | `src/App.jsx` | `src/App.test.jsx` | new | Activating the button displays the current calculator value in binary, including values other than 2. |

## Verification contracts

| Criterion | Slot | Method | Witness | Role | Required assurance |
|---|---|---|---|---|---|
| `ACHAN-2:AC-001` | conversion-test | test | `src/App.test.jsx` | primary | module-observed |
| `ACHAN-2:AC-001` | conversion-result | visual | `Standard calculator display after converting 2` | primary | source-bound |

## Supporting files

## Constitution articles

None: this Story pinned no constitution.

## Risks and rollback

Potential risk: the shared keypad is used by both standard and scientific modes, so changing its props or rendering may affect one or both modes. Verify both mode interactions in tests. If the callback or display state causes regression, revert the focused App/keypad changes; there are no planned data migrations or configuration changes. The screenshot is generated from the tested conversion flow and retained separately as evidence.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=docs/stories/achan-2/specification/spec.md sha256=6b059926cc5752f38f3cf4cfc9a5329670546c9941c7e0d99d2d88f8f2438c2b status=captured projection=approved-summary representation-sha256=sha256:a6b84ae6f51368c44f0895a54d9aa6eba6d2d27b628c362b991ab153d105b8f8 brief-sha256=a6b84ae6f51368c44f0895a54d9aa6eba6d2d27b628c362b991ab153d105b8f8 expansion=sfref:v1:story:achan-2:f43873f178e000dfb16f86f64664e41f61bfd50e9567532d63b76b6d7f23a2e4 -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `achan-2`
- Producer: `specification` generation 1
- Consumer: `planning`
- Source: `docs/stories/achan-2/specification/spec.md`
- Source SHA-256: `6b059926cc5752f38f3cf4cfc9a5329670546c9941c7e0d99d2d88f8f2438c2b`

## Summary from “Agent brief”

Add a binary-conversion button to the calculator keyboard. A calculator user applies it to the current displayed value; conversion produces that value in binary in the display. Support calculator values generally, with 2→10 as the explicitly required example. Verify the conversion with a test and provide a screenshot showing 10 after converting 2.

## Actors

- Calculator user: enters or otherwise obtains a value in the calculator and activates the binary-conversion button.

## User scenarios

### S1 — Convert the current calculator value to binary

**Priority:** P1  
**Actor:** Calculator user  
**Context:** A current value is displayed by the calculator.

- **Given** the calculator displays the value 2
  **When** the user activates the binary-conversion button
  **Then** the display shows 10.

- **Given** the calculator displays another value
  **When** the user activates the binary-conversion button
  **Then** the display shows that current value in binary.

## Failure and empty states

- **Empty:** No separate empty-state behavior is specified; conversion applies to the current displayed value.
- **Failure:** No conversion-failure behavior is specified by the Story or clarification.
- **Partial:** No partial-completion behavior is specified.

## Permissions

The calculator user may activate the button. No additional roles or authority restrictions are specified.

## Boundary conditions

General calculator values are in scope. The required concrete example is 2 converting to 10. No value range, precision, signed-number, or invalid-input behavior is specified.

## Requirements

- Provide a binary-conversion button in the calculator keyboard that acts on the current displayed value. *(S1)* [ACHAN-2:REQ-001]
- On activation, convert the current displayed calculator value to binary and show the result in the display; support values generally, not only the example 2. *(S1)* [ACHAN-2:REQ-002]
- A test demonstrates that converting displayed value 2 results in displayed value 10, and a screenshot shows 10 after that conversion. This fulfills the Story's explicit acceptance request [scope:SRI-0e661187eaf1]. *(S1)* [ACHAN-2:AC-001]

## Non-functional requirements

None for this change.

## Assumptions

- The calculator's displayed value is the value the user intends to convert.
- The binary result replaces the current display value.

## Out of scope

- Defining behavior for unsupported or invalid values, precision and formatting rules beyond the specified example.
- Other numeral-base conversions or changes to calculator operations unrelated to binary conversion.

> Exact source expansion: `sfref:v1:story:achan-2:f43873f178e000dfb16f86f64664e41f61bfd50e9567532d63b76b6d7f23a2e4`. Use `singularity-flow show sfref:v1:story:achan-2:f43873f178e000dfb16f86f64664e41f61bfd50e9567532d63b76b6d7f23a2e4 --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->
