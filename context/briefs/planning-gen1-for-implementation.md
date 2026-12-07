# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `bv-ashok`
- Producer: `planning` generation 1
- Consumer: `implementation`
- Source: `docs/stories/bv-ashok/planning/plan.md`
- Source SHA-256: `70c27732760c44f0a6c21eb0213090f8a78300ed1e1e4f4b56cc4778de70fcf4`

## Summary from “Agent brief”

Implement the approved calculator behavior in the existing React/Vite application by reusing the standard keypad, display, and expression evaluator. The work must preserve clear and arithmetic flows, return an error for division by zero, and keep the keypad and display usable across responsive viewports. Planned proof uses Vitest for arithmetic and UI behavior, plus visual and inspection evidence for layout. No application code is authored in this planning step.

## Test strategy

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `BV-ASHOK:AC-001` | `src/App.jsx`, `src/components/Display.jsx`, `src/utils/evaluator.js` | `src/App.test.jsx`, `src/utils/evaluator.test.js` | modified | The supported arithmetic operations show results and division by zero shows an error instead of a numeric result. |
| `BV-ASHOK:REQ-001` | `src/App.jsx`, `src/components/StandardKeypad.jsx`, `src/utils/evaluator.js` | `src/App.test.jsx`, `src/utils/evaluator.test.js` | modified | Digit and operator controls produce the result of addition, subtraction, multiplication, or division. |
| `BV-ASHOK:REQ-002` | `src/App.jsx` | `src/App.test.jsx` | modified | Activating clear resets the display and removes the pending expression. |
| `BV-ASHOK:REQ-003` | `src/App.jsx`, `src/components/Display.jsx`, `src/utils/evaluator.js` | `src/App.test.jsx`, `src/utils/evaluator.test.js` | modified | Division by zero changes the display to an error state and no numeric quotient. |
| `BV-ASHOK:REQ-004` | `docs/stories/bv-ashok/evidence/responsive-calculator.png` | verification: BV-ASHOK:AC-001 | evidence | At mobile, tablet, and desktop widths, the keypad remains accessible and the display remains readable without horizontal overflow. |
| `BV-ASHOK:REQ-005` | - | `src/App.test.jsx`, `src/utils/evaluator.test.js` | test-only | npm test execution exercises all four operations and division-by-zero behavior. |

## Risks and rollback

- **Evaluator inconsistency:** Existing expression formatting or mathjs behavior may return a non-finite or unexpected value. Detection: focused evaluator tests; rollback: preserve the current implementation and narrow the repair to evaluator normalization.
- **UI/layout regression:** Responsive changes could hide controls or overflow the page. Detection: visual review and App tests; rollback: revert only the layout and standard keypad changes.
- **Test mismatch:** Existing tests may cover unrelated features and miss criterion-specific behavior. Detection: criterion-tagged tests under `src/App.test.jsx` and `src/utils/evaluator.test.js`; rollback: add the missing tags and cases, not fabricated passes.
- **Screenshot unavailable:** The pinned request names a screenshot but no image attachment exists. Use the approved responsive requirements as the visual target and retain the new evidence once, without inventing pixel-level claims.
