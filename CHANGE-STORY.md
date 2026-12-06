<!-- singularity-flow:change-story {"summary":"6 files and 13 functions changed, 7 tests; SFlow's run: 41 passed.","steps":["implementation@1"]} -->
# What this change does: after-fial, "calc (copy)"

> Written by SFlow from its records, with the code step's own plain-English notes where they passed its checks. SFlow writes it again when the code or its tests change.

## 1. What we had to do

Create a caluclator like the one given in the screenshot

Requirements:

- `AFTER-FIAL:REQ-001` The application shall provide a browser calculator whose visible layout and key arrangement are modeled on DOC-001, the supplied BA II Plus calculator image. *(S1)*
- `AFTER-FIAL:REQ-002` The calculator shall accept user interaction for arithmetic and the financial-calculator operations represented by the financial keys in DOC-001, and show the resulting state or result in its display. *(S1)*

Acceptance criteria:

- `AFTER-FIAL:AC-001` The project's npm test setup shall run unit tests that verify calculator interactions and calculation behavior; the browser presentation shall also be visually checked against DOC-001. This is the requested “npm tests” scope, not evidence that tests have already passed. *(S1)* [scope:SRI-672815fca85c]

## 2. How it works

Not described yet: the code step wrote no explanation SFlow could show.

## 3. Why we did it this way

- No reason is recorded: the approved plan and design list no decisions, and the code step gave none.

## 4. What we changed

**New** `.nvmrc`

- Functions not listed for this kind of file; see the file itself.

**Edited** `src/App.css` (serves `AFTER-FIAL:REQ-001`)

- Functions not listed for CSS files; see the file itself.

**Edited** `src/App.jsx` (serves `AFTER-FIAL:REQ-001`)

- **Edited** `App`: not described yet.

**Edited** `src/components/FinancialCalculator.jsx` (serves `AFTER-FIAL:REQ-001`, `AFTER-FIAL:REQ-002`)

- **New** `readDisplay`: not described yet.
- **Edited** `FinancialCalculator`: not described yet. Also adds a small helper, `emptyValues`, used only here.
- **New** `FinancialCalculator.enterDigit`: not described yet.
- **New** `FinancialCalculator.applyField`: not described yet.
- **New** `FinancialCalculator.onKey`: not described yet.

**New** `src/components/FinancialKeypad.jsx` (serves `AFTER-FIAL:REQ-001`, `AFTER-FIAL:REQ-002`)

- **New** `FinancialKeypad`: not described yet. Also adds a small helper, `actionFor`, used only here.

**New** `src/utils/financialCalculator.js` (serves `AFTER-FIAL:REQ-002`)

- **New** `asFiniteNumber`: not described yet.
- **New** `growthFor`: not described yet.
- **New** `paymentFactor`: not described yet.
- **New** `solveByNewton`: not described yet.
- **New** `equationAt`: not described yet.
- **New** `solveTVM`: not described yet.

Removed: nothing.

## 5. How it was tested

**Edited** `src/App.test.jsx` (covers `AFTER-FIAL:AC-001`)

- New test "evaluates basic arithmetic from the financial keypad", covers `AFTER-FIAL:AC-001`
- New test "marks financial-value keys distinctly from computation and digit keys"
- New test "enters TVM values and computes the future value through the keypad"

**New** `src/utils/financialCalculator.test.js` (covers `AFTER-FIAL:AC-001`)

- New test "computes future value from periods, rate, present value, and payment", covers `AFTER-FIAL:AC-001`
- New test "solves a missing period count and rate from the other TVM values"
- New test "rejects incomplete or invalid target calculations"
- New test "uses the ordinary payment factor at the exact near-zero rate boundary"

SFlow ran them on the delivered code (Implementation version 1): 41 passed.

### Bugs caught during mutation testing

Implementation version 1: 4/8 valid synthetic bugs caught, 4 uncaught.

- Caught `M-001` at `src/components/FinancialKeypad.jsx:24` — Remove early-return guard statement (caught by `enters TVM values and computes the future value through the keypad`)
- Caught `M-004` at `src/utils/financialCalculator.js:4` — Invert equality check '===' to '!==' (caught by `enters TVM values and computes the future value through the keypad`)
- Caught `M-005` at `src/utils/financialCalculator.js:9` — Flip arithmetic operator '+' to '-' (caught by `enters TVM values and computes the future value through the keypad`)
- Caught `M-008` at `src/utils/financialCalculator.js:39` — Flip arithmetic operator '*' to '+' (caught by `solves a missing period count and rate from the other TVM values`)
- Uncaught `M-002` at `src/components/FinancialKeypad.jsx:39` — Invert equality check '===' to '!=='
- Uncaught `M-003` at `src/utils/financialCalculator.js:44` — Remove AFTER-FIAL:REQ-002 implementation ('if (!TVM_FIELDS.includes(target)) return null;')
- Uncaught `M-006` at `src/utils/financialCalculator.js:12` — Flip boundary comparison '<' to '<='
- Uncaught `M-007` at `src/utils/financialCalculator.js:19` — Flip boundary comparison '<' to '<='

Visual evidence:

- [financial-calculator.png](docs/stories/after-fial/evidence/financial-calculator.png) _(captured before latest code publication — re-verify)_

## Flags to review

- Implementation version 1: @ac:AFTER-FIAL:AC-001 is not on a test: src/App.test.jsx:24 (the tag is above a describe block; place it directly above the test that verifies the criterion); src/utils/financialCalculator.test.js:5 (the tag is above a describe block; place it directly above the test that verifies the criterion). Put the tag in a comment on the line directly above the test that verifies AFTER-FIAL:AC-001.
- Implementation version 1: Planned delivery is incomplete: AFTER-FIAL:REQ-001 (source paths: src/components/Header.jsx, src/index.css). Flagged for review (Story gate mode: Flag & continue).
- Implementation version 1: Bug stress-test survivor (M-002) at src/components/FinancialKeypad.jsx:39: Invert equality check '===' to '!=='
- Implementation version 1: Bug stress-test survivor (M-003) at src/utils/financialCalculator.js:44: Remove AFTER-FIAL:REQ-002 implementation ('if (!TVM_FIELDS.includes(target)) return null;')
- Implementation version 1: Bug stress-test survivor (M-006) at src/utils/financialCalculator.js:12: Flip boundary comparison '<' to '<='
- Implementation version 1: Bug stress-test survivor (M-007) at src/utils/financialCalculator.js:19: Flip boundary comparison '<' to '<='
- Specification version 1: No independent source-grounded review report exists.
- Planning version 1: No independent source-grounded review report exists.
