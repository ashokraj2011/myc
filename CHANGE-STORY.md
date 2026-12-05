<!-- singularity-flow:change-story {"summary":"4 files and 2 functions changed, 3 tests; SFlow's run: 34 passed.","steps":["implementation@1"]} -->
# What this change does: amma-storu, "achan (copy) (copy)"

> Written by SFlow from its records, with the code step's own plain-English notes where they passed its checks. SFlow writes it again when the code or its tests change.

## 1. What we had to do

Create binary conversion button in the calculator keyboard

Requirements:

- `AMMA-STORU:REQ-001` The calculator keyboard provides a binary-conversion button that converts the currently displayed integer, including a negative integer, to binary when activated. *(S1)*
- `AMMA-STORU:REQ-002` For a displayed value of 2, activating the binary-conversion button displays 10 in binary. *(S1)*

Acceptance criteria:

- `AMMA-STORU:AC-001` npm tests verify the conversion behavior, and a screenshot shows the displayed binary value 10 for 2. *(S1)* [scope:SRI-0e661187eaf1]

## 2. How it works

Not described yet: the code step wrote no explanation SFlow could show.

## 3. Why we did it this way

- No reason is recorded: the approved plan and design list no decisions, and the code step gave none.

## 4. What we changed

**New** `.nvmrc`

- Functions not listed for this kind of file; see the file itself.

**Edited** `src/App.jsx` (serves `AMMA-STORU:REQ-001`, `AMMA-STORU:REQ-002`)

- **Edited** `App`: not described yet.

**Edited** `src/components/StandardKeypad.jsx` (serves `AMMA-STORU:REQ-001`)

- **Edited** `StandardKeypad`: not described yet.

**Edited** `src/index.css` (serves `AMMA-STORU:REQ-001`)

- Functions not listed for CSS files; see the file itself.

Removed: nothing.

## 5. How it was tested

**Edited** `src/App.test.jsx` (covers `AMMA-STORU:AC-001`)

- New test "converts a displayed 2 to binary and continues from the converted value", covers `AMMA-STORU:AC-001`
- New test "converts a displayed negative integer to binary"
- New test "provides the binary-conversion button in Scientific mode"

SFlow ran them on the delivered code (Verification version 1): 34 passed.

Visual evidence:

- [binary-value-2.png](docs/stories/amma-storu/evidence/binary-value-2.png) _(captured before latest code publication — re-verify)_

## 6. Outside the plan

- `src/index.css`: by you

## Flags to review

- Specification version 1: No independent source-grounded review report exists.
- Planning version 1: No independent source-grounded review report exists.
- Implementation version 1: No independent source-grounded review report exists.
- Verification version 1: No independent source-grounded review report exists.
