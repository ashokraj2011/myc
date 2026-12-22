# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `base-5`
- Producer: `planning` generation 1
- Consumer: `implementation`
- Source: `.sflow-state/artifacts/planning/plan.md`
- Source SHA-256: `57e7f9e9508287230a9dad7db18ef52b8cc5b9b1029561bbc171da75c2297edb`

## Summary from “Agent brief”

Add a base-5 formatter for the displayed decimal result, expose it through the shared Standard keypad in Standard and Scientific modes, and show its output in the result display without replacing the calculator's underlying decimal result. Clear that display override on the next calculator action. Verify the formatter with focused tests and the mode/button/display flow with app tests; later execution must retain criterion-specific results and record the actual runtime and build outcome. Primary risks are numeric formatting, especially repeating fractional expansions, and accidentally using converted display text in later calculations.

## Test strategy

The focused formatter test verifies expected base-5 strings for zero, positive and negative values, plus supported fractions rounded to no more than ten fractional digits. App tests exercise the button and output in both modes and verify the next calculator action restores ordinary decimal display. Keep test results bound to their exact criterion in the retained execution packet; suite totals alone are insufficient. During governed verification record the actual Node/npm versions and build result, not an assumed environment.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `BASE-5:AC-001` | - | `src/utils/baseConversion.test.js` | test-only | Tests zero, positive and negative values and supported fractional values with at most ten base-5 fraction digits rounded. |
| `BASE-5:REQ-001` | `src/App.jsx`, `src/components/StandardKeypad.jsx`, `src/components/Display.jsx` | `src/App.test.jsx` | new | Base 5 button converts the displayed result in Standard and Scientific modes; the converted display lasts until the next calculator action. |
| `BASE-5:REQ-002` | `src/utils/baseConversion.js` | `src/utils/baseConversion.test.js`, `src/App.test.jsx` | new | The helper converts the displayed decimal result to base 5; decimal calculation state remains unchanged. |

## Risks and rollback

Risks: decimal parsing must accept the calculator's grouped and exponential result formats; the formatter tests and app interaction tests detect regressions. Ten-digit rounding may not represent a repeating fraction exactly, as explicitly selected during planning clarification. The display override must not replace decimal calculation state or remain after another calculator action; app tests cover both. Roll back by removing the new helper and its button/display wiring, restoring the existing `Display` result prop behavior; no migration or persisted data requires rollback.
