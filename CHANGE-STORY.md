<!-- singularity-flow:change-story {"summary":"4 files and 28 functions changed, 12 tests; SFlow's run: 52 passed.","steps":["implementation@1"]} -->
# What this change does: codex-story, "calc (copy)"

> Written by SFlow from its records, with the code step's own plain-English notes where they passed its checks. SFlow writes it again when the code or its tests change.

## 1. What we had to do

Create a caluclator like the one given in the screenshot

Requirements:

- `CODEX-STORY:REQ-001` The calculator presents a screen and keypad modeled on the user-attached BA II Plus image, including its visible key arrangement and labels. *(S1)*
- `CODEX-STORY:REQ-002` The user can enter numbers, change sign, clear the current entry, and perform addition, subtraction, multiplication, and division, with the result shown on the calculator display. *(S1)*
- `CODEX-STORY:REQ-003` The user can set N, I/Y, PV, PMT, and FV and solve any one field from the other four using the standard time-value-of-money equation, period rate, and payment timing. *(S2)*
- `CODEX-STORY:REQ-004` The user can calculate NPV and IRR for an entered ordered cash-flow series; NPV uses the entered discount rate and IRR is the rate that makes NPV zero. *(S3)*
- `CODEX-STORY:REQ-005` The calculator provides these ratios using the stated definitions: current ratio = current assets / current liabilities; quick ratio = (cash + marketable securities + accounts receivable) / current liabilities; debt-to-equity = total liabilities / shareholders' equity; gross margin = (revenue - cost of goods sold) / revenue; net profit margin = net income / revenue; ROA = net income / average tota
- `CODEX-STORY:REQ-006` The npm test suite includes automated assertions for the listed arithmetic, time-value-of-money, NPV, IRR, and ratio outcomes and reports success only when those assertions pass. This covers the pinned “- npm tests” statement [scope:SRI-672815fca85c]. *(S3)*

Acceptance criteria:

- `CODEX-STORY:AC-001` The interface is visually consistent with the attached BA II Plus screenshot, and representative arithmetic and financial-calculation inputs produce the expected results. *(S1, S2, S3)*
- `CODEX-STORY:AC-002` For representative operands, each of addition, subtraction, multiplication, and division displays the mathematically correct result. *(S1)*
- `CODEX-STORY:AC-003` With N=2, I/Y=10% per period, PV=-1000, PMT=0, and end-of-period timing, solving FV returns 1210; solving any selected field uses the same standard equation. *(S2)*
- `CODEX-STORY:AC-004` For an ordered cash-flow series, NPV equals the sum of each cash flow discounted to period zero at the entered rate, and IRR is a rate for which that NPV is zero. *(S3)*
- `CODEX-STORY:AC-005` Each ratio result matches its formula in REQ-005 for representative inputs with nonzero denominators. *(S3)*

## 2. How it works

Not described yet: the code step wrote no explanation SFlow could show.

## 3. Why we did it this way

- No reason is recorded: the approved plan and design list no decisions, and the code step gave none.

## 4. What we changed

**New** `.nvmrc`

- Functions not listed for this kind of file; see the file itself.

**Edited** `src/components/FinancialCalculator.jsx` (serves `CODEX-STORY:REQ-001`, `CODEX-STORY:REQ-002`, `CODEX-STORY:REQ-003`, `CODEX-STORY:REQ-004`, `CODEX-STORY:REQ-005`)

- **Edited** `FinancialCalculator`: not described yet.
- **New** `FinancialCalculator.handleCalculatorKey`: not described yet.
- **New** `FinancialCalculator.solveTvm`: not described yet.
- **New** `FinancialCalculator.parsedCashFlows`: not described yet.
- **New** `FinancialCalculator.calculateCashFlowResult`: not described yet.
- **New** `FinancialCalculator.calculateRatioResult`: not described yet.
- **New** `FinancialCalculator.setTvmField`: not described yet.
- **New** `FinancialCalculator.setRatioField`: not described yet.
- **New** `FinancialCalculator.openTvmField`: not described yet.
- **New** `FinancialCalculator.tabButtonClass`: not described yet.

**Edited** `src/index.css` (serves `CODEX-STORY:REQ-001`)

- Functions not listed for CSS files; see the file itself.

**New** `src/utils/financialCalculations.js` (serves `CODEX-STORY:REQ-003`, `CODEX-STORY:REQ-004`, `CODEX-STORY:REQ-005`)

- **New** `failure`: not described yet.
- **New** `success`: not described yet.
- **New** `finiteNumber`: not described yet.
- **New** `readFiniteValues`: not described yet.
- **New** `tvmBalance`: not described yet.
- **New** `bisectRoot`: not described yet.
- **New** `solveTimeValueOfMoney`: not described yet.
- **New** `validCashFlows`: not described yet.
- **New** `calculateNPV`: not described yet.
- **New** `calculateIRR`: not described yet.
- **New** `calculate`: not described yet.
- **New** `calculate`: not described yet.
- **New** `calculate`: not described yet.
- **New** `calculate`: not described yet.
- **New** `calculate`: not described yet.
- **New** `calculate`: not described yet.
- **New** `calculate`: not described yet.
- **New** `calculateFinancialRatio`: not described yet.

Removed: nothing.

## 5. How it was tested

**New** `src/components/FinancialCalculator.test.jsx` (covers `CODEX-STORY:AC-002`, `CODEX-STORY:AC-003`, `CODEX-STORY:AC-004`, `CODEX-STORY:AC-005`)

- New test "evaluates each arithmetic operation from the visible keys", covers `CODEX-STORY:AC-002`
- New test "preserves the arithmetic oracle across seeded inputs and boundary values", covers `CODEX-STORY:AC-002`, `CODEX-STORY:AC-003`, `CODEX-STORY:AC-004`, `CODEX-STORY:AC-005`
- New test "solves the approved future-value example from the visible fields"
- New test "shows NPV and IRR for the same cash-flow series"
- New test "keeps NPV near zero for seeded convergent IRR inputs"
- New test "calculates the selected ratio from its labeled inputs"

**New** `src/utils/financialCalculations.test.js` (covers `CODEX-STORY:AC-003`, `CODEX-STORY:AC-004`, `CODEX-STORY:AC-005`)

- New test "solves each field from the other four", covers `CODEX-STORY:AC-003`
- New test "uses beginning-of-period timing and rejects missing or invalid values"
- New test "discounts cash flows and solves a known IRR", covers `CODEX-STORY:AC-004`
- New test "preserves the NPV-at-IRR invariant across seeded inputs and boundary values"
- New test "calculates %s from its defined inputs", covers `CODEX-STORY:AC-005`
- New test "agrees with each ratio formula over seeded inputs and rejects invalid denominators"

SFlow ran them on the delivered code (Verification version 1): 52 passed.

### Property-based tests

Implementation version 1: 1/3 planned properties verified. Review P1 (unverified), P2 (unverified).

- Property test "BA II Plus arithmetic keypad › preserves the arithmetic oracle across seeded inputs and boundary values" (`src/components/FinancialCalculator.test.jsx:38`) · deterministic-loop · 200 cases · covers `CODEX-STORY:AC-002`
- Property test "cash-flow interface › keeps NPV near zero for seeded convergent IRR inputs" (`src/components/FinancialCalculator.test.jsx:106`) · deterministic-loop · 200 cases · covers `CODEX-STORY:AC-004`
- Property test "agrees with each ratio formula over seeded inputs and rejects invalid denominators" (`src/utils/financialCalculations.test.js:95`) · deterministic-loop · 200 cases · covers `CODEX-STORY:AC-005`
- Planned property `P1` (`CODEX-STORY:AC-002`): untested via deterministic-loop (200 cases) (`src/components/FinancialCalculator.test.jsx:38`) — Each arithmetic key on the Financial keypad delegates to the existing evaluator and agrees with the arithmetic oracle within floating-point tolerance.
- Planned property `P2` (`CODEX-STORY:AC-004`): untested via deterministic-loop (200 cases) (`src/components/FinancialCalculator.test.jsx:106`) — NPV evaluated at the returned IRR is approximately zero.
- Planned property `P3` (`CODEX-STORY:AC-005`): verified via deterministic-loop (200 cases) (`src/utils/financialCalculations.test.js:95`) — Each ratio helper agrees with its formula oracle.

### Bugs caught during mutation testing

Implementation version 1: 5/5 valid synthetic bugs caught.

- Caught `M-002` at `src/utils/financialCalculations.js:116` — Remove CODEX-STORY:REQ-004 implementation ('if (!flows || parsedRate === null || parsedRate <= -1) {') (caught by `preserves the NPV-at-IRR invariant across seeded inputs and boundary values`)
- Caught `M-004` at `src/utils/financialCalculations.js:1` — Flip boolean literal 'false' to 'true' (caught by `keeps NPV near zero for seeded convergent IRR inputs`)
- Caught `M-005` at `src/utils/financialCalculations.js:2` — Flip boolean literal 'true' to 'false' (caught by `solves the approved future-value example from the visible fields`)
- Caught `M-006` at `src/utils/financialCalculations.js:5` — Invert equality check '===' to '!==' (caught by `shows NPV and IRR for the same cash-flow series`)
- Caught `M-007` at `src/utils/financialCalculations.js:14` — Invert equality check '===' to '!==' (caught by `solves the approved future-value example from the visible fields`)

Visual evidence:

- [ba-ii-plus-calculator.png](docs/stories/codex-story/evidence/ba-ii-plus-calculator.png) _(captured before latest code publication — re-verify)_

## 6. Outside the plan

- `src/index.css`: by Copilot: no reason written

## Flags to review

- Implementation version 1: @ac:CODEX-STORY:AC-003 is not on a test: src/components/FinancialCalculator.test.jsx:72 (the tag is above a describe block; place it directly above the test that verifies the criterion); src/utils/financialCalculations.test.js:10 (the tag is above a describe block; place it directly above the test that verifies the criterion). Put the tag in a comment on the line directly above the test that verif
- Implementation version 1: @ac:CODEX-STORY:AC-005 is not on a test: src/components/FinancialCalculator.test.jsx:140 (the tag is above a describe block; place it directly above the test that verifies the criterion); src/utils/financialCalculations.test.js:90 (the tag is above a describe block; place it directly above the test that verifies the criterion). Put the tag in a comment on the line directly above the test that veri
- Implementation version 1: CODEX-STORY:AC-002 needs an explanation of how the change meets it, after its @clause tag (10 to 300 characters)
- Implementation version 1: CODEX-STORY:AC-003 needs an explanation of how the change meets it, after its @clause tag (10 to 300 characters)
- Implementation version 1: CODEX-STORY:AC-004 needs an explanation of how the change meets it, after its @clause tag (10 to 300 characters)
- Implementation version 1: CODEX-STORY:AC-005 needs an explanation of how the change meets it, after its @clause tag (10 to 300 characters)
- Implementation version 1: planned product source does not contain required clause comments: @clause:CODEX-STORY:AC-002 in src/components/FinancialCalculator.jsx; @clause:CODEX-STORY:AC-003 in src/components/FinancialCalculator.jsx or src/utils/financialCalculations.js; @clause:CODEX-STORY:AC-004 in src/components/FinancialCalculator.jsx or src/utils/financialCalculations.js; @clause:CODEX-STORY:AC-005 in src/components/Fin
- Implementation version 1: Planned delivery is incomplete: CODEX-STORY:REQ-006 (test paths/bindings: src/App.test.jsx, src/utils/evaluator.test.js). Flagged for review (Story gate mode: Flag & continue).
- Implementation version 1: Planned property P1 (CODEX-STORY:AC-002) is unverified: Each arithmetic key on the Financial keypad delegates to the existing evaluator and agrees with the arithmetic oracle within floating-point tolerance.
- Implementation version 1: Planned property P2 (CODEX-STORY:AC-004) is unverified: NPV evaluated at the returned IRR is approximately zero.
- Specification version 1: No independent source-grounded review report exists.
- Planning version 1: No independent source-grounded review report exists.
- Implementation version 1: No independent source-grounded review report exists.
- Verification version 1: No independent source-grounded review report exists.
