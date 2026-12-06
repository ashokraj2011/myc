<!-- singularity-flow:record-document sha256:6bc306f51a77084333b2100bfc1eee3cd2f99f4a558cb46889138078d7d66eab -->
# bs-calc — Verification Evidence

> Written by SFlow from its records. Leave it as it is: SFlow writes it again from those records when this step is published.

## Agent brief

5 of 6 requirements verified; 1 of 1 test run passed; 1 requirement with a weak test. Recommendation: hold the release until 1 requirement is verified or decided.

## Commands and environment

| Command | Step | Run | Result | Tests | Environment |
|---|---|---|---|---|---|
| `.-node-tests` | implementation, reused by verification on unchanged code | `TA-e46fd65904f50c0f80a2` | passed | 45 passed, 0 failed, 0 skipped | node 26.12.0, darwin, arm64 |

Verification ran the repository's tests itself, or reused a run on unchanged code, when it was published.

## Acceptance and specification results

| Clause | Test evidence | Source | Result |
|---|---|---|---|
| `BS-CALC:REQ-001` | through `BS-CALC:AC-001` | `src/App.jsx`, `src/components/BAIICalculator.jsx`, `src/index.css` | verified |
| `BS-CALC:REQ-002` | planned tests `src/App.test.jsx`, `src/components/BAIICalculator.test.jsx`, `src/utils/evaluator.test.js` | `src/App.jsx`, `src/components/BAIICalculator.jsx`, `src/utils/evaluator.js` | verified |
| `BS-CALC:REQ-003` | planned tests `src/components/BAIICalculator.test.jsx`, `src/utils/evaluator.test.js` | `src/components/BAIICalculator.jsx`, `src/index.css`, `src/utils/evaluator.js` | verified |
| `BS-CALC:REQ-004` | planned tests `src/App.test.jsx`, `src/components/BAIICalculator.test.jsx`, `src/utils/evaluator.test.js` | `src/App.jsx`, `src/components/BAIICalculator.jsx`, `src/components/FinancialCalculator.jsx`, `src/index.css`, `src/utils/evaluator.js` | verified |
| `BS-CALC:AC-001` | visual sign-off `WIT-001` (`docs/stories/bs-calc/evidence/ba-ii-plus-default.png`), confirmed by a person | `docs/stories/bs-calc/evidence/ba-ii-plus-default.png` | verified |
| `BS-CALC:AC-002` | no tagged test | no source path | missing |

Statements of the Story's sources that its scope decisions keep out of its clauses:

- `DOC-001`, informative: Screenshot 2026 12 06 at 9.53.21 AM is attached (kept on one machine)

A source tag binds a requirement to its code; only a test result or a person's recorded sign-off above verifies it.

## Negative, regression, security, and non-functional checks

- Scanners: 3 existing finding(s) on lines this Story did not change count for nothing.
- Tests: BS-CALC:AC-002: no test proves it
- Failed runs: none.
- Residual risk: `BS-CALC:AC-002` reads missing

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=docs/stories/bs-calc/specification/spec.md sha256=439a426ec47c66f3e31db997bd9c8c981eabfc8f021ee486d926d8d40aa9f54a status=captured projection=approved-summary representation-sha256=sha256:c4e536a3468fa43f33c683d7f5ac5473c388f4e620f08e9de5491e40a21a4a87 brief-sha256=c4e536a3468fa43f33c683d7f5ac5473c388f4e620f08e9de5491e40a21a4a87 expansion=sfref:v1:story:bs-calc:0c6b0eaf19608e0ff99c6f65cfdd5037faff311a5c21ec931bf4042e152b2b2c -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `bs-calc`
- Producer: `specification` generation 1
- Consumer: `verification`
- Source: `docs/stories/bs-calc/specification/spec.md`
- Source SHA-256: `439a426ec47c66f3e31db997bd9c8c981eabfc8f021ee486d926d8d40aa9f54a`

## Summary from “Agent brief”

Create a calculator in the existing project interface modeled on the supplied Texas Instruments BA II Plus image. A calculator user must be able to enter values, perform basic arithmetic, and use the scientific and financial/data-oriented functions represented by the visible controls. The interface should resemble the reference display and keypad. The project's npm tests must verify key calculations and their visible results or state. No privileged roles, extra limits, or additional non-functional requirements were specified.

## Actors

The calculator user may enter values, perform calculations, and edit or clear calculator input. No other actors or authority levels are specified.

## User scenarios

### S1 — Use the calculator for a calculation

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator is open in the existing project interface.

- **Given** the calculator is ready for input
  **When** the user enters numbers and chooses a basic arithmetic operation and equals
  **Then** the calculator displays the resulting value.

- **Given** the calculator is ready for input
  **When** the user enters a decimal value or changes its sign
  **Then** the displayed entry reflects that input.

### S2 — Use a labeled BA II Plus function

**Priority:** P2
**Actor:** Calculator user
**Context:** The calculator is open in the existing project interface.

- **Given** the calculator is ready for input
  **When** the user selects a scientific or financial function shown on the reference calculator and supplies its required input
  **Then** the calculator displays the function's calculated result.

- **Given** the user has entered a value or intermediate calculation
  **When** the user clears or edits the entry using the corresponding visible control
  **Then** the displayed entry or calculation state reflects that action.

## Failure and empty states

- **Empty:** On first opening, the calculator is ready for a numeric entry and shows no prior calculation result.
- **Failure:** No dependency or failure behavior is specified by the pinned sources; do not add an invented error message or dependency state.
- **Partial:** No partial-operation behavior is specified by the pinned sources.

## Permissions

Not applicable: the pinned sources describe a calculator user and no privileged roles or restricted actions.

## Boundary conditions

No numeric limits, input sizes, or timeouts are specified by the pinned sources.

## Requirements

- The existing project interface presents a calculator modeled on the reference image's BA II Plus calculator, including its calculator display and visible keypad arrangement. *(S1, S2)* [BS-CALC:REQ-001]
- The user can enter numeric values, including decimal values, change the sign, clear or edit an entry, and perform the basic arithmetic operations shown in the reference image; the displayed result reflects the entered operation. *(S1)* [BS-CALC:REQ-002]
- The visible scientific controls on the reference image (including percent, square root, square, reciprocal, power, parentheses, trigonometric, logarithmic, hyperbolic, inverse, factorial and combinatorial controls) perform their correspondingly labeled calculations and display the result. *(S2)* [BS-CALC:REQ-003]
- The visible financial and data-oriented controls on the reference image (including N, I/Y, PV, PMT, FV, CF, NPV, IRR, amortization, depreciation, statistics, bond and date controls) perform their correspondingly labeled calculations or operation on entered values and display the result. *(S2)* [BS-CALC:REQ-004]

- The calculator's display and keypad arrangement visibly resemble the supplied BA II Plus reference image. *(S1, S2)* [BS-CALC:AC-001]
- The project's `npm tests` verify key calculations within the agreed calculator scope and assert the resulting visible value or state. [scope:SRI-672815fca85c] *(S1, S2)* [BS-CALC:AC-002]

## Non-functional requirements

None for this change; no non-functional requirement was specified.

## Assumptions

The existing project provides the application interface and npm test setup to which this calculator change will be added.

## Out of scope

The Story does not request additional calculator features, operating modes, exact error messages, numerical precision or input limits beyond the controls and outcome described here.

> Exact source expansion: `sfref:v1:story:bs-calc:0c6b0eaf19608e0ff99c6f65cfdd5037faff311a5c21ec931bf4042e152b2b2c`. Use `singularity-flow show sfref:v1:story:bs-calc:0c6b0eaf19608e0ff99c6f65cfdd5037faff311a5c21ec931bf4042e152b2b2c --section "<heading>"` only when exact wording is needed.

## Approved phase input: planning

<!-- source=docs/stories/bs-calc/planning/plan.md sha256=aec2903798e3f4b01cddcda72a2be1a27866012030cae9e5371d175a374da37a status=captured projection=approved-summary representation-sha256=sha256:aab0ea53c9ba5730da93124087d51c88da2d45a7e9c13b19b8b566337679c0a8 brief-sha256=aab0ea53c9ba5730da93124087d51c88da2d45a7e9c13b19b8b566337679c0a8 expansion=sfref:v1:story:bs-calc:23affa8516f507b7494f2fc0e8894760651531f50fd64d4e52bae79e33b6f3a3 -->

# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `bs-calc`
- Producer: `planning` generation 1
- Consumer: `verification`
- Source: `docs/stories/bs-calc/planning/plan.md`
- Source SHA-256: `aec2903798e3f4b01cddcda72a2be1a27866012030cae9e5371d175a374da37a`

## Summary from “Agent brief”

Keep the existing React/Vite application and integrate a BA II Plus-style calculator as its default calculator surface, while retaining the existing converter, grapher, and other modes. Rework the calculator display/keypad, add the visible scientific and financial controls, and extend pure calculation helpers for TVM settings and cash-flow NPV/IRR. Use focused Vitest component and helper tests for basic, scientific, and financial calculations and displayed results, plus a retained browser screenshot for visual comparison. Main risks are gaps between the broad visible key set and current functionality, and financial calculation errors; isolate arithmetic in testable helpers and verify against known examples and round-trip properties.

## Test strategy

Use the existing Vitest suite and exact path mappings below. `npm test` runs Vitest; `npm run build` validates the Vite production build. Calculator tests assert key calculations and their displayed values/state. The visual criterion uses a retained screenshot captured by the browser runner and copied once to the Story evidence path; inspect it against DOC-001 and keep human visual acceptance separate.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `BS-CALC:AC-001` | `docs/stories/bs-calc/evidence/ba-ii-plus-default.png` | verification: BS-CALC:AC-001 | evidence | Retained image shows the calculator display and keypad arrangement for review against DOC-001. |
| `BS-CALC:AC-002` | - | `src/components/BAIICalculator.test.jsx`, `src/utils/evaluator.test.js`, `src/App.test.jsx` | test-only | Vitest verifies representative key calculations and asserts the resulting displayed value or state. |
| `BS-CALC:REQ-001` | `src/App.jsx`, `src/components/BAIICalculator.jsx`, `src/index.css` | verification: BS-CALC:AC-001 | modified | The default calculator view presents the BA II Plus display and visible keypad arrangement. |
| `BS-CALC:REQ-002` | `src/App.jsx`, `src/components/BAIICalculator.jsx`, `src/utils/evaluator.js` | `src/components/BAIICalculator.test.jsx`, `src/utils/evaluator.test.js`, `src/App.test.jsx` | modified | Numeric entry, sign/edit/clear actions, arithmetic, and displayed results work. |
| `BS-CALC:REQ-003` | `src/components/BAIICalculator.jsx`, `src/utils/evaluator.js`, `src/index.css` | `src/components/BAIICalculator.test.jsx`, `src/utils/evaluator.test.js` | modified | Visible scientific controls invoke their corresponding operations and display results. |
| `BS-CALC:REQ-004` | `src/App.jsx`, `src/components/BAIICalculator.jsx`, `src/components/FinancialCalculator.jsx`, `src/utils/evaluator.js`, `src/index.css` | `src/components/BAIICalculator.test.jsx`, `src/utils/evaluator.test.js`, `src/App.test.jsx` | modified | Visible financial/data controls, including TVM settings and cash-flow NPV/IRR, produce displayed results. |

## Risks and rollback

Risk: the screenshot's dense primary/shifted keypad and multiple financial workflows could be incompletely mapped. Detect omissions by tracing each visible key label to a UI action and a helper/UI test; compare the retained screenshot with DOC-001. Risk: TVM/payment timing or cash-flow behavior may be mathematically wrong; detect with known input/output examples and round-trip properties on pure helpers. Risk: changing the default calculator surface may disrupt existing modes; retain their navigation and verify mode switching with `src/App.test.jsx`. Roll back by reverting only the BA II Plus integration, helper/UI additions, and related styles/tests, leaving existing modes and shared infrastructure intact.

> Exact source expansion: `sfref:v1:story:bs-calc:23affa8516f507b7494f2fc0e8894760651531f50fd64d4e52bae79e33b6f3a3`. Use `singularity-flow show sfref:v1:story:bs-calc:23affa8516f507b7494f2fc0e8894760651531f50fd64d4e52bae79e33b6f3a3 --section "<heading>"` only when exact wording is needed.

## Approved phase input: implementation

<!-- source=docs/stories/bs-calc/implementation/implementation-summary.md sha256=c4310e7f4246a8c0e93fa5822830cba9fd96e1d55cbd089efb3f7ae465b4a005 status=captured projection=approved-summary representation-sha256=sha256:790c7c3c2aaa897f65488387e72cf278e94ff8e0c1d9f0d4b505b7da2fcf15d2 brief-sha256=790c7c3c2aaa897f65488387e72cf278e94ff8e0c1d9f0d4b505b7da2fcf15d2 expansion=sfref:v1:story:bs-calc:e92833fdd2e019462204bebd60c6882e7da4a80a12a8de3d0294f395316a29f6 -->

# Approved agent brief — Implementation

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `bs-calc`
- Producer: `implementation` generation 1
- Consumer: `verification`
- Source: `docs/stories/bs-calc/implementation/implementation-summary.md`
- Source SHA-256: `c4310e7f4246a8c0e93fa5822830cba9fd96e1d55cbd089efb3f7ae465b4a005`

## Summary from “Agent brief”

Integrated a BA II Plus-style calculator into the existing app and implemented the visible scientific and financial workflows while retaining the other modes. Added UI and deterministic calculation tests plus a reviewed default-screen screenshot. The local test environment uses Node 22.14.0 via `.nvmrc`; the repository-wide lint command still reports errors in untouched files.

## Changed components and decisions

- `src/App.jsx` — makes the BA II Plus surface the default and routes its input and financial controls while preserving other app modes (`@clause:BS-CALC:REQ-001`, `REQ-002`, `REQ-004`).
- `src/components/BAIICalculator.jsx` and `src/index.css` — add the calculator display, primary/shifted keypad, keyboard support, and reference-inspired styling (`@clause:BS-CALC:REQ-001`, `REQ-002`, `REQ-003`, `REQ-004`).
- `src/utils/evaluator.js` and `src/components/FinancialCalculator.jsx` — add scientific-expression traceability, TVM solving/settings, cash-flow NPV/IRR, and the labeled finance/data workflows (`@clause:BS-CALC:REQ-003`, `REQ-004`). TVM solves one missing variable; NPV treats the first cash flow as period zero and IRR returns an annual percentage.
- `src/App.test.jsx`, `src/components/BAIICalculator.test.jsx`, and `src/utils/evaluator.test.js` — cover calculator UI and display, fresh entry after scientific operations, clear-sound branching, the nCr factorial boundary, financial helpers, and seeded scientific/TVM round-trip properties with boundary classes (`@ac:BS-CALC:AC-001`, `AC-002`, `REQ-002`, `REQ-003`, `REQ-004`).
- `docs/stories/bs-calc/evidence/ba-ii-plus-default.png` — captured the default screen with Playwright/Chrome and inspected it against DOC-001. Not applicable: binary visual evidence has no source-code tag.

### Changes outside the plan

- `.nvmrc` — SFlow pinned Node 22.14.0 because the default Node 26.12.0 breaks Vitest localStorage behavior in this environment; retained as generated, with no silent removal.

## Tests and operational notes

- `PATH=/opt/homebrew/opt/node@22/bin:$PATH npm test -- --run` — passed: 45 tests across 4 files.
- Targeted calculator tests (`src/utils/evaluator.test.js`, `src/components/BAIICalculator.test.jsx`) — passed: 26 tests across 2 files.
- `PATH=/opt/homebrew/opt/node@22/bin:$PATH npm run build` — passed; Vite reports the existing-sized bundle exceeds its 500 kB advisory threshold.
- Targeted ESLint on the changed calculator test files passed. CSS is not covered by the ESLint configuration. `npm run lint` remains blocked by 15 errors in untouched existing components/utilities; these were not broadened into this Story.
- Node 22.14.0 is required for local Vitest runs in this environment. The required screenshot is retained at the evidence path above; visual acceptance remains a reviewer decision.

> Exact source expansion: `sfref:v1:story:bs-calc:e92833fdd2e019462204bebd60c6882e7da4a80a12a8de3d0294f395316a29f6`. Use `singularity-flow show sfref:v1:story:bs-calc:e92833fdd2e019462204bebd60c6882e7da4a80a12a8de3d0294f395316a29f6 --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->
