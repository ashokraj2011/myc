<!-- singularity-flow:change-story {"summary":"3 files and 2 functions changed, 3 tests; SFlow's run: 34 passed.","steps":["implementation@1"]} -->
# What this change does: achan, "achan"

> Written by SFlow from its records, with the code step's own plain-English notes where they passed its checks. SFlow writes it again when the code or its tests change.

## 1. What we had to do

Create binary conversion button in the calculator keyboard

Requirements:

- `ACHAN:REQ-001` The calculator keyboard provides an enabled binary conversion control while the displayed value is a non-negative whole number. *(S1)*
- `ACHAN:REQ-002` When invoked for a non-negative whole number, the control replaces the displayed value with that value's base-2 representation; for example, 2 becomes 10. *(S1)*
- `ACHAN:REQ-003` The calculator keyboard disables the binary conversion control while the displayed value is negative or fractional. *(S2)*

Acceptance criteria:

- `ACHAN:AC-001` The repository's npm test suite passes, and a screenshot shows the calculator's binary value 10 for input 2. *(S1)* [scope:SRI-0e661187eaf1]

## 2. How it works

Not described yet: the code step wrote no explanation SFlow could show.

## 3. Why we did it this way

- No reason is recorded: the approved plan and design list no decisions, and the code step gave none.

## 4. What we changed

**New** `.nvmrc`

- Functions not listed for this kind of file; see the file itself.

**Edited** `src/App.jsx` (serves `ACHAN:REQ-001`, `ACHAN:REQ-002`, `ACHAN:REQ-003`)

- **Edited** `App`: not described yet.

**Edited** `src/components/StandardKeypad.jsx` (serves `ACHAN:REQ-001`, `ACHAN:REQ-003`)

- **Edited** `StandardKeypad`: not described yet.

Removed: nothing.

## 5. How it was tested

**Edited** `src/App.test.jsx` (covers `ACHAN:AC-001`)

- New test "enables conversion for whole-number entries in Standard and Scientific modes"
- New test "converts the current editable entry to binary before evaluation", covers `ACHAN:AC-001`
- New test "disables conversion for negative and fractional entries"

SFlow ran them on the delivered code (Implementation version 1): 34 passed.

Visual evidence:

- [binary-conversion-2.png](docs/stories/achan/evidence/binary-conversion-2.png) _(captured before latest code publication — re-verify)_
