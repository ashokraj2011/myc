# Approved agent brief — Implementation

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `after-fial`
- Producer: `implementation` generation 1
- Consumer: `verification`
- Source: `docs/stories/after-fial/implementation/implementation-summary.md`
- Source SHA-256: `5e191cf2219746b232d17f1795e62a1963f451ab4a56fbbb348563c1686bf3f3`

## Summary from “Agent brief”

Added a financial-calculator view and keypad inside the app's existing Financial mode, plus an isolated time-value-of-money solver. The existing arithmetic evaluator and other calculator modes remain in place. Focused tests pass, and a browser capture is retained for comparison with DOC-001; detailed financial edge cases beyond the implemented TVM operations remain unspecified.

## Changed components and decisions

- `src/App.jsx` imports the app styles for the new calculator and removes an unused React import/storage-catch binding surfaced when linting the touched entry point (`@clause:after-fial:REQ-001`).
- `src/App.css` adds a compact device case, LCD-style display, five-column keypad styling, and a narrow-screen layout (`@clause:after-fial:REQ-001`).
- `src/components/FinancialCalculator.jsx` replaces the prior EMI/compound/tip-only Financial mode with a stateful calculator display, arithmetic entry, stored N/I/Y/PV/PMT/FV values, CPT, and BGN/END timing (`@clause:after-fial:REQ-001`, `@clause:after-fial:REQ-002`).
- `src/components/FinancialKeypad.jsx` provides the reference-inspired controls and forwards key actions to the calculator (`@clause:after-fial:REQ-001`, `@clause:after-fial:REQ-002`).
- `src/utils/financialCalculator.js` adds a pure TVM solver for one missing value from the other four, including Newton iteration for N and I/Y (`@clause:after-fial:REQ-002`).
- `src/App.test.jsx` covers arithmetic, keypad-driven FV calculation, and distinct styling for financial-value keys; `src/utils/financialCalculator.test.js` tests FV, solving N/I/Y, incomplete/invalid targets, and the exact near-zero rate boundary. Both test files carry `@ac:after-fial:AC-001`.
- `docs/stories/after-fial/evidence/financial-calculator.png` contains the rendered Financial mode captured from the browser and inspected against DOC-001.

The plan did not settle calculator defaults or finance-specific conventions. The existing Financial mode remains the entry point; the app's existing default Standard mode and other modes are preserved. I/Y is treated as a per-period rate, and BGN toggles annuity-due timing; errors from unsupported/incomplete solves display `Error` without adding a product-specific message.

### Changes outside the plan

- `.nvmrc` — the SFlow implementation-generation opener created this runtime pin because its governed test environment requires Node 22.14.0; retain it so local and governed Vitest execution use the compatible runtime.

## Tests and operational notes

Verification run from the repository root with Node 22.14.0 (`PATH=/opt/homebrew/opt/node@22/bin:$PATH`):

- `npm test` — 4 test files, 41 tests passed.
- `npm run build` — succeeded; Vite reported the existing large-chunk advisory.
- `npx eslint src/App.jsx src/App.test.jsx src/components/FinancialCalculator.jsx src/components/FinancialKeypad.jsx src/utils/financialCalculator.js src/utils/financialCalculator.test.js` — passed.
- `npm run lint` — still fails on 16 diagnostics in existing files outside this change, including unused React imports and the existing FunctionGrapher effect warning.

The `Financial calculator` navigation mode was opened in the browser and its rendered screen saved at the evidence path above. The implementation-start hook pins Node 22 because its runner noted that shell-default Node 26.12.0 breaks Vitest localStorage behavior; do not treat that environment-specific failure as a product defect or stub localStorage. No runtime, data migration, or deployment steps are required.
