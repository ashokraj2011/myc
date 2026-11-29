# Approved agent brief — Implementation

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `v1-story`
- Producer: `implementation` generation 3
- Consumer: `verification`
- Source: `singularity/work-items/v1-story/artifacts/implementation/implementation-summary.md`
- Source SHA-256: `fe3ad50faab6590621e8739d8d7abb823e56b54412f69ce9dd397b542446e259`

## Summary from “Agent brief”

Extended the existing React graph mode with arbitrary-expression plotting, circle auto-fit that persists across expression changes, grid/axis retention, pan/reset/zoom controls, and plot settings. A visible equation example explains how to plot the requested origin-centered circle; invalid expressions preserve the last valid canvas state.

## Changed components and decisions

- `src/components/FunctionGrapher.jsx` — uses one persistent graph scale when changing expressions, fits the supported circle by updating the shared scale state, and displays the circle equation inline; fulfills `@clause:V1-STORY:REQ-001`, `@clause:V1-STORY:REQ-002`, `@clause:V1-STORY:REQ-003`, `@clause:V1-STORY:REQ-004`, `@clause:V1-STORY:CON-002`, and `@clause:V1-STORY:AC-001`.
- `src/App.test.jsx` — added graph-mode coverage tags for `@ac:V1-STORY:CON-001` and `@ac:V1-STORY:REQ-004`.
- `src/components/FunctionGrapher.test.jsx` — adds coverage for the visible circle instructions and verifies that selecting the `sin(x)` preset after a fitted circle preserves the same coordinate scale; retains sampled circle geometry and invalid-input canvas preservation coverage tagged `@ac:V1-STORY:AC-001` and `@ac:V1-STORY:AC-002`.
- `package.json` — added the Playwright test dependency planned for browser acceptance coverage.
- `package-lock.json` — locked the Playwright test dependency.

### Changes outside the plan

- `src/test/setup.js` — repaired shared Vitest setup for Node 26 `localStorage` and the canvas `ellipse` API used by graph tests.
- `playwright.config.js` — added the browser runner configuration needed to execute the planned AC-002 visual test.
- `tests/graph.spec.js` — added the Playwright acceptance test and screenshot capture not separately listed as an exact test path in the approved plan.
- `vite.config.js` — limited Vitest discovery to `src` unit tests so Playwright specs are not executed by the wrong runner.

## Tests and operational notes

Vitest and Testing Library pass with coverage for expression and circle geometry, preserving the fitted scale when selecting `sin(x)`, circle-entry guidance, invalid-input canvas preservation, zoom/reset/settings, and existing graph-mode entry. Playwright passes its browser acceptance test and detects visible circle pixels in `singularity/work-items/v1-story/evidence/circle-radius-6.png` for AC-002. The first Vitest run exposed a test locator issue for text split across inline code; the assertion now targets the equation text directly.
