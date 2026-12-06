# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `xy-story`
- Producer: `planning` generation 1
- Consumer: `implementation`
- Source: `docs/stories/xy-story/planning/plan.md`
- Source SHA-256: `2c7985c79acc737a289e033dc95d1fb0a01d9822743ca56b0f664822d88e3f60`

## Summary from “Agent brief”

Build a React/Vite calculator using the existing keypad, display, evaluator, and utility components to reproduce the screenshot and make the visible controls operational. Verify behavior with Vitest and layout with retained desktop/mobile visual evidence. Principal risk: broad "every labeled key" scope may exceed the behavior of existing components.

## Test strategy

Vitest proves arithmetic, formatting, invalid inputs, and core controls. Screenshot-style visual acceptance uses retained desktop/mobile captures rather than suite counts.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `XY-STORY:AC-001` | `src/App.jsx` | `src/App.test.jsx` | modified | Entered digits and Enter display the requested arithmetic result. |
| `XY-STORY:AC-002` | `src/App.jsx` | `src/App.test.jsx` | modified | Selecting a valid visible core function updates the display or active state. |
| `XY-STORY:AC-003` | `src/utils/evaluator.js` | `src/utils/evaluator.test.js` | modified | Decimal display rounding leaves the internal value suitable for later operations. |
| `XY-STORY:AC-004` | `src/App.jsx` | `src/App.test.jsx` | modified | DEL and clear reset only the applicable active input and the calculator remains usable. |
| `XY-STORY:AC-005` | `src/utils/evaluator.js` | `src/utils/evaluator.test.js` | modified | Invalid and zero-division input displays an explicit error and can be cleared. |
| `XY-STORY:REQ-001` | `docs/stories/xy-story/evidence/calculator-desktop.png` | `src/App.test.jsx` | evidence | Desktop layout and key groups visually match the pinned screenshot. |
| `XY-STORY:REQ-002` | `src/App.jsx` | `src/App.test.jsx` | modified | Digit, decimal, operator, Enter, clear, and delete controls visibly update state. |
| `XY-STORY:REQ-003` | `src/App.jsx` | `src/App.test.jsx` | modified | Scientific, financial, memory, and conversion controls perform an active operation or mode. |
| `XY-STORY:REQ-004` | `src/utils/evaluator.js` | `src/utils/evaluator.test.js` | modified | Standard decimal entries format cleanly without precision artifacts in later use. |
| `XY-STORY:REQ-005` | `src/utils/evaluator.js` | `src/utils/evaluator.test.js` | modified | Invalid input and division by zero show recoverable error output. |
| `XY-STORY:REQ-006` | `docs/stories/xy-story/evidence/calculator-mobile.png` | `src/App.test.jsx` | evidence | Desktop fidelity is preserved and the mobile viewport has no horizontal overflow. |
| `XY-STORY:REQ-007` | - | `src/App.test.jsx` | test-only | npm test executes focused basic arithmetic and core control coverage. |
| `XY-STORY:REQ-008` | `docs/stories/xy-story/evidence/calculator-mobile.png` | `src/App.test.jsx` | evidence | Pointer and keyboard input remain usable in supported browser viewports. |

## Risks and rollback

| Risk | Detection | Rollback |
|---|---|---|
| A visible control does not fit the existing model | Clause tests or visual inspection find an implemented key missing or inactive. | Reconcile the exact control gap in the code step and roll back only files changed for that control. |
| Screenshot fidelity differs on desktop or mobile | Visual evidence differs from the pinned screenshot or mobile layout overflows. | Restore the previous App/CSS changes, then amend only layout and style files. |
| Numeric rounding or errors differ across operations | Evaluator tests expose precision artifacts or non-recoverable errors. | Restore evaluator formatting/error branches and rerun evaluator and App tests. |
| npm test coverage does not reach core controls | Suite passes but AC-001 or AC-002 has no matching tagged test. | Add criterion-specific tagged tests before code publication. |
