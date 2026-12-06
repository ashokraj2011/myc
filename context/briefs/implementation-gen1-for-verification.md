# Approved agent brief — Implementation

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `bs-calc`
- Producer: `implementation` generation 1
- Consumer: `verification`
- Source: `docs/stories/bs-calc/implementation/implementation-summary.md`
- Source SHA-256: `c4310e7f4246a8c0e93fa5822830cba9fd96e1d55cbd089efb3f7ae465b4a005`

## Summary from “Agent brief”

Integrated a BA II Plus-style calculator into the existing app and implemented the visible scientific and financial workflows while retaining the other modes. Added UI and deterministic calculation tests plus a reviewed default-screen screenshot. The local test environment uses Node 22.14.0 via `.nvmrc`; the repository-wide lint command still reports errors in untouched files.

## Changed components and decisions

- `src/App.jsx` — makes the BA II Plus surface the default and routes its input and financial controls while preserving other app modes (`@clause:BS-CALC:REQ-001`, `REQ-002`, `REQ-004`).
- `src/components/BAIICalculator.jsx` and `src/index.css` — add the calculator display, primary/shifted keypad, keyboard support, and reference-inspired styling (`@clause:BS-CALC:REQ-001`, `REQ-002`, `REQ-003`, `REQ-004`).
- `src/utils/evaluator.js` and `src/components/FinancialCalculator.jsx` — add scientific-expression traceability, TVM solving/settings, cash-flow NPV/IRR, and the labeled finance/data workflows (`@clause:BS-CALC:REQ-003`, `REQ-004`). TVM solves one missing variable; NPV treats the first cash flow as period zero and IRR returns an annual percentage.
- `src/App.test.jsx`, `src/components/BAIICalculator.test.jsx`, and `src/utils/evaluator.test.js` — cover calculator UI and display, fresh entry after scientific operations, clear-sound branching, the nCr factorial boundary, financial helpers, and seeded scientific/TVM round-trip properties with boundary classes (`@ac:BS-CALC:AC-001`, `AC-002`, `REQ-002`, `REQ-003`, `REQ-004`).
- `docs/stories/bs-calc/evidence/ba-ii-plus-default.png` — captured the default screen with Playwright/Chrome and inspected it against DOC-001. Not applicable: binary visual evidence has no source-code tag.

### Changes outside the plan

- `.nvmrc` — SFlow pinned Node 22.14.0 because the default Node 26.12.0 breaks Vitest localStorage behavior in this environment; retained as generated, with no silent removal.

## Tests and operational notes

- `PATH=/opt/homebrew/opt/node@22/bin:$PATH npm test -- --run` — passed: 45 tests across 4 files.
- Targeted calculator tests (`src/utils/evaluator.test.js`, `src/components/BAIICalculator.test.jsx`) — passed: 26 tests across 2 files.
- `PATH=/opt/homebrew/opt/node@22/bin:$PATH npm run build` — passed; Vite reports the existing-sized bundle exceeds its 500 kB advisory threshold.
- Targeted ESLint on the changed calculator test files passed. CSS is not covered by the ESLint configuration. `npm run lint` remains blocked by 15 errors in untouched existing components/utilities; these were not broadened into this Story.
- Node 22.14.0 is required for local Vitest runs in this environment. The required screenshot is retained at the evidence path above; visual acceptance remains a reviewer decision.
