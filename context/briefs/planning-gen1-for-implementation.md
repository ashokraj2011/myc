# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `gem-1`
- Producer: `planning` generation 1
- Consumer: `implementation`
- Source: `docs/stories/gem-1/planning/plan.md`
- Source SHA-256: `249f4a4b2786207f7f09d343a78f65495fd74b53ea7ff4f255d5d438325899eb`

## Summary from “Agent brief”

Make the TVM calculator the app's initial screen while keeping Standard, Scientific, Converter, and Grapher modes available through existing navigation. Add a dedicated TVM panel to FinancialCalculator and a pure utility for solving N, I/Y, PV, PMT, or FV from the other four values. Use per-period I/Y, end-of-period PMT, and opposite-sign cash flows. Verify calculations and UI behavior with Vitest, retain the existing `npm test` suite as the acceptance check, build with `npm run build`, and capture the rendered screen for the visual criterion.

## Test strategy

Prove TVM behavior with focused unit and component tests. Run the existing full `npm test` script for AC-001 and `npm run build` as a build check. Capture a browser screenshot of the initial TVM screen for AC-002; retain the reviewed copy at the evidence path, not in a test-run output directory.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `GEM-1:AC-001` | - | `src/App.test.jsx`, `src/build.test.js`, `src/utils/evaluator.test.js`, `src/utils/tvm.test.js`, `src/components/TimeValueCalculator.test.jsx` | test-only | The existing `npm test` script completes successfully. |
| `GEM-1:AC-002` | `docs/stories/gem-1/evidence/tvm-calculator.png` | verification: GEM-1:AC-002 | evidence | The retained screenshot shows the portrait calculator display and grouped labeled keypad corresponding to the supplied reference. |
| `GEM-1:REQ-001` | `src/components/FinancialCalculator.jsx`, `src/components/TimeValueCalculator.jsx`, `src/utils/tvm.js` | `src/components/TimeValueCalculator.test.jsx`, `src/utils/tvm.test.js` | modified | The user enters four TVM values, selects the fifth variable, and sees its computed value. |
| `GEM-1:REQ-002` | `src/App.jsx`, `src/components/FinancialCalculator.jsx`, `src/components/TimeValueCalculator.jsx`, `src/components/TimeValueCalculator.css` | `src/components/TimeValueCalculator.test.jsx` | modified | The app opens to the screenshot-inspired TVM calculator and retains navigation to its other modes. |

## Risks and rollback

TVM sign or rate-period mistakes can produce plausible but incorrect answers; isolate the solver and test every solved variable with known values, including zero interest. Switching the initial mode may affect existing expectations, so retain all existing modes and verify their navigation in `src/App.test.jsx`. Styling may not match the supplied portrait reference at narrow or wide viewports; review the captured screen and adjust only the scoped TVM stylesheet. If a regression appears, revert the TVM panel/default-mode changes while preserving the existing financial tools and app modes.
