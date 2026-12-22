# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `base-6`
- Producer: `planning` generation 1
- Consumer: `implementation`
- Source: `.sflow-state/artifacts/planning/plan.md`
- Source SHA-256: `808857f4abb2b2bf788b9f9f5c8baa2ce3f9b44e221924a1d6325688798c38c1`

## Summary from “Agent brief”

Add a Base 5 selection button available only in Standard mode. On selection, accept conventional base-5 input digits (0–4), interpret entered numerals in radix 5, and display calculated results in radix 5 with at most 10 fractional digits and trailing zeros removed. Base 5 remains selected when returning to Standard mode, while Scientific mode continues to use decimal. The calculator starts in decimal; the button selects Base 5 only and does not toggle back. Keep the change within the Standard calculator UI and expression evaluation/formatting; verify both interaction and radix behavior with clause-tagged Vitest tests. Preserve decimal behavior in all existing paths and record the actual runtime and build outcome during governed execution.

## Test strategy

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `BASE-6:REQ-001` | `src/App.jsx`, `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | new | Base 5 selection is available in Standard mode only; it selects and retains Base 5, and digits 5–9 cannot be entered in that mode. |
| `BASE-6:AC-001` | - | `src/App.test.jsx`, `src/utils/evaluator.test.js` | test-only | Clause-tagged unit tests establish base-5 input interpretation and result display, the 10-fractional-digit limit and zero trimming, plus unchanged decimal evaluation in Scientific mode. |

Test runner: `npm test -- --run` (Vitest). Build check: `npm run build`. During governed execution, record the actual runtime and build result; expected build outcome is success. Each criterion must be tied to its own test results in the retained execution packet; suite totals alone do not establish clause coverage.

## Risks and rollback

- Changing expression token conversion or output formatting could affect decimal and Scientific calculations. Keep radix handling opt-in, retain the current default decimal evaluator path, and test decimal regressions and mode switching. If regressions appear, revert the radix-specific evaluator and UI changes without changing shared mathjs behavior.
- The 10-digit fractional display cap necessarily rounds or truncates repeating base-5 expansions. Apply the clarified precision consistently and test terminating and repeating values.
- Keyboard input can bypass disabled keypad buttons. Apply the same digit guard to the Standard-mode keyboard handler and verify it with interaction tests.
