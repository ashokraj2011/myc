<!-- singularity-flow:change-story {"summary":"6 files and 28 functions changed, 11 tests; SFlow's run: 45 passed.","steps":["implementation@1"]} -->
# What this change does: bs-calc, "calc"

> Written by SFlow from its records, with the code step's own plain-English notes where they passed its checks. SFlow writes it again when the code or its tests change.

## 1. What we had to do

Create a caluclator like the one given in the screenshot

Requirements:

- `BS-CALC:REQ-001` The existing project interface presents a calculator modeled on the reference image's BA II Plus calculator, including its calculator display and visible keypad arrangement. *(S1, S2)*
- `BS-CALC:REQ-002` The user can enter numeric values, including decimal values, change the sign, clear or edit an entry, and perform the basic arithmetic operations shown in the reference image; the displayed result reflects the entered operation. *(S1)*
- `BS-CALC:REQ-003` The visible scientific controls on the reference image (including percent, square root, square, reciprocal, power, parentheses, trigonometric, logarithmic, hyperbolic, inverse, factorial and combinatorial controls) perform their correspondingly labeled calculations and display the result. *(S2)*
- `BS-CALC:REQ-004` The visible financial and data-oriented controls on the reference image (including N, I/Y, PV, PMT, FV, CF, NPV, IRR, amortization, depreciation, statistics, bond and date controls) perform their correspondingly labeled calculations or operation on entered values and display the result. *(S2)*

Acceptance criteria:

- `BS-CALC:AC-001` The calculator's display and keypad arrangement visibly resemble the supplied BA II Plus reference image. *(S1, S2)*
- `BS-CALC:AC-002` The project's `npm tests` verify key calculations within the agreed calculator scope and assert the resulting visible value or state. [scope:SRI-672815fca85c] *(S1, S2)*

## 2. How it works

Not described yet: the code step wrote no explanation SFlow could show.

## 3. Why we did it this way

- No reason is recorded: the approved plan and design list no decisions, and the code step gave none.

## 4. What we changed

**New** `.nvmrc`

- Functions not listed for this kind of file; see the file itself.

**Edited** `src/App.jsx` (serves `BS-CALC:REQ-001`, `BS-CALC:REQ-002`, `BS-CALC:REQ-004`)

- **Edited** `App`: not described yet.

**New** `src/components/BAIICalculator.jsx` (serves `BS-CALC:REQ-001`, `BS-CALC:REQ-002`, `BS-CALC:REQ-003`, `BS-CALC:REQ-004`)

- **New** `BAIICalculator`: not described yet.
- **New** `BAIICalculator.append`: not described yet.
- **New** `BAIICalculator.currentValue`: not described yet.
- **New** `BAIICalculator.press`: not described yet. Also adds a small helper, `BAIICalculator.showValue`, used only here.
- **New** `press.factorial`: not described yet.
- **New** `BAIICalculator.handleKeyDown`: not described yet.

**Edited** `src/components/FinancialCalculator.jsx` (serves `BS-CALC:REQ-004`)

- **New** `Field`: not described yet.
- **New** `Result`: not described yet.
- **Edited** `FinancialCalculator`: not described yet.
- **New** `FinancialCalculator.updateObject`: not described yet.
- **New** `FinancialCalculator.display`: not described yet.

**Edited** `src/index.css` (serves `BS-CALC:REQ-001`, `BS-CALC:REQ-003`, `BS-CALC:REQ-004`)

- Functions not listed for CSS files; see the file itself.

**Edited** `src/utils/evaluator.js` (serves `BS-CALC:REQ-003`, `BS-CALC:REQ-004`)

- **Edited** `evaluateExpression`: not described yet.
- **New** `solveTVM`: not described yet.
- **New** `solveTVM.rateFor`: not described yet.
- **New** `solveTVM.paymentFactor`: not described yet.
- **New** `solveTVM.annuityFactor`: not described yet.
- **New** `solveTVM.equation`: not described yet.
- **New** `solveTVM.residualAt`: not described yet.
- **New** `calculateNPV`: not described yet.
- **New** `calculateIRR`: not described yet.
- **New** `calculateIRR.npvAt`: not described yet.
- **New** `calculateAmortization`: not described yet.
- **New** `calculateDepreciation`: not described yet.
- **New** `calculateStatistics`: not described yet.
- **New** `calculateBondPrice`: not described yet.
- **New** `calculateDateDifference`: not described yet.
- **New** `calculateBreakEven`: not described yet.

Removed: nothing.

## 5. How it was tested

**Edited** `src/App.test.jsx`

- SFlow found no test case it can name in this file.

**New** `src/components/BAIICalculator.test.jsx` (covers `BS-CALC:AC-001`, `BS-CALC:AC-002`)

- New test "renders the reference display and keypad row order", covers `BS-CALC:AC-001`, `BS-CALC:AC-002`
- New test "starts on the BA II Plus-style calculator and displays a basic calculation"
- New test "applies a scientific function to the current entry"
- New test "starts a fresh entry after a scientific result"
- New test "computes combinations using the final factorial factor"
- New test "uses the clear sound only for clear actions"
- New test "opens TVM and cash-flow controls from their labeled financial keys"

**Edited** `src/utils/evaluator.test.js`

- New test "metamorphic property: sqrt(x)^2 round-trips seeded inputs and boundaries"
- New test "round-trip property: recovers PV for seeded TVM inputs and boundaries"
- New test "computes NPV and IRR for a conventional investment cash flow"
- New test "computes amortization, depreciation, statistics, bond price, dates, and break-even"

SFlow ran them on the delivered code (Verification version 1): 45 passed.

### Property-based tests

Implementation version 1: Property-based verification found 2 property gaps (0/2 verified): P1 (metamorphic) (BS-CALC:REQ-003: uncovered); P2 (round-trip) (BS-CALC:REQ-004: uncovered).

- Planned property `P1 (metamorphic)` (`BS-CALC:REQ-003`): untested — For every generated x, evaluating `sqrt(x)^2` returns x within floating-point tolerance; this checks a scientific-function round trip.
- Planned property `P2 (round-trip)` (`BS-CALC:REQ-004`): untested — Solving FV and then solving PV from that FV with the same settings recovers the original PV within floating-point tolerance.

### Bugs caught during mutation testing

Implementation version 1: 4/8 valid synthetic bugs caught, 4 uncaught.

- Caught `M-002` at `src/components/BAIICalculator.jsx:105` — Invert equality check '===' to '!==' (caught by `performs digit entry and arithmetic in Standard mode`)
- Caught `M-003` at `src/components/BAIICalculator.jsx:109` — Negate guard condition 'if (expression.trim())' (caught by `supports memory recall (MC/MR/M+/M-) without changing calculation results`)
- Caught `M-007` at `src/App.jsx:53` — Remove BS-CALC:REQ-001 implementation ('useEffect(() => {') (caught by `applies win11-dark theme via the shared data-theme attribute`)
- Caught `M-008` at `src/App.jsx:53` — Remove BS-CALC:REQ-002 implementation ('useEffect(() => {') (caught by `applies win11-dark theme via the shared data-theme attribute`)
- Uncaught `M-001` at `src/components/BAIICalculator.jsx:95` — Empty string literal argument '0' in 'useState(...)'
- Uncaught `M-004` at `src/components/BAIICalculator.jsx:120` — Remove statement 'setExpression('');'
- Uncaught `M-005` at `src/components/BAIICalculator.jsx:125` — Invert equality check '===' to '!=='
- Uncaught `M-006` at `src/components/BAIICalculator.jsx:154` — Flip boundary comparison '<=' to '<'

Visual evidence:

- [ba-ii-plus-default.png](docs/stories/bs-calc/evidence/ba-ii-plus-default.png) _(captured before latest code publication — re-verify)_

## Flags to review

- Implementation version 1: @ac:BS-CALC:AC-002 is not on a test: src/components/BAIICalculator.test.jsx:11 (the tag is above a describe block; place it directly above the test that verifies the criterion). Put the tag in a comment on the line directly above the test that verifies BS-CALC:AC-002.
- Implementation version 1: Bug stress-test survivor (M-001) at src/components/BAIICalculator.jsx:95: Empty string literal argument '0' in 'useState(...)'
- Implementation version 1: Bug stress-test survivor (M-004) at src/components/BAIICalculator.jsx:120: Remove statement 'setExpression('');'
- Implementation version 1: Bug stress-test survivor (M-005) at src/components/BAIICalculator.jsx:125: Invert equality check '===' to '!=='
- Implementation version 1: Bug stress-test survivor (M-006) at src/components/BAIICalculator.jsx:154: Flip boundary comparison '<=' to '<'
- Implementation version 1: Planned property P1 (metamorphic) (BS-CALC:REQ-003) is uncovered: For every generated x, evaluating `sqrt(x)^2` returns x within floating-point tolerance; this checks a scientific-function round trip.
- Implementation version 1: Planned property P2 (round-trip) (BS-CALC:REQ-004) is uncovered: Solving FV and then solving PV from that FV with the same settings recovers the original PV within floating-point tolerance.
- Specification version 1: No independent source-grounded review report exists.
- Planning version 1: No independent source-grounded review report exists.
- Implementation version 1: No independent source-grounded review report exists.
- Verification version 1: No independent source-grounded review report exists.
