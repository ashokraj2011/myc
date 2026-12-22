<!-- singularity-flow:change-story {"summary":"4 files and 5 functions changed, 8 tests; SFlow's run: 42 passed.","steps":["implementation@1"]} -->
# What this change does: base-6, "base 5 (copy)"

> Written by SFlow from its records, with the code step's own plain-English notes where they passed its checks. SFlow writes it again when the code or its tests change.

Approval evidence: Build & review v1, published 2026-12-22 09:17 UTC.

## 1. What we had to do

need a button for base 5 operator

Requirements:

- `BASE-6:REQ-001` The calculator presents a button that selects number base 5 when activated. *(S1)* [scope:SRI-302075ced360]

Acceptance criteria:

- `BASE-6:AC-001` Unit tests verify that activating the base-5 button selects base 5 and applies the calculator's existing number input and display behavior in that base. *(S1)*

## 2. How it works

Not described yet: the code step wrote no explanation SFlow could show.

## 3. Why we did it this way

- No reason is recorded: the approved plan and design list no decisions, and the code step gave none.

## 4. What we changed

**New** `.nvmrc`

- Functions not listed for this kind of file; see the file itself.

**Edited** `src/App.jsx` (serves `BASE-6:REQ-001`)

- **Edited** `App`: not described yet.
- **Edited** `App.handleKeyDown`: not described yet.

**Edited** `src/components/StandardKeypad.jsx` (serves `BASE-6:REQ-001`)

- **Edited** `StandardKeypad`: not described yet.

**Edited** `src/utils/evaluator.js` (serves `BASE-6:AC-001`)

- **New** `formatBase5Number`: not described yet.
- **Edited** `evaluateExpression`: not described yet. Also adds a small helper, `parseRadixNumber`, used only here.

Removed: nothing.

## 5. How it was tested

**Edited** `src/App.test.jsx` (covers `BASE-6:AC-001`)

- New test "offers a Base 5 button and disables keypad digits 5 through 9 after selection"
- New test "uses decimal in Scientific mode and retains Base 5 for Standard mode", covers `BASE-6:AC-001`
- New test "stores and recalls the numeric value of a Base 5 result", covers `BASE-6:AC-001`

**Edited** `src/utils/evaluator.test.js` (covers `BASE-6:AC-001`)

- New test "interprets base-5 tokens and formats arithmetic results in base 5", covers `BASE-6:AC-001`
- New test "rounds repeating fractions to 10 digits and trims trailing zeros", covers `BASE-6:AC-001`
- New test "rejects digits that are not valid in base 5", covers `BASE-6:AC-001`
- New test "keeps the empty-expression early return in base 5", covers `BASE-6:AC-001`
- New test "reference-oracle property across 200 seeded base-5 inputs", covers `BASE-6:AC-001`

SFlow ran them on the delivered code (Build & review version 1): 42 passed.

### Property-based tests

Build & review version 1: 0/1 planned properties verified. Not proven: P1 (no test SFlow counts as a property test covers it ('uses decimal in Scientific mode and retains Base 5 for Standard mode' checks fixed examples); SFlow counts fast-check tests and seeded loops passing 20 or more inputs to the function).

- Property test "evaluateExpression (base-5 mode) › reference-oracle property across 200 seeded base-5 inputs" (`src/utils/evaluator.test.js:118`) · deterministic-loop · 200 cases · covers `BASE-6:AC-001`
- Planned property `P1` (`BASE-6:AC-001`): not proven: no test SFlow counts as a property test covers it ('uses decimal in Scientific mode and retains Base 5 for Standard mode' checks fixed examples); SFlow counts fast-check tests and seeded loops passing 20 or more inputs to the function (`src/App.test.jsx:167`) — Evaluating radix-5 tokens yields the same numeric value as the equivalent decimal expression; formatted finite results contain at most 10 fractional radix-5 digits and no trailing fractional zeros.

### Bugs caught during mutation testing

Build & review version 1: 8/8 valid synthetic bugs caught. Ran in part: The stress test finished 8 of 12 planted bugs (8 caught; 4 had no coverage known, its independent check gave no result), so it is not passed. Way on: run it again (the planted bugs that finished are kept for the same code), or the approver weighs it on the code approval.

- Caught `M-003` at `src/components/StandardKeypad.jsx:25` — Flip logical operator '&&' to '||' (caught by `Base 5 selection in Standard mode offers a Base 5 button and disables keypad digits 5 through 9 after selection`)
- Caught `M-004` at `src/utils/evaluator.js:5` — Flip logical operator '||' to '&&' (caught by `Base 5 selection in Standard mode offers a Base 5 button and disables keypad digits 5 through 9 after selection`)
- Caught `M-006` at `src/utils/evaluator.js:42` — Invert equality check '===' to '!==' (caught by `App functional regression (all modes/features unchanged) performs digit entry and arithmetic in Standard mode`)
- Caught `M-007` at `src/App.jsx:82` — Invert equality check '===' to '!==' (caught by `App functional regression (all modes/features unchanged) performs digit entry and arithmetic in Standard mode`)
- Caught `M-009` at `src/components/StandardKeypad.jsx:29` — Disable UI event handler 'onClick' (caught by `Base 5 selection in Standard mode offers a Base 5 button and disables keypad digits 5 through 9 after selection`)
- Caught `M-010` at `src/utils/evaluator.js:8` — Flip boundary comparison '<' to '<=' (caught by `Base 5 selection in Standard mode offers a Base 5 button and disables keypad digits 5 through 9 after selection`)
- Caught `M-011` at `src/utils/evaluator.js:19` — Flip arithmetic operator '**' to '*' (caught by `evaluateExpression (base-5 mode) rounds repeating fractions to 10 digits and trims trailing zeros`)
- Caught `M-012` at `src/utils/evaluator.js:42` — Negate guard condition 'if (base === 5)' (caught by `App functional regression (all modes/features unchanged) performs digit entry and arithmetic in Standard mode`)

### Independent check from the approved Specification

Build & review version 1: The independent check from the approved Specification did not run: The independent check did not run: the approved Specification has no rule SFlow can compute (its approval records it).

## 6. Outside the plan

- `src/utils/evaluator.js`: by Copilot: no reason written

## Flags to review

- Build & review version 1: Property P1 for BASE-6:AC-001 is example-only: Evaluating radix-5 tokens yields the same numeric value as the equivalent decimal expression; formatted finite results contain at most 10 fractional radix-5 digits and no trailing fractional zeros..
- Build & review version 1: The independent check from the approved Specification did not run: The independent check did not run: the approved Specification has no rule SFlow can compute (its approval records it).
- Build & review version 1: Planned property P1 (BASE-6:AC-001) is example-only: Evaluating radix-5 tokens yields the same numeric value as the equivalent decimal expression; formatted finite results contain at most 10 fractional radix-5 digits and no trailing fractional zeros.
- Specification version 1: No independent source-grounded review report exists.
- Planning version 1: No independent source-grounded review report exists.
