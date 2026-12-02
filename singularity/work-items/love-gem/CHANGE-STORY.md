<!-- singularity-flow:change-story {"summary":"5 files and 3 functions changed, 6 tests; SFlow's run: 37 passed.","steps":["implementation@1"]} -->
# What this change does: love-gem, "rstor (copy)"

> Written by SFlow from its records, with the code step's own plain-English notes where they passed its checks. SFlow writes it again when the code or its tests change.

## 1. What we had to do

Create binary conversion button in the calculator keyboard

Requirements:

- `LOVE-GEM:REQ-001` The calculator keyboard shall provide a control labeled `BIN` that converts the current integer display value to binary. *(S1, S2)*
- `LOVE-GEM:REQ-002` When the current integer is 0, activation of the BIN control shall leave the displayed binary value as 0. *(S1)*
- `LOVE-GEM:REQ-003` Verification of the binary conversion control shall include npm tests and a screenshot showing binary value 10 for decimal 2 [scope:SRI-0e661187eaf1]. *(S2)*
- `LOVE-GEM:REQ-004` Conversion shall apply to the currently displayed integer rather than an unspecified later or separately entered value. *(S1)*

Acceptance criteria:

- `LOVE-GEM:AC-001` With decimal 2 in the display, activating BIN shall change the display to 10 [scope:SRI-0e661187eaf1]. *(S1)*
- `LOVE-GEM:AC-002` npm tests and a screenshot shall verify and show the binary value 10 for decimal 2 [scope:SRI-0e661187eaf1]. *(S2)*
- `LOVE-GEM:AC-003` With 0 in the display, activating BIN shall keep the display at 0. *(S1)*
- `LOVE-GEM:AC-004` The conversion operation shall replace the currently displayed integer with its binary result. *(S1)*

## 2. How it works

The calculator keyboard now includes a button labeled BIN in the top utility strip of the keypad. When a user presses BIN, the application checks the integer currently shown in the calculator display, whether it was just typed or produced by an earlier calculation. A conversion helper strips any thousands commas, confirms that the displayed text is a non-negative whole number including zero, and converts it to base two. When conversion succeeds, the calculator replaces both the main result and the active expression with the binary digits so the user immediately sees the binary value and can continue calculating from it. If the display holds a decimal fraction, negative value, incomplete expression, or error state, pressing BIN leaves the display untouched.

## 3. Why we did it this way

- **Pure base-2 integer conversion (`LOVE-GEM:REQ-001`, `LOVE-GEM:REQ-002`, `LOVE-GEM:REQ-004`, `LOVE-GEM:AC-001`, `LOVE-GEM:AC-003`, `LOVE-GEM:AC-004`):** Add exported `convertDecimalToBinary(value)` in `src/utils/evaluator.js`. Normalize `String(value ?? '').replace(/,/g, '').trim()`. If normalized matches `/^\d+$/`, compute `BigInt(normalized).toString(2)` so `'0'` yields `'0'`, `'2'` yields `'10. (plan, decision 1)
- **In-place display conversion (`LOVE-GEM:REQ-004`, `LOVE-GEM:AC-001`, `LOVE-GEM:AC-003`, `LOVE-GEM:AC-004`):** Implement `handleBinary` in `src/App.jsx` using `useCallback`. Select the active display candidate as `!lastEvaluated && expression.trim() !== '' ? expression.trim() : result`. Pass that candidate to `convertDecimalToBinary`; when non-null, call `setResult(binary)`, `setExpression(binary). (plan, decision 2)
- **Keyboard button placement & styling (`LOVE-GEM:REQ-001`):** Add `onBinary` to `StandardKeypad` props (`src/components/StandardKeypad.jsx`) and place a `button` element with visible text `BIN` at the end of `.memory-strip`, wired to `() => handleBtn('mode', onBinary)`. Update `.memory-strip` in `src/index.css` from `repeat(4, 1fr)` to `repeat(5, 1fr)` so all five utility buttons (`MC`, `MR`, `M+`. (plan, decision 3)
- **Alternatives rejected:** Placing `BIN` inside `.keypad-grid` was rejected because `.keypad-grid` is a balanced 5x4 arithmetic grid (`AC`, `Delete`, `%`, `÷`, digits `0-9`, `.`, `±`, operators, `=`); adding a 21st button there would orphan a key on a 6th row. Routing binary conversion through `math.evaluate` was rejected because `BigInt(normalized).toString(2)` is deterministic, dependency-free,. (plan, decision 4)
- Used mode sound feedback on the BIN button to match the neighboring utility strip buttons. (Copilot's reason)
- Updated both the result line and expression state upon conversion so subsequent arithmetic builds on the displayed binary value. (Copilot's reason)

## 4. What we changed

**New** `.nvmrc`

- Functions not listed for this kind of file; see the file itself.

**Edited** `src/App.jsx` (serves `LOVE-GEM:AC-001`, `LOVE-GEM:AC-003`, `LOVE-GEM:AC-004`, `LOVE-GEM:REQ-001`, `LOVE-GEM:REQ-002`, `LOVE-GEM:REQ-004`)

- **Edited** `App`: Manages calculator state, keyboard actions, display updates, modes, themes, and calculation history. It needs No external inputs. It gives back The rendered multi-mode calculator interface. What changed: Before this change, App handled digits, arithmetic operators, equals, clear, backspace, negate, percent, and memory; now it also provides handleBinary and passes onBinary to the standard and scientific keypads.

**Edited** `src/components/StandardKeypad.jsx` (serves `LOVE-GEM:AC-001`, `LOVE-GEM:REQ-001`)

- **Edited** `StandardKeypad`: Renders the utility strip and the four-column numeric and operator button grid. It needs Button action callbacks including onBinary and the sound preference. It gives back The interactive calculator keypad buttons. What changed: Before this change, the top strip showed four memory buttons; now it accepts onBinary and renders a fifth button labeled BIN.

**Edited** `src/index.css` (serves `LOVE-GEM:AC-001`, `LOVE-GEM:REQ-001`)

- Functions not listed for CSS files; see the file itself.

**Edited** `src/utils/evaluator.js` (serves `LOVE-GEM:AC-001`, `LOVE-GEM:AC-003`, `LOVE-GEM:AC-004`, `LOVE-GEM:REQ-001`, `LOVE-GEM:REQ-002`, `LOVE-GEM:REQ-004`)

- **New** `convertDecimalToBinary`: Converts a non-negative integer display value into its base two text representation. It needs The current calculator display value as text or a number. It gives back A string of binary digits such as zero or ten, or null when the input is not a non-negative integer.

Removed: nothing.

## 5. How it was tested

**Edited** `src/App.test.jsx` (covers `LOVE-GEM:AC-001`, `LOVE-GEM:AC-002`, `LOVE-GEM:AC-003`, `LOVE-GEM:AC-004`)

- New test "renders BIN in the calculator keyboard and converts displayed decimal 2 to binary 10", covers `LOVE-GEM:AC-001`, `LOVE-GEM:AC-002`
- New test "keeps the displayed value at 0 when BIN is activated on 0", covers `LOVE-GEM:AC-003`
- New test "replaces the current integer in place for follow-up operations and leaves non-integer displays unchanged", covers `LOVE-GEM:AC-004`

**Edited** `src/utils/evaluator.test.js` (covers `LOVE-GEM:AC-001`, `LOVE-GEM:AC-002`, `LOVE-GEM:AC-003`, `LOVE-GEM:AC-004`)

- New test "converts decimal 2 to binary 10", covers `LOVE-GEM:AC-001`, `LOVE-GEM:AC-002`
- New test "converts 0 to binary 0", covers `LOVE-GEM:AC-003`
- New test "converts multi-digit and comma-grouped integers and rejects non-integers", covers `LOVE-GEM:AC-004`

SFlow ran them on the delivered code (Implementation version 1): 37 passed.

Visual evidence:

- [bin-conversion-2-to-10.png](singularity/work-items/love-gem/evidence/bin-conversion-2-to-10.png) _(captured before latest code publication — re-verify)_

_SFlow did not show 1 note from the code step: it had a link, markup, code or a secret's shape, or named something this change does not hold._
