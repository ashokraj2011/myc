# Implementation plan — base5-1

## Agent brief

Add a Base 5 action to the existing standard keypad and wire it through `App` to a deterministic evaluator helper. The handler will use the current calculator expression/result, preserve existing invalid-input behavior, and render the complete base5 representation in the existing display. Focused Vitest tests will cover visibility, valid conversion, and empty/invalid input; no dependency or configuration changes are planned.

## Approach

1. Add a `convertToBase5` helper in `src/utils/evaluator.js` that accepts the numeric value produced by the existing calculator and returns its complete base5 representation without introducing a second validation policy.
2. Add `onBase5` to `StandardKeypad` and render a labeled `Base 5` button using the existing keypad button and sound patterns.
3. Add `handleBase5` in `src/App.jsx`, pass it to the standard keypad, and update the existing expression/result display while preserving the existing error behavior for empty or invalid input.
4. Extend `src/App.test.jsx` with focused UI/wiring cases and `src/utils/evaluator.test.js` with helper edge cases. Run the existing Vitest, lint, and build commands during implementation/verification.

## Affected surfaces

The standard calculator remains the only product surface. `App` owns state and event wiring, `StandardKeypad` owns the button control, and `evaluator.js` owns deterministic numeric conversion. Existing React/Vitest/Vite tooling is reused; no manifest, lockfile, API, persistence, or deployment contract changes.

| Surface | Change | Serves |
|---|---|---|
| `src/App.jsx` | Add the base5 handler and pass it into the standard keypad; update the existing display state. | [BASE5-1:REQ-001], [BASE5-1:REQ-002] |
| `src/components/StandardKeypad.jsx` | Render the labeled Base 5 button and invoke the supplied callback through the existing sound/button pattern. | [BASE5-1:REQ-001] |
| `src/utils/evaluator.js` | Add the deterministic numeric-to-base5 conversion helper used by the handler. | [BASE5-1:REQ-001], [BASE5-1:REQ-002] |
| `src/App.test.jsx` | Verify button visibility, activation wiring, displayed conversion, and invalid/empty behavior. | [BASE5-1:AC-001] |
| `src/utils/evaluator.test.js` | Verify conversion examples and invalid-input behavior at the helper boundary. | [BASE5-1:AC-001] |

## Sequencing

1. Implement and unit-test the evaluator helper so the conversion contract is deterministic.
2. Add the keypad button and App handler, then add UI tests that exercise the real callback and display.
3. Run the focused tests, full Vitest suite, lint, and production build; preserve their exact runtime and criterion-specific results for verification.

## Test strategy

Explain how each authoritative clause will be proved. Add exactly one row per clause, using its fully qualified ID (for example, `BASE5-1:REQ-001`, never only `REQ-001`). `Expected paths` and `Planned tests` must contain exact repository-relative paths in backticks; directories, globs, module names, and prose are not paths. Multiple exact paths may be listed as separate backticked values. For new/modified delivery, `Expected paths` contains product source only and `Planned tests` contains test files only; never repeat a test file in both columns. A test-only obligation uses fulfillment `test-only`, an unquoted dash (-) in Expected paths, and its exact tests under `Planned tests`. Never backtick the empty dash: that names a file. Retained screenshots/documents use fulfillment `evidence` and exact paths under `base5-1`'s Story evidence directory, not product source. A planned test never saves its capture straight to that path, because every later run would replace the reviewed file: it saves under its runner's output (for example `test-results/`), and the code step copies the image to the evidence path once, when it produces the evidence. For a genuinely non-testable clause, write `not-applicable:` followed by your concrete reviewed explanation in `Planned tests`. Do not use it to defer a test or to replace an unknown path. For approved visual/inspection proof without an executable test, write `verification: <AC-ID>` instead, naming its exact approved Criterion, and define the primary witness below. This is proof, not an exemption; human visual acceptance remains separate. Inherit all Specification methods.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `BASE5-1:AC-001` | - | `src/App.test.jsx`, `src/utils/evaluator.test.js` | test-only | Unit tests establish button visibility/wiring, successful conversion, and preservation of empty/invalid behavior. |
| `BASE5-1:REQ-001` | `src/App.jsx`, `src/components/StandardKeypad.jsx`, `src/utils/evaluator.js` | `src/App.test.jsx`, `src/utils/evaluator.test.js` | new | A valid current calculator value can be converted through the Base 5 button and the complete representation appears in the existing display. |
| `BASE5-1:REQ-002` | `src/App.jsx`, `src/utils/evaluator.js` | `src/App.test.jsx`, `src/utils/evaluator.test.js` | new | Empty and invalid inputs follow the existing calculator error path; valid output uses the existing display. |

## Correctness properties


| Property | Validates | Kind | Input domain | Function | Invariant |
| --- | --- | --- | --- | --- | --- |
| P1 | `BASE5-1:REQ-001` | property | finite numbers accepted by the existing calculator | `convertToBase5` | The returned string is the complete base-5 representation of the input, and the UI displays that helper result after button activation. |
| P2 | `BASE5-1:REQ-002` | property | empty strings and non-numeric values rejected by the existing calculator | `convertToBase5` | Rejected input follows the existing error result behavior and never produces a successful base5 output. |

## Independent check

```sflow-holdout
{"target":"node-test","source":"src/utils/evaluator.js","function":"convertToBase5"}
```

## Verification contracts

No additional verification contract is required: all approved clauses use the `test` method and are covered by the test rows above.

## Supporting files

## Constitution articles

None: this Story pinned no constitution.

## Prior lessons addressed

- **K-29095c1206d3:** The implementation/verification sequence records the exact runtime, focused/full test results, lint result, and build outcome.
- **K-8744752e0e28:** Test rows bind each approved clause to specific test files; verification must retain criterion-specific test-result bindings rather than relying on suite totals.

## Risks and rollback

The main risk is changing the shared calculator state path or treating an expression as a raw number. Focused UI and helper tests detect those regressions, while the existing full suite, lint, and build detect broader breakage. Rollback is limited to reverting the Base 5 helper, handler, keypad control, and their focused tests; no persisted data or external contract migration is required.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=.sflow-state/artifacts/specification/spec.md sha256=b7c598e93e14bae9dfc9e26291bf448d8ad32248d1bb76ef55baa8765b5d3c23 status=captured projection=approved-summary representation-sha256=sha256:8495f30a52aac23440331bec41a67306221d25229499558920eb928122c61ff5 brief-sha256=8495f30a52aac23440331bec41a67306221d25229499558920eb928122c61ff5 expansion=sfref:v1:story:base5-1:769205d0937eae7c6e6bbc13bb450fddf01101a2083e55f7a455f1700bb02503 -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `base5-1`
- Producer: `specification` generation 1
- Consumer: `planning`
- Source: `.sflow-state/artifacts/specification/spec.md`
- Source SHA-256: `b7c598e93e14bae9dfc9e26291bf448d8ad32248d1bb76ef55baa8765b5d3c23`

## Summary from “Agent brief”

The existing calculator user needs a base5 calculation button in the existing calculation controls. The button must invoke the existing base5 calculation flow, use the calculator's established input validation and error behavior, and display the result through the existing UI pattern. Scope is limited to the existing calculator UI, calculation wiring, and focused unit tests; no new validation policy or unrelated calculator behavior is introduced.

## Actors

The existing calculator user may enter calculator inputs and activate the base5 button. The calculator owns input validation, calculation execution, and result presentation according to existing behavior.

## User scenarios

### S1 — Calculate a value with the base5 button

**Priority:** P1
**Actor:** Existing calculator user
**Context:** The existing calculator controls and input are available.

- **Given** a valid calculator input
  **When** the user activates the base5 calculation button
  **Then** the existing base5 calculation flow runs and its result is displayed using the existing result presentation pattern.

### S2 — Calculate with an invalid or empty input

**Priority:** P2
**Actor:** Existing calculator user
**Context:** The calculator input is empty or invalid according to the existing calculator rules.

- **Given** an empty or invalid calculator input
  **When** the user activates the base5 calculation button
  **Then** the existing calculator validation and error behavior is preserved, and no new validation or error presentation is introduced.

## Failure and empty states

- **Empty:** An empty input follows the existing calculator validation and error behavior.
- **Failure:** An invalid input follows the existing calculator validation and error behavior; this Story does not define a new error message.
- **Partial:** Not applicable: the button either follows the existing calculation flow for valid input or the existing validation behavior for invalid input.

## Permissions

The existing calculator user may activate the button. No additional roles, authentication, or authorization rules are introduced; a person outside the calculator UI has no access to this control.

## Boundary conditions

The button accepts the same input domain as the existing calculator. Empty and invalid values use the existing validation behavior. No new limits, sizes, timeouts, special-value rules, or input transformations are specified by this Story.

## Requirements

- The existing calculation controls expose a base5 calculation button, and activating it invokes the existing base5 calculation flow for valid input. *(S1)* [BASE5-1:REQ-001]
    For any: valid calculator input accepted by the existing calculator
    Rule: base5 button outcome equals the existing base5 calculation flow outcome for that input
- The button uses the existing calculator input validation and error behavior for empty or invalid input, and displays successful results using the existing result presentation pattern. *(S1, S2)* [BASE5-1:REQ-002]
    For any: empty or invalid calculator input rejected by the existing calculator
    Rule: base5 button validation outcome equals the existing calculator validation and error behavior

- Focused unit tests cover the button's visibility and activation wiring, successful base5 result handling, and preservation of existing invalid-input behavior. *(S1, S2)* [BASE5-1:AC-001] [scope:SRI-302075ced360]

## Non-functional requirements

None: this Story pins no new latency, throughput, availability, accessibility, privacy, or retention requirement.

## Assumptions

The existing calculator already provides the base5 calculation flow, input validation, error behavior, and result presentation pattern. Focused unit tests can exercise the control and wiring without introducing a new interface or test framework.

## Out of scope

This Story does not change the base5 calculation algorithm, define new validation rules or error text, redesign the calculator controls, add authentication or authorization, add new interfaces, or change unrelated calculator behavior.

> Exact source expansion: `sfref:v1:story:base5-1:769205d0937eae7c6e6bbc13bb450fddf01101a2083e55f7a455f1700bb02503`. Use `singularity-flow show sfref:v1:story:base5-1:769205d0937eae7c6e6bbc13bb450fddf01101a2083e55f7a455f1700bb02503 --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->

<!-- singularity-flow:planning-clarifications:start -->
## Planning clarifications

> Answers people gave during `planning` (through version 1), recorded with `clarification record`. SFlow writes this block; a new answer is a new clarification, never an edit here.

- **Q-001:** Choose how the requested button should expose base5 conversion in the existing standard calculator. _(version 1)_
  - **Answer:** Add a Base 5 button to the standard keypad; convert the current calculator input/result and show it in the existing display.
<!-- singularity-flow:planning-clarifications:end -->
