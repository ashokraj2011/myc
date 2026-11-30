# Approved agent brief — Implementation

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `ash-ashok`
- Producer: `implementation` generation 10
- Consumer: `verification`
- Source: `singularity/work-items/ash-ashok/artifacts/implementation/implementation-summary.md`
- Source SHA-256: `2a2af7b8c83f2b9a688164c31fe36d5801650d7d86091d1202d69e26b256f77b`

## Summary from “Agent brief”

Generation 10 preserves the existing React grapher and closes the AC-002 review gap with a Playwright layout test that inspects a rendered grid pixel, the approved coordinate ranges, expression input, and graph controls. Existing browser checks continue to inspect painted pixels for the radius-6 circle and both standard curves.

## Changed components and decisions

- `src/components/FunctionGrapher.jsx` — corrected equal-axis scaling to leave margin around the radius-6 circle while retaining exact -10 to 10 / -5 to 5 grid metadata. Bound to `@clause:ASH-ASHOK:REQ-001`, `@clause:ASH-ASHOK:REQ-002`, `@clause:ASH-ASHOK:REQ-003`, `@clause:ASH-ASHOK:REQ-004`, `@clause:ASH-ASHOK:REQ-006`, and `@clause:ASH-ASHOK:REQ-007`.
- `src/App.test.jsx` — expanded layout, keyboard, multi-expression, and resize regression coverage. Bound to `@ac:ASH-ASHOK:AC-001`, `@ac:ASH-ASHOK:AC-002`, `@ac:ASH-ASHOK:AC-003`, `@ac:ASH-ASHOK:AC-004`, and `@ac:ASH-ASHOK:AC-005`.
- `tests/graph.spec.js` — verifies the actual coordinate grid pixel and layout controls for `@ac:ASH-ASHOK:AC-002`, inspects the radius-6 circle for `@ac:ASH-ASHOK:AC-001`, and verifies distinct linear/quadratic curves for `@ac:ASH-ASHOK:AC-005`.
- `package.json` and `package-lock.json` — add and lock Playwright tooling for browser verification.
- `playwright.config.js` — configure the local Playwright server and browser test scope.
- `vite.config.js` — keep Vitest discovery separate from Playwright tests.
- `src/test/setup.js` — complete the jsdom canvas and text API stub needed for grapher component tests.
- Retained evidence: `singularity/work-items/ash-ashok/evidence/circle-render.png`, `singularity/work-items/ash-ashok/evidence/graph-layout.png`, `singularity/work-items/ash-ashok/evidence/keyboard-usability.png`, and `singularity/work-items/ash-ashok/evidence/responsive-layout.png`.

### Changes outside the plan

- `.nvmrc` — pins Node 22 for the repository test runtime and prevents Node 26 from breaking jsdom localStorage behavior.
- `test-results/` — Playwright's runner output from the acceptance run; the retained evidence is copied to the Story evidence directory.

## Tests and operational notes

The version 10 AC-002 grid/layout Playwright test passed as a targeted diagnostic under Node 22.14.0. Version 9's full test runs were 35 Vitest tests and 2 Playwright tests passed under Node 22.14.0; publication runs the configured full suites for this version.
Production build: `npm run build` completed successfully; Vite reported only an existing large-chunk warning.
Operator: use `npm run test:e2e` for browser acceptance and `npm test` for the component/unit suite.
