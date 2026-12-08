# Implementation plan — codex-story

## Agent brief

Extend the existing Financial mode with a BA II Plus-inspired calculator face, including its basic arithmetic keypad, and pure financial calculation helpers, keeping the existing app modes and financial tools intact. Prove arithmetic and financial logic with Vitest unit/component tests, run the existing npm test and build scripts, and retain a screenshot for the approved visual criterion. The main risks are numerical edge cases and regressions in the shared financial view or theme styles.

## Approach

Keep the current React/Vite application and its `financial` mode entry point. Refactor `FinancialCalculator` to present a BA II Plus-style display and keypad with standard arithmetic plus focused TVM, cash-flow, and ratio workflows; preserve the existing EMI, compound-interest, and tip tools as additional Financial-mode tabs. Reuse the existing `evaluateExpression` helper for arithmetic. Put TVM, NPV, IRR, and ratio formulas in a dependency-free pure helper module so they can be tested independently of rendering. Reuse the repository's existing CSS variables and calculator primitives, adding scoped styles rather than changing the shared theme system. Capture the finished Financial view as the retained visual evidence.

## Affected surfaces

The change is contained in the existing Financial-mode React component and its scoped styles, a new pure financial-calculation module, focused component/helper tests, and one retained visual-evidence image. The existing app entry point already renders Financial mode; keep other modes and existing Financial tools available. Reconcile actual changed paths against this plan during implementation.

| Surface | Change | Serves |
|---|---|---|
| `src/components/FinancialCalculator.jsx` | Add BA II Plus-style display/keypad, arithmetic entry, and TVM, cash-flow, and ratio interactions while preserving existing financial tools | [CODEX-STORY:REQ-001], [CODEX-STORY:REQ-002], [CODEX-STORY:REQ-003], [CODEX-STORY:REQ-004], [CODEX-STORY:REQ-005] |
| `src/index.css` | Add scoped display, keypad, and device styling using existing theme tokens | [CODEX-STORY:REQ-001] |
| `src/utils/financialCalculations.js` | Add pure TVM, NPV, IRR, and ratio calculation helpers | [CODEX-STORY:REQ-003], [CODEX-STORY:REQ-004], [CODEX-STORY:REQ-005] |
| `src/components/FinancialCalculator.test.jsx` | Add component-level interaction tests for arithmetic and financial workflows | [CODEX-STORY:AC-002], [CODEX-STORY:AC-003], [CODEX-STORY:AC-004], [CODEX-STORY:AC-005] |
| `src/utils/financialCalculations.test.js` | Add focused formula and solver tests for all financial helpers | [CODEX-STORY:AC-003], [CODEX-STORY:AC-004], [CODEX-STORY:AC-005] |
| `docs/stories/codex-story/evidence/ba-ii-plus-calculator.png` | Retain a screenshot of the completed calculator view for visual review | [CODEX-STORY:AC-001], [CODEX-STORY:REQ-001] |

## Sequencing

1. Build the calculator-face layout and display/keypad interactions inside the existing Financial mode, leaving standard, scientific, converter, grapher, and current financial tools available.
2. Implement and unit-test pure helpers for arithmetic-independent financial calculations: solve each TVM field, calculate NPV and IRR, and calculate the seven ratios defined in the approved specification.
3. Wire the helpers to the financial UI and test representative entry, solve, cash-flow, and ratio flows through the component.
4. Capture the Financial view to `docs/stories/codex-story/evidence/ba-ii-plus-calculator.png`, then run `npm test` and `npm run build`; retain criterion-specific test evidence rather than relying on suite totals.

## Test strategy

Run `npm test` for arithmetic and financial-calculation assertions, and `npm run build` to confirm the React/Vite bundle compiles. The table maps each approved clause to exact product, test, or evidence paths and its observable result. Criterion-specific tests must remain individually tagged and bound to their results; the screenshot is separate visual proof and does not replace tests.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `CODEX-STORY:AC-001` | `docs/stories/codex-story/evidence/ba-ii-plus-calculator.png` | verification: CODEX-STORY:AC-001 | evidence | Captured Financial view can be visually compared with the supplied BA II Plus reference |
| `CODEX-STORY:AC-002` | `src/components/FinancialCalculator.jsx` | `src/components/FinancialCalculator.test.jsx` | new | The BA II Plus-style keypad returns correct results for the four arithmetic operations |
| `CODEX-STORY:AC-003` | `src/components/FinancialCalculator.jsx`, `src/utils/financialCalculations.js` | `src/components/FinancialCalculator.test.jsx`, `src/utils/financialCalculations.test.js` | new | TVM solver returns the expected value for representative solved fields, including the approved FV example |
| `CODEX-STORY:AC-004` | `src/components/FinancialCalculator.jsx`, `src/utils/financialCalculations.js` | `src/components/FinancialCalculator.test.jsx`, `src/utils/financialCalculations.test.js` | new | NPV matches discounted cash flows and IRR makes NPV approximately zero for tested cases |
| `CODEX-STORY:AC-005` | `src/components/FinancialCalculator.jsx`, `src/utils/financialCalculations.js` | `src/components/FinancialCalculator.test.jsx`, `src/utils/financialCalculations.test.js` | new | Each displayed ratio matches its approved formula for representative inputs |
| `CODEX-STORY:REQ-001` | `docs/stories/codex-story/evidence/ba-ii-plus-calculator.png` | verification: CODEX-STORY:AC-001 | evidence | Screenshot shows the Financial-mode screen and keypad modeled on the reference |
| `CODEX-STORY:REQ-002` | `src/components/FinancialCalculator.jsx` | `src/components/FinancialCalculator.test.jsx` | new | Number entry, sign/clear controls, and arithmetic operations are available on the BA II Plus-style keypad |
| `CODEX-STORY:REQ-003` | `src/components/FinancialCalculator.jsx`, `src/utils/financialCalculations.js` | `src/components/FinancialCalculator.test.jsx`, `src/utils/financialCalculations.test.js` | new | User can set four TVM values and solve the fifth using the selected payment timing |
| `CODEX-STORY:REQ-004` | `src/components/FinancialCalculator.jsx`, `src/utils/financialCalculations.js` | `src/components/FinancialCalculator.test.jsx`, `src/utils/financialCalculations.test.js` | new | User can enter a cash-flow series and obtain NPV or IRR |
| `CODEX-STORY:REQ-005` | `src/components/FinancialCalculator.jsx`, `src/utils/financialCalculations.js` | `src/components/FinancialCalculator.test.jsx`, `src/utils/financialCalculations.test.js` | new | User can select and calculate each of the seven specified financial ratios |
| `CODEX-STORY:REQ-006` | - | `src/App.test.jsx`, `src/components/FinancialCalculator.test.jsx`, `src/utils/financialCalculations.test.js`, `src/utils/evaluator.test.js` | test-only | `npm test` runs assertions covering every listed calculator behavior and fails on a mismatch |

## Verification contracts

| Criterion | Slot | Method | Witness | Role | Required assurance |
|---|---|---|---|---|---|
| `CODEX-STORY:AC-001` | ba-ii-reference | visual | `docs/stories/codex-story/evidence/ba-ii-plus-calculator.png` | primary | source-bound |

## Supporting files

None. Use the existing `npm test` and `npm run build` scripts without changing the package manifest.

## Constitution articles

None: this Story pinned no constitution.

## Risks and rollback

Numerical solver edge cases (especially an IRR with no convergent root) could produce misleading output; keep the formula helpers pure, test representative convergent cases against independent formula oracles, and never turn a failed solve into a valid-looking number. Changes to shared theme tokens could regress unrelated modes, so keep new device styling scoped to the Financial component and run the existing mode/theme regression suite. If the new view regresses existing financial tools or app modes, revert the Financial component and scoped style changes while retaining the existing utilities and navigation.

## Prior lessons addressed

- K-29095c1206d3 — Plan `npm run build` and `npm test`; the implementation/verification evidence must also record the actual Node/npm runtime and build outcome. No runtime execution evidence is asserted by this plan.
- K-8744752e0e28 — Keep acceptance tests tagged and bind each criterion to its own test results in the retained execution packet; suite totals alone are not criterion evidence.


## Correctness properties

<!-- SFlow prepared one starter row per universal requirement. Fill the input domain and plain helper function, or change Kind to `example: <reason>` / `not-applicable: <reason>`. Shapes: round-trip, invariant, reference-oracle, metamorphic, invalid-input-rejection, action-sequence. -->
| Property | Validates | Kind | Input domain | Invariant |
| --- | --- | --- | --- | --- |
| P1 | `CODEX-STORY:AC-002` | property | finite operands with a nonzero divisor; helper `evaluateExpression` | Each arithmetic key on the Financial keypad delegates to the existing evaluator and agrees with the arithmetic oracle within floating-point tolerance. |
| P2 | `CODEX-STORY:AC-004` | property | finite ordered cash flows with a sign change and a convergent root; helper function `calculateIRR` | NPV evaluated at the returned IRR is approximately zero. |
| P3 | `CODEX-STORY:AC-005` | property | finite statement values with positive, nonzero denominators; helper `calculateFinancialRatio` | Each ratio helper agrees with its formula oracle. |

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=docs/stories/codex-story/specification/spec.md sha256=17ccbe99fa6d979d5cf96efcba2e7f936abe12071e0dcd6f11c422095b44fffa status=captured projection=approved-summary representation-sha256=sha256:1d0c17d1ab67d674e4c50b2bb4c22eced589ac70253d6a2923cc9064f3ca5da0 brief-sha256=1d0c17d1ab67d674e4c50b2bb4c22eced589ac70253d6a2923cc9064f3ca5da0 expansion=sfref:v1:story:codex-story:c1211861d87cb7ecaf15de92fc00d4bc05e8c3ff95b06647849469e4d8bf6397 -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `codex-story`
- Producer: `specification` generation 1
- Consumer: `planning`
- Source: `docs/stories/codex-story/specification/spec.md`
- Source SHA-256: `17ccbe99fa6d979d5cf96efcba2e7f936abe12071e0dcd6f11c422095b44fffa`

## Summary from “Agent brief”

Build a calculator resembling the user-provided Texas Instruments BA II Plus screenshot. It must support standard arithmetic, time-value-of-money fields and solving, NPV and IRR, plus the financial ratios defined below. Verify these behaviors with npm tests; treat the attached image as the visual reference.

## Actors

The calculator user enters values and invokes calculations. No additional roles or authority levels are in scope.

## User scenarios

### S1 — Use the calculator interface

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator is open.

- **Given** the calculator is open
  **When** the user enters operands and chooses an arithmetic operation
  **Then** the display shows the calculated result and the visible keypad layout resembles the attached BA II Plus reference.

### S2 — Solve a time-value-of-money problem

**Priority:** P1
**Actor:** Calculator user
**Context:** The user has values for a time-value-of-money calculation.

- **Given** values for any four of N, I/Y, PV, PMT, and FV
  **When** the user selects the remaining field to solve
  **Then** the calculator displays the value satisfying the standard time-value-of-money equation for the entered period and payment timing.

### S3 — Calculate cash-flow results and financial ratios

**Priority:** P1
**Actor:** Calculator user
**Context:** The user has an ordered cash-flow series or the financial statement values required by a ratio.

- **Given** an ordered cash-flow series and a discount rate
  **When** the user requests NPV or IRR
  **Then** the calculator displays the corresponding net present value or internal rate of return.

- **Given** the required financial statement values
  **When** the user selects a supported ratio
  **Then** the calculator displays that ratio according to its defined formula.

## Failure and empty states

- **Empty:** A new calculation has no user-entered values; no default numeric result is specified.
- **Failure:** Invalid or insufficient inputs must not be presented as a valid financial result; exact error wording and presentation are unspecified.
- **Partial:** Persistence and partial completion across calculations are not specified.

## Permissions

Not applicable: this single-user calculator has no role-based permissions or account authority in scope.

## Boundary conditions

No numeric limits, input-size limits, or timeouts were specified. The calculation fields and supported ratios are listed below; invalid-input presentation remains unspecified.

## Requirements

- The calculator presents a screen and keypad modeled on the user-attached BA II Plus image, including its visible key arrangement and labels. *(S1)* [CODEX-STORY:REQ-001]
- The user can enter numbers, change sign, clear the current entry, and perform addition, subtraction, multiplication, and division, with the result shown on the calculator display. *(S1)* [CODEX-STORY:REQ-002]
- The user can set N, I/Y, PV, PMT, and FV and solve any one field from the other four using the standard time-value-of-money equation, period rate, and payment timing. *(S2)* [CODEX-STORY:REQ-003]
- The user can calculate NPV and IRR for an entered ordered cash-flow series; NPV uses the entered discount rate and IRR is the rate that makes NPV zero. *(S3)* [CODEX-STORY:REQ-004]
- The calculator provides these ratios using the stated definitions: current ratio = current assets / current liabilities; quick ratio = (cash + marketable securities + accounts receivable) / current liabilities; debt-to-equity = total liabilities / shareholders' equity; gross margin = (revenue - cost of goods sold) / revenue; net profit margin = net income / revenue; ROA = net income / average total assets; ROE = net income / average shareholders' equity. *(S3)* [CODEX-STORY:REQ-005]
- The npm test suite includes automated assertions for the listed arithmetic, time-value-of-money, NPV, IRR, and ratio outcomes and reports success only when those assertions pass. This covers the pinned “- npm tests” statement [scope:SRI-672815fca85c]. *(S3)* [CODEX-STORY:REQ-006]

- The interface is visually consistent with the attached BA II Plus screenshot, and representative arithmetic and financial-calculation inputs produce the expected results. *(S1, S2, S3)* [CODEX-STORY:AC-001]
- For representative operands, each of addition, subtraction, multiplication, and division displays the mathematically correct result. *(S1)* [CODEX-STORY:AC-002]
- With N=2, I/Y=10% per period, PV=-1000, PMT=0, and end-of-period timing, solving FV returns 1210; solving any selected field uses the same standard equation. *(S2)* [CODEX-STORY:AC-003]
- For an ordered cash-flow series, NPV equals the sum of each cash flow discounted to period zero at the entered rate, and IRR is a rate for which that NPV is zero. *(S3)* [CODEX-STORY:AC-004]
- Each ratio result matches its formula in REQ-005 for representative inputs with nonzero denominators. *(S3)* [CODEX-STORY:AC-005]

## Non-functional requirements

None for this change.

## Assumptions

The supplied screenshot is the intended visual reference. The specified calculator behavior follows the standard definitions stated in REQ-003 through REQ-005; no additional BA II Plus functions are implied.

## Out of scope

Functions visible in the reference image but not explicitly included above (such as amortization, bond, depreciation, date, statistical, breakeven, and memory functions) are out of scope. Persistent storage and account features are also out of scope.

> Exact source expansion: `sfref:v1:story:codex-story:c1211861d87cb7ecaf15de92fc00d4bc05e8c3ff95b06647849469e4d8bf6397`. Use `singularity-flow show sfref:v1:story:codex-story:c1211861d87cb7ecaf15de92fc00d4bc05e8c3ff95b06647849469e4d8bf6397 --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->
