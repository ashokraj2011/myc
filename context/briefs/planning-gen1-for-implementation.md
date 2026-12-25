# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `bast5`
- Producer: `planning` generation 1
- Consumer: `implementation`
- Source: `.sflow-state/artifacts/planning/plan.md`
- Source SHA-256: `f2095dbe2671caed5150943559c0e8edefacc12f052b76482880a2cf538d4e1d`

## Summary from “Agent brief”

Add a reusable base5 conversion helper beside the existing evaluator, connect it to a new Standard-mode button through App state, and preserve the existing display and history conventions. Extend the existing Vitest suites with helper and interaction assertions. The primary risk is changing result state or formatting outside the new action; targeted tests and the existing regression suite detect that.

## Test strategy

Each approved clause is proved by the existing Vitest tests and, for the button-presence obligation, a source inspection tied to the approved acceptance criterion. `Expected paths` lists only product source and `Planned tests` lists only exact test files or the approved verification route.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `BAST5:AC-001` | `src/App.jsx`, `src/components/StandardKeypad.jsx`, `src/utils/evaluator.js` | `src/App.test.jsx`, `src/utils/evaluator.test.js` | new | Unit tests pass for representative conversion values and button-triggered display behavior, with source inspection confirming the button is present. |
| `BAST5:REQ-001` | `src/components/StandardKeypad.jsx` | verification: BAST5:AC-001 | modified | Inspection confirms a base5 button is present in the existing Standard keypad and uses the existing button interaction path. |
| `BAST5:REQ-002` | `src/App.jsx`, `src/utils/evaluator.js` | `src/App.test.jsx`, `src/utils/evaluator.test.js` | new | Activating the button displays the complete base5 representation of the current input. |

## Risks and rollback

The main risks are bypassing the existing result/display flow, producing incomplete base5 output, or making the new button ambiguous in tests. The interaction and helper tests detect those regressions, while the existing App regression suite detects unrelated calculator breakage. Rollback is limited to removing the new callback, button, helper, and their focused tests; no data migration or configuration rollback is needed.
