# Implementation plan — gem-1

## Agent brief

Make the TVM calculator the app's initial screen while keeping Standard, Scientific, Converter, and Grapher modes available through existing navigation. Add a dedicated TVM panel to FinancialCalculator and a pure utility for solving N, I/Y, PV, PMT, or FV from the other four values. Use per-period I/Y, end-of-period PMT, and opposite-sign cash flows. Verify calculations and UI behavior with Vitest, retain the existing `npm test` suite as the acceptance check, build with `npm run build`, and capture the rendered screen for the visual criterion.

## Approach

Extend the existing Financial mode rather than replacing the calculator application or introducing another financial package. Add a focused TVM view and a side-effect-free solver so the five-variable calculation can be tested independently. Set the initial app mode to Financial/TVM per the user's planning clarification, without removing existing modes or the current EMI, compound-interest, and tip tools. Apply the screenshot-inspired device frame, LCD, and grouped keypad styles in a component-scoped stylesheet. Treat I/Y as the rate for each period, use end-of-period payments only, and require opposite signs for present/future value and payment cash flows. Do not add persistence, BGN timing, or other advanced financial functions.

## Affected surfaces

The change is limited to the React app entry mode, the existing Financial mode, a dedicated TVM UI and solver, their tests, and retained visual evidence. Calculations remain local to the UI; no external API, persistence, dependency, or data-contract change is planned.

| Surface | Change | Serves |
|---|---|---|
| `src/App.jsx` | Start in Financial mode; keep the existing mode navigation and other modes usable | [GEM-1:REQ-002] |
| `src/components/FinancialCalculator.jsx` | Make the TVM calculator the initial financial subview and retain EMI, compound-interest, and tip subviews | [GEM-1:REQ-001] |
| `src/components/TimeValueCalculator.jsx` | Add the TVM inputs, target selection, calculate action, and result display | [GEM-1:REQ-001] |
| `src/components/TimeValueCalculator.css` | Add scoped portrait calculator, LCD, and grouped-key styling | [GEM-1:REQ-002] |
| `src/utils/tvm.js` | Add the pure per-period TVM solver | [GEM-1:REQ-001] |
| `src/components/TimeValueCalculator.test.jsx` | Verify user input, target selection, and displayed calculation result | [GEM-1:REQ-001] |
| `src/utils/tvm.test.js` | Verify solving each TVM variable, including zero-rate cases and cash-flow signs | [GEM-1:REQ-001] |
| `src/App.test.jsx` | Verify initial TVM mode and continued access to existing modes | [GEM-1:REQ-002] |
| `docs/stories/gem-1/evidence/tvm-calculator.png` | Retain the screenshot used for the visual acceptance review | [GEM-1:AC-002] |

## Sequencing

1. Implement and unit-test the pure TVM solver using the clarified per-period rate, end-of-period payment, and opposite-sign cash-flow conventions.
2. Build the TVM panel and its interaction tests; add it to FinancialCalculator while retaining its current subviews.
3. Make Financial/TVM the initial screen, preserve navigation to other modes, and add an app-level regression test.
4. Run `npm test` and `npm run build`; capture the rendered initial screen for visual review and retain it at the evidence path in the AC-002 row.

## Test strategy

Prove TVM behavior with focused unit and component tests. Run the existing full `npm test` script for AC-001 and `npm run build` as a build check. Capture a browser screenshot of the initial TVM screen for AC-002; retain the reviewed copy at the evidence path, not in a test-run output directory.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `GEM-1:AC-001` | - | `src/App.test.jsx`, `src/build.test.js`, `src/utils/evaluator.test.js`, `src/utils/tvm.test.js`, `src/components/TimeValueCalculator.test.jsx` | test-only | The existing `npm test` script completes successfully. |
| `GEM-1:AC-002` | `docs/stories/gem-1/evidence/tvm-calculator.png` | verification: GEM-1:AC-002 | evidence | The retained screenshot shows the portrait calculator display and grouped labeled keypad corresponding to the supplied reference. |
| `GEM-1:REQ-001` | `src/components/FinancialCalculator.jsx`, `src/components/TimeValueCalculator.jsx`, `src/utils/tvm.js` | `src/components/TimeValueCalculator.test.jsx`, `src/utils/tvm.test.js` | modified | The user enters four TVM values, selects the fifth variable, and sees its computed value. |
| `GEM-1:REQ-002` | `src/App.jsx`, `src/components/FinancialCalculator.jsx`, `src/components/TimeValueCalculator.jsx`, `src/components/TimeValueCalculator.css` | `src/components/TimeValueCalculator.test.jsx` | modified | The app opens to the screenshot-inspired TVM calculator and retains navigation to its other modes. |

## Verification contracts

| Criterion | Slot | Method | Witness | Role | Required assurance |
|---|---|---|---|---|---|
| `GEM-1:AC-001` | npm-test | test | `src/App.test.jsx` | primary | exact-local-observed |
| `GEM-1:AC-002` | calculator-screen | visual | `TVM calculator screen at initial app load` | primary | source-bound |

| Criterion | Slot | Method | Witness | Role | Required assurance |
|---|---|---|---|---|---|
| `GEM-1:AC-001` | npm-test | test | `src/App.test.jsx` | primary | exact-local-observed |
| `GEM-1:AC-002` | calculator-screen | visual | `TVM calculator screen at initial app load` | primary | source-bound |

## Supporting files

None. No package, lockfile, test-runner, or CI configuration changes are planned.

## Constitution articles

None: this Story pinned no constitution.

## Risks and rollback

TVM sign or rate-period mistakes can produce plausible but incorrect answers; isolate the solver and test every solved variable with known values, including zero interest. Switching the initial mode may affect existing expectations, so retain all existing modes and verify their navigation in `src/App.test.jsx`. Styling may not match the supplied portrait reference at narrow or wide viewports; review the captured screen and adjust only the scoped TVM stylesheet. If a regression appears, revert the TVM panel/default-mode changes while preserving the existing financial tools and app modes.

## Prior lessons addressed

- `K-29095c1206d3`: record the runtime and actual build outcome during governed execution; this plan schedules `npm run build`.
- `K-8744752e0e28`: bind each TVM criterion to its focused test files and retain the full suite's governed results, rather than relying on aggregate counts alone.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=docs/stories/gem-1/specification/spec.md sha256=fd45f0cabbb7d78ab51567bf4d096ce5aaec849a44b173d1ee60866138b27283 status=captured projection=approved-summary representation-sha256=sha256:1b99cbd448008124737daf9863a59e4db1bcc9eb2fd9394492d192252eaabb16 brief-sha256=1b99cbd448008124737daf9863a59e4db1bcc9eb2fd9394492d192252eaabb16 expansion=sfref:v1:story:gem-1:4701ccd943f9c63b5b7cafd8e7373012d6e2327eee5ea2bb1a6f423cf5035e32 -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `gem-1`
- Producer: `specification` generation 1
- Consumer: `planning`
- Source: `docs/stories/gem-1/specification/spec.md`
- Source SHA-256: `fd45f0cabbb7d78ab51567bf4d096ce5aaec849a44b173d1ee60866138b27283`

## Summary from “Agent brief”

Create a user-facing financial calculator inspired by the supplied Texas Instruments BA II Plus screenshot. It supports time-value calculations for N, I/Y, PV, PMT, and FV: the user enters four known values, selects the unknown, and calculates the result. The interface follows the screenshot's portrait calculator layout, with a display and grouped labeled keys. The repository's existing `npm test` script must pass. Advanced financial functions and behaviors not confirmed by the user are outside this specification.

## Actors

The calculator user may enter financial values, select a time-value variable to solve, and view the result. No separate privileged role is specified.

## User scenarios

### S1 — Solve for a time-value variable

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator is open and the user has four known values for N, I/Y, PV, PMT, and FV.

- **Given** four of the five time-value values are entered
  **When** the user selects the remaining variable and calculates
  **Then** the calculator displays the computed value for that variable

### S2 — Run the repository test suite

**Priority:** P2
**Actor:** Project maintainer
**Context:** The calculator change is present in the repository.

- **Given** the repository's existing `npm test` script is available
  **When** the maintainer runs it
  **Then** the script completes successfully

## Failure and empty states

- **Empty:** No previously entered or saved values are required to begin a calculation.
- **Failure:** No external service dependency or specific invalid-input error behavior is established by the available requirements.
- **Partial:** Not applicable: the requested calculation produces one result from the supplied values.

## Permissions

Not applicable: no privileged actions or role-specific access are specified; the calculator is for its user.

## Boundary conditions

No numeric input limits, display precision, rounding rules, or response-time thresholds are specified. The supported time-value variables are N, I/Y, PV, PMT, and FV.

## Requirements

- The user can enter values for four of N, I/Y, PV, PMT, and FV, select the fifth variable to solve, and view its calculated value. *(S1)* [GEM-1:REQ-001]
- The calculator interface presents a portrait calculator-inspired arrangement with a display above grouped, labeled keys, using the supplied screenshot as its visual reference. *(S1)* [GEM-1:REQ-002]

- The repository's existing `npm test` script completes successfully; this covers the pinned test-suite obligation [scope:SRI-672815fca85c]. *(S2)* [GEM-1:AC-001]
- A screenshot of the rendered calculator shows the portrait display-and-keypad arrangement and grouped labels corresponding to the supplied reference. *(S1)* [GEM-1:AC-002]

## Non-functional requirements

None specified for this change.

## Assumptions

The calculator is a user-facing interface, and a time-value calculation solves one selected variable from the other four. Payment timing, financial sign conventions, rate/period conversion, precision, and rounding are not specified.

## Out of scope

NPV, IRR, amortization, bond calculations, data persistence, and other advanced financial functions are not included in the confirmed functional scope. The requirements do not prescribe exact branding, numeric limits, or unconfirmed financial conventions.

> Exact source expansion: `sfref:v1:story:gem-1:4701ccd943f9c63b5b7cafd8e7373012d6e2327eee5ea2bb1a6f423cf5035e32`. Use `singularity-flow show sfref:v1:story:gem-1:4701ccd943f9c63b5b7cafd8e7373012d6e2327eee5ea2bb1a6f423cf5035e32 --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->
