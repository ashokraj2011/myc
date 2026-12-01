# Approved agent brief — Verification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `ashok-dec`
- Producer: `verification` generation 1
- Consumer: `release`
- Source: `singularity/work-items/ashok-dec/artifacts/verification/test-evidence.md`
- Source SHA-256: `27e1866d8469bcd1ad4d025b5b6faa8b96d0b2c561c61f2d7604984d21611213`

## Summary from “Agent brief”

7 of 7 requirements verified; 1 of 1 test run passed. Recommendation: release: every requirement is verified by a passing run.

## Acceptance and specification results

| Clause | Test evidence | Source | Result |
|---|---|---|---|
| `ASHOK-DEC:REQ-001` | through `ASHOK-DEC:AC-001` | `src/App.jsx`, `src/components/Display.jsx` | verified |
| `ASHOK-DEC:REQ-002` | through `ASHOK-DEC:AC-002` | `src/App.jsx` | verified |
| `ASHOK-DEC:REQ-003` | through `ASHOK-DEC:AC-003` | `src/App.jsx`, `src/components/Display.jsx` | verified |
| `ASHOK-DEC:REQ-004` | through `ASHOK-DEC:AC-001` | `singularity/work-items/ashok-dec/evidence/binary-2-10.png` | verified |
| `ASHOK-DEC:AC-001` | 'App functional regression (all modes/features unchanged) › converts valid decimal results to binary and disables invalid conversion' in src/App.test.jsx, run `TA-b023465e40fbc7b519f1`: passed; visual sign-off `WIT-001` (`singularity/work-items/ashok-dec/evidence/binary-2-10.png`), confirmed by a person | `singularity/work-items/ashok-dec/evidence/binary-2-10.png` | verified |
| `ASHOK-DEC:AC-002` | 'App functional regression (all modes/features unchanged) › converts valid decimal results to binary and disables invalid conversion' in src/App.test.jsx, run `TA-b023465e40fbc7b519f1`: passed; signed off by ashokraj2011 without a screenshot (`WIT-002`): "Accepted without a screenshot with the approval of Implementation v2: the plan names no screenshot for it, and none of this version was taken here." | `src/App.jsx`, `src/components/Display.jsx` | verified |
| `ASHOK-DEC:AC-003` | 'App functional regression (all modes/features unchanged) › converts valid decimal results to binary and disables invalid conversion' in src/App.test.jsx, run `TA-b023465e40fbc7b519f1`: passed | `src/App.jsx`, `src/components/Display.jsx` | verified |

A source tag binds a requirement to its code; only a test result or a person's recorded sign-off above verifies it.

## Negative, regression, security, and non-functional checks

- Scanners: no scanner findings are recorded for the changed code.
- Tests: every tagged test asserts what it checks.
- Failed runs: none.
- Residual risk: none the records show.
