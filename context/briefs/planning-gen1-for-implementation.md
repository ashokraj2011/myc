# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `achan`
- Producer: `planning` generation 1
- Consumer: `implementation`
- Source: `docs/stories/achan/planning/plan.md`
- Source SHA-256: `016499413492e4a94e1bc89765d0fe6f8391f03f49bde6e1c1bce1fd82c11df8`

## Summary from “Agent brief”

Use the existing App state and shared keypad to convert the current editable entry to base 2. Add focused Vitest coverage in `src/App.test.jsx`, run the existing `npm test` suite, and capture the required 2-to-10 browser screenshot as retained Story evidence. The main risk is disrupting normal entry or keypad behavior; keep the change to the shared keypad and its App callback, with no dependency or configuration changes.

## Test strategy

Use Vitest via `npm test` (the existing script runs `vitest run`) and UI interactions in `src/App.test.jsx`. Verify both Standard and Scientific mode availability, immediate conversion of an editable `2` without first evaluating it, and disabled state for negative and fractional entries. Capture the visual acceptance separately in the browser; it is retained evidence, not a generated test-run output.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `ACHAN:AC-001` | `docs/stories/achan/evidence/binary-conversion-2.png` | `src/App.test.jsx` | evidence | The `npm test` suite passes, and the retained screenshot shows the result 10 after converting the current entry 2. |
| `ACHAN:REQ-001` | `src/App.jsx`, `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | new | The binary control is enabled for a non-negative whole-number entry in Standard and Scientific modes. |
| `ACHAN:REQ-002` | `src/App.jsx`, `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | new | Converting the editable entry 2 immediately displays 10 without pressing equals. |
| `ACHAN:REQ-003` | `src/App.jsx`, `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | new | The control is disabled for negative and fractional entries. |

## Risks and rollback

The shared keypad appears in both Standard and Scientific modes; verify both to avoid a mode-specific omission. Guard conversion to a single non-negative whole-number entry so expressions, negative values, and fractions are not silently converted. Regression tests in `src/App.test.jsx` detect broken entry or disabled-state behavior, and the screenshot confirms the required visible result. If the handler or keypad causes a regression, remove the new control/callback and restore the existing expression/result flow; no persisted data or configuration migration is involved.
