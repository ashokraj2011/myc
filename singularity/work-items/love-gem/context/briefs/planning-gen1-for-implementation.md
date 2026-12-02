# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `love-gem`
- Producer: `planning` generation 1
- Consumer: `implementation`
- Source: `singularity/work-items/love-gem/artifacts/planning/plan.md`
- Source SHA-256: `233a1ab8f78e9ac7bba29a4c237f6b0d74ddd647bcb198b6ae42d36a24681c1d`

## Summary from “Agent brief”

Implement the `BIN` binary conversion keyboard control across four product files, two existing Vitest suites, and one retained visual evidence capture without changing `package.json` or adding dependencies:
- **Conversion helper (`src/utils/evaluator.js`):** Export `convertDecimalToBinary(displayValue)` to strip thousands-grouping commas, verify that the trimmed input is a non-negative integer (`/^\d+$/`), and return `BigInt(normalized).toString(2)` (mapping `'0'` to `'0'` and `'2'` to `'10'`), or `null` for empty, fractional, negative, incomplete, or `'Error'` inputs.
- **State & keypad wiring (`src/App.jsx`, `src/components/StandardKeypad.jsx`, `src/index.css`):** Add `handleBinary` in `src/App.jsx` so pressing `BIN` inspects `expression.trim()` when `!lastEvaluated && expression.trim() !== ''` and `result` otherwise; when `convertDecimalToBinary` returns a binary string, set `result`, `expression`, and `lastEvaluated = true` so the display immediately shows the binary result. Pass `onBinary={handleBinary}` to `StandardKeypad` and `ScientificKeypad` (which forwards `props` to `StandardKeypad`). Render the `BIN` button element in `StandardKeypad.jsx`'s `.memory-strip` and update `.memory-strip` in `src/index.css` to `grid-template-columns: repeat(5, 1fr)` so `MC`, `MR`, `M+`, `M-`, and `BIN` align cleanly across all themes.
- **Proof & evidence (`src/utils/evaluator.test.js`, `src/App.test.jsx`, `singularity/work-items/love-gem/evidence/bin-conversion-2-to-10.png`):** Prove helper and UI behavior with `npm test` (`vitest run`) and `npm run build`, then run the app locally on loopback, capture a browser screenshot of decimal `2` converted to `10` via `BIN` into a temporary runner output folder first, and copy the verified PNG once to `singularity/work-items/love-gem/evidence/bin-conversion-2-to-10.png`.
- **Principal risks:** Un-evaluated digit entry in `src/App.jsx` leaves `result` at `'0'` while `expression` holds `'2'`, and `formatNumber` inserts commas for integers `>= 1,000`; `handleBinary` and `convertDecimalToBinary` explicitly handle both cases while leaving non-integer states untouched.

## Test strategy

Automated tests run via `npm test` (`vitest run`) across `src/utils/evaluator.test.js` (pure conversion logic and integer/non-integer boundaries), `src/App.test.jsx` (rendered keyboard `BIN` button, `2 -> 10` conversion, `0 -> 0` boundary, in-place replacement of current display value, and no-op when display holds fractional or `'Error'` text), and existing regression suites (`src/build.test.js`). Visual proof for `LOVE-GEM:REQ-001`, `LOVE-GEM:REQ-003`, `LOVE-GEM:AC-001`, and `LOVE-GEM:AC-002` is captured once from the live loopback UI into temporary output and copied to `singularity/work-items/love-gem/evidence/bin-conversion-2-to-10.png` so automated test runs never overwrite reviewed evidence.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `LOVE-GEM:AC-001` | `src/App.jsx`, `src/components/StandardKeypad.jsx`, `src/utils/evaluator.js`, `src/index.css` | `src/App.test.jsx`, `src/utils/evaluator.test.js` | modified | With decimal `2` shown in the calculator display, clicking `BIN` changes the displayed value to `10`. |
| `LOVE-GEM:AC-002` | `singularity/work-items/love-gem/evidence/bin-conversion-2-to-10.png` | `src/App.test.jsx`, `src/utils/evaluator.test.js` | evidence | Passing `npm test` results and the retained screenshot at `singularity/work-items/love-gem/evidence/bin-conversion-2-to-10.png` show binary `10` for decimal `2`. |
| `LOVE-GEM:AC-003` | `src/App.jsx`, `src/utils/evaluator.js` | `src/App.test.jsx`, `src/utils/evaluator.test.js` | modified | With `0` shown in the calculator display, clicking `BIN` keeps the displayed value at `0`. |
| `LOVE-GEM:AC-004` | `src/App.jsx`, `src/utils/evaluator.js` | `src/App.test.jsx`, `src/utils/evaluator.test.js` | modified | Activating `BIN` replaces the currently displayed integer in the calculator display with its binary result. |
| `LOVE-GEM:REQ-001` | `src/App.jsx`, `src/components/StandardKeypad.jsx`, `src/utils/evaluator.js`, `src/index.css` | `src/App.test.jsx`, `src/utils/evaluator.test.js` | modified | Calculator keyboard displays a `BIN` button that converts the current integer display value to binary. |
| `LOVE-GEM:REQ-002` | `src/App.jsx`, `src/utils/evaluator.js` | `src/App.test.jsx`, `src/utils/evaluator.test.js` | modified | Activating `BIN` when the current integer is `0` leaves the displayed value as `0`. |
| `LOVE-GEM:REQ-003` | `singularity/work-items/love-gem/evidence/bin-conversion-2-to-10.png` | `src/App.test.jsx`, `src/utils/evaluator.test.js` | evidence | `npm test` suites and the retained screenshot verify and display binary value `10` for decimal `2`. |
| `LOVE-GEM:REQ-004` | `src/App.jsx`, `src/utils/evaluator.js` | `src/App.test.jsx`, `src/utils/evaluator.test.js` | modified | `BIN` converts the currently displayed integer immediately rather than awaiting a later or separately entered operand. |

## Risks and rollback

- **Un-evaluated vs. evaluated display value mismatch:** In `src/App.jsx`, clicking `2` updates `expression` (`'2'`) before `result` (`'0'`) unless `=` is pressed. *Detection:* UI tests in `src/App.test.jsx` exercise both `2 -> BIN` (without `=`) and `2 -> = -> BIN`. *Mitigation:* `handleBinary` checks `!lastEvaluated && expression.trim() !== ''` before falling back to `result`, then updates both `result` and `expression` and sets `lastEvaluated = true`.
- **Formatted integer commas or non-integer display text:** Evaluated numbers `>= 1,000` include commas from `formatNumber`, and error/decimal states (`'Error'`, `'2.5'`, `'2 + '`) are non-integers. *Detection:* Unit tests in `src/utils/evaluator.test.js` and UI tests in `src/App.test.jsx`. *Mitigation:* `convertDecimalToBinary` strips commas before checking `/^\d+$/` and returns `null` for non-integers so `handleBinary` leaves the display unchanged.
- **Responsive keypad layout regression across themes:** Adding a 5th button to `.memory-strip` could wrap or clip on narrow viewports if grid columns stayed at 4. *Detection:* `src/App.test.jsx` theme coverage tests and visual screenshot inspection. *Mitigation:* Update `.memory-strip` to `repeat(5, 1fr)` while keeping `.memory-strip .calc-btn` compact (`font-size: 0.7rem`) and leaving `.keypad-grid` untouched.
- **Rollback:** All changes are confined to client-side UI/utility files (`src/utils/evaluator.js`, `src/App.jsx`, `src/components/StandardKeypad.jsx`, `src/index.css`), their Vitest suites, and the Story evidence PNG, with no schema, API, or dependency changes; reverting those commits cleanly restores prior calculator behavior.
