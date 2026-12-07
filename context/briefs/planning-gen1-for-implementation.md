# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `xc-story`
- Producer: `planning` generation 1
- Consumer: `implementation`
- Source: `docs/stories/xc-story/planning/plan.md`
- Source SHA-256: `60ae6c44aea98ef04b28f357486bd3cba6bf7d02b8f87feeb0c55618ab4abb86`

## Summary from “Agent brief”

Add a core financial-calculation flow to the existing React calculator's Financial mode, using a pure calculation utility for TVM, NPV, and IRR and retaining the app's existing arithmetic and other modes. Style the financial interface to evoke the supplied BA II Plus screenshot without attempting a pixel-identical recreation. Verify calculations with Vitest unit and interaction tests, run the existing `npm test` and `npm run build` scripts, and capture the financial screen for visual review. Main risks are regression in existing calculator modes and ambiguous financial inputs; preserve current behavior and apply the clarified standard workflow of solving one TVM value from the other four and using cash-flow series for NPV/IRR.

## Test strategy

Use the existing Vitest suite for arithmetic regression, unit tests for the pure financial formulas, and React interaction tests for the financial mode. Run `npm test` for the acceptance criterion and `npm run build` for production-build validation. Capture the financial screen in the Story evidence location and review it against the screenshot for the visual clauses. The table maps each approved clause to exact source, test, or evidence paths and its observable result.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `XC-STORY:AC-001` | `docs/stories/xc-story/evidence/calculator-inspired-ui.png` | verification: XC-STORY:AC-001 | evidence | A reviewer can see the calculator-inspired financial interface; exact screenshot duplication is not required. |
| `XC-STORY:AC-002` | - | `src/App.test.jsx`, `src/utils/evaluator.test.js`, `src/utils/financialCalculator.test.js` | test-only | The existing `npm test` command completes successfully with tests covering basic arithmetic and core financial behavior. |
| `XC-STORY:REQ-001` | `src/components/StandardKeypad.jsx`, `src/utils/evaluator.js` | `src/App.test.jsx`, `src/utils/evaluator.test.js` | existing | Numeric, decimal, sign, four arithmetic operators, and equals continue to produce the displayed result. |
| `XC-STORY:REQ-002` | `src/components/FinancialCalculator.jsx`, `src/utils/financialCalculator.js` | `src/utils/financialCalculator.test.js`, `src/App.test.jsx` | new | The user can solve any one TVM value from the other four and calculate NPV/IRR from cash-flow inputs. |
| `XC-STORY:REQ-003` | `docs/stories/xc-story/evidence/calculator-inspired-ui.png` | verification: XC-STORY:AC-001 | evidence | The financial calculator has a calculator-inspired display and keypad presentation based on DOC-001 without pixel-perfect requirements. |

## Risks and rollback

Financial formula or cash-flow handling errors could produce plausible but incorrect answers; isolate formula logic and assert known results and edge inputs in unit tests before exposing it in the UI. UI changes could regress existing financial tabs or themes; retain current submodes and run `src/App.test.jsx` plus the full test suite. If the redesign obscures existing modes or tests regress, revert only the financial-mode styling/component integration and keep the pure, tested calculation utility separate for correction. The build is expected to pass with `npm run build`; publication will provide the governed test/build outcome.
