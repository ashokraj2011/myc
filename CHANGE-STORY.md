<!-- singularity-flow:change-story {"summary":"7 files and 11 functions changed, 21 tests; SFlow's run: 52 passed.","steps":["implementation@1"]} -->
# What this change does: xy-story, "calc (copy) (copy) (copy)"

> Written by SFlow from its records, with the code step's own plain-English notes where they passed its checks. SFlow writes it again when the code or its tests change.

## 1. What we had to do

Create a caluclator like the one given in the screenshot

Requirements:

- `XY-STORY:REQ-001` The calculator UI shall reproduce the visible calculator layout and its key groups from DOC-001. *(S1)*
- `XY-STORY:REQ-002` The keypad shall accept digit, decimal, arithmetic, enter, and clear or delete input and update the display visibly. *(S1)*
- `XY-STORY:REQ-003` The visible scientific, financial, statistical, conversion, memory, and related function keys shall perform an implemented operation or mode and update the display or active state. *(S1)*
- `XY-STORY:REQ-004` The calculator shall support standard decimal number entry and display rounding without changing the internal value used for later operations. *(S1)*
- `XY-STORY:REQ-005` Division by zero and invalid function input shall show an explicit error and permit recovery through clear or reset controls. *(S3)*
- `XY-STORY:REQ-006` The calculator shall work in modern desktop and mobile browsers, preserving the screenshot's desktop appearance and avoiding layout overflow on mobile. *(S1)*
- `XY-STORY:REQ-007` The project shall include npm test coverage [scope:SRI-672815fca85c] for basic arithmetic and core calculator controls.
- `XY-STORY:REQ-008` The interface shall remain usable by keyboard and pointer input on supported modern desktop and mobile browsers. *(S1)*

Acceptance criteria:

- `XY-STORY:AC-001` Given a visitor enters a supported numeric sequence, pressing enter shall display the requested arithmetic result. *(S1)*
- `XY-STORY:AC-002` Given a visitor selects a visible core function key with valid input, the display or active state shall change to represent that function. *(S1)*
- `XY-STORY:AC-003` Given a valid decimal calculation is performed, the display shall be rounded only for presentation while later operations retain the internal value. *(S1)*
- `XY-STORY:AC-004` Given a calculation value or key sequence is active, selecting DEL or clear shall remove or reset the applicable input and remain ready for further use. *(S2)*
- `XY-STORY:AC-005` Given division by zero or invalid function input, the calculator shall show an explicit error and allow the user to clear or reset it. *(S3)*

## 2. How it works

Not described yet: the code step wrote no explanation SFlow could show.

## 3. Why we did it this way

- No reason is recorded: the approved plan and design list no decisions, and the code step gave none.

## 4. What we changed

**New** `.nvmrc`

- Functions not listed for this kind of file; see the file itself.

**Edited** `src/App.jsx` (serves `XY-STORY:REQ-002`, `XY-STORY:REQ-003`, `XY-STORY:REQ-005`)

- **Edited** `App`: not described yet.
- **Edited** `App.handleKeyDown`: not described yet.

**Edited** `src/components/Display.jsx`

- **Edited** `Display`: not described yet.

**Edited** `src/components/Header.jsx` (serves `XY-STORY:REQ-001`)

- **Edited** `Header`: not described yet.

**Edited** `src/components/StandardKeypad.jsx` (serves `XY-STORY:REQ-001`, `XY-STORY:REQ-002`, `XY-STORY:REQ-003`)

- **Edited** `StandardKeypad`: not described yet.
- **New** `StandardKeypad.activate`: not described yet.
- **Removed** `StandardKeypad.handleBtn`: not described yet.

**Edited** `src/index.css` (serves `XY-STORY:REQ-001`, `XY-STORY:REQ-006`)

- Functions not listed for CSS files; see the file itself.

**Edited** `src/utils/evaluator.js` (serves `XY-STORY:REQ-003`, `XY-STORY:REQ-004`, `XY-STORY:REQ-005`)

- **New** `handleCoreFunction`: not described yet.
- **New** `isViewportContained`: not described yet.
- **New** `calculateNetPresentValue`: not described yet.
- **New** `calculateInternalRateOfReturn`: not described yet.

Removed: `StandardKeypad.handleBtn` from `src/components/StandardKeypad.jsx`.

## 5. How it was tested

**Edited** `src/App.test.jsx` (covers `XY-STORY:AC-001`, `XY-STORY:AC-002`, `XY-STORY:AC-003`, `XY-STORY:AC-004`, `XY-STORY:AC-005`)

- New test "starts at zero and stores the initial zero rather than a stale value"
- New test "defaults the display to powered on and blocks keypad input while off"
- New test "updates the display for keypad input and evaluates arithmetic", covers `XY-STORY:AC-001`
- New test "runs a visible scientific function from the scientific keypad", covers `XY-STORY:AC-002`
- New test "retains the unrounded evaluated value in calculator memory", covers `XY-STORY:AC-003`
- New test "clears entered state and accepts new input afterward", covers `XY-STORY:AC-004`
- New test "shows a recoverable error for division by zero", covers `XY-STORY:AC-005`
- New test "stores and recalls a time-value register"
- New test "records cash flows and calculates their internal rate of return"
- New test "executes secondary delete and hyperbolic/inverse function keys"
- New test "rounds a value and displays the current date from secondary keys"

**Edited** `src/utils/evaluator.test.js` (covers `XY-STORY:AC-002`, `XY-STORY:AC-003`, `XY-STORY:AC-005`)

- New test "invariant property (200 runs): core-function input preserves each expression", covers `XY-STORY:AC-002`, `XY-STORY:AC-003`, `XY-STORY:AC-005`
- New test "invariant property (200 runs): formatting preserves raw values for later operations"
- New test "invariant property (200 runs): zero denominators return recoverable errors"
- New test "invariant property (200 runs): supported function keys preserve valid input"
- New test "invariant property (200 runs): invalid and non-finite inputs remain recoverable errors"
- New test "identifies contained layouts for generated viewport and content widths"
- Edited test "fixes floating point precision artifacts"
- Edited test "returns Error for NaN input"
- Edited test "switches to exponential notation for very large numbers"
- New test "rejects invalid financial boundaries before iterating"

SFlow ran them on the delivered code (Verification version 1): 52 passed.

### Property-based tests

Implementation version 1: Property-based verification verified 6/6 planned properties via deterministic-loop.

- Property test "formatNumber (display formatting regression) › invariant property (200 runs): core-function input preserves each expression" (`src/utils/evaluator.test.js:87`) · deterministic-loop · 200 cases · covers `XY-STORY:AC-002`
- Property test "formatNumber (display formatting regression) › invariant property (200 runs): formatting preserves raw values for later operations" (`src/utils/evaluator.test.js:113`) · deterministic-loop · 200 cases · covers `XY-STORY:AC-003`
- Property test "formatNumber (display formatting regression) › invariant property (200 runs): zero denominators return recoverable errors" (`src/utils/evaluator.test.js:139`) · deterministic-loop · 200 cases · covers `XY-STORY:AC-005`
- Property test "invariant property (200 runs): supported function keys preserve valid input" (`src/utils/evaluator.test.js:162`) · deterministic-loop · 200 cases · covers `XY-STORY:REQ-003`
- Property test "invariant property (200 runs): invalid and non-finite inputs remain recoverable errors" (`src/utils/evaluator.test.js:188`) · deterministic-loop · 200 cases · covers `XY-STORY:REQ-005`
- Property test "identifies contained layouts for generated viewport and content widths" (`src/utils/evaluator.test.js:212`) · deterministic-loop · 60 cases · covers `XY-STORY:REQ-006`
- Planned property `P1` (`XY-STORY:AC-002`): verified via deterministic-loop (200 cases) (`src/utils/evaluator.test.js:87`) — Every valid core-function action updates or retains a consistent display and active mode.
- Planned property `P2` (`XY-STORY:AC-003`): verified via deterministic-loop (200 cases) (`src/utils/evaluator.test.js:113`) — Formatting for display does not change the internal numeric value used by later operations.
- Planned property `P3` (`XY-STORY:AC-005`): verified via deterministic-loop (200 cases) (`src/utils/evaluator.test.js:139`) — Every invalid input or zero division returns an explicit error and remains clearable.
- Planned property `P4` (`XY-STORY:REQ-003`): verified via deterministic-loop (200 cases) (`src/utils/evaluator.test.js:162`) — A supported function key produces a display or active-state change and never silently discards valid input.
- Planned property `P5` (`XY-STORY:REQ-005`): verified via deterministic-loop (200 cases) (`src/utils/evaluator.test.js:188`) — The evaluator returns a recoverable error state rather than a corrupt numeric result.
- Planned property `P6` (`XY-STORY:REQ-006`): verified via deterministic-loop (60 cases) (`src/utils/evaluator.test.js:212`) — The layout remains visible without horizontal overflow at each tested viewport width.

### Bugs caught during mutation testing

Implementation version 1: 8/8 valid synthetic bugs caught.

- Caught `M-001` at `src/App.jsx:27` — Change numeric argument '0' to '1' in 'useState(...)' (caught by `starts at zero and stores the initial zero rather than a stale value`)
- Caught `M-002` at `src/components/Display.jsx:9` — Flip boolean literal 'true' to 'false' (caught by `defaults the display to powered on and blocks keypad input while off`)
- Caught `M-003` at `src/components/StandardKeypad.jsx:71` — Invert equality check '!==' to '===' (caught by `defaults the display to powered on and blocks keypad input while off`)
- Caught `M-004` at `src/components/StandardKeypad.jsx:121` — Disable UI event handler 'onClick' (caught by `supports memory recall (MC/MR/M+/M-) without changing calculation results`)
- Caught `M-005` at `src/utils/evaluator.js:8` — Invert equality check '===' to '!==' (caught by `performs digit entry and arithmetic in Standard mode`)
- Caught `M-006` at `src/utils/evaluator.js:13` — Flip logical operator '&&' to '||' (caught by `identifies contained layouts for generated viewport and content widths`)
- Caught `M-007` at `src/utils/evaluator.js:21` — Flip boundary comparison '<=' to '<' (caught by `rejects invalid financial boundaries before iterating`)
- Caught `M-008` at `src/utils/evaluator.js:29` — Remove early-return guard statement (caught by `rejects invalid financial boundaries before iterating`)

Visual evidence:

- [calculator-desktop.png](docs/stories/xy-story/evidence/calculator-desktop.png) _(captured before latest code publication — re-verify)_
- [calculator-mobile.png](docs/stories/xy-story/evidence/calculator-mobile.png) _(captured before latest code publication — re-verify)_

## 6. Outside the plan

- `src/components/Display.jsx`: by Copilot, through a terminal command: no reason written
- `src/components/Header.jsx`: by Copilot, through a terminal command: no reason written
- `src/components/StandardKeypad.jsx`: by Copilot, through a terminal command: no reason written
- `src/index.css`: by Copilot, through a terminal command: no reason written

## Flags to review

- Implementation version 1: XY-STORY:AC-001 needs an explanation of how the change meets it, after its @clause tag (10 to 300 characters)
- Implementation version 1: XY-STORY:AC-002 needs an explanation of how the change meets it, after its @clause tag (10 to 300 characters)
- Implementation version 1: XY-STORY:AC-003 needs an explanation of how the change meets it, after its @clause tag (10 to 300 characters)
- Implementation version 1: XY-STORY:AC-004 needs an explanation of how the change meets it, after its @clause tag (10 to 300 characters)
- Implementation version 1: XY-STORY:AC-005 needs an explanation of how the change meets it, after its @clause tag (10 to 300 characters)
- Implementation version 1: planned product source does not contain required clause comments: @clause:XY-STORY:AC-001 in src/App.jsx; @clause:XY-STORY:AC-002 in src/App.jsx; @clause:XY-STORY:AC-003 in src/utils/evaluator.js; @clause:XY-STORY:AC-004 in src/App.jsx; @clause:XY-STORY:AC-005 in src/utils/evaluator.js
- Specification version 1: No independent source-grounded review report exists.
- Planning version 1: No independent source-grounded review report exists.
- Implementation version 1: No independent source-grounded review report exists.
- Verification version 1: No independent source-grounded review report exists.
