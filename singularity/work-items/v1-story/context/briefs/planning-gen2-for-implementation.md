# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `v1-story`
- Producer: `planning` generation 2
- Consumer: `implementation`
- Source: `singularity/work-items/v1-story/artifacts/planning/plan.md`
- Source SHA-256: `48765e57c20217c7a213364aa22303b9e2f37f8d4d6be8e38c1c073e9b2f929b`

## Summary from “Agent brief”

Use the existing React/Vite graph mode and extend `src/components/FunctionGrapher.jsx` so the expression field, canvas grid and axes, pan/reset behavior, zoom controls, settings access, and arbitrary expression rendering share one implementation. Preserve the existing application shell and no-account flow. Add Playwright coverage for the radius-6 circle and Vitest coverage for expression and view behavior, then retain a visual circle screenshot under this Story's evidence directory. Principal risks are implicit-equation rendering, preserving a valid graph after invalid input, and proving the rendered radius in the active canvas coordinate system.

## Test strategy

Use Vitest and Testing Library for component behavior and the existing Vite browser setup for Playwright-style rendering acceptance. Visual proof will be captured to the Playwright runner output first and copied once to the Story evidence path. No criterion will be treated as passing on file presence alone.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `V1-STORY:AC-001` | `src/components/FunctionGrapher.jsx` | `src/components/FunctionGrapher.test.jsx` | modified | A valid expression renders its curve while the grid and axes remain visible. |
| `V1-STORY:AC-002` | `singularity/work-items/v1-story/evidence/circle-radius-6.png` | `src/components/FunctionGrapher.test.jsx` | evidence | The Playwright visual shows a visible circle at `(0, 0)` with radius 6 in the configured coordinate system. |
| `V1-STORY:CON-001` | - | `src/App.test.jsx` | test-only | The graph mode is usable without sign-in or account controls. |
| `V1-STORY:CON-002` | `src/components/FunctionGrapher.jsx` | `src/components/FunctionGrapher.test.jsx` | modified | Invalid input leaves the last valid plot unchanged and exposes the existing error state. |
| `V1-STORY:REQ-001` | `src/components/FunctionGrapher.jsx` | `src/components/FunctionGrapher.test.jsx` | modified | Entered expressions update the plotted curve on the canvas. |
| `V1-STORY:REQ-002` | `src/components/FunctionGrapher.jsx` | `src/components/FunctionGrapher.test.jsx` | modified | `x^2 + y^2 = 36` renders a centered radius-6 circle. |
| `V1-STORY:REQ-003` | `src/components/FunctionGrapher.jsx` | `src/components/FunctionGrapher.test.jsx` | modified | Grid lines and axes remain visible as expressions change. |
| `V1-STORY:REQ-004` | `src/components/FunctionGrapher.jsx` | `src/App.test.jsx` `src/components/FunctionGrapher.test.jsx` | modified | Pan/reset/zoom controls and plot settings remain accessible in the graph view. |

## Risks and rollback

- **Circle or implicit-equation rendering is incorrect:** detect through canvas geometry assertions and the retained visual screenshot; roll back only the graph rendering changes.
- **A valid plot is lost on invalid input:** detect through component state tests that compare before/after rendering; retain the last valid canvas state and existing error text.
- **Grid/axes or zoom controls regress:** detect through graph-mode component tests and visual inspection; keep reset behavior and existing App mode wiring intact.
- **Screenshot or browser evidence is unavailable:** retain the test failure and do not claim visual acceptance; restore the Playwright runner/evidence path rather than weakening or fabricating evidence.
