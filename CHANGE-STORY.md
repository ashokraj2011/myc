<!-- singularity-flow:change-story {"summary":"4 files and 4 functions changed, 5 tests; SFlow's run: 39 passed.","steps":["implementation@1"]} -->
# What this change does: calc-3, "calc (copy) (copy)"

> Written by SFlow from its records, with the code step's own plain-English notes where they passed its checks. SFlow writes it again when the code or its tests change.

## 1. What we had to do

Create a caluclator like the one given in the screenshot

Requirements:

- `CALC-3:REQ-001` The calculator interface shall closely match the supplied screenshot, including the compact TI BA II Plus-style frame, display area, and visible keypad layout. *(S1)*
- `CALC-3:REQ-002` The calculator shall support basic arithmetic entry and calculation for the operations represented by the primary keypad. *(S1)*
- `CALC-3:REQ-003` The numeric display shall show no more than 10 digit positions and shall reject an additional digit once that limit is reached. *(S3)*
- `CALC-3:REQ-004` Invalid calculations shall display a clear error and return the calculator to a usable state rather than retaining a bogus numeric result. *(S2)*
- `CALC-3:REQ-005` The RESET control shall clear the display and active calculation state. *(S1)*
- `CALC-3:REQ-006` The calculator shall remain usable after an invalid operation and shall not require a page reload. *(S2)*
- `CALC-3:REQ-007` The displayed interface shall remain legible and maintain the compact keypad structure across the supported viewport sizes. *(S1)*

Acceptance criteria:

- `CALC-3:AC-001` The project's npm test command shall verify the basic calculation, error, display-limit, visual-layout, and reset acceptance behaviors. [scope:SRI-672815fca85c]
- `CALC-3:AC-002` The implementation shall preserve the supplied keypad arrangement as the visual structure of the calculator. *(S1)*

## 2. How it works

Not described yet: the code step wrote no explanation SFlow could show.

## 3. Why we did it this way

- No reason is recorded: the approved plan and design list no decisions, and the code step gave none.

## 4. What we changed

**New** `.nvmrc`

- Functions not listed for this kind of file; see the file itself.

**Edited** `src/App.jsx` (serves `CALC-3:REQ-003`, `CALC-3:REQ-004`, `CALC-3:REQ-005`)

- **Edited** `App`: not described yet.

**Edited** `src/components/StandardKeypad.jsx` (serves `CALC-3:REQ-005`)

- **Edited** `StandardKeypad`: not described yet.

**Edited** `src/utils/evaluator.js` (serves `CALC-3:REQ-003`, `CALC-3:REQ-004`)

- **New** `appendDisplayInput`: not described yet.
- **Edited** `evaluateExpression`: not described yet.

Removed: nothing.

## 5. How it was tested

**Edited** `src/App.test.jsx` (covers `CALC-3:AC-001`)

- New test "recovers from an invalid operation and accepts a later valid entry"
- New test "rejects the eleventh digit and RESET clears active state"
- New test "keeps accepting valid arithmetic across deterministic action sequences"

**Edited** `src/utils/evaluator.test.js` (covers `CALC-3:AC-001`)

- New test "rejects invalid calculations without returning numeric answers", covers `CALC-3:AC-001`
- New test "keeps each operand within the ten-digit display limit"

SFlow ran them on the delivered code (Verification version 1): 39 passed.

### Property-based tests

Implementation version 1: Property-based verification found 2 property gaps (0/2 verified): P2 (CALC-3:REQ-004: uncovered); P3 (CALC-3:REQ-006: uncovered).

- Planned property `P2` (`CALC-3:REQ-004`): untested — The returned result is an explicit error state and never a numeric answer.
- Planned property `P3` (`CALC-3:REQ-006`): untested — After an invalid operation or RESET, the calculator remains open and accepts a subsequent valid entry.

### Bugs caught during mutation testing

Implementation version 1: 5/8 valid synthetic bugs caught, 3 uncaught.

- Caught `M-001` at `src/App.jsx:81` — Remove CALC-3:REQ-003 implementation ('if (lastEvaluated) {') (caught by `recovers from an invalid operation and accepts a later valid entry`)
- Caught `M-002` at `src/App.jsx:113` — Remove CALC-3:REQ-005 implementation ('setExpression('');') (caught by `rejects the eleventh digit and RESET clears active state`)
- Caught `M-004` at `src/App.jsx:87` — Invert equality check '===' to '!==' (caught by `recovers from an invalid operation and accepts a later valid entry`)
- Caught `M-006` at `src/utils/evaluator.js:57` — Remove CALC-3:REQ-004 implementation ('if (typeof val === 'object' && val !== null && 're' in va...') (caught by `rejects invalid calculations without returning numeric answers`)
- Caught `M-008` at `src/utils/evaluator.js:57` — Invert equality check '===' to '!==' (caught by `recovers from an invalid operation and accepts a later valid entry`)
- Uncaught `M-003` at `src/App.jsx:152` — Remove CALC-3:REQ-004 implementation ('if (evalRes.error) {')
- Uncaught `M-005` at `src/utils/evaluator.js:11` — Remove CALC-3:REQ-003 implementation ('if (!/^\d$/.test(input)) return expression + input;')
- Uncaught `M-007` at `src/utils/evaluator.js:11` — Remove early-return guard statement

Visual evidence:

- [calculator-layout.png](docs/stories/calc-3/evidence/calculator-layout.png) _(captured before latest code publication — re-verify)_

## 6. Outside the plan

- `src/components/StandardKeypad.jsx`: by Copilot, through a terminal command: no reason written

## Flags to review

- Implementation version 1: @ac:CALC-3:AC-001 is not on a test: src/App.test.jsx:32 (the tag is above a describe block; place it directly above the test that verifies the criterion); src/utils/evaluator.test.js:84 (the tag is above a describe block; place it directly above the test that verifies the criterion). Put the tag in a comment on the line directly above the test that verifies CALC-3:AC-001.
- Implementation version 1: CALC-3:REQ-002 needs an explanation of how the change meets it, after its @clause tag (10 to 300 characters)
- Implementation version 1: CALC-3:REQ-004 needs an explanation of how the change meets it, after its @clause tag in src/App.jsx:151 (10 to 300 characters)
- Implementation version 1: CALC-3:REQ-005 needs an explanation of how the change meets it, after its @clause tag in src/App.jsx:112 (10 to 300 characters)
- Implementation version 1: CALC-3:REQ-006 needs an explanation of how the change meets it, after its @clause tag (10 to 300 characters)
- Implementation version 1: planned product source does not contain required clause comments: @clause:CALC-3:REQ-002 in src/App.jsx or src/utils/evaluator.js; @clause:CALC-3:REQ-003 in src/components/Display.jsx (its comment is at src/App.jsx:80, src/utils/evaluator.js:5, a file the plan does not name for it: the plan's approvers correct the row if it named the wrong file; else the change goes in the planned file); @clause:C
- Implementation version 1: Planned delivery is incomplete: CALC-3:REQ-003 (source paths: src/components/Display.jsx). Flagged for review (Story gate mode: Flag & continue).
- Implementation version 1: Bug stress-test survivor (M-003) at src/App.jsx:152: Remove CALC-3:REQ-004 implementation ('if (evalRes.error) {')
- Implementation version 1: Bug stress-test survivor (M-005) at src/utils/evaluator.js:11: Remove CALC-3:REQ-003 implementation ('if (!/^\d$/.test(input)) return expression + input;')
- Implementation version 1: Bug stress-test survivor (M-007) at src/utils/evaluator.js:11: Remove early-return guard statement
- Implementation version 1: Planned property P2 (CALC-3:REQ-004) is uncovered: The returned result is an explicit error state and never a numeric answer.
- Implementation version 1: Planned property P3 (CALC-3:REQ-006) is uncovered: After an invalid operation or RESET, the calculator remains open and accepts a subsequent valid entry.
- Specification version 1: No independent source-grounded review report exists.
- Planning version 1: No independent source-grounded review report exists.
- Implementation version 1: No independent source-grounded review report exists.
- Verification version 1: No independent source-grounded review report exists.
