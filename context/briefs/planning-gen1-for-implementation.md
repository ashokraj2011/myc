# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `base5-1`
- Producer: `planning` generation 1
- Consumer: `implementation`
- Source: `.sflow-state/artifacts/planning/plan.md`
- Source SHA-256: `dee7889de278fb7ab876e65ca4f6e40dc3c1461775c1faae914f92dbdbbde5a7`

## Summary from “Agent brief”

Add a Base 5 action to the existing standard keypad and wire it through `App` to a deterministic evaluator helper. The handler will use the current calculator expression/result, preserve existing invalid-input behavior, and render the complete base5 representation in the existing display. Focused Vitest tests will cover visibility, valid conversion, and empty/invalid input; no dependency or configuration changes are planned.

## Test strategy

Explain how each authoritative clause will be proved. Add exactly one row per clause, using its fully qualified ID (for example, `BASE5-1:REQ-001`, never only `REQ-001`). `Expected paths` and `Planned tests` must contain exact repository-relative paths in backticks; directories, globs, module names, and prose are not paths. Multiple exact paths may be listed as separate backticked values. For new/modified delivery, `Expected paths` contains product source only and `Planned tests` contains test files only; never repeat a test file in both columns. A test-only obligation uses fulfillment `test-only`, an unquoted dash (-) in Expected paths, and its exact tests under `Planned tests`. Never backtick the empty dash: that names a file. Retained screenshots/documents use fulfillment `evidence` and exact paths under `base5-1`'s Story evidence directory, not product source. A planned test never saves its capture straight to that path, because every later run would replace the reviewed file: it saves under its runner's output (for example `test-results/`), and the code step copies the image to the evidence path once, when it produces the evidence. For a genuinely non-testable clause, write `not-applicable:` followed by your concrete reviewed explanation in `Planned tests`. Do not use it to defer a test or to replace an unknown path. For approved visual/inspection proof without an executable test, write `verification: <AC-ID>` instead, naming its exact approved Criterion, and define the primary witness below. This is proof, not an exemption; human visual acceptance remains separate. Inherit all Specification methods.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `BASE5-1:AC-001` | - | `src/App.test.jsx`, `src/utils/evaluator.test.js` | test-only | Unit tests establish button visibility/wiring, successful conversion, and preservation of empty/invalid behavior. |
| `BASE5-1:REQ-001` | `src/App.jsx`, `src/components/StandardKeypad.jsx`, `src/utils/evaluator.js` | `src/App.test.jsx`, `src/utils/evaluator.test.js` | new | A valid current calculator value can be converted through the Base 5 button and the complete representation appears in the existing display. |
| `BASE5-1:REQ-002` | `src/App.jsx`, `src/utils/evaluator.js` | `src/App.test.jsx`, `src/utils/evaluator.test.js` | new | Empty and invalid inputs follow the existing calculator error path; valid output uses the existing display. |

## Risks and rollback

The main risk is changing the shared calculator state path or treating an expression as a raw number. Focused UI and helper tests detect those regressions, while the existing full suite, lint, and build detect broader breakage. Rollback is limited to reverting the Base 5 helper, handler, keypad control, and their focused tests; no persisted data or external contract migration is required.
