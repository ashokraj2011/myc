# Implementation plan — base-5

## Agent brief

Add a base-5 formatter for the displayed decimal result, expose it through the shared Standard keypad in Standard and Scientific modes, and show its output in the result display without replacing the calculator's underlying decimal result. Clear that display override on the next calculator action. Verify the formatter with focused tests and the mode/button/display flow with app tests; later execution must retain criterion-specific results and record the actual runtime and build outcome. Primary risks are numeric formatting, especially repeating fractional expansions, and accidentally using converted display text in later calculations.

## Approach

Keep conversion separate from expression evaluation: add a deterministic `toBase5` helper in `src/utils/baseConversion.js`, which accepts the displayed decimal result, removes display grouping, and converts it to base 5. For fractional values, emit at most ten base-5 fractional digits and round the last digit. In `App`, retain the decimal result as calculation state and use a temporary converted display value; pass a conversion callback through the shared keypad. This avoids changing evaluator semantics or feeding base-5 text into later decimal calculations. The shared keypad is chosen because `ScientificKeypad` renders `StandardKeypad`; the button will therefore be available in both modes, as confirmed during planning clarification.

## Affected surfaces

The change is confined to calculator UI state, its shared keypad, and an isolated numeric formatter. No API, persistence, data migration, dependency, or configuration change is planned.

| Surface | Change | Serves |
|---|---|---|
| `src/App.jsx` | Own the conversion callback and temporary display override; pass the callback to both calculator modes while preserving decimal calculation state. | [BASE-5:REQ-001] [BASE-5:REQ-002] |
| `src/components/StandardKeypad.jsx` | Add a clearly labeled Base 5 button invoking the supplied conversion callback; the component is reused in Standard and Scientific modes. | [BASE-5:REQ-001] |
| `src/components/Display.jsx` | Render the temporary converted display value when supplied, otherwise the existing result. | [BASE-5:REQ-001] |
| `src/utils/baseConversion.js` | Provide deterministic conversion of the displayed decimal value, including sign and the clarified fractional rounding rule. | [BASE-5:REQ-002] |

## Sequencing

1. Implement and unit-test `toBase5` for zero, positive and negative inputs and supported fractional inputs, including the ten-digit rounding boundary.
2. Add the shared keypad button and app-level display override; keep the decimal result untouched and clear the override on the next calculator action.
3. Add app tests for activation in Standard and Scientific modes, displayed conversion, and return to ordinary result display after another calculator action.
4. Run `npm test`, `npm run build`, and the repository's declared lint command; record actual Node/npm versions and the build outcome during governed verification. Do not report planned commands as executed evidence.

## Test strategy

The focused formatter test verifies expected base-5 strings for zero, positive and negative values, plus supported fractions rounded to no more than ten fractional digits. App tests exercise the button and output in both modes and verify the next calculator action restores ordinary decimal display. Keep test results bound to their exact criterion in the retained execution packet; suite totals alone are insufficient. During governed verification record the actual Node/npm versions and build result, not an assumed environment.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `BASE-5:AC-001` | - | `src/utils/baseConversion.test.js` | test-only | Tests zero, positive and negative values and supported fractional values with at most ten base-5 fraction digits rounded. |
| `BASE-5:REQ-001` | `src/App.jsx`, `src/components/StandardKeypad.jsx`, `src/components/Display.jsx` | `src/App.test.jsx` | new | Base 5 button converts the displayed result in Standard and Scientific modes; the converted display lasts until the next calculator action. |
| `BASE-5:REQ-002` | `src/utils/baseConversion.js` | `src/utils/baseConversion.test.js`, `src/App.test.jsx` | new | The helper converts the displayed decimal result to base 5; decimal calculation state remains unchanged. |

## Correctness properties


| Property | Validates | Kind | Input domain | Function | Invariant |
| --- | --- | --- | --- | --- | --- |
| P1 | `BASE-5:AC-001` | example: the approved criterion lists representative classes but specifies no wider numeric range | Zero, positive and negative finite results, and supported fractional results | `toBase5` | Each required example formats as its expected base-5 value; fractional output is bounded to ten digits and rounded. |

## Independent check

```sflow-holdout
{"target":"node-test","source":"src/utils/baseConversion.js","function":"toBase5"}
```

## Verification contracts

| Criterion | Slot | Method | Witness | Role | Required assurance |
|---|---|---|---|---|---|
| `BASE-5:AC-001` | base-five-conversion | test | `src/utils/baseConversion.test.js` | primary | exact-local-observed |

## Supporting files

## Constitution articles

None: this Story pinned no constitution.

## Risks and rollback

Risks: decimal parsing must accept the calculator's grouped and exponential result formats; the formatter tests and app interaction tests detect regressions. Ten-digit rounding may not represent a repeating fraction exactly, as explicitly selected during planning clarification. The display override must not replace decimal calculation state or remain after another calculator action; app tests cover both. Roll back by removing the new helper and its button/display wiring, restoring the existing `Display` result prop behavior; no migration or persisted data requires rollback.

## Prior lessons addressed

- K-29095c1206d3: Sequencing includes the governed test/build commands and requires recording the actual runtime and build outcome during verification.
- K-8744752e0e28: The AC-specific formatter test is the primary witness for `BASE-5:AC-001`; later execution must preserve criterion-specific results in its retained packet rather than relying on suite totals.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=.sflow-state/artifacts/specification/spec.md sha256=4ccc596241aa6fe1b4b56fa84ffd2c3ab4b33504a458c37ac88a28de074beab2 status=captured projection=approved-summary representation-sha256=sha256:566ac10831c19a7d722b6f0ba5708efd18fba44d8fd96dac119ed84ef137d24b brief-sha256=566ac10831c19a7d722b6f0ba5708efd18fba44d8fd96dac119ed84ef137d24b expansion=sfref:v1:story:base-5:bf3c57cbeb13d476b1876d4a070dbc6e776ece67e97490fc79b15fd2106ac85d -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `base-5`
- Producer: `specification` generation 1
- Consumer: `planning`
- Source: `.sflow-state/artifacts/specification/spec.md`
- Source SHA-256: `4ccc596241aa6fe1b4b56fa84ffd2c3ab4b33504a458c37ac88a28de074beab2`

## Summary from “Agent brief”

Add a Base 5 button beside the existing calculator controls. When activated, it displays the calculator's current value in base 5. Unit tests must cover zero, positive and negative values, and fractional values when supported. This Story does not request arithmetic using base-5 operands.

## Actors

- Calculator user: enters or views a value and activates the Base 5 button.

## User scenarios

### S1 — Display the current value in base 5

**Priority:** P1  
**Actor:** Calculator user  
**Context:** A current value is displayed by the calculator.

- **Given** the calculator displays a current value  
  **When** the user activates the clearly labeled Base 5 button beside the existing calculator controls  
  **Then** the current value is displayed in base 5.

### S2 — Verify supported numeric values

**Priority:** P1  
**Actor:** Calculator user  
**Context:** The calculator and its unit-test environment support the value being tested.

- **Given** the current value is zero, positive, or negative  
  **When** the Base 5 conversion is exercised  
  **Then** unit tests verify the displayed base-5 value for that input.

- **Given** the calculator supports fractional values  
  **When** a fractional current value is converted  
  **Then** a unit test verifies its displayed base-5 value.

## Failure and empty states

- **Empty:** Not specified by the Story; behavior when there is no current value is not changed by this specification.
- **Failure:** Not specified by the Story; no new error behavior is required.
- **Partial:** Not applicable; the requested outcome is a single conversion and display.

## Permissions

Not applicable: this is a calculator UI action available to its user; no distinct permission model is requested.

## Boundary conditions

- Unit tests cover zero, positive and negative values.
- Fractional values are covered only if the existing calculator supports them; unsupported numeric cases are deferred.
- Other numeric limits and special values are not specified by the Story.

## Requirements

- The calculator provides a clearly labeled Base 5 button beside its existing controls; activating it displays the current value in base 5. *(S1)* [BASE-5:REQ-001]
- The conversion represents the calculator's current value in base 5, rather than performing arithmetic with base-5 operands. *(S1)* [BASE-5:REQ-002]
- Unit tests verify conversion of zero, positive and negative values, and fractional values if supported by the existing calculator. *(S2)* [BASE-5:AC-001] [scope:SRI-302075ced360]

## Non-functional requirements

None: the Story specifies no non-functional requirement.

## Assumptions

- The existing calculator has controls and a current-value display to which the requested button and conversion can be added.
- Existing calculator support determines whether fractional values are supported.

## Out of scope

- Performing arithmetic with base-5 operands.
- Defining fractional conversion behavior where the existing calculator does not support fractional values.
- Defining behavior for an absent current value or numeric limits not stated in the Story.

> Exact source expansion: `sfref:v1:story:base-5:bf3c57cbeb13d476b1876d4a070dbc6e776ece67e97490fc79b15fd2106ac85d`. Use `singularity-flow show sfref:v1:story:base-5:bf3c57cbeb13d476b1876d4a070dbc6e776ece67e97490fc79b15fd2106ac85d --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->

<!-- singularity-flow:planning-clarifications:start -->
## Planning clarifications

> Answers people gave during `planning` (through version 1), recorded with `clarification record`. SFlow writes this block; a new answer is a new clarification, never an edit here.

- **Q-001:** The Standard keypad is reused in Scientific mode; this determines whether the button is wired in both modes or only Standard. _(version 1)_
  - **Answer:** Standard and Scientific modes (recommended: use the shared keypad)
- **Q-002:** When an expression is being edited, the display shows that expression and a separate result. Which value should the button convert? _(version 1)_
  - **Answer:** The displayed result value (recommended)
- **Q-003:** How should the app represent the converted value while preserving ordinary calculator behavior? _(version 1)_
  - **Answer:** Show the base-5 value in the result display until the next calculator action (recommended)
- **Q-004:** This determines the conversion contract and corresponding unit-test expectations: how should the conversion display fractional base-5 values, given that some decimal fractions have repeating base-5 expansions (for example, 0.1)? _(version 1)_
  - **Answer:** Show up to 10 base-5 fractional digits, rounding the last digit (recommended for bounded output)
<!-- singularity-flow:planning-clarifications:end -->
