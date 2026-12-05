# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `cfa-branch`
- Producer: `planning` generation 1
- Consumer: `implementation`
- Source: `docs/stories/cfa-branch/planning/plan.md`
- Source SHA-256: `3a549ef1534fceb22c6e9b330e661dc2668893df3577a7e854996aff6795a183`

## Summary from “Agent brief”

Use the existing React keypad callbacks and evaluator rather than introducing a new operator model. Verify or complete button-to-expression mappings, then verify evaluation semantics and error handling through the existing App and evaluator tests. Main risks are the high-complexity App keyboard path, evaluator edge cases, and angle-unit behavior.

## Test strategy

The authoritative proof is automated Vitest behavior coverage, with `npm run build` as a compatibility check. Each row names exact product and test files and preserves the approved test method.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `CFA-BRANCH:AC-001` | `src/components/ScientificKeypad.jsx` `src/components/StandardKeypad.jsx` `src/App.jsx` `src/utils/evaluator.js` | `src/App.test.jsx` `src/utils/evaluator.test.js` | existing | Every displayed operator maps to insertion or execution and produces the expected display or result. |
| `CFA-BRANCH:REQ-001` | `src/components/ScientificKeypad.jsx` `src/utils/evaluator.js` | `src/utils/evaluator.test.js` | existing | Scientific buttons insert expected syntax and evaluate grouped, constant, power/root, factorial, absolute, and 2nd functions. |
| `CFA-BRANCH:REQ-002` | `src/components/StandardKeypad.jsx` `src/App.jsx` | `src/App.test.jsx` | existing | Standard buttons update expression/display state, memory controls operate, and equals records successful results. |
| `CFA-BRANCH:REQ-003` | `src/App.jsx` `src/utils/evaluator.js` | `src/utils/evaluator.test.js` | existing | Trigonometric and inverse-trigonometric results follow the selected degree/radian unit. |
| `CFA-BRANCH:REQ-004` | `src/App.jsx` `src/utils/evaluator.js` | `src/App.test.jsx` `src/utils/evaluator.test.js` | existing | Invalid, incomplete, non-finite, and out-of-domain expressions show an error and create no successful history entry. |
| `CFA-BRANCH:REQ-005` | - | `src/App.test.jsx` `src/utils/evaluator.test.js` | test-only | The listed behavior and reliability constraints are covered by focused tests. |

## Risks and rollback

Potential regressions include incorrect callback values, degree/radian conversion errors, and changed error/history behavior. Detect these with the clause-tagged App and evaluator tests plus `npm run build`; if a test or build fails, restore the smallest changed mapping or evaluator branch and rerun targeted checks. No data migration or external rollback is required.
