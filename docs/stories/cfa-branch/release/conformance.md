<!-- singularity-flow:record-document sha256:2efb4d008b77729906f15e050657b81e902dab923fa61080f4f128ac85335dd4 -->
# Release conformance — cfa-branch

> Written by SFlow from its records. Leave it as it is: SFlow writes it again from those records when this step is published.

## Requirement trace

| Clause | Evidence | Verdict |
|---|---|---|
| `CFA-BRANCH:REQ-001` | planned test `src/utils/evaluator.test.js`; source `src/components/ScientificKeypad.jsx`, `src/utils/evaluator.js` | matched |
| `CFA-BRANCH:REQ-002` | planned test `src/App.test.jsx` (run `TA-2fed484dc5ecdd68e26a`: passed); source `src/App.jsx`, `src/components/StandardKeypad.jsx` | matched |
| `CFA-BRANCH:REQ-003` | planned test `src/utils/evaluator.test.js`; source `src/App.jsx`, `src/utils/evaluator.js` | matched |
| `CFA-BRANCH:REQ-004` | planned tests `src/App.test.jsx` (run `TA-2fed484dc5ecdd68e26a`: passed), `src/utils/evaluator.test.js`; source `src/App.jsx`, `src/utils/evaluator.js` | matched |
| `CFA-BRANCH:AC-001` | 'CFA operator mappings › keeps empty equals inert and reports invalid expressions without history' in src/App.test.jsx, run `TA-2fed484dc5ecdd68e26a`: passed; source `src/App.jsx`, `src/components/ScientificKeypad.jsx`, `src/components/StandardKeypad.jsx`, `src/utils/evaluator.js` | matched |
| `CFA-BRANCH:REQ-005` | planned tests `src/App.test.jsx` (run `TA-2fed484dc5ecdd68e26a`: passed), `src/utils/evaluator.test.js`; source no source path | matched |

## Constitution conformance

No constitution article requires evidence in this Story.

## Exceptions

None recorded.

## Deviations

- GF-5ee4d1b64ce8: , accepted by ashokraj2011: good

## Self-approval disclosures

Recorded from the retained approvals. Keep every line.

- `convergence`: self-approved by ashokraj2011; not an independent review.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: convergence

<!-- source=docs/stories/cfa-branch/convergence/convergence.md sha256=45a7ea451cd94ee7ab8f6c9dcb6b7fa0732bf7b55ff376933757b25862ac4871 status=captured projection=full representation-sha256=sha256:cf85d9415a389d36df4e12773b44f67eea543ba1668a30d107b6f3397d655e32 expansion=sfref:v1:story:cfa-branch:97c2ab4c1512723c061aa4c29c0c9803cc59241ff41b4d8734c6f18cabeb0399 -->

# Convergence — cfa-branch

> Deterministically rendered from the kernel-owned convergence projection. No model authored this artifact.

## Iteration

- Iteration: **1**
- Projection SHA-256: `96165d31f1334b3a97e404fb579c1e3704f988cf74b4e9bc820b5b33d9c6f8ac`
- Reconciliation SHA-256: `a3e39bba8f4b8887af0d99c64c96a88bec03a5072797592edfca2486a66424b1`
- Source target: `7b6c24c3563f8f5ba59b661a1c7d725ea188addd`

## Deterministic facts

- **CF-fcfa04dc67b1** · unclaimed-changed-path: .nvmrc changed and no observed claim cites it; this is missing trace evidence, not a finding that the change was unplanned

## Assisted candidates

- No assisted candidates are bound to this iteration.

## Findings and dispositions

| Finding | Item | Clauses | Disposition | Reason |
|---|---|---|---|---|
| GF-5ee4d1b64ce8 | CF-fcfa04dc67b1 | — | accepted-deviation | good |

## Unresolved blockers

- None.

## Allowed next actions

- `advance-to-verification`

> Exact source expansion: `sfref:v1:story:cfa-branch:97c2ab4c1512723c061aa4c29c0c9803cc59241ff41b4d8734c6f18cabeb0399`. Use `singularity-flow show sfref:v1:story:cfa-branch:97c2ab4c1512723c061aa4c29c0c9803cc59241ff41b4d8734c6f18cabeb0399 --section "<heading>"` only when exact wording is needed.

## Approved phase input: verification

<!-- source=docs/stories/cfa-branch/verification/test-evidence.md sha256=3212d96a2735f5644f420e6e6937912b90f28b0c9dae772e342bfefe550f0c52 status=captured projection=approved-summary representation-sha256=sha256:0d0dafc8e348457adc2bb7f4bead45bb457fd884736fcac21b62009062d88e30 brief-sha256=0d0dafc8e348457adc2bb7f4bead45bb457fd884736fcac21b62009062d88e30 expansion=sfref:v1:story:cfa-branch:adade7233f1dcee06282a9f0d1afd448d98a4073df44ee5c621bc99b13194962 -->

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

> Exact source expansion: `sfref:v1:story:cfa-branch:adade7233f1dcee06282a9f0d1afd448d98a4073df44ee5c621bc99b13194962`. Use `singularity-flow show sfref:v1:story:cfa-branch:adade7233f1dcee06282a9f0d1afd448d98a4073df44ee5c621bc99b13194962 --section "<heading>"` only when exact wording is needed.

## Approved phase input: implementation

<!-- source=docs/stories/cfa-branch/implementation/implementation-summary.md sha256=ce3e0bc76d5cb3017b38133d5e59edc48bb6346cdf564e4befff3a3d0c090906 status=captured projection=full representation-sha256=sha256:cca6e2e848b3f4e0e8c1fb3b3f28264d3e15957cdefd133a87708884e6ed15e5 expansion=sfref:v1:story:cfa-branch:7875fff885618e01ac63fae320d05e99f6ff8f5f4cf933e272baebb041540e5a -->

# cfa-branch — Implementation Summary

## Agent brief

Inverse-trigonometric evaluation now converts radians to degrees when the calculator is in DEG mode, while RAD mode remains unchanged. Focused App and evaluator tests cover scientific mappings, angle semantics, invalid expressions, and empty/history behavior; the governed test runner uses Node 22.14.0 because the shell's Node 26 localStorage path is incompatible with Vitest.

## Changed components and decisions

- `src/utils/evaluator.js` now normalizes `asin`, `acos`, and `atan` results to degrees in DEG mode, satisfying `@clause:cfa-branch:REQ-003` without changing RAD behavior.
- `src/utils/evaluator.test.js` adds `@ac:cfa-branch:AC-001` coverage for inverse angle units and scientific operators including roots, powers, factorial, absolute value, logarithms, and exponentials.
- `src/App.test.jsx` adds `@ac:cfa-branch:AC-001` coverage for scientific button/2nd-function mapping and invalid/empty evaluation behavior.
- The existing keypad components already provided the approved operator callback mappings, so no UI component change was required.

### Changes outside the plan

- `.nvmrc` — pinned by the governed implementation runner to Node 22 for reliable Vitest localStorage behavior.

## Tests and operational notes

Tests: `src/utils/evaluator.test.js` and `src/App.test.jsx`. `PATH=/opt/homebrew/opt/node@22/bin:$PATH npm test -- --reporter=json --outputFile=.sflow/results/node-tests.json` passed 42 tests across 10 suites. `PATH=/opt/homebrew/opt/node@22/bin:$PATH npm run build` passed; Vite emitted only its existing large-chunk advisory. Publication will rerun the governed test command; do not use bare Node 26 for Vitest because its localStorage behavior fails before application assertions.

> Exact source expansion: `sfref:v1:story:cfa-branch:7875fff885618e01ac63fae320d05e99f6ff8f5f4cf933e272baebb041540e5a`. Use `singularity-flow show sfref:v1:story:cfa-branch:7875fff885618e01ac63fae320d05e99f6ff8f5f4cf933e272baebb041540e5a --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->

## Verdict summary

<!-- singularity-flow:verdict-summary:start -->
Engine-written from the clause table; keep it. The table is the only place a verdict is stated.

- No clause in the table is partial, missing, deviated or unplanned.
<!-- singularity-flow:verdict-summary:end -->
