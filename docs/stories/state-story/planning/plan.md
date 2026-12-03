# Implementation plan — state-story

## Agent brief

Add a binary-conversion action to the existing Standard calculator keypad and connect it to the displayed result in `App`. Keep the action scoped to displayed nonnegative whole numbers; do not add behavior for negative, fractional, or absent values because the approved specification leaves those cases out of scope. Use `src/App.test.jsx` and the repository's full `npm test` suite to verify that entering 2 and converting it displays 10. Capture the resulting calculator display as `docs/stories/state-story/evidence/binary-conversion-2.png` for visual review. The control's label and exact position are not specified, so implementation may choose a concise label and a location consistent with the existing keypad.

## Approach

Keep conversion logic in the existing `App` state flow and expose it through `StandardKeypad`, rather than introducing a separate calculator mode or changing expression evaluation. `App` owns `expression` and `result`, and the Standard keypad already receives callbacks for calculator actions; this follows the current component boundary and lets the conversion replace the shown value directly. The selected scope is the approved nonnegative whole-number case, including the required 2-to-10 example. No persistence, data migration, dependency, or configuration changes are planned. The human clarification response “Preserve visible rejection” conflicts with the approved specification's explicit exclusion of unsupported values; the approved specification remains authoritative and this plan does not add rejection behavior.

## Affected surfaces

The change is limited to the Standard calculator's shared result state and keypad callback contract; no data model, external interface, persistence, or configuration is involved. `App` currently owns the expression/result state and passes action callbacks to `StandardKeypad`, so these two product files are the expected implementation surfaces. `src/App.test.jsx` is the existing app-level interaction-test surface. The retained visual proof belongs in this Story's `.sflow-state/evidence/` directory.

| Surface | Change | Serves |
|---|---|---|
| `src/App.jsx` | Add a conversion callback that replaces the displayed result with its base-2 representation and connect it to the keypad. | [STATE-STORY:REQ-001] |
| `src/components/StandardKeypad.jsx` | Add an accessible binary-conversion button using the existing button and sound-handling pattern. | [STATE-STORY:REQ-001] |

## Sequencing

1. Add a focused regression test in `src/App.test.jsx` that enters 2, activates the conversion control, and asserts that the calculator display shows 10; this defines the required user-visible behavior.
2. Implement the callback and Standard keypad button in `src/App.jsx` and `src/components/StandardKeypad.jsx`, then run the test and full npm test suite.
3. Run the application using the repository's declared development setup, reproduce the 2-to-10 flow, and retain a screenshot at `evidence/state-story/binary-conversion-2.png`. This supplies the visual witness for review; do not treat test success or screenshot file presence alone as human visual acceptance.

## Test strategy

Run `npm test` from the repository root. Add an App-level test in `src/App.test.jsx` that verifies entering 2 and activating the binary control changes the displayed result to 10. Reproduce the same flow in the running calculator, save the screenshot as retained evidence, and have a reviewer visually confirm that 10 is visible on the calculator display. Test execution and retained screenshot creation do not substitute for visual acceptance.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `STATE-STORY:AC-001` | `docs/stories/state-story/evidence/binary-conversion-2.png` | `src/App.test.jsx` | evidence | The npm test suite verifies 2 converts to 10; the retained screenshot shows 10 on the calculator display. |
| `STATE-STORY:REQ-001` | `src/App.jsx`, `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | new | A user activates the keyboard's binary-conversion button with 2 displayed and sees 10. |

## Verification contracts

| Criterion | Slot | Method | Witness | Role | Required assurance |
|---|---|---|---|---|---|
| `STATE-STORY:AC-001` | converted-display | visual | `docs/stories/state-story/evidence/binary-conversion-2.png` | primary | source-bound |
| `STATE-STORY:AC-001` | conversion-test | test | `src/App.test.jsx` | primary | module-observed |

## Supporting files

## Constitution articles

None: this Story pinned no constitution.

## Upstream discrepancies

- Producer phase: specification, generation 2; clarification record: planning generation 1, Q-001.
- Clause/section: `STATE-STORY:REQ-001`, Requirements and Out of scope.
- Problem: the recorded clarification response says “Preserve visible rejection,” while the approved specification says behavior for negative, fractional, or absent display values is unspecified and places those cases out of scope.
- Assumption: follow the approved specification and pinned Story, and do not plan rejection behavior for unsupported values.
- Impact/Clause: implementation and test scope remain limited to nonnegative whole numbers; `STATE-STORY:REQ-001` and `STATE-STORY:AC-001`.
- Owner action: specification approvers to resolve the clarification/specification conflict; no change to approved scope is made by this plan.

## Risks and rollback

The conversion could overwrite the visible result without updating the expression consistently, or the control could be unavailable from the existing Standard keypad. Detect these regressions with the focused 2-to-10 interaction test and the full npm suite, then inspect the retained screenshot. Keep the change localized to the result handler and keypad callback so it can be reverted by removing the button and callback without affecting expression evaluation or other calculator modes. Unsupported-value behavior is deliberately not specified here and must not be inferred from this plan.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=docs/stories/state-story/specification/spec.md sha256=8b94cd880f04ff345867f2168664e0fdb1c43282632006b04bf398b4c8ff27af status=captured projection=approved-summary representation-sha256=sha256:ee449df4d158f042ec08ddb7ef146feef0fa1a4fb686f43d6d7fc0539c38faf5 brief-sha256=ee449df4d158f042ec08ddb7ef146feef0fa1a4fb686f43d6d7fc0539c38faf5 expansion=sfref:v1:story:state-story:871316212c8594cb192ee582720ba84c602bca42e514e5ca980bc76d3abad967 -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `state-story`
- Producer: `specification` generation 2
- Consumer: `planning`
- Source: `docs/stories/state-story/specification/spec.md`
- Source SHA-256: `8b94cd880f04ff345867f2168664e0fdb1c43282632006b04bf398b4c8ff27af`

## Summary from “Agent brief”

Add a binary-conversion button to the calculator keyboard. When used with a displayed nonnegative whole number, it replaces the displayed value with that number's binary representation. The required example is 2 becoming 10. Verification includes the npm test suite and a screenshot showing 10 after converting 2.

## Actors

**Calculator user:** uses the calculator keyboard and can activate the binary-conversion button.

## User scenarios

### S1 — Convert the displayed value

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator displays the value 2.

- **Given** the calculator display is 2
  **When** the calculator user activates the binary-conversion button
  **Then** the display shows 10

## Failure and empty states

- The pinned request and clarification do not specify failure, empty, or partial-conversion behavior.

## Permissions

No role-based permission or authorization behavior is specified for the calculator user or this action.

## Boundary conditions

- The clarified conversion scope is nonnegative whole numbers currently shown on the display.
- Behavior for negative, fractional, or absent display values is not specified by this Story.

## Requirements

- The calculator keyboard provides a button for binary conversion. When activated while a nonnegative whole number is displayed, the button replaces the displayed value with its binary representation. *(S1)* [STATE-STORY:REQ-001] [scope:SRI-0e661187eaf1]

- The npm test suite verifies that converting the displayed value 2 produces 10, and a screenshot shows 10 on the calculator display after that conversion. *(S1)* [STATE-STORY:AC-001]

## Non-functional requirements

None for this change.

## Assumptions

The calculator already displays the numeric value that the user will convert.
The control's exact label and placement within the keyboard are not specified.

## Out of scope

- Conversion of negative or fractional values.
- Behavior when the display has no value.
- Conversion formats other than binary.

> Exact source expansion: `sfref:v1:story:state-story:871316212c8594cb192ee582720ba84c602bca42e514e5ca980bc76d3abad967`. Use `singularity-flow show sfref:v1:story:state-story:871316212c8594cb192ee582720ba84c602bca42e514e5ca980bc76d3abad967 --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->
