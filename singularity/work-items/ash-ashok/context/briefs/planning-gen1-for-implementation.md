# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `ash-ashok`
- Producer: `planning` generation 1
- Consumer: `implementation`
- Source: `singularity/work-items/ash-ashok/artifacts/planning/plan.md`
- Source SHA-256: `20fb4fdbe569fc8aab242c737e4cec1ecfe893021e9f8726cc4901c69f7e27eb`

## Summary from “Agent brief”

Implement the graph plotter by extending the existing React grapher mode in `src/components/FunctionGrapher.jsx`, with app-mode integration retained in `src/App.jsx` and shared styling in `src/index.css` or `src/App.css`. Keep expression parsing and plotting behavior isolated in the grapher component and its existing test surface. Prove the behavior with Vitest module tests, Playwright browser tests, and retained visual evidence for the Graph plotter screen. Principal risks are canvas sizing, implicit-circle rendering, expression parsing, and responsive layout regressions.

## Test strategy

Each authoritative clause is proved through the repository implementation and the exact test or witness named below.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `ASH-ASHOK:AC-001` | `singularity/work-items/ash-ashok/evidence/circle-render.png` | `tests/graph.spec.js` | evidence | A Playwright run enters `x^2 + y^2 = 36` and the retained screen proves a radius-6 circle at the origin. |
| `ASH-ASHOK:AC-002` | `singularity/work-items/ash-ashok/evidence/graph-layout.png` | `src/components/FunctionGrapher.jsx` | evidence | The graph mode shows the canvas, coordinate grid, expression input, and calculator-style controls. |
| `ASH-ASHOK:AC-003` | `singularity/work-items/ash-ashok/evidence/keyboard-usability.png` | `src/App.test.jsx` | evidence | Keyboard focus and expression entry remain usable in the graph mode. |
| `ASH-ASHOK:AC-004` | `singularity/work-items/ash-ashok/evidence/responsive-layout.png` | `src/App.test.jsx` | evidence | The graph canvas and expression controls remain visible after viewport resizing. |
| `ASH-ASHOK:AC-005` | - | `tests/graph.spec.js` | test-only | Playwright enters linear and quadratic expressions and observes two distinct curves. |
| `ASH-ASHOK:REQ-001` | `src/components/FunctionGrapher.jsx` | `src/App.test.jsx`, `tests/graph.spec.js` | modified | The grapher opens with the requested initial coordinate ranges and grid. |
| `ASH-ASHOK:REQ-002` | `src/components/FunctionGrapher.jsx` | `src/App.test.jsx`, `tests/graph.spec.js` | modified | Entering a valid expression updates the plotted canvas. |
| `ASH-ASHOK:REQ-003` | `src/components/FunctionGrapher.jsx` | `tests/graph.spec.js` | modified | Entering `x^2 + y^2 = 36` produces an origin-centered radius-6 circle. |
| `ASH-ASHOK:REQ-004` | `src/components/FunctionGrapher.jsx` | `src/App.test.jsx`, `tests/graph.spec.js` | modified | A second valid expression does not remove the prior rendered curve. |
| `ASH-ASHOK:REQ-005` | `src/App.jsx`, `src/components/FunctionGrapher.jsx` | `src/App.test.jsx` | modified | Users can enter expressions and operate graph controls by keyboard in a desktop browser. |
| `ASH-ASHOK:REQ-006` | `src/components/FunctionGrapher.jsx`, `src/index.css`, `src/App.css` | `src/App.test.jsx`, `tests/graph.spec.js` | modified | Resizing the normal desktop viewport preserves a usable canvas and controls. |
| `ASH-ASHOK:REQ-007` | `src/components/FunctionGrapher.jsx` | `tests/graph.spec.js` | modified | Linear and quadratic standard algebraic expressions render rather than being restricted to the circle. |

## Risks and rollback

- Canvas dimensions can be unavailable in a test or viewport; detect this through Playwright and Vitest canvas assertions, and retain the existing fallback if no canvas context is present.
- Implicit circle parsing may conflict with the existing function-only evaluator; isolate equation parsing in `src/components/FunctionGrapher.jsx` and verify linear, quadratic, and circle expressions separately.
- Responsive changes can disturb existing calculator modes; run the existing `src/App.test.jsx` suite and roll back only the grapher/style changes if unrelated modes regress.
- Adding browser tooling can alter dependencies or scripts; record package and lock changes in the supporting files and keep the code step from changing unrelated configuration.
