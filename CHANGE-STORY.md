<!-- singularity-flow:change-story {"summary":"2 files and 1 function changed, 3 tests; SFlow's run: 42 passed.","steps":["implementation@1"]} -->
# What this change does: cfa-branch, "cfa"

> Written by SFlow from its records, with the code step's own plain-English notes where they passed its checks. SFlow writes it again when the code or its tests change.

## 1. What we had to do

Have all the CFA type operators in the calucator

Requirements:

- `CFA-BRANCH:REQ-001` The scientific keypad shall map each displayed button to the expression syntax expected by the evaluator, including grouped and alternate 2nd-function modes. *(S1)* [scope:SRI-026cd3acc287]
- `CFA-BRANCH:REQ-002` The standard keypad shall map digits, decimal point, arithmetic operators, percent, negate, equals, clear, backspace, and memory controls to observable expression or display behavior. *(S1, S2)*
- `CFA-BRANCH:REQ-003` Angle-based trigonometric functions shall use the selected degree/radian angle unit, and inverse trig functions shall return in the selected mode. *(S1)*
- `CFA-BRANCH:REQ-004` Invalid or incomplete expressions shall produce an error state and shall not be recorded as successful history entries. *(S3)*
- `CFA-BRANCH:REQ-005` None beyond the behavior, reliability, and testability requirements listed above.

Acceptance criteria:

- `CFA-BRANCH:AC-001` Every operator mapping represented by the scientific and standard keypad shall have a passing behavior test covering insertion or execution and the resulting display or result. *(S1, S2)*

## 2. How it works

Not described yet: the code step wrote no explanation SFlow could show.

## 3. Why we did it this way

- No reason is recorded: the approved plan and design list no decisions, and the code step gave none.

## 4. What we changed

**New** `.nvmrc`

- Functions not listed for this kind of file; see the file itself.

**Edited** `src/utils/evaluator.js` (serves `CFA-BRANCH:REQ-003`)

- **Edited** `evaluateExpression`: not described yet.

Removed: nothing.

## 5. How it was tested

**Edited** `src/App.test.jsx` (covers `CFA-BRANCH:AC-001`)

- New test "maps scientific buttons and their 2nd functions into the expression"
- New test "keeps empty equals inert and reports invalid expressions without history", covers `CFA-BRANCH:AC-001`

**Edited** `src/utils/evaluator.test.js` (covers `CFA-BRANCH:AC-001`)

- New test "returns inverse-trigonometric results in the selected angle unit", covers `CFA-BRANCH:AC-001`

SFlow ran them on the delivered code (Verification version 1): 42 passed.

## Flags to review

- Specification version 1: No independent source-grounded review report exists.
- Planning version 1: No independent source-grounded review report exists.
- Implementation version 1: No independent source-grounded review report exists.
- Verification version 1: No independent source-grounded review report exists.
