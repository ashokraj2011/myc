# Implementation plan — bast5

## Agent brief

Add a reusable base5 conversion helper beside the existing evaluator, connect it to a new Standard-mode button through App state, and preserve the existing display and history conventions. Extend the existing Vitest suites with helper and interaction assertions. The primary risk is changing result state or formatting outside the new action; targeted tests and the existing regression suite detect that.

## Approach

Implement the conversion as a small utility that accepts the current calculator input and returns the existing display contract, then add an App callback that updates the result and marks the calculation complete. Pass that callback into `StandardKeypad`, where the new button uses the existing sound and button styling helpers. This reuses current state flow rather than introducing a second display or a parallel calculator mode.

## Affected surfaces

The product surface is the Standard-mode keypad and its App-level result state. The conversion helper is a pure module boundary, and tests use the existing Vitest setup and Testing Library interaction pattern.

| Surface | Change | Serves |
|---|---|---|
| `src/App.jsx` | Add the base5 action callback and pass it to the Standard keypad. | [BAST5:REQ-001], [BAST5:REQ-002] |
| `src/components/StandardKeypad.jsx` | Add the user-facing base5 button using existing button/sound conventions. | [BAST5:REQ-001] |
| `src/utils/evaluator.js` | Add a pure base5 conversion helper using the existing input/output conventions. | [BAST5:REQ-002] |
| `src/App.test.jsx` | Verify button activation converts and displays a representative multi-digit result. | [BAST5:AC-001] |
| `src/utils/evaluator.test.js` | Verify conversion examples and the helper contract. | [BAST5:AC-001] |

## Sequencing

1. Add and unit-test the pure conversion helper; this establishes deterministic conversion behavior.
2. Add the App callback and keypad button; this wires the helper to the existing display flow.
3. Add the interaction regression test and run the targeted tests, then the existing build/lint checks if required by the repository workflow.

## Test strategy

Each approved clause is proved by the existing Vitest tests and, for the button-presence obligation, a source inspection tied to the approved acceptance criterion. `Expected paths` lists only product source and `Planned tests` lists only exact test files or the approved verification route.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `BAST5:AC-001` | `src/App.jsx`, `src/components/StandardKeypad.jsx`, `src/utils/evaluator.js` | `src/App.test.jsx`, `src/utils/evaluator.test.js` | new | Unit tests pass for representative conversion values and button-triggered display behavior, with source inspection confirming the button is present. |
| `BAST5:REQ-001` | `src/components/StandardKeypad.jsx` | verification: BAST5:AC-001 | modified | Inspection confirms a base5 button is present in the existing Standard keypad and uses the existing button interaction path. |
| `BAST5:REQ-002` | `src/App.jsx`, `src/utils/evaluator.js` | `src/App.test.jsx`, `src/utils/evaluator.test.js` | new | Activating the button displays the complete base5 representation of the current input. |

## Correctness properties


| Property | Validates | Kind | Input domain | Function | Invariant |
| --- | --- | --- | --- | --- | --- |
| P1 | `BAST5:REQ-002` | property | finite integer values accepted by the existing calculator | `convertToBase5` | The returned representation equals the input value's base-5 representation and preserves the complete digit sequence. |

## Independent check

```sflow-holdout
{"target":"node-test","source":"src/utils/evaluator.js","function":"convertToBase5"}
```

## Verification contracts

| Criterion | Slot | Method | Witness | Role | Required assurance |
|---|---|---|---|---|---|
| `BAST5:AC-001` | button-presence | inspection | `src/components/StandardKeypad.jsx` | primary | source-bound |
| `BAST5:AC-001` | base5-tests | test | `src/App.test.jsx` | primary | module-observed |

## Supporting files

## Constitution articles

None: this Story pinned no constitution.

## Risks and rollback

The main risks are bypassing the existing result/display flow, producing incomplete base5 output, or making the new button ambiguous in tests. The interaction and helper tests detect those regressions, while the existing App regression suite detects unrelated calculator breakage. Rollback is limited to removing the new callback, button, helper, and their focused tests; no data migration or configuration rollback is needed.

## Prior lessons addressed

- **K-29095c1206d3:** The implementation plan will record the runtime and build outcome during governed execution; no new runtime dependency is introduced.
- **K-8744752e0e28:** Criterion-specific bindings are named in the verification contracts and test strategy, rather than relying on suite totals alone.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=.sflow-state/artifacts/specification/spec.md sha256=1f963d7ab9657fd4cf1c031fa629cfd90a869369fd5585f9c0d85ddd3e95fc52 status=captured projection=approved-summary representation-sha256=sha256:cd795ecf56c54913ca42070904ed905732bf1a75c6b291d92ec18d2c3f9419ef brief-sha256=cd795ecf56c54913ca42070904ed905732bf1a75c6b291d92ec18d2c3f9419ef expansion=sfref:v1:story:bast5:84793d7fbd37b3d2a1f00dae0d7680412bd9acd347a2137631336552d6234186 -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `bast5`
- Producer: `specification` generation 1
- Consumer: `planning`
- Source: `.sflow-state/artifacts/specification/spec.md`
- Source SHA-256: `1f963d7ab9657fd4cf1c031fa629cfd90a869369fd5585f9c0d85ddd3e95fc52`

## Summary from “Agent brief”

Add a base5 calculation button to the existing calculator interface. The calculator user activates the button to convert the current input to base 5 and see the result through the existing output behavior. The scope is limited to the button, its calculation behavior, and unit-test coverage; no new validation rules or layout requirements are introduced.

## Actors

- **Calculator user:** may enter a value, activate the base5 button, and read the displayed result.
- **Test maintainer:** may run and maintain unit tests for the conversion and button-triggered calculation.

## User scenarios

### S1 — User converts the current input to base 5

**Priority:** P1
**Actor:** Calculator user
**Context:** The existing calculator interface is available and contains a current input value.

- **Given** the calculator has a current input value
  **When** the user activates the base5 calculation button
  **Then** the current input is converted to base 5 and the result is displayed using the existing output behavior.

- **Given** the current input is a value whose base5 representation contains more than one digit
  **When** the user activates the base5 calculation button
  **Then** the complete base5 representation is displayed without changing the requested operation.

### S2 — Maintainer verifies base5 calculation behavior

**Priority:** P1
**Actor:** Test maintainer
**Context:** The base5 conversion and calculator interaction are implemented in the existing application.

- **Given** representative current input values and the base5 button behavior
  **When** the unit-test suite runs
  **Then** it verifies both the base5 conversion result and the button-triggered calculation outcome. [scope:SRI-302075ced360]

## Failure and empty states

- **Empty:** No current input value is specified by the pinned request; the existing calculator input and output behavior remains the governing interface.
- **Failure:** No new failure behavior is requested; existing application behavior applies.
- **Partial:** A conversion is not considered complete unless the button-triggered calculation displays the complete result and the unit tests cover both calculation and interaction.

## Permissions

The calculator user may operate the button and view its result. The test maintainer may run the unit tests. No additional roles or authorization controls are requested; anyone outside these roles has no specified product action in this Story.

## Boundary conditions

No limits, sizes, counts, timeouts, special-value rules, or new validation boundaries are pinned by the request. The implementation uses the existing calculator input domain and platform behavior; extending that domain is out of scope.

## Requirements

- The existing calculator interface provides a base5 calculation button that the user can activate. *(S1)* [BAST5:REQ-001]
- Activating the button converts the current input to base 5 and displays the complete result through the existing output behavior. *(S1)* [BAST5:REQ-002]
    For any: current input accepted by the existing calculator
    Rule: activating the base5 button displays the complete base5 representation of that input

- Unit tests verify the base5 conversion and the button-triggered calculation outcome for representative inputs. *(S2)* [BAST5:AC-001] [scope:SRI-302075ced360]

## Non-functional requirements

None: this change has no pinned latency, throughput, availability, accessibility, privacy, or retention requirement.

## Assumptions

- The existing calculator interface, input handling, and output behavior remain available.
- The clarified scope does not add validation rules or layout requirements.

## Out of scope

- New validation rules, input-domain expansion, or error messaging.
- Changes to unrelated calculator operations or output formatting.
- New layout requirements beyond adding the requested button.

> Exact source expansion: `sfref:v1:story:bast5:84793d7fbd37b3d2a1f00dae0d7680412bd9acd347a2137631336552d6234186`. Use `singularity-flow show sfref:v1:story:bast5:84793d7fbd37b3d2a1f00dae0d7680412bd9acd347a2137631336552d6234186 --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->
