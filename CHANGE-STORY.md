<!-- singularity-flow:change-story {"summary":"4 files and 5 functions changed, 5 tests; SFlow's run: 21 passed.","steps":["implementation@2"]} -->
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

SFlow ran them on the delivered code (Implementation version 2): 21 passed.

### Property-based tests

Implementation version 2: Property-based verification found 1 property gap (0/1 verified): P1 (CX-SYOTY:REQ-002: passes whatever the code does).

- Property test "invariant property (200 deterministic keypad states)" (`src/App.test.jsx:39`) · deterministic-loop · 200 cases · covers `CX-SYOTY:REQ-002`
- Planned property `P1` (`CX-SYOTY:REQ-002`): verified via deterministic-loop (200 cases) (`src/App.test.jsx:39`) — Every pictured label remains present once, in its assigned control group, and no control name or group relationship changes across responsive renders.

### Bugs caught during mutation testing

Implementation version 2: 3/8 valid synthetic bugs caught, 5 uncaught.

- Caught `M-001` at `src/App.jsx:18` — Empty string literal argument '|' in '[
  'QUIT SET DEL INS',
  'CPT ENTER UP DOWN ON/OFF',
  '2ND CF NPV IRR RIGHT',
  'xP/Y P/Y AMORT BGN CLR TVM',
  'N I/Y PV PMT FV',
  'K % SQRT x2 1/x',
  'HYP SIN COS TAN DIV',
  'INV ( ) Yx TIMES',
  'ex DATA STAT BOND nPr',
  'LN 7 8 9 MINUS',
  'ROUND 4 5 6 nCr',
  'STO 1 2 3 PLUS',
  'RCL 0 DOT +- EQUALS',
].join(...)' (caught by `preserves the complete calculator structure in a narrow viewport`)
- Caught `M-003` at `src/App.jsx:36` — Flip logical operator '||' to '&&' (caught by `shows visible keypad activation state and updates digit display`)
- Caught `M-006` at `src/App.jsx:52` — Remove statement 'setActive(code);' (caught by `shows visible keypad activation state and updates digit display`)
- Uncaught `M-002` at `src/App.jsx:22` — Invert equality check '===' to '!=='
- Uncaught `M-004` at `src/App.jsx:40` — Invert equality check '===' to '!=='
- Uncaught `M-005` at `src/App.jsx:48` — Empty string literal argument 'PV = 123456.7890' in 'useState(...)'
- Uncaught `M-007` at `src/App.jsx:23` — Invert equality check '===' to '!=='
- Uncaught `M-008` at `src/App.jsx:41` — Invert equality check '===' to '!=='

Visual evidence:

- [ba2plus-desktop.png](docs/stories/cx-syoty/evidence/ba2plus-desktop.png) _(captured before latest code publication — re-verify)_
- [ba2plus-keypad-state.png](docs/stories/cx-syoty/evidence/ba2plus-keypad-state.png) _(captured before latest code publication — re-verify)_
- [ba2plus-responsive.png](docs/stories/cx-syoty/evidence/ba2plus-responsive.png) _(captured before latest code publication — re-verify)_

## 6. Outside the plan

- `src/index.css`: by Copilot: no reason written

## Flags to review

- Implementation version 2: @ac:CX-SYOTY:AC-001 is not on a test: src/App.test.jsx:6 (the tag is above a describe block; place it directly above the test that verifies the criterion). Put the tag in a comment on the line directly above the test that verifies CX-SYOTY:AC-001.
- Implementation version 2: Bug stress-test survivor (M-002) at src/App.jsx:22: Invert equality check '===' to '!=='
- Implementation version 2: Bug stress-test survivor (M-004) at src/App.jsx:40: Invert equality check '===' to '!=='
- Implementation version 2: Bug stress-test survivor (M-005) at src/App.jsx:48: Empty string literal argument 'PV = 123456.7890' in 'useState(...)'
- Implementation version 2: Bug stress-test survivor (M-007) at src/App.jsx:23: Invert equality check '===' to '!=='
- Implementation version 2: Bug stress-test survivor (M-008) at src/App.jsx:41: Invert equality check '===' to '!=='
- Specification version 1: No independent source-grounded review report exists.
- Planning version 1: No independent source-grounded review report exists.
