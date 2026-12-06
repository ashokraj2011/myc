# Approved agent brief — Verification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `xy-story`
- Producer: `verification` generation 1
- Consumer: `release`
- Source: `docs/stories/xy-story/verification/test-evidence.md`
- Source SHA-256: `ca0a315006eb7457955582084982d1fab749d0c205f387d6c807fb2550941708`

## Summary from “Agent brief”

11 of 13 requirements verified; 1 of 1 test run passed. Recommendation: hold the release until 2 requirements are verified or decided.

## Acceptance and specification results

| Clause | Test evidence | Source | Result |
|---|---|---|---|
| `XY-STORY:REQ-001` | through `XY-STORY:AC-001` | `docs/stories/xy-story/evidence/calculator-desktop.png` | verified |
| `XY-STORY:REQ-002` | planned test `src/App.test.jsx` (run `TA-d74f056bb1bb711dc097`: passed) | `src/App.jsx` | verified |
| `XY-STORY:REQ-003` | through `XY-STORY:AC-002` | `src/App.jsx` | verified |
| `XY-STORY:REQ-004` | through `XY-STORY:AC-003` | `src/utils/evaluator.js` | verified |
| `XY-STORY:REQ-005` | through `XY-STORY:AC-005` | `src/utils/evaluator.js` | verified |
| `XY-STORY:REQ-006` | through `XY-STORY:AC-001` | `docs/stories/xy-story/evidence/calculator-mobile.png` | verified |
| `XY-STORY:REQ-007` | through `XY-STORY:AC-001` | no source path | verified |
| `XY-STORY:AC-001` | 'xy-story calculator acceptance › updates the display for keypad input and evaluates arithmetic' in src/App.test.jsx, run `TA-d74f056bb1bb711dc097`: passed; signed off by ashokraj2011 without a screenshot (`WIT-001`): "i am find iwh ti i ok j" | `src/App.jsx` | missing |
| `XY-STORY:AC-002` | 'xy-story calculator acceptance › runs a visible scientific function from the scientific keypad' in src/App.test.jsx, run `TA-d74f056bb1bb711dc097`: passed | `src/App.jsx` | missing |
| `XY-STORY:AC-003` | 'formatNumber (display formatting regression) › invariant property (200 runs): formatting preserves raw values for later operations' in src/utils/evaluator.test.js, run `TA-d74f056bb1bb711dc097`: passed | `src/utils/evaluator.js` | verified |
| `XY-STORY:AC-004` | 'xy-story calculator acceptance › clears entered state and accepts new input afterward' in src/App.test.jsx, run `TA-d74f056bb1bb711dc097`: passed | `src/App.jsx` | verified |
| `XY-STORY:AC-005` | 'formatNumber (display formatting regression) › invariant property (200 runs): zero denominators return recoverable errors' in src/utils/evaluator.test.js, run `TA-d74f056bb1bb711dc097`: passed | `src/utils/evaluator.js` | verified |
| `XY-STORY:REQ-008` | through `XY-STORY:AC-001` | `docs/stories/xy-story/evidence/calculator-mobile.png` | verified |

A source tag binds a requirement to its code; only a test result or a person's recorded sign-off above verifies it.

## Negative, regression, security, and non-functional checks

- Scanners: 4 existing finding(s) on lines this Story did not change count for nothing.
- Tests: every tagged test asserts what it checks.
- Failed runs: none.
- Residual risk: `XY-STORY:AC-001` reads missing; `XY-STORY:AC-002` reads missing
