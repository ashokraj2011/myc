# Approved agent brief — Implementation

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `v1-story`
- Producer: `implementation` generation 1
- Consumer: `verification`
- Source: `singularity/work-items/v1-story/artifacts/implementation/implementation-summary.md`
- Source SHA-256: `a603688fcf4f4e6ae61fa36a8051d17e2a81bb6ce6b68c3d7b02c9dd591e4410`

## Summary from “Agent brief”

Extended the existing React graph mode with arbitrary-expression plotting, implicit circle rendering, grid/axis retention, pan/reset/zoom controls, and plot settings. Invalid expressions preserve the last valid canvas state. Traceability comments, component tests, browser-test tooling, and visual evidence preparation are included for later verification.

## Changed components and decisions

- `src/components/FunctionGrapher.jsx` — added the canvas behavior for `@clause:V1-STORY:REQ-001`, `@clause:V1-STORY:REQ-002`, `@clause:V1-STORY:REQ-003`, `@clause:V1-STORY:REQ-004`, `@clause:V1-STORY:CON-002`, and `@clause:V1-STORY:AC-001`.
- `src/App.test.jsx` — added graph-mode coverage tags for `@ac:V1-STORY:CON-001` and `@ac:V1-STORY:REQ-004`.
- `src/components/FunctionGrapher.test.jsx` — added component acceptance coverage tagged `@ac:V1-STORY:AC-001` and `@ac:V1-STORY:AC-002`.
- `package.json` — added the Playwright test dependency planned for browser acceptance coverage.
- `package-lock.json` — locked the Playwright test dependency.

### Changes outside the plan

- `src/test/setup.js` — repaired shared Vitest setup for Node 26 `localStorage` and the canvas `ellipse` API used by graph tests.
- `playwright.config.js` — added the browser runner configuration needed to execute the planned AC-002 visual test.
- `tests/graph.spec.js` — added the Playwright acceptance test and screenshot capture not separately listed as an exact test path in the approved plan.
- `vite.config.js` — limited Vitest discovery to `src` unit tests so Playwright specs are not executed by the wrong runner.

## Tests and operational notes

Vitest and Testing Library cover expression plotting, circle rendering calls, invalid input state, zoom/reset/settings, and existing app graph-mode entry. Playwright browser acceptance passed once and retained `singularity/work-items/v1-story/evidence/circle-radius-6.png` for AC-002.
