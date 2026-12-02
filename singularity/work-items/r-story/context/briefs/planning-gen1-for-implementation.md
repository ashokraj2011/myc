# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `r-story`
- Producer: `planning` generation 1
- Consumer: `implementation`
- Source: `singularity/work-items/r-story/artifacts/planning/plan.md`
- Source SHA-256: `8716fbe3f68b47f99137d48a79c6451d2b65cd6915b134a99f7954d1d10b11c4`

## Summary from “Agent brief”

Add a standard-mode binary conversion control that calls a new app-level handler. The handler will accept the currently displayed non-negative base-10 integer, leave the display unchanged for unsupported values, and otherwise replace the displayed result with the base-2 string. The implementation will touch `src/App.jsx`, `src/components/StandardKeypad.jsx`, and `src/components/Display.jsx` only where needed, with Vitest coverage in `src/App.test.jsx` and retained visual evidence at `singularity/work-items/r-story/evidence/binary-value-2.png`. The main risks are control wiring, display-state preservation for unsupported values, and visually proving 2 becomes 10.

## Test strategy

Explain how each authoritative clause will be proved. Add exactly one row per clause, using its fully qualified ID (for example, `R-STORY:REQ-001`, never only `REQ-001`). `Expected paths` and `Planned tests` must contain exact repository-relative paths in backticks; directories, globs, module names, and prose are not paths. Multiple exact paths may be listed as separate backticked values. For new/modified delivery, `Expected paths` contains product source only and `Planned tests` contains test files only; never repeat a test file in both columns. A test-only obligation uses fulfillment `test-only`, an unquoted dash (-) in Expected paths, and its exact tests under `Planned tests`. Never backtick the empty dash: that names a file. Retained screenshots/documents use fulfillment `evidence` and exact paths under `r-story`'s Story evidence directory, not product source. A planned test never saves its capture straight to that path, because every later run would replace the reviewed file: it saves under its runner's output (for example `test-results/`), and the code step copies the image to the evidence path once, when it produces the evidence. For a genuinely non-testable clause, write `not-applicable:` followed by a concrete reviewed explanation in `Planned tests`. Do not use it to defer a test or to replace an unknown path. For approved visual/inspection proof without an executable test, name the exact approved criterion and define the primary witness below. This is proof, not an exemption; human visual acceptance remains separate. Inherit all Specification methods.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `R-STORY:AC-001` | `singularity/work-items/r-story/evidence/binary-value-2.png` | `src/App.test.jsx` | evidence | The screenshot and test jointly show decimal 2 converted to visible binary 10. |
| `R-STORY:REQ-001` | `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | new | The Standard mode keyboard visibly contains the binary conversion control. |
| `R-STORY:REQ-002` | `src/App.jsx` | `src/App.test.jsx` | modified | Pressing the control changes a supported non-negative base-10 display to its binary string. |
| `R-STORY:REQ-003` | `src/App.jsx` | `src/App.test.jsx` | modified | Pressing the control for an unsupported display leaves it unchanged and adds no error text. |
| `R-STORY:REQ-004` | `src/App.jsx` | `src/App.test.jsx` | modified | Existing arithmetic, memory, mode, and other keypad behavior remain unchanged outside conversion. |

## Risks and rollback

The main risks are a conversion handler reading the expression instead of the displayed result, accepting an unsupported value, or placing the control inconsistently in the keyboard layout. Vitest assertions in `src/App.test.jsx` detect incorrect state or control wiring, while the screenshot detects the visible 2 to 10 outcome. Roll back by restoring `src/App.jsx`, `src/components/StandardKeypad.jsx`, `src/components/Display.jsx`, and `src/App.test.jsx` to their pre-change versions; no configuration or data migration is required.
