# Approved agent brief — Implementation

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `cfa-branch`
- Producer: `implementation` generation 1
- Consumer: `verification`
- Source: `docs/stories/cfa-branch/implementation/implementation-summary.md`
- Source SHA-256: `ce3e0bc76d5cb3017b38133d5e59edc48bb6346cdf564e4befff3a3d0c090906`

## Summary from “Agent brief”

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
