# Approved agent brief — Verification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `cfa-branch`
- Producer: `verification` generation 1
- Consumer: `release`
- Source: `docs/stories/cfa-branch/verification/test-evidence.md`
- Source SHA-256: `3212d96a2735f5644f420e6e6937912b90f28b0c9dae772e342bfefe550f0c52`

## Summary from “Agent brief”

6 of 6 requirements verified; 1 of 1 test run passed. Recommendation: release: every requirement is verified by a passing run.

## Acceptance and specification results

| Clause | Test evidence | Source | Result |
|---|---|---|---|
| `CFA-BRANCH:REQ-001` | planned test `src/utils/evaluator.test.js` | `src/components/ScientificKeypad.jsx`, `src/utils/evaluator.js` | verified |
| `CFA-BRANCH:REQ-002` | planned test `src/App.test.jsx` (run `TA-2fed484dc5ecdd68e26a`: passed) | `src/App.jsx`, `src/components/StandardKeypad.jsx` | verified |
| `CFA-BRANCH:REQ-003` | planned test `src/utils/evaluator.test.js` | `src/App.jsx`, `src/utils/evaluator.js` | verified |
| `CFA-BRANCH:REQ-004` | planned tests `src/App.test.jsx` (run `TA-2fed484dc5ecdd68e26a`: passed), `src/utils/evaluator.test.js` | `src/App.jsx`, `src/utils/evaluator.js` | verified |
| `CFA-BRANCH:AC-001` | 'CFA operator mappings › keeps empty equals inert and reports invalid expressions without history' in src/App.test.jsx, run `TA-2fed484dc5ecdd68e26a`: passed | `src/App.jsx`, `src/components/ScientificKeypad.jsx`, `src/components/StandardKeypad.jsx`, `src/utils/evaluator.js` | verified |
| `CFA-BRANCH:REQ-005` | planned tests `src/App.test.jsx` (run `TA-2fed484dc5ecdd68e26a`: passed), `src/utils/evaluator.test.js` | no source path | verified |

A source tag binds a requirement to its code; only a test result or a person's recorded sign-off above verifies it.

## Negative, regression, security, and non-functional checks

- Scanners: 1 existing finding(s) on lines this Story did not change count for nothing.
- Tests: every tagged test asserts what it checks.
- Failed runs: none.
- Residual risk: none the records show.
