# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `codex-story`
- Producer: `planning` generation 1
- Consumer: `implementation`
- Source: `docs/stories/codex-story/planning/plan.md`
- Source SHA-256: `8e3fde35faed3c33b040ae02ca89dc8ac111d863b5dfb509b5272200cf1dc2b6`

## Summary from “Agent brief”

Extend the existing Financial mode with a BA II Plus-inspired calculator face, including its basic arithmetic keypad, and pure financial calculation helpers, keeping the existing app modes and financial tools intact. Prove arithmetic and financial logic with Vitest unit/component tests, run the existing npm test and build scripts, and retain a screenshot for the approved visual criterion. The main risks are numerical edge cases and regressions in the shared financial view or theme styles.

## Test strategy

Run `npm test` for arithmetic and financial-calculation assertions, and `npm run build` to confirm the React/Vite bundle compiles. The table maps each approved clause to exact product, test, or evidence paths and its observable result. Criterion-specific tests must remain individually tagged and bound to their results; the screenshot is separate visual proof and does not replace tests.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `CODEX-STORY:AC-001` | `docs/stories/codex-story/evidence/ba-ii-plus-calculator.png` | verification: CODEX-STORY:AC-001 | evidence | Captured Financial view can be visually compared with the supplied BA II Plus reference |
| `CODEX-STORY:AC-002` | `src/components/FinancialCalculator.jsx` | `src/components/FinancialCalculator.test.jsx` | new | The BA II Plus-style keypad returns correct results for the four arithmetic operations |
| `CODEX-STORY:AC-003` | `src/components/FinancialCalculator.jsx`, `src/utils/financialCalculations.js` | `src/components/FinancialCalculator.test.jsx`, `src/utils/financialCalculations.test.js` | new | TVM solver returns the expected value for representative solved fields, including the approved FV example |
| `CODEX-STORY:AC-004` | `src/components/FinancialCalculator.jsx`, `src/utils/financialCalculations.js` | `src/components/FinancialCalculator.test.jsx`, `src/utils/financialCalculations.test.js` | new | NPV matches discounted cash flows and IRR makes NPV approximately zero for tested cases |
| `CODEX-STORY:AC-005` | `src/components/FinancialCalculator.jsx`, `src/utils/financialCalculations.js` | `src/components/FinancialCalculator.test.jsx`, `src/utils/financialCalculations.test.js` | new | Each displayed ratio matches its approved formula for representative inputs |
| `CODEX-STORY:REQ-001` | `docs/stories/codex-story/evidence/ba-ii-plus-calculator.png` | verification: CODEX-STORY:AC-001 | evidence | Screenshot shows the Financial-mode screen and keypad modeled on the reference |
| `CODEX-STORY:REQ-002` | `src/components/FinancialCalculator.jsx` | `src/components/FinancialCalculator.test.jsx` | new | Number entry, sign/clear controls, and arithmetic operations are available on the BA II Plus-style keypad |
| `CODEX-STORY:REQ-003` | `src/components/FinancialCalculator.jsx`, `src/utils/financialCalculations.js` | `src/components/FinancialCalculator.test.jsx`, `src/utils/financialCalculations.test.js` | new | User can set four TVM values and solve the fifth using the selected payment timing |
| `CODEX-STORY:REQ-004` | `src/components/FinancialCalculator.jsx`, `src/utils/financialCalculations.js` | `src/components/FinancialCalculator.test.jsx`, `src/utils/financialCalculations.test.js` | new | User can enter a cash-flow series and obtain NPV or IRR |
| `CODEX-STORY:REQ-005` | `src/components/FinancialCalculator.jsx`, `src/utils/financialCalculations.js` | `src/components/FinancialCalculator.test.jsx`, `src/utils/financialCalculations.test.js` | new | User can select and calculate each of the seven specified financial ratios |
| `CODEX-STORY:REQ-006` | - | `src/App.test.jsx`, `src/components/FinancialCalculator.test.jsx`, `src/utils/financialCalculations.test.js`, `src/utils/evaluator.test.js` | test-only | `npm test` runs assertions covering every listed calculator behavior and fails on a mismatch |

## Risks and rollback

Numerical solver edge cases (especially an IRR with no convergent root) could produce misleading output; keep the formula helpers pure, test representative convergent cases against independent formula oracles, and never turn a failed solve into a valid-looking number. Changes to shared theme tokens could regress unrelated modes, so keep new device styling scoped to the Financial component and run the existing mode/theme regression suite. If the new view regresses existing financial tools or app modes, revert the Financial component and scoped style changes while retaining the existing utilities and navigation.
