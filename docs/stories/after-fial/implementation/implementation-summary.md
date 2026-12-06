# after-fial — Implementation Summary

## Agent brief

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

## Learnings to carry forward

None.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=docs/stories/after-fial/specification/spec.md sha256=27afb4081a4c3e23545d93e453e02576eaf3f22fee1133db9ff0c998cace8c39 status=captured projection=approved-summary representation-sha256=sha256:006c99ca8e73c7b4d585ab2436b040c96bc2ec1087c5cde2c95be6f584d7092d brief-sha256=006c99ca8e73c7b4d585ab2436b040c96bc2ec1087c5cde2c95be6f584d7092d expansion=sfref:v1:story:after-fial:658cd6ec955c52424697e557184b4977b764b0b7025b92d7f9e2d5355e5d8ac1 -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `after-fial`
- Producer: `specification` generation 1
- Consumer: `implementation`
- Source: `docs/stories/after-fial/specification/spec.md`
- Source SHA-256: `27afb4081a4c3e23545d93e453e02576eaf3f22fee1133db9ff0c998cace8c39`

## Summary from “Agent brief”

Create a browser-based financial calculator modeled on the calculator shown in DOC-001. A single user interacts with its displayed keys and reads values and results from its display. Include the financial-calculator functionality represented by the pictured financial keys, alongside arithmetic. Verify the browser presentation against the supplied screenshot and verify calculation behavior with unit tests run through the project's npm test setup. No particular numeric limits, persistence, accounts, or deployment behavior were requested.

## Actors

- **Calculator user:** enters values and chooses calculator operations; no privileged role is specified.

## User scenarios

### S1 — Use the pictured financial calculator in a browser

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator is open in a browser with its display ready for input.

- **Given** the calculator is open
  **When** the user enters values and selects arithmetic or a financial-calculator operation represented by the pictured keys
  **Then** the browser calculator accepts the interaction and presents the resulting calculator state or result in its display.

- **Given** the calculator is rendered in the browser
  **When** its presentation is compared with DOC-001
  **Then** its calculator layout and visible key arrangement correspond to the supplied reference image.

## Failure and empty states

- **Empty:** On initial load, the display is ready for the user to begin an entry; no prior calculation is required.
- **Failure:** No dependency or service is specified. Behavior for invalid financial inputs or unsupported operations remains unspecified and must not be inferred from this specification.
- **Partial:** No partial-completion behavior is requested; the calculator is a local interactive browser interface.

## Permissions

Any calculator user may interact with the calculator. No restricted actions or differentiated authorities are specified.

## Boundary conditions

No input-size, numeric-range, precision, count, or timeout limits are specified by the pinned request or clarification. Do not treat any particular limit as a requirement without an approved decision.

## Requirements

- The application shall provide a browser calculator whose visible layout and key arrangement are modeled on DOC-001, the supplied BA II Plus calculator image. *(S1)* [AFTER-FIAL:REQ-001]
- The calculator shall accept user interaction for arithmetic and the financial-calculator operations represented by the financial keys in DOC-001, and show the resulting state or result in its display. *(S1)* [AFTER-FIAL:REQ-002]

- The project's npm test setup shall run unit tests that verify calculator interactions and calculation behavior; the browser presentation shall also be visually checked against DOC-001. This is the requested “npm tests” scope, not evidence that tests have already passed. *(S1)* [AFTER-FIAL:AC-001] [scope:SRI-672815fca85c]

## Non-functional requirements

None specified for this change.

## Assumptions

- “Like the one given in the screenshot” means a browser calculator modeled on the visible reference; the user confirmed that financial-calculator functionality is in scope.
- The acceptance criterion calls for unit tests in the project's npm test setup; the exact script name and test cases are not specified.

## Out of scope

- Accounts, remote services, cloud synchronization, saved calculation history, or deployment requirements are not requested.
- Exact error messages, numeric bounds, precision guarantees, and financial-operation edge-case policies are not specified.

> Exact source expansion: `sfref:v1:story:after-fial:658cd6ec955c52424697e557184b4977b764b0b7025b92d7f9e2d5355e5d8ac1`. Use `singularity-flow show sfref:v1:story:after-fial:658cd6ec955c52424697e557184b4977b764b0b7025b92d7f9e2d5355e5d8ac1 --section "<heading>"` only when exact wording is needed.

## Approved phase input: planning

<!-- source=docs/stories/after-fial/planning/plan.md sha256=b3587408d106a3e70d3917a581327c66df9896f56780effea4c3e8d0ab651131 status=captured projection=approved-summary representation-sha256=sha256:1577cc94fb0d874b120a33974808fe8f991b6ad5d899ea1336cb0891de25f161 brief-sha256=1577cc94fb0d874b120a33974808fe8f991b6ad5d899ea1336cb0891de25f161 expansion=sfref:v1:story:after-fial:3215deff3ce83c6b5c425fe1eb354688dd138f22f1c03597e2393838a251fd78 -->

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

> Exact source expansion: `sfref:v1:story:after-fial:3215deff3ce83c6b5c425fe1eb354688dd138f22f1c03597e2393838a251fd78`. Use `singularity-flow show sfref:v1:story:after-fial:3215deff3ce83c6b5c425fe1eb354688dd138f22f1c03597e2393838a251fd78 --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->
