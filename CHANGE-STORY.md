<!-- singularity-flow:change-story {"summary":"4 files and 5 functions changed, 6 tests; SFlow's run: 22 passed.","steps":["implementation@3"]} -->
# What this change does: cx-syoty, "calc (copy) (copy) (copy) (copy) (copy)"

> Written by SFlow from its records, with the code step's own plain-English notes where they passed its checks. SFlow writes it again when the code or its tests change.

## 1. What we had to do

Create a caluclator like the one given in the screenshot

Requirements:

- `CX-SYOTY:REQ-001` The responsive web interface must reproduce the pictured BA II Plus calculator's outer case, display housing, branding, display, and keypad arrangement. *(S1)*
- `CX-SYOTY:REQ-002` The keypad must preserve the pictured labels and grouped control positions, with no omitted or renamed controls in the implemented screenshot view. *(S1)*
- `CX-SYOTY:REQ-003` Available keypad controls must respond visibly when activated; the full proprietary financial and scientific function model is not required by this Story. *(S2)*
- `CX-SYOTY:REQ-004` The full calculator view must remain recognizable and usable across desktop and narrow responsive viewports without clipping or overlap. *(S3)*

Acceptance criteria:

- `CX-SYOTY:AC-001` The interface must pass the existing npm test suite and visual screenshot-comparison checks derived from DOC-001. *(S1)* [scope:SRI-672815fca85c]
- `CX-SYOTY:AC-002` Keypad activation must produce a visible state change for controls implemented within the screen-matching scope. *(S2)*
- `CX-SYOTY:AC-003` At supported narrow and wide viewport widths, no calculator section may be clipped or overlap another section. *(S3)*

## 2. How it works

Not described yet: the code step wrote no explanation SFlow could show.

## 3. Why we did it this way

- No reason is recorded: the approved plan and design list no decisions, and the code step gave none.

## 4. What we changed

**New** `.nvmrc`

- Functions not listed for this kind of file; see the file itself.

**Edited** `src/App.css`

- Functions not listed for CSS files; see the file itself.

**Edited** `src/App.jsx` (serves `CX-SYOTY:AC-001`, `CX-SYOTY:AC-002`, `CX-SYOTY:REQ-001`, `CX-SYOTY:REQ-002`, `CX-SYOTY:REQ-003`)

- **New** `labelFor`: not described yet.
- **New** `applyKeypadInput`: not described yet.
- **Edited** `App`: not described yet. Also adds a small helper, `keyStyle`, used only here.
- **New** `App.handleKey`: not described yet.
- **Removed** `App.handleKeyDown`: not described yet.

**Edited** `src/index.css`

- Functions not listed for CSS files; see the file itself.

Removed: `App.handleKeyDown` from `src/App.jsx`.

## 5. How it was tested

**Edited** `src/App.test.jsx` (covers `CX-SYOTY:AC-001`, `CX-SYOTY:AC-002`, `CX-SYOTY:AC-003`)

- New test "renders the branded calculator and keypad", covers `CX-SYOTY:AC-001`
- New test "shows visible keypad activation state and updates digit display", covers `CX-SYOTY:AC-002`
- New test "preserves the complete calculator structure in a narrow viewport", covers `CX-SYOTY:AC-003`
- New test "keeps each pictured label unique in the keypad property invariant"
- New test "invariant property (200 deterministic keypad states)"
- New test "preserves keypad labels and groups across generated interactions and viewport widths"
- Removed test "performs digit entry and arithmetic in Standard mode"
- Removed test "reuses large results without passing display separators to the evaluator"
- Removed test "supports memory recall (MC/MR/M+/M-) without changing calculation results"
- Removed test "clears memory with MC"
- Removed test "clears the expression with AC and supports backspace"
- Removed test "records a calculation in history and clears it"
- Removed test "switches between all calculator modes"
- Removed test "opens the keyboard shortcuts modal"
- Removed test "toggles sound on and off"
- Removed test "exposes win11-light and win11-dark as selectable themes"
- Removed test "applies win11-dark theme via the shared data-theme attribute"
- Removed test "renders both the desktop nav rail and the mobile dropdown markup"
- Removed test "keeps the mobile mode dropdown in sync with the active mode"

SFlow ran them on the delivered code (Implementation version 3): 22 passed.

### Property-based tests

Implementation version 3: Property-based verification found 1 property gap (0/1 verified): P1 (CX-SYOTY:REQ-002: passes whatever the code does).

- Property test "invariant property (200 deterministic keypad states)" (`src/App.test.jsx:39`) · deterministic-loop · 200 cases · covers `CX-SYOTY:REQ-002`
- Property test "preserves keypad labels and groups across generated interactions and viewport widths" (`src/App.test.jsx:53`) · deterministic-loop · 200 cases · covers `CX-SYOTY:REQ-002`
- Planned property `P1` (`CX-SYOTY:REQ-002`): verified via deterministic-loop (200 cases) (`src/App.test.jsx:39`) — Every pictured label remains present once, in its assigned control group, and no control name or group relationship changes across responsive renders.

Visual evidence:

- [ba2plus-desktop.png](docs/stories/cx-syoty/evidence/ba2plus-desktop.png) _(captured before latest code publication — re-verify)_
- [ba2plus-keypad-state.png](docs/stories/cx-syoty/evidence/ba2plus-keypad-state.png) _(captured before latest code publication — re-verify)_
- [ba2plus-responsive.png](docs/stories/cx-syoty/evidence/ba2plus-responsive.png) _(captured before latest code publication — re-verify)_

## 6. Outside the plan

- `src/index.css`: by Copilot: no reason written

## Flags to review

- Implementation version 3: @ac:CX-SYOTY:AC-001 is not on a test: src/App.test.jsx:6 (the tag is above a describe block; place it directly above the test that verifies the criterion). Put the tag in a comment on the line directly above the test that verifies CX-SYOTY:AC-001.
- Specification version 1: No independent source-grounded review report exists.
- Planning version 1: No independent source-grounded review report exists.
