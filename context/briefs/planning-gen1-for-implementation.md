# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `achan-100`
- Producer: `planning` generation 1
- Consumer: `implementation`
- Source: `docs/stories/achan-100/planning/plan.md`
- Source SHA-256: `88ecc7101bb390f3478b5a4c150f4d207532ab6cce1ee9ff83f52c142895604d`

## Summary from “Agent brief”

Add a `BIN` control to the existing standard calculator keypad, wire it to an application handler, and replace the current display with the binary form of a whole decimal value. Keep negative and fractional values out of the conversion path and preserve existing validation behavior. Add Vitest coverage in `src/App.test.jsx`, and retain a screenshot at `docs/stories/achan-100/evidence/binary-conversion-2.png` only after a genuine browser capture succeeds. Principal risks are incorrectly converting expressions, placing the control outside the standard keypad, or treating unsupported values as successful conversions.

## Test strategy

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `ACHAN-100:AC-001` | `docs/stories/achan-100/evidence/binary-conversion-2.png` | `src/App.test.jsx` | evidence | The test displays decimal 2 and observes 10 after pressing `BIN`; the retained screen capture shows 10. |
| `ACHAN-100:REQ-001` | `src/components/StandardKeypad.jsx` | verification: ACHAN-100:AC-001 | modified | The standard keypad visibly contains a `BIN` control in its existing grid. |
| `ACHAN-100:REQ-002` | `src/App.jsx` | `src/App.test.jsx` | modified | A whole decimal display becomes its binary text after `BIN` is pressed, with 2 becoming 10. |
| `ACHAN-100:REQ-003` | - | `src/App.test.jsx` | test-only | Negative and fractional values remain unconverted and follow existing calculator validation behavior. |

## Risks and rollback

- **Conversion safety:** An expression or unsupported display could be converted accidentally. Detection is a failing App test for negative, fractional, empty, or nonnumeric display states. Rollback is to remove the handler wiring and `BIN` control from `src/App.jsx` and `src/components/StandardKeypad.jsx`.
- **Keypad layout:** The control could obscure or displace existing buttons. Detection is a visual check of the standard keypad and its existing 4-column grid. Rollback is to restore the keypad grid and remove the `BIN` button.
- **Evidence capture:** A screenshot could be fabricated or stale. Detection requires a genuine browser capture showing the decimal 2-to-10 result; otherwise no evidence file is retained and the screenshot requirement remains open.
