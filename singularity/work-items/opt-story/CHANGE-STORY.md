<!-- singularity-flow:change-story {"summary":"6 files and 3 functions changed, 7 tests; SFlow's run: 41 passed.","steps":["implementation@2"]} -->
# What this change does: opt-story, "gemin (copy)"

> Written by SFlow from its records, with the code step's own plain-English notes where they passed its checks. SFlow writes it again when the code or its tests change.

## 1. What we had to do

Create binary conversion button

Requirements:

- `OPT-STORY:REQ-001` A binary conversion button converts the currently displayed non-negative whole number to base two and shows the result in the same calculator display. *(S1, S2)*
- `OPT-STORY:REQ-002` Invoking the conversion button on invalid or unsupported input shows an error. *(S3)*

Acceptance criteria:

- `OPT-STORY:AC-001` A Playwright test exercises the button with displayed input 2 and verifies that the display shows 10. [scope:SRI-4a85034273d9] *(S1)*
- `OPT-STORY:AC-002` With displayed input 0, activating the button shows 0 in the display. *(S2)*
- `OPT-STORY:AC-003` Activating the button with a negative, fractional or invalid displayed value shows an error. *(S3)*
- `OPT-STORY:AC-004` With displayed input 5, activating the button shows 101 in the display. *(S1)*

## 2. How it works

Not described yet: the code step wrote no explanation SFlow could show.

## 3. Why we did it this way

- No reason is recorded: the approved plan and design list no decisions, and the code step gave none.

## 4. What we changed

**New** `.nvmrc`

- Functions not listed for this kind of file; see the file itself.

**Edited** `package-lock.json`

- Functions not listed for JSON files; see the file itself.

**Edited** `package.json`

- Functions not listed for JSON files; see the file itself.

**New** `playwright.config.js`

- No function was added, changed or removed; other lines changed.

**Edited** `src/App.jsx` (serves `OPT-STORY:AC-001`, `OPT-STORY:AC-002`, `OPT-STORY:AC-003`, `OPT-STORY:AC-004`, `OPT-STORY:REQ-001`, `OPT-STORY:REQ-002`)

- **New** `toBinary`: not described yet.
- **Edited** `App`: not described yet.

**Edited** `src/components/StandardKeypad.jsx` (serves `OPT-STORY:REQ-001`)

- **Edited** `StandardKeypad`: not described yet.

Removed: nothing.

## 5. How it was tested

**New** `e2e/binary.pw.js` (covers `OPT-STORY:AC-001`)

- SFlow found no test case it can name in this file.

**Edited** `src/App.test.jsx` (covers `OPT-STORY:AC-001`, `OPT-STORY:AC-002`, `OPT-STORY:AC-003`, `OPT-STORY:AC-004`)

- New test "converts zero", covers `OPT-STORY:AC-002`
- New test "converts five and accepts a new calculation afterward", covers `OPT-STORY:AC-004`
- New test "rejects %s input", covers `OPT-STORY:AC-003`
- New test "converts evaluated formatted results and large entries exactly"
- New test "converts a recalled result and returns to entry conversion after editing it"
- New test "bounds exponent expansion without losing valid zeros or manageable numbers"
- New test "provides conversion in scientific mode", covers `OPT-STORY:AC-001`

SFlow ran them on the delivered code (Implementation version 2): 41 passed.
