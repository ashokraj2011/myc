# Approved agent brief — Verification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `bs-calc`
- Producer: `verification` generation 1
- Consumer: `release`
- Source: `docs/stories/bs-calc/verification/test-evidence.md`
- Source SHA-256: `1acedd69b95b5524b780b0bc2e6e7f5bdd89841dc935d6a98867318a297545fe`

## Summary from “Agent brief”

5 of 6 requirements verified; 1 of 1 test run passed; 1 requirement with a weak test. Recommendation: hold the release until 1 requirement is verified or decided.

## Acceptance and specification results

| Clause | Test evidence | Source | Result |
|---|---|---|---|
| `BS-CALC:REQ-001` | through `BS-CALC:AC-001` | `src/App.jsx`, `src/components/BAIICalculator.jsx`, `src/index.css` | verified |
| `BS-CALC:REQ-002` | planned tests `src/App.test.jsx`, `src/components/BAIICalculator.test.jsx`, `src/utils/evaluator.test.js` | `src/App.jsx`, `src/components/BAIICalculator.jsx`, `src/utils/evaluator.js` | verified |
| `BS-CALC:REQ-003` | planned tests `src/components/BAIICalculator.test.jsx`, `src/utils/evaluator.test.js` | `src/components/BAIICalculator.jsx`, `src/index.css`, `src/utils/evaluator.js` | verified |
| `BS-CALC:REQ-004` | planned tests `src/App.test.jsx`, `src/components/BAIICalculator.test.jsx`, `src/utils/evaluator.test.js` | `src/App.jsx`, `src/components/BAIICalculator.jsx`, `src/components/FinancialCalculator.jsx`, `src/index.css`, `src/utils/evaluator.js` | verified |
| `BS-CALC:AC-001` | visual sign-off `WIT-001` (`docs/stories/bs-calc/evidence/ba-ii-plus-default.png`), confirmed by a person | `docs/stories/bs-calc/evidence/ba-ii-plus-default.png` | verified |
| `BS-CALC:AC-002` | no tagged test | no source path | missing |

Statements of the Story's sources that its scope decisions keep out of its clauses:

- `DOC-001`, informative: Screenshot 2026 12 06 at 9.53.21 AM is attached (kept on one machine)

A source tag binds a requirement to its code; only a test result or a person's recorded sign-off above verifies it.

## Negative, regression, security, and non-functional checks

- Scanners: 3 existing finding(s) on lines this Story did not change count for nothing.
- Tests: BS-CALC:AC-002: no test proves it
- Failed runs: none.
- Residual risk: `BS-CALC:AC-002` reads missing
