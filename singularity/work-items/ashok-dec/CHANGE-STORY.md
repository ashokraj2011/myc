<!-- singularity-flow:change-story {"summary":"3 files and 2 functions changed, 1 test; SFlow's run: 32 passed.","steps":["implementation@1"]} -->
# What this change does: ashok-dec, "ashok-dec"

> Written by SFlow from its records, with the code step's own plain-English notes where they passed its checks. SFlow writes it again when the code or its tests change.

## 1. What we had to do

Create binary conversion button

Requirements:

- `ASHOK-DEC:REQ-001` The calculator shall expose a binary conversion button and convert the decimal integer currently displayed when the button is activated. *(S1)*
- `ASHOK-DEC:REQ-002` Converting a valid decimal integer shall replace the calculator's current result with the integer's binary representation. *(S1)*
- `ASHOK-DEC:REQ-003` The binary conversion button shall be disabled whenever the displayed value is unavailable, invalid, or not an integer. *(S2)*
- `ASHOK-DEC:REQ-004` The pinned acceptance evidence requires npm test coverage and screenshot evidence showing decimal 2 converted to binary `10`. *(S1)* [scope:SRI-0e661187eaf1]

Acceptance criteria:

- `ASHOK-DEC:AC-001` When decimal 2 is the currently displayed value and the enabled binary conversion button is activated, the calculator shall replace it with `10`, with npm test coverage and screenshot evidence for this result. *(S1)* [scope:SRI-0e661187eaf1]
- `ASHOK-DEC:AC-002` When another valid decimal integer is displayed, activating the enabled binary conversion button shall replace it with the correct binary representation. *(S1)*
- `ASHOK-DEC:AC-003` When the displayed value is invalid or non-integer, the binary conversion button shall remain disabled and shall not replace the displayed value. *(S2)*

## 2. How it works

Not described yet: the code step wrote no explanation SFlow could show.

## 3. Why we did it this way

- No reason is recorded: the approved plan and design list no decisions, and the code step gave none.

## 4. What we changed

**New** `.nvmrc`

- Functions not listed for this kind of file; see the file itself.

**Edited** `src/App.jsx`

- **Edited** `App`: not described yet.

**Edited** `src/components/Display.jsx`

- **Edited** `Display`: not described yet.

Removed: nothing.

## 5. How it was tested

**Edited** `src/App.test.jsx` (covers `ASHOK-DEC:AC-001`, `ASHOK-DEC:AC-002`, `ASHOK-DEC:AC-003`)

- New test "converts valid decimal results to binary and disables invalid conversion", covers `ASHOK-DEC:AC-001`, `ASHOK-DEC:AC-002`, `ASHOK-DEC:AC-003`

SFlow ran them on the delivered code (Implementation version 1): 32 passed.

## Flags to review

- Implementation version 1: ASHOK-DEC:AC-002 needs an explanation of how the change meets it, after its @clause tag (10 to 300 characters)
- Implementation version 1: ASHOK-DEC:AC-003 needs an explanation of how the change meets it, after its @clause tag (10 to 300 characters)
- Implementation version 1: ASHOK-DEC:REQ-001 needs an explanation of how the change meets it, after its @clause tag (10 to 300 characters)
- Implementation version 1: ASHOK-DEC:REQ-002 needs an explanation of how the change meets it, after its @clause tag (10 to 300 characters)
- Implementation version 1: ASHOK-DEC:REQ-003 needs an explanation of how the change meets it, after its @clause tag (10 to 300 characters)
- Implementation version 1: planned product source does not contain required clause comments: @clause:ASHOK-DEC:AC-002 in src/App.jsx or src/components/Display.jsx; @clause:ASHOK-DEC:AC-003 in src/App.jsx or src/components/Display.jsx; @clause:ASHOK-DEC:REQ-001 in src/App.jsx or src/components/Display.jsx; @clause:ASHOK-DEC:REQ-002 in src/App.jsx; @clause:ASHOK-DEC:REQ-003 in src/App.jsx or src/components/Display.jsx
- Implementation version 1: Planned delivery is incomplete: ASHOK-DEC:AC-001 (source paths: singularity/work-items/ashok-dec/evidence/binary-2-10.png; test paths/bindings: src/App.test.jsx); ASHOK-DEC:REQ-004 (source paths: singularity/work-items/ashok-dec/evidence/binary-2-10.png; test paths/bindings: src/App.test.jsx). Flagged for review (Story gate mode: Flag & continue).
