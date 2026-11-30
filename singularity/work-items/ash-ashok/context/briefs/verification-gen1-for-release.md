# Approved agent brief — Verification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `ash-ashok`
- Producer: `verification` generation 1
- Consumer: `release`
- Source: `singularity/work-items/ash-ashok/artifacts/verification/test-evidence.md`
- Source SHA-256: `e8424dec471f505c867eb477693ff00b5013558725b3b26d34e756d3c848030e`

## Summary from “Agent brief”

12 of 12 requirements verified; 2 of 2 test runs passed. Recommendation: release: every requirement is verified by a passing run.

## Acceptance and specification results

| Clause | Test evidence | Source | Result |
|---|---|---|---|
| `ASH-ASHOK:REQ-001` | through `ASH-ASHOK:AC-002` | `src/components/FunctionGrapher.jsx` | verified |
| `ASH-ASHOK:REQ-002` | through `ASH-ASHOK:AC-005` | `src/components/FunctionGrapher.jsx` | verified |
| `ASH-ASHOK:REQ-003` | through `ASH-ASHOK:AC-001` | `src/components/FunctionGrapher.jsx` | verified |
| `ASH-ASHOK:REQ-004` | no criterion to test; checked as implemented in its source | `src/components/FunctionGrapher.jsx` | verified |
| `ASH-ASHOK:REQ-006` | through `ASH-ASHOK:AC-004` | `src/App.css`, `src/components/FunctionGrapher.jsx`, `src/index.css` | verified |
| `ASH-ASHOK:REQ-007` | through `ASH-ASHOK:AC-005` | `src/components/FunctionGrapher.jsx` | verified |
| `ASH-ASHOK:AC-001` | 'plots a radius-6 circle and retains visual evidence' in tests/graph.spec.js, run `TA-61f83b2a5ea67e43f3c1`: passed; visual sign-off `WIT-006` (`singularity/work-items/ash-ashok/evidence/circle-render.png`), confirmed by a person | `singularity/work-items/ash-ashok/evidence/circle-render.png` | verified |
| `ASH-ASHOK:AC-002` | inspection sign-off `WIT-007` (`tests/graph.spec.js`), confirmed by a person; visual sign-off `WIT-008` (`singularity/work-items/ash-ashok/evidence/graph-layout.png`), confirmed by a person | `singularity/work-items/ash-ashok/evidence/graph-layout.png` | verified |
| `ASH-ASHOK:AC-003` | 'Graph plotter › renders the graph canvas and keeps expression entry usable' in src/App.test.jsx, run `TA-d59e2f7e7a8036b9f688`: passed; visual sign-off `WIT-009` (`singularity/work-items/ash-ashok/evidence/keyboard-usability.png`), confirmed by a person | `singularity/work-items/ash-ashok/evidence/keyboard-usability.png` | verified |
| `ASH-ASHOK:AC-004` | 'Graph plotter › keeps grapher controls available after a viewport resize' in src/App.test.jsx, run `TA-d59e2f7e7a8036b9f688`: passed; visual sign-off `WIT-010` (`singularity/work-items/ash-ashok/evidence/responsive-layout.png`), confirmed by a person | `singularity/work-items/ash-ashok/evidence/responsive-layout.png` | verified |
| `ASH-ASHOK:AC-005` | 'plots linear and quadratic expressions and retains viewport evidence' in tests/graph.spec.js, run `TA-61f83b2a5ea67e43f3c1`: passed | no source path | verified |
| `ASH-ASHOK:REQ-005` | through `ASH-ASHOK:AC-003` | `src/App.jsx`, `src/components/FunctionGrapher.jsx` | verified |

Statements of the Story's sources that its scope decisions keep out of its clauses:

- `DOC-001`, informative: graphsc is attached (kept on one machine)

A source tag binds a requirement to its code; only a test result or a person's recorded sign-off above verifies it.

## Negative, regression, security, and non-functional checks

- Scanners: no scanner findings are recorded for the changed code.
- Tests: every tagged test asserts what it checks.
- Failed runs: none.
- Residual risk: none the records show.
