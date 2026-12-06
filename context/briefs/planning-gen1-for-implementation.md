# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `bs-calc`
- Producer: `planning` generation 1
- Consumer: `implementation`
- Source: `docs/stories/bs-calc/planning/plan.md`
- Source SHA-256: `aec2903798e3f4b01cddcda72a2be1a27866012030cae9e5371d175a374da37a`

## Summary from “Agent brief”

Keep the existing React/Vite application and integrate a BA II Plus-style calculator as its default calculator surface, while retaining the existing converter, grapher, and other modes. Rework the calculator display/keypad, add the visible scientific and financial controls, and extend pure calculation helpers for TVM settings and cash-flow NPV/IRR. Use focused Vitest component and helper tests for basic, scientific, and financial calculations and displayed results, plus a retained browser screenshot for visual comparison. Main risks are gaps between the broad visible key set and current functionality, and financial calculation errors; isolate arithmetic in testable helpers and verify against known examples and round-trip properties.

## Test strategy

Use the existing Vitest suite and exact path mappings below. `npm test` runs Vitest; `npm run build` validates the Vite production build. Calculator tests assert key calculations and their displayed values/state. The visual criterion uses a retained screenshot captured by the browser runner and copied once to the Story evidence path; inspect it against DOC-001 and keep human visual acceptance separate.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `BS-CALC:AC-001` | `docs/stories/bs-calc/evidence/ba-ii-plus-default.png` | verification: BS-CALC:AC-001 | evidence | Retained image shows the calculator display and keypad arrangement for review against DOC-001. |
| `BS-CALC:AC-002` | - | `src/components/BAIICalculator.test.jsx`, `src/utils/evaluator.test.js`, `src/App.test.jsx` | test-only | Vitest verifies representative key calculations and asserts the resulting displayed value or state. |
| `BS-CALC:REQ-001` | `src/App.jsx`, `src/components/BAIICalculator.jsx`, `src/index.css` | verification: BS-CALC:AC-001 | modified | The default calculator view presents the BA II Plus display and visible keypad arrangement. |
| `BS-CALC:REQ-002` | `src/App.jsx`, `src/components/BAIICalculator.jsx`, `src/utils/evaluator.js` | `src/components/BAIICalculator.test.jsx`, `src/utils/evaluator.test.js`, `src/App.test.jsx` | modified | Numeric entry, sign/edit/clear actions, arithmetic, and displayed results work. |
| `BS-CALC:REQ-003` | `src/components/BAIICalculator.jsx`, `src/utils/evaluator.js`, `src/index.css` | `src/components/BAIICalculator.test.jsx`, `src/utils/evaluator.test.js` | modified | Visible scientific controls invoke their corresponding operations and display results. |
| `BS-CALC:REQ-004` | `src/App.jsx`, `src/components/BAIICalculator.jsx`, `src/components/FinancialCalculator.jsx`, `src/utils/evaluator.js`, `src/index.css` | `src/components/BAIICalculator.test.jsx`, `src/utils/evaluator.test.js`, `src/App.test.jsx` | modified | Visible financial/data controls, including TVM settings and cash-flow NPV/IRR, produce displayed results. |

## Risks and rollback

Risk: the screenshot's dense primary/shifted keypad and multiple financial workflows could be incompletely mapped. Detect omissions by tracing each visible key label to a UI action and a helper/UI test; compare the retained screenshot with DOC-001. Risk: TVM/payment timing or cash-flow behavior may be mathematically wrong; detect with known input/output examples and round-trip properties on pure helpers. Risk: changing the default calculator surface may disrupt existing modes; retain their navigation and verify mode switching with `src/App.test.jsx`. Roll back by reverting only the BA II Plus integration, helper/UI additions, and related styles/tests, leaving existing modes and shared infrastructure intact.
