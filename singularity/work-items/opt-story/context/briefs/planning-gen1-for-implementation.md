# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `opt-story`
- Producer: `planning` generation 1
- Consumer: `implementation`
- Source: `singularity/work-items/opt-story/artifacts/planning/plan.md`
- Source SHA-256: `7a706a35e904295ee702dc0aa7dc560c7d712eb34b5275e5f2d7863e31fcf54f`

## Summary from “Agent brief”

Add a conversion action to the shared standard keypad and connect it to calculator state in `src/App.jsx`; scientific mode reuses that keypad. Verify the approved examples and rejection cases with focused component tests and a Playwright browser test for 2 to 10. Preserve calculator display, arithmetic and input behavior, and avoid precision loss for supported whole-number inputs.

## Test strategy

Use browser interaction for the explicitly requested Playwright case and focused component tests for the remaining outcomes and regressions. The Playwright test starts the actual app, enters and evaluates 2, invokes the button, and checks the result display. Tests must exercise real conversion, not substitute a mocked result.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `OPT-STORY:AC-001` | `src/App.jsx` `src/components/StandardKeypad.jsx` | `e2e/binary.pw.js` | modified | Playwright observes 2 become 10 in the display. |
| `OPT-STORY:AC-002` | `src/App.jsx` `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | modified | Zero converts to 0. |
| `OPT-STORY:AC-003` | `src/App.jsx` `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | modified | Negative, fractional and invalid values show an error. |
| `OPT-STORY:AC-004` | `src/App.jsx` `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | modified | Five converts to 101. |
| `OPT-STORY:REQ-001` | `src/App.jsx` `src/components/StandardKeypad.jsx` | `src/App.test.jsx` `e2e/binary.pw.js` | modified | The button converts the displayed non-negative whole number to binary in the same display. |
| `OPT-STORY:REQ-002` | `src/App.jsx` `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | modified | Invalid or unsupported input shows an error. |

## Risks and rollback

The app renders expression and result separately, so selecting the wrong value can convert stale output; test both entry and evaluated-result flows. Display formatting and JavaScript number precision can corrupt large inputs; exercise formatted and large whole values without rounding. Regression tests detect interference with arithmetic, clearing, and subsequent entry. If the feature fails, revert its implementation and test/setup changes as a unit without changing the prior specification.
