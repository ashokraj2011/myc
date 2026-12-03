# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `state-story`
- Producer: `planning` generation 1
- Consumer: `implementation`
- Source: `docs/stories/state-story/planning/plan.md`
- Source SHA-256: `a0be2843def79f52ca3aabe224513548661189fd43bf6d36610cab41e8379690`

## Summary from “Agent brief”

Add a binary-conversion action to the existing Standard calculator keypad and connect it to the displayed result in `App`. Keep the action scoped to displayed nonnegative whole numbers; do not add behavior for negative, fractional, or absent values because the approved specification leaves those cases out of scope. Use `src/App.test.jsx` and the repository's full `npm test` suite to verify that entering 2 and converting it displays 10. Capture the resulting calculator display as `docs/stories/state-story/evidence/binary-conversion-2.png` for visual review. The control's label and exact position are not specified, so implementation may choose a concise label and a location consistent with the existing keypad.

## Test strategy

Run `npm test` from the repository root. Add an App-level test in `src/App.test.jsx` that verifies entering 2 and activating the binary control changes the displayed result to 10. Reproduce the same flow in the running calculator, save the screenshot as retained evidence, and have a reviewer visually confirm that 10 is visible on the calculator display. Test execution and retained screenshot creation do not substitute for visual acceptance.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `STATE-STORY:AC-001` | `docs/stories/state-story/evidence/binary-conversion-2.png` | `src/App.test.jsx` | evidence | The npm test suite verifies 2 converts to 10; the retained screenshot shows 10 on the calculator display. |
| `STATE-STORY:REQ-001` | `src/App.jsx`, `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | new | A user activates the keyboard's binary-conversion button with 2 displayed and sees 10. |

## Risks and rollback

The conversion could overwrite the visible result without updating the expression consistently, or the control could be unavailable from the existing Standard keypad. Detect these regressions with the focused 2-to-10 interaction test and the full npm suite, then inspect the retained screenshot. Keep the change localized to the result handler and keypad callback so it can be reverted by removing the button and callback without affecting expression evaluation or other calculator modes. Unsupported-value behavior is deliberately not specified here and must not be inferred from this plan.
