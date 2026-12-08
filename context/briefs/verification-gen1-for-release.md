# Approved agent brief — Verification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `codex-story`
- Producer: `verification` generation 1
- Consumer: `release`
- Source: `docs/stories/codex-story/verification/test-evidence.md`
- Source SHA-256: `6487156bc1710a4c02680b9c7a0ee19c08d353640c8bde55682f98e1907d8c6d`

## Summary from “Agent brief”

8 of 11 requirements verified; 1 of 1 test run passed; 2 requirements with a weak test. Recommendation: hold the release until 3 requirements are verified or decided.

## Acceptance and specification results

| Clause | Test evidence | Source | Result |
|---|---|---|---|
| `CODEX-STORY:REQ-001` | through `CODEX-STORY:AC-001` | `docs/stories/codex-story/evidence/ba-ii-plus-calculator.png` | verified |
| `CODEX-STORY:REQ-002` | planned test `src/components/FinancialCalculator.test.jsx` (run `TA-e9f9ba3f559f7625c218`: passed) | `src/components/FinancialCalculator.jsx` | verified |
| `CODEX-STORY:REQ-003` | planned tests `src/components/FinancialCalculator.test.jsx` (run `TA-e9f9ba3f559f7625c218`: passed), `src/utils/financialCalculations.test.js` | `src/components/FinancialCalculator.jsx`, `src/utils/financialCalculations.js` | verified |
| `CODEX-STORY:REQ-004` | planned tests `src/components/FinancialCalculator.test.jsx` (run `TA-e9f9ba3f559f7625c218`: passed), `src/utils/financialCalculations.test.js` | `src/components/FinancialCalculator.jsx`, `src/utils/financialCalculations.js` | verified |
| `CODEX-STORY:REQ-005` | planned tests `src/components/FinancialCalculator.test.jsx` (run `TA-e9f9ba3f559f7625c218`: passed), `src/utils/financialCalculations.test.js` | `src/components/FinancialCalculator.jsx`, `src/utils/financialCalculations.js` | verified |
| `CODEX-STORY:REQ-006` | planned tests `src/components/FinancialCalculator.test.jsx` (run `TA-e9f9ba3f559f7625c218`: passed), `src/utils/financialCalculations.test.js` | no source path | missing |
| `CODEX-STORY:AC-001` | visual sign-off `WIT-001` (`docs/stories/codex-story/evidence/ba-ii-plus-calculator.png`), confirmed by a person | `docs/stories/codex-story/evidence/ba-ii-plus-calculator.png` | verified |
| `CODEX-STORY:AC-002` | 'BA II Plus arithmetic keypad › preserves the arithmetic oracle across seeded inputs and boundary values' in src/components/FinancialCalculator.test.jsx, run `TA-e9f9ba3f559f7625c218`: passed | `src/components/FinancialCalculator.jsx` | verified |
| `CODEX-STORY:AC-003` | tag not attached to an individual test at `src/components/FinancialCalculator.test.jsx:72`, `src/utils/financialCalculations.test.js:10` (place @ac:CODEX-STORY:AC-003 directly above a test) | `src/components/FinancialCalculator.jsx`, `src/utils/financialCalculations.js` | missing |
| `CODEX-STORY:AC-004` | 'cash-flow interface › keeps NPV near zero for seeded convergent IRR inputs' in src/components/FinancialCalculator.test.jsx, run `TA-e9f9ba3f559f7625c218`: passed | `src/components/FinancialCalculator.jsx`, `src/utils/financialCalculations.js` | verified |
| `CODEX-STORY:AC-005` | tag not attached to an individual test at `src/components/FinancialCalculator.test.jsx:140`, `src/utils/financialCalculations.test.js:90` (place @ac:CODEX-STORY:AC-005 directly above a test) | `src/components/FinancialCalculator.jsx`, `src/utils/financialCalculations.js` | missing |

A source tag binds a requirement to its code; only a test result or a person's recorded sign-off above verifies it.

## Negative, regression, security, and non-functional checks

- Scanners: no scanner findings are recorded for the changed code.
- Tests: CODEX-STORY:AC-003: no test proves it; CODEX-STORY:AC-005: no test proves it
- Failed runs: none.
- Residual risk: `CODEX-STORY:REQ-006` reads missing; `CODEX-STORY:AC-003` reads missing; `CODEX-STORY:AC-005` reads missing
