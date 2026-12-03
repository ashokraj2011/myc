# Approved agent brief — Verification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `rajappan`
- Producer: `verification` generation 1
- Consumer: `release`
- Source: `docs/stories/rajappan/verification/test-evidence.md`
- Source SHA-256: `75a95bee2c18db562d361da3101f6ac88d1674e0c1450dfb5c52751524d787e1`

## Summary from “Agent brief”

5 of 5 requirements verified; 2 of 2 test runs passed. Recommendation: release: every requirement is verified by a passing run.

## Acceptance and specification results

| Clause | Test evidence | Source | Result |
|---|---|---|---|
| `RAJAPPAN:REQ-001` | through `RAJAPPAN:AC-001` | `src/components/ScientificKeypad.jsx`, `src/components/StandardKeypad.jsx` | verified |
| `RAJAPPAN:REQ-002` | through `RAJAPPAN:AC-001` | `src/App.jsx`, `src/components/StandardKeypad.jsx` | verified |
| `RAJAPPAN:REQ-003` | through `RAJAPPAN:AC-002` | `src/App.jsx`, `src/components/StandardKeypad.jsx` | verified |
| `RAJAPPAN:AC-001` | 'App functional regression (all modes/features unchanged) › converts the current value 2 to binary 10' in src/App.test.jsx, run `TA-06d0ffbc92af5509d26c`: passed; 'App functional regression (all modes/features unchanged) › converts an evaluated zero to binary zero' in src/App.test.jsx, run `TA-06d0ffbc92af5509d26c`: passed; 'App functional regression (all modes/features unchanged) › shows BIN in scientific mode' in src/App.test.jsx, run `TA-06d0ffbc92af5509d26c`: passed; signed off by ashokraj2011 without a screenshot (`WIT-003`): "Accepted without a screenshot with the approval of Implementation v2: the plan names no screenshot for it, and none of this version was taken here." | `src/App.jsx`, `src/components/StandardKeypad.jsx` | verified |
| `RAJAPPAN:AC-002` | 'App functional regression (all modes/features unchanged) › shows a clear validation state for empty or unsupported binary conversion' in src/App.test.jsx, run `TA-06d0ffbc92af5509d26c`: passed; 'App functional regression (all modes/features unchanged) › shows a clear validation state for a non-empty unsupported value' in src/App.test.jsx, run `TA-06d0ffbc92af5509d26c`: passed; visual sign-off `WIT-004` (`docs/stories/rajappan/evidence/binary-2-result.png`), confirmed by a person | `docs/stories/rajappan/evidence/binary-2-result.png` | verified |

A source tag binds a requirement to its code; only a test result or a person's recorded sign-off above verifies it.

## Negative, regression, security, and non-functional checks

- Scanners: 3 existing finding(s) on lines this Story did not change count for nothing.
- Tests: every tagged test asserts what it checks.
- Failed runs: none.
- Residual risk: none the records show.
