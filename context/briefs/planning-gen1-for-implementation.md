# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `amma-storu`
- Producer: `planning` generation 1
- Consumer: `implementation`
- Source: `docs/stories/amma-storu/planning/plan.md`
- Source SHA-256: `68de97f8df0578f5d505d8d4d8513e752d85d5fe7d59453c0a942641c2777e53`

## Summary from “Agent brief”

Use the existing React calculator flow: add a binary-conversion control to the shared keypad and wire it through `src/App.jsx` to convert the currently displayed integer, including negative integers. Keep existing keypad styling and calculator modes intact. Verify behavior with Vitest via `npm test`, and provide the requested screenshot of 2 displayed as 10 at `docs/stories/amma-storu/evidence/binary-value-2.png`. Main risks are keeping the result display and expression state consistent and avoiding regressions to the shared standard/scientific keypad.

## Test strategy

Run the repository's `npm test` (Vitest) for behavior. Keep the screenshot as a separately captured visual artifact, not a test output. The visual proof requires a reviewer to confirm the screenshot depicts the calculator displaying 10 after converting 2.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `AMMA-STORU:AC-001` | `docs/stories/amma-storu/evidence/binary-value-2.png` | `src/App.test.jsx` | evidence | Tests verify conversion; retained screenshot shows 2 converted to 10. |
| `AMMA-STORU:REQ-001` | `src/App.jsx` `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | new | The keypad control converts a displayed integer, including a negative integer, to binary. |
| `AMMA-STORU:REQ-002` | `src/App.jsx` `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | new | Activating the control for displayed 2 results in displayed 10. |

## Risks and rollback

The shared keypad is rendered in both standard and scientific modes, so wiring the button or callback incorrectly could affect either mode; cover both modes in rendered-app checks. Updating the displayed result without keeping the calculator's expression/result state coherent could cause subsequent calculations to behave unexpectedly; include a follow-up calculation check after conversion. If conversion behavior or layout causes a regression, revert the handler and keypad addition in the implementation change; no data migration or persistent state is involved.
