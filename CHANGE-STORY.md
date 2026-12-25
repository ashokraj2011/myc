<!-- singularity-flow:change-story {"summary":"4 files and 3 functions changed, 3 tests; SFlow's run: 37 passed. Flagged: 1 failure approved hands-free.","steps":["implementation@1"]} -->
# What this change does: bast5, "base5"

> Written by SFlow from its records, with the code step's own plain-English notes where they passed its checks. SFlow writes it again when the code or its tests change.

Approval evidence: Build & review v1, published 2026-12-25 12:29 UTC.

## Flagged: approved hands-free with a failure

- Build & review version 1: Independent check failed for BAST5:REQ-001, BAST5:REQ-002, BAST5:AC-001 after 1 repair; approved hands-free with this flagged: Result breaks the approved rule.

## 1. What we had to do

Add button for base5 calcuation

Requirements:

- `BAST5:REQ-001` The existing calculator interface provides a base5 calculation button that the user can activate. *(S1)*
- `BAST5:REQ-002` Activating the button converts the current input to base 5 and displays the complete result through the existing output behavior. *(S1)* For any: current input accepted by the existing calculator Rule: activating the base5 button displays the complete base5 representation of that input

Acceptance criteria:

- `BAST5:AC-001` Unit tests verify the base5 conversion and the button-triggered calculation outcome for representative inputs. *(S2)* [scope:SRI-302075ced360]

## 2. How it works

Not described yet: the code step wrote no explanation SFlow could show.

## 3. Why we did it this way

- No reason is recorded: the approved plan and design list no decisions, and the code step gave none.

## 4. What we changed

**New** `.nvmrc`

- Functions not listed for this kind of file; see the file itself.

**Edited** `src/App.jsx` (serves `BAST5:REQ-002`)

- **Edited** `App`: not described yet.

**Edited** `src/components/StandardKeypad.jsx` (serves `BAST5:REQ-001`)

- **Edited** `StandardKeypad`: not described yet.

**Edited** `src/utils/evaluator.js` (serves `BAST5:REQ-002`)

- **New** `convertToBase5`: not described yet.

Removed: nothing.

## 5. How it was tested

**Edited** `src/App.test.jsx` (covers `BAST5:AC-001`)

- New test "converts the current input and displays the complete result", covers `BAST5:AC-001`

**Edited** `src/utils/evaluator.test.js` (covers `BAST5:AC-001`, `BAST5:REQ-002`)

- New test "returns complete base-5 representations for representative integers", covers `BAST5:AC-001`, `BAST5:REQ-002`
- New test "preserves the conversion invariant across finite integer inputs", covers `BAST5:REQ-002`

SFlow ran them on the delivered code (Build & review version 1): 37 passed.

### Property-based tests

Build & review version 1: 0/1 planned properties verified. Not proven: P1 (no test SFlow counts as a property test covers it ('returns complete base-5 representations for representative integers' checks fixed examples); SFlow counts fast-check tests and seeded loops passing 20 or more inputs to the function).

- Property test "convertToBase5 › preserves the conversion invariant across finite integer inputs" (`src/utils/evaluator.test.js:107`) · deterministic-loop · 201 cases · covers `BAST5:REQ-002`
- Planned property `P1` (`BAST5:REQ-002`): not proven: no test SFlow counts as a property test covers it ('returns complete base-5 representations for representative integers' checks fixed examples); SFlow counts fast-check tests and seeded loops passing 20 or more inputs to the function (`src/utils/evaluator.test.js:99`) — The returned representation equals the input value's base-5 representation and preserves the complete digit sequence.

### Bugs caught during mutation testing

Build & review version 1: 4/4 valid synthetic bugs caught. Ran in part: The stress test finished 4 of 8 planted bugs (4 caught; 4 had no coverage known), so it is not passed. Way on: run it again (the planted bugs that finished are kept for the same code), or the approver weighs it on the code approval.

- Caught `M-001` at `src/App.jsx:156` — Invert equality check '===' to '!==' (caught by `Base 5 calculation converts the current input and displays the complete result`)
- Caught `M-002` at `src/components/StandardKeypad.jsx:53` — Disable UI event handler 'onClick' (caught by `Base 5 calculation converts the current input and displays the complete result`)
- Caught `M-005` at `src/utils/evaluator.js:80` — Change numeric argument '5' to '6' in 'numericValue.toString(...)' (caught by `Base 5 calculation converts the current input and displays the complete result`)
- Caught `M-006` at `src/App.jsx:160` — Remove statement 'setResult(base5Result);' (caught by `Base 5 calculation converts the current input and displays the complete result`)

### Independent check from the approved Specification

Build & review version 1: The independent check from the approved Specification failed for BAST5:REQ-001, BAST5:REQ-002, BAST5:AC-001.

- `BAST5:REQ-001`: Result breaks the approved rule. A case derived from the approved rule failed; its values stay with the verifier.
- `BAST5:REQ-002`: Result breaks the approved rule. A case derived from the approved rule failed; its values stay with the verifier.
- `BAST5:AC-001`: Result breaks the approved rule. A case derived from the approved rule failed; its values stay with the verifier.

## Flags to review

- Build & review version 1: @ac:BAST5:AC-001 at src/App.test.jsx:141 sits on no test, and BAST5:AC-001 is already on one: delete this copy.
- Build & review version 1: @ac:BAST5:AC-001 at src/App.test.jsx:141 is on a describe() block, not on the test that verifies it. Move it onto that test.
- Build & review version 1: Property P1 for BAST5:REQ-002 is example-only: The returned representation equals the input value's base-5 representation and preserves the complete digit sequence..
- Build & review version 1: The independent check from the approved Specification failed for BAST5:REQ-001, BAST5:REQ-002, BAST5:AC-001.
- Build & review version 1: Planned property P1 (BAST5:REQ-002) is example-only: The returned representation equals the input value's base-5 representation and preserves the complete digit sequence.
- Specification version 1: No independent source-grounded review report exists.
- Planning version 1: No independent source-grounded review report exists.
