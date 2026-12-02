# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `raghu-fast`
- Producer: `planning` generation 2
- Consumer: `implementation`
- Source: `singularity/work-items/raghu-fast/artifacts/planning/plan.md`
- Source SHA-256: `9275df4d9cf39912e58a1f97922b3d1c51c057b1f3244d0420065fa26ea37aa1`

## Summary from “Agent brief”

Implement a binary-conversion action through the existing React calculator state and shared keypad component. `src/App.jsx` will validate and transform the displayed result, `src/components/StandardKeypad.jsx` will expose the action in the calculator keyboard (including scientific mode through its existing shared keypad), and `src/App.test.jsx` will verify 2 to 10, zero, unsupported inputs, and visual output. The visual screenshot for `RAGHU-FAST:AC-003` will be retained at `singularity/work-items/raghu-fast/evidence/binary-conversion-2-to-10.png`. The principal risk is treating expression text or the wrong display state as the conversion input; implementation will use the established calculator display result and preserve it on validation failure.

## Test strategy

Explain how each authoritative clause will be proved. Add exactly one row per clause, using its fully qualified ID (for example, `RAGHU-FAST:REQ-001`, never only `REQ-001`). `Expected paths` and `Planned tests` must contain exact repository-relative paths in backticks; directories, globs, module names, and prose are not paths. Multiple exact paths may be listed as separate backticked values. For new/modified delivery, `Expected paths` contains product source only and `Planned tests` contains test files only; never repeat a test file in both columns. A test-only obligation uses fulfillment `test-only`, an unquoted dash (-) in Expected paths, and its exact tests under `Planned tests`. Never backtick the empty dash: that names a file. Retained screenshots/documents use fulfillment `evidence` and exact paths under `raghu-fast`'s Story evidence directory, not product source. A planned test never saves its capture straight to that path, because every later run would replace the reviewed file: it saves under its runner's output (for example `test-results/`), and the code step copies the image to the evidence path once, when it produces the evidence. For a genuinely non-testable clause, write `not-applicable:` followed by your concrete reviewed explanation in `Planned tests`. Do not use it to defer a test or to replace an unknown path. For approved visual/inspection proof without an executable test, write `verification: <AC-ID>` instead, naming its exact approved Criterion, and define the primary witness below. This is proof, not an exemption; human visual acceptance remains separate. Inherit all Specification methods.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `RAGHU-FAST:AC-001` | `src/App.jsx` `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | modified | The display changes from 2 to 10 after the binary action is activated. |
| `RAGHU-FAST:AC-002` | `src/App.jsx` | `src/App.test.jsx` | modified | Negative, non-integer, and empty input leave the display unchanged and show a clear validation message. |
| `RAGHU-FAST:AC-003` | `singularity/work-items/raghu-fast/evidence/binary-conversion-2-to-10.png` | `src/App.test.jsx` | evidence | The screenshot visually shows 2 converted to 10, with the npm test independently establishing the behavior. |
| `RAGHU-FAST:REQ-001` | `src/App.jsx` `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | modified | Valid non-negative whole-number displays become their binary representation. |
| `RAGHU-FAST:REQ-002` | `src/App.jsx` | `src/App.test.jsx` | modified | Unsupported displays remain unchanged and produce a clear validation message. |
| `RAGHU-FAST:REQ-003` | `src/App.jsx` | `src/App.test.jsx` | modified | Displaying 0 and activating conversion retains 0. |
| `RAGHU-FAST:REQ-004` | `singularity/work-items/raghu-fast/evidence/binary-conversion-2-to-10.png` | `src/App.test.jsx` | evidence | npm tests pass and the screenshot visibly proves decimal 2 appears as 10. |

## Risks and rollback

The conversion could be attached to expression text instead of the evaluated display; app tests that read the displayed result will detect this. It could also accept a decimal or negative value; boundary tests for 0 and unsupported values will detect it. Visual capture could replace or omit the actual 2 to 10 state; evidence review will verify the displayed result and source-bound screenshot path. Rollback is to remove the keypad callback/control and restore the existing `src/App.jsx` and `src/components/StandardKeypad.jsx` behavior; test and evidence additions remain traceable but can be removed only through the governed code-step reconciliation.
