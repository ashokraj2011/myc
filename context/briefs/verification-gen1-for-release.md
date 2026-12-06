# Approved agent brief — Verification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `calc-3`
- Producer: `verification` generation 1
- Consumer: `release`
- Source: `docs/stories/calc-3/verification/test-evidence.md`
- Source SHA-256: `9f0360d92c378915dea90e7d2c48918147998b0f6b8bcd0ec96767ee9c83d161`

## Summary from “Agent brief”

Verification records one retained implementation test run with 39 passed tests and no failures. The visual and inspection reviews for `CALC-3:AC-002` are valid and unchanged. `CALC-3:REQ-003` and `CALC-3:AC-001` remain unverified in the retained evidence, so the release should retain those risks rather than infer coverage from source shape or suite totals.

## Acceptance and specification results

| Clause | Test evidence | Source | Result |
|---|---|---|---|
| `CALC-3:REQ-001` | through `CALC-3:AC-002` | `docs/stories/calc-3/evidence/calculator-layout.png` | verified |
| `CALC-3:REQ-002` | through `CALC-3:AC-001` | `src/App.jsx`, `src/utils/evaluator.js` | verified |
| `CALC-3:REQ-003` | planned through `CALC-3:AC-001`; no observed claim in convergence evidence | `src/utils/evaluator.js`, `src/components/Display.jsx` | missing |
| `CALC-3:REQ-004` | through `CALC-3:AC-001` | `src/App.jsx`, `src/utils/evaluator.js` | verified |
| `CALC-3:REQ-005` | through `CALC-3:AC-001` | `src/App.jsx` | verified |
| `CALC-3:AC-001` | no retained criterion-specific tagged result establishes the required aggregate acceptance behavior | `src/App.test.jsx`, `src/utils/evaluator.test.js` | missing |
| `CALC-3:AC-002` | visual sign-off `WIT-001` (`docs/stories/calc-3/evidence/calculator-layout.png`), confirmed by a person; inspection sign-off `WIT-002` (`src/App.css`), confirmed by a person | `docs/stories/calc-3/evidence/calculator-layout.png` | verified |
| `CALC-3:REQ-006` | through `CALC-3:AC-001` | `src/App.jsx`, `src/utils/evaluator.js` | verified |
| `CALC-3:REQ-007` | through `CALC-3:AC-002` | `docs/stories/calc-3/evidence/calculator-layout.png` | verified |

The implementation test summary reports coverage for invalid-operation recovery, RESET, the eleventh-digit rejection, and deterministic action sequences, but the retained packet establishes only the run counts. Therefore those claims are not upgraded to criterion-specific passes without a matching retained criterion result.

The visual review `WIT-001` is bound to the unchanged `docs/stories/calc-3/evidence/calculator-layout.png` and satisfies the visual slot for `CALC-3:AC-002`. Inspection review `WIT-002` is bound to unchanged `src/App.css` and satisfies the inspection slot. The reviewed screenshot was captured at 900x1100 and covers the compact frame, display, memory strip, and four-column primary keypad structure.

Statements of the Story's sources that its scope decisions keep out of its clauses:

- `DOC-001`, informative: Screenshot 2026 12 06 at 9.53.21 AM is attached (kept on one machine)

A source tag binds a requirement to its code; only a test result or a person's recorded sign-off above verifies it.

## Negative, regression, security, and non-functional checks

- Negative behavior is represented in the implementation test summary for divide-by-zero, negative square root, incomplete expressions, invalid-operation recovery, and post-error reuse, but no separate retained criterion result establishes `CALC-3:AC-001`.
- Boundary behavior is represented in the implementation test summary for the ten-position display limit and 200 deterministic display-limit iterations, but `CALC-3:REQ-003` remains missing because its observed claim is absent.
- Regression evidence: the retained implementation run passed 39 tests with 0 failures and 0 skipped on a matching source tree. No separate build result is retained.
- Security: not applicable to the approved scope; this is a client-side calculator with no authentication, protected resources, or external service boundary.
- Non-functional visual evidence: `WIT-001` and `WIT-002` satisfy the recorded visual and inspection review slots for `CALC-3:AC-002`; no additional viewport run is retained.
- Existing scanner findings: 4 findings are on lines this Story did not change and are not attributed to this work.
- Residual risks: `CALC-3:REQ-003` and `CALC-3:AC-001` remain missing in the retained verification evidence. The Node version discrepancy and absent build result should be resolved or accepted by the responsible reviewers.
