# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `cx-syoty`
- Producer: `planning` generation 1
- Consumer: `implementation`
- Source: `docs/stories/cx-syoty/planning/plan.md`
- Source SHA-256: `cb77649bc0b11239b7ffbf4e183ec1bfedc52287d991690f3a976b8c4f19c494`

## Summary from “Agent brief”

Replace the existing multi-mode calculator presentation with a responsive BA II Plus-inspired screen matching DOC-001. Keep the React/Vite entry in `src/App.jsx`, layout in `src/App.css` and `src/index.css`, and proof in Vitest files `src/App.test.jsx` and `src/build.test.js`. The principal proof is visual comparison plus npm test execution. Delivery is screen-matching only, not a complete proprietary financial/scientific model.

## Test strategy

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `CX-SYOTY:AC-001` | `docs/stories/cx-syoty/evidence/ba2plus-desktop.png` | `src/App.test.jsx`, `src/build.test.js` | evidence | The npm test suite passes and the visual comparison witness matches the pinned screenshot. |
| `CX-SYOTY:AC-002` | `docs/stories/cx-syoty/evidence/ba2plus-keypad-state.png` | `src/App.test.jsx` | evidence | Activating an in-scope keypad control changes the visible interface state. |
| `CX-SYOTY:AC-003` | `docs/stories/cx-syoty/evidence/ba2plus-responsive.png` | verification: CX-SYOTY:AC-003 | evidence | The responsive calculator sections remain visible without clipping or overlap at supported widths. |
| `CX-SYOTY:REQ-001` | `docs/stories/cx-syoty/evidence/ba2plus-desktop.png` | verification: CX-SYOTY:AC-001 | evidence | The outer calculator, display, branding, and keypad arrangement match the screenshot. |
| `CX-SYOTY:REQ-002` | `docs/stories/cx-syoty/evidence/ba2plus-desktop.png` | verification: CX-SYOTY:AC-001 | evidence | Pictured keypad labels and groups remain present and correctly positioned. |
| `CX-SYOTY:REQ-003` | `src/App.jsx` | `src/App.test.jsx` | modified | Available in-scope controls provide a visible state response. |
| `CX-SYOTY:REQ-004` | `docs/stories/cx-syoty/evidence/ba2plus-responsive.png` | verification: CX-SYOTY:AC-003 | evidence | The calculator remains recognizable and unclipped on desktop and narrow viewports. |

## Risks and rollback

Responsive CSS or DOM changes could reduce visual fidelity or cause clipping. Detect through screenshot comparison at desktop and narrow widths and Vitest assertions for layout and visible state. Roll back the UI-only changes in `src/App.jsx`, `src/App.css`, and `src/index.css`, and restore test code or evidence only if it is locally changed by this work.
