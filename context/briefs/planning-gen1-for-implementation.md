# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `after-fial`
- Producer: `planning` generation 1
- Consumer: `implementation`
- Source: `docs/stories/after-fial/planning/plan.md`
- Source SHA-256: `b3587408d106a3e70d3917a581327c66df9896f56780effea4c3e8d0ab651131`

## Summary from “Agent brief”

Add a dedicated BA II Plus-inspired browser calculator view within the existing React/Vite app, reusing the existing financial mode, application shell, theme tokens, arithmetic evaluator, and Vitest setup. Build the calculator interaction and TVM calculations as small testable modules, then style the financial view to match DOC-001's device silhouette, display, and key layout. Preserve the existing standard, scientific, converter, and grapher modes. Verify interactions and calculations with npm/Vitest unit tests, run the production build, and capture a browser screenshot for visual comparison. Main risks are mismatched visual proportions and unclear financial-operation edge cases; keep calculations isolated and compare the rendered view against the pinned screenshot.

## Test strategy

Use `npm test` (Vitest) to run unit tests for the financial calculation helper and React calculator interactions, including arithmetic and financial-key flows. Run `npm run build` as a production build check. For `AFTER-FIAL:AC-001`, save a browser capture under the planned Story evidence path and visually compare calculator proportions, display, and visible key arrangement with DOC-001; this image is review evidence, not proof by itself. Retain the current regression tests for existing modes. The test runner is already configured in `package.json`; no dependency or runner change is planned.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `AFTER-FIAL:AC-001` | `docs/stories/after-fial/evidence/financial-calculator.png` | `src/App.test.jsx`, `src/utils/financialCalculator.test.js` | evidence | Unit tests cover calculator interaction/calculation behavior and the retained browser view is compared with DOC-001. |
| `AFTER-FIAL:REQ-001` | `src/App.jsx`, `src/components/FinancialCalculator.jsx`, `src/components/FinancialKeypad.jsx`, `src/components/Header.jsx`, `src/App.css`, `src/index.css` | verification: AFTER-FIAL:AC-001 | modified | The financial mode presents a browser calculator with a case, display, and key arrangement modeled on DOC-001. |
| `AFTER-FIAL:REQ-002` | `src/App.jsx`, `src/components/FinancialCalculator.jsx`, `src/components/FinancialKeypad.jsx`, `src/utils/financialCalculator.js` | `src/App.test.jsx`, `src/utils/financialCalculator.test.js` | modified | Key input updates the display and arithmetic/financial operations produce visible results. |

## Risks and rollback

The existing Financial mode is a loan/compound-interest/tip tool, not a TVM keypad; replacing it without preserving other app modes could regress current behavior. Keep the change localized to Financial mode and retain regression coverage in `src/App.test.jsx`; revert the financial-view integration and its scoped styles/helper if existing modes regress. Financial formulas and boundary/error behavior are not fully specified, so use standard calculator conventions only for implementing the pictured operations, cover each implemented operation with unit tests, and keep unsupported cases visible rather than inventing product promises. Visual mismatch is detected by comparing the retained browser capture with DOC-001; adjust only the calculator-specific layout/styles and repeat the capture.
