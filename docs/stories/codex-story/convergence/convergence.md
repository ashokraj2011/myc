# Convergence — codex-story

> Deterministically rendered from the kernel-owned convergence projection. No model authored this artifact.

## Iteration

- Iteration: **1**
- Projection SHA-256: `825903b87dc993867cf170f126febfe590fb80ffb9cdfa5a91e3a2533638d0dd`
- Reconciliation SHA-256: `f3a4491f7465ca69834979be39ce003bacaf0a48349729cc1bef3e88ec8bb8cd`
- Source target: `688ed37be922bbd8068a138947cf86ec84ad577a`

## Deterministic facts

- **CF-64aa8dd5156e** · absent-observed-claim · CODEX-STORY:REQ-006: the observed claim for CODEX-STORY:REQ-006 records verdict 'partial', so trace evidence is incomplete
- **CF-922548b6c893** · unclaimed-changed-path: src/index.css changed and no observed claim cites it; this is missing trace evidence, not a finding that the change was unplanned

## Settled by the approved plan

These changed paths no claim cites are ones the approved plan already accounts for, so no person is asked about them again.

- **CF-fcfa04dc67b1** · .nvmrc · Settled decision STL-001 · build-configuration: Pinned Node 22 in .nvmrc for Implementation's tests: Node 26.12.0 here breaks tests that use localStorage under Vitest, and Node 22.14.0 is installed.

## Assisted candidates

- No assisted candidates are bound to this iteration.

## Findings and dispositions

| Finding | Item | Clauses | Disposition | Reason |
|---|---|---|---|---|
| GF-074572a87f76 | CF-922548b6c893 | — | accepted-deviation | gghjg gy tjyg |
| GF-12d590a294c5 | CF-64aa8dd5156e | CODEX-STORY:REQ-006 | accepted-deviation | hghghg |

## Unresolved blockers

- None.

## Allowed next actions

- `advance-to-verification`


<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=docs/stories/codex-story/specification/spec.md sha256=17ccbe99fa6d979d5cf96efcba2e7f936abe12071e0dcd6f11c422095b44fffa status=captured projection=approved-summary representation-sha256=sha256:f6741706d5388e9129b5de7383bfa3f20b648f11eb032d712bafcf29a742a349 brief-sha256=f6741706d5388e9129b5de7383bfa3f20b648f11eb032d712bafcf29a742a349 expansion=sfref:v1:story:codex-story:c1211861d87cb7ecaf15de92fc00d4bc05e8c3ff95b06647849469e4d8bf6397 -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `codex-story`
- Producer: `specification` generation 1
- Consumer: `convergence`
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

## Approved phase input: planning

<!-- source=docs/stories/codex-story/planning/plan.md sha256=8e3fde35faed3c33b040ae02ca89dc8ac111d863b5dfb509b5272200cf1dc2b6 status=captured projection=approved-summary representation-sha256=sha256:32edabfd584e46cc028d7e38961158c108534e7b57055a9c344fbc3ceb577615 brief-sha256=32edabfd584e46cc028d7e38961158c108534e7b57055a9c344fbc3ceb577615 expansion=sfref:v1:story:codex-story:ae43db86b75205b046e2cc32362143bc6923cdfa7fa17d7f57e17f542f687ef1 -->

# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `codex-story`
- Producer: `planning` generation 1
- Consumer: `convergence`
- Source: `docs/stories/codex-story/planning/plan.md`
- Source SHA-256: `8e3fde35faed3c33b040ae02ca89dc8ac111d863b5dfb509b5272200cf1dc2b6`

## Summary from “Agent brief”

Extend the existing Financial mode with a BA II Plus-inspired calculator face, including its basic arithmetic keypad, and pure financial calculation helpers, keeping the existing app modes and financial tools intact. Prove arithmetic and financial logic with Vitest unit/component tests, run the existing npm test and build scripts, and retain a screenshot for the approved visual criterion. The main risks are numerical edge cases and regressions in the shared financial view or theme styles.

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

## Risks and rollback

Numerical solver edge cases (especially an IRR with no convergent root) could produce misleading output; keep the formula helpers pure, test representative convergent cases against independent formula oracles, and never turn a failed solve into a valid-looking number. Changes to shared theme tokens could regress unrelated modes, so keep new device styling scoped to the Financial component and run the existing mode/theme regression suite. If the new view regresses existing financial tools or app modes, revert the Financial component and scoped style changes while retaining the existing utilities and navigation.

> Exact source expansion: `sfref:v1:story:codex-story:ae43db86b75205b046e2cc32362143bc6923cdfa7fa17d7f57e17f542f687ef1`. Use `singularity-flow show sfref:v1:story:codex-story:ae43db86b75205b046e2cc32362143bc6923cdfa7fa17d7f57e17f542f687ef1 --section "<heading>"` only when exact wording is needed.

## Approved phase input: implementation

<!-- source=docs/stories/codex-story/implementation/implementation-summary.md sha256=5a5c91a2792a68ce5bec2ad7a4545a4229a5b705971c9cc2918cf639eb0e13fb status=captured projection=approved-summary representation-sha256=sha256:a25ca396387d5c6a79acbe58878f4ffc88b0b58ec6deaf16b07f0b1d1ce6b263 brief-sha256=a25ca396387d5c6a79acbe58878f4ffc88b0b58ec6deaf16b07f0b1d1ce6b263 expansion=sfref:v1:story:codex-story:49d52944c6c143c65b9b358a04ce28b33af7ee3421ef34538625844fb28ae972 -->

# Approved agent brief — Implementation

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `codex-story`
- Producer: `implementation` generation 1
- Consumer: `convergence`
- Source: `docs/stories/codex-story/implementation/implementation-summary.md`
- Source SHA-256: `5a5c91a2792a68ce5bec2ad7a4545a4229a5b705971c9cc2918cf639eb0e13fb`

## Summary from “Agent brief”

Extended Financial mode with a BA II Plus-inspired keypad, TVM solver, cash-flow analysis, and financial-ratio tools while preserving the existing financial utilities. Reusable calculation helpers and tagged Vitest coverage protect the formulas; the retained screenshot shows the Financial view. The IRR solver reports failure when it cannot bracket a root.

## Changed components and decisions

`src/components/FinancialCalculator.jsx` adds the calculator face and arithmetic, TVM, NPV/IRR, and ratio workflows, tagged to `CODEX-STORY:REQ-001` through `CODEX-STORY:REQ-005`; the prior EMI, compound-interest, and tip tools remain available. `src/utils/financialCalculations.js` provides pure TVM, NPV, IRR, and ratio calculations with explicit invalid-input failures, tagged to `CODEX-STORY:REQ-003` through `CODEX-STORY:REQ-005`. The keypad uses the familiar five-column arrangement; the IRR helper uses bracketed bisection and does not report a result if it cannot bracket a root.

### Changes outside the plan

- `src/index.css` — adds scoped styles for the calculator device and its fields; this styling supports the approved visual criterion.
- `.nvmrc` — generated by SFlow to pin Node 22.14.0 for the repository's tests.

## Tests and operational notes

`src/components/FinancialCalculator.test.jsx` covers arithmetic keypad behavior and the TVM, NPV/IRR, and ratio workflows, including a deterministic 200-input arithmetic property check. `src/utils/financialCalculations.test.js` checks TVM, NPV, IRR, and ratio formulas with seeded property checks and boundary/invalid inputs. Full `npm test` passed (5 files, 51 tests) under Node 22.14.0; the focused financial tests passed (2 files, 17 tests). `npm run build` succeeded; Vite reported a 904.57 kB JavaScript chunk above its 500 kB advisory threshold. Browser capture showed Financial mode with zero page errors and was saved at `docs/stories/codex-story/evidence/ba-ii-plus-calculator.png` (430,410 bytes).

> Exact source expansion: `sfref:v1:story:codex-story:49d52944c6c143c65b9b358a04ce28b33af7ee3421ef34538625844fb28ae972`. Use `singularity-flow show sfref:v1:story:codex-story:49d52944c6c143c65b9b358a04ce28b33af7ee3421ef34538625844fb28ae972 --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->
