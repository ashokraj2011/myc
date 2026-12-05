<!-- singularity-flow:record-document sha256:fc7c43b8f54c33dc51f0e114069dfd5042c175fa4ab10f053941ca6d0527ff02 -->
# cfa-branch — Verification Evidence

> Written by SFlow from its records. Leave it as it is: SFlow writes it again from those records when this step is published.

## Agent brief

6 of 6 requirements verified; 1 of 1 test run passed. Recommendation: release: every requirement is verified by a passing run.

## Commands and environment

| Command | Step | Run | Result | Tests | Environment |
|---|---|---|---|---|---|
| `.-node-tests` | implementation, reused by verification on unchanged code | `TA-2fed484dc5ecdd68e26a` | passed | 42 passed, 0 failed, 0 skipped | node 26.12.0, darwin, arm64 |

Verification ran the repository's tests itself, or reused a run on unchanged code, when it was published.

## Acceptance and specification results

| Clause | Test evidence | Source | Result |
|---|---|---|---|
| `CFA-BRANCH:REQ-001` | planned test `src/utils/evaluator.test.js` | `src/components/ScientificKeypad.jsx`, `src/utils/evaluator.js` | verified |
| `CFA-BRANCH:REQ-002` | planned test `src/App.test.jsx` (run `TA-2fed484dc5ecdd68e26a`: passed) | `src/App.jsx`, `src/components/StandardKeypad.jsx` | verified |
| `CFA-BRANCH:REQ-003` | planned test `src/utils/evaluator.test.js` | `src/App.jsx`, `src/utils/evaluator.js` | verified |
| `CFA-BRANCH:REQ-004` | planned tests `src/App.test.jsx` (run `TA-2fed484dc5ecdd68e26a`: passed), `src/utils/evaluator.test.js` | `src/App.jsx`, `src/utils/evaluator.js` | verified |
| `CFA-BRANCH:AC-001` | 'CFA operator mappings › keeps empty equals inert and reports invalid expressions without history' in src/App.test.jsx, run `TA-2fed484dc5ecdd68e26a`: passed | `src/App.jsx`, `src/components/ScientificKeypad.jsx`, `src/components/StandardKeypad.jsx`, `src/utils/evaluator.js` | verified |
| `CFA-BRANCH:REQ-005` | planned tests `src/App.test.jsx` (run `TA-2fed484dc5ecdd68e26a`: passed), `src/utils/evaluator.test.js` | no source path | verified |

A source tag binds a requirement to its code; only a test result or a person's recorded sign-off above verifies it.

## Negative, regression, security, and non-functional checks

- Scanners: 1 existing finding(s) on lines this Story did not change count for nothing.
- Tests: every tagged test asserts what it checks.
- Failed runs: none.
- Residual risk: none the records show.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=docs/stories/cfa-branch/specification/spec.md sha256=558514b78c216d5943c4101dbac623311ea7b4e71fbfc81f2d320239d6edcf78 status=captured projection=approved-summary representation-sha256=sha256:b4a03407293f5951913f1cdb34f30ae11ada07854ce7f780cfa6d4f077ec5906 brief-sha256=b4a03407293f5951913f1cdb34f30ae11ada07854ce7f780cfa6d4f077ec5906 expansion=sfref:v1:story:cfa-branch:01abfdb83d99de7922d87bb7858f77e8d31f816aa425bf0474d4970916f09cc9 -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `cfa-branch`
- Producer: `specification` generation 1
- Consumer: `verification`
- Source: `docs/stories/cfa-branch/specification/spec.md`
- Source SHA-256: `558514b78c216d5943c4101dbac623311ea7b4e71fbfc81f2d320239d6edcf78`

## Summary from “Agent brief”

The calculator shall include the complete operator set already represented in the scientific keypad and standard-keypad controls. The user can enter numbers, constants, grouped expressions, trigonometric and inverse-trigonometric functions, logarithms, powers, roots, factorial, absolute value, arithmetic operators, memory controls, percent, negate, clear, backspace, and equals. Each control shall map to the existing expression/evaluation path, and every operator mapping shall have a testable observable result. This Story does not add a new calculator mode or new user roles.

## Actors

- **Calculator user:** May enter expressions and activate any calculator control. This actor needs no special role or permission.
- **Test runner:** May verify operator mappings and evaluation outcomes. It has no UI authority beyond executing and reporting tests.

## User scenarios

### S1 — Enter and evaluate a scientific expression

**Priority:** P1
**Actor:** Calculator user
**Context:** Scientific mode is open and the display has no current expression.

- **Given** no expression is present
  **When** the user selects a scientific function button and supplies its operand
  **Then** the expression includes the corresponding function syntax and equals produces the evaluated result.

- **Given** an expression is partially entered
  **When** the user selects parentheses or the 2nd toggle
  **Then** the expression or alternate function label is updated without clearing unrelated input.

### S2 — Use every keypad operator mapping

**Priority:** P1
**Actor:** Calculator user
**Context:** Standard or scientific keypad controls are visible.

- **Given** a control is displayed
  **When** the user activates that control
  **Then** it performs the action assigned to that control and leaves the display in a valid, observable state.

- **Given** a calculation is complete
  **When** the user activates equals
  **Then** the result is displayed and a successful history entry is retained.

### S3 — Recover from an invalid or incomplete expression

**Priority:** P2
**Actor:** Calculator user
**Context:** An expression cannot be evaluated.

- **Given** the expression is incomplete or invalid
  **When** the user activates equals
  **Then** the calculator displays an error state and does not add a successful history entry.

- **Given** the display is in an error state
  **When** the user activates AC or starts a new expression
  **Then** the expression and result return to normal entry behavior.

## Failure and empty states

- **Empty:** With no expression, equals does not create a result or history entry.
- **Failure:** An invalid, incomplete, non-finite, or out-of-domain expression produces the existing error state and no successful history entry.
- **Partial:** A scientific or inverse function may be inserted before its operand; it remains incomplete until the operand and closing parenthesis are present.

## Permissions

- Calculator and test-runner actions require no application permissions.
- Any actor can see normal expressions and results.
- No role is permitted to bypass validation or suppress evaluation errors.

## Boundary conditions

- The scientific keypad includes parentheses, π, e, sin/cos/tan, sin⁻¹/cos⁻¹/tan⁻¹, log/ln, 10ˣ/eˣ, x², xʸ, square root, factorial, and absolute value.
- The 2nd toggle changes the paired controls: sin to sin⁻¹, cos to cos⁻¹, tan to tan⁻¹, log to 10ˣ, and ln to eˣ.
- The standard keypad includes digits 0-9, decimal point, plus, minus, multiply, divide, percent, negate, equals, clear, backspace, and MC/MR/M+/M- memory controls.
- Invalid, incomplete, NaN, infinite, or out-of-domain evaluations have no successful history entry.
- The configured history limit remains 50 entries; a successful new entry replaces the oldest entry after that limit.

## Requirements

- The scientific keypad shall map each displayed button to the expression syntax expected by the evaluator, including grouped and alternate 2nd-function modes. *(S1)* [CFA-BRANCH:REQ-001] [scope:SRI-026cd3acc287]
- The standard keypad shall map digits, decimal point, arithmetic operators, percent, negate, equals, clear, backspace, and memory controls to observable expression or display behavior. *(S1, S2)* [CFA-BRANCH:REQ-002]
- Angle-based trigonometric functions shall use the selected degree/radian angle unit, and inverse trig functions shall return in the selected mode. *(S1)* [CFA-BRANCH:REQ-003]
- Invalid or incomplete expressions shall produce an error state and shall not be recorded as successful history entries. *(S3)* [CFA-BRANCH:REQ-004]
- Every operator mapping represented by the scientific and standard keypad shall have a passing behavior test covering insertion or execution and the resulting display or result. *(S1, S2)* [CFA-BRANCH:AC-001]

## Non-functional requirements

- None beyond the behavior, reliability, and testability requirements listed above. [CFA-BRANCH:REQ-005]

## Assumptions

- “CFA type operators” is interpreted as the complete operator set visibly implemented by the existing scientific and standard keypads evidenced in the repository.
- Operator behavior is driven by the existing expression and evaluator layer; no new operator syntax or external service is assumed.

## Out of scope

- Adding new operator categories not represented in the existing scientific or standard keypad.
- Redesigning the calculator layout, adding a new mode, or changing the existing history UI.
- Modifying approved pinned Story intent or inventing a replacement meaning for CFA.

> Exact source expansion: `sfref:v1:story:cfa-branch:01abfdb83d99de7922d87bb7858f77e8d31f816aa425bf0474d4970916f09cc9`. Use `singularity-flow show sfref:v1:story:cfa-branch:01abfdb83d99de7922d87bb7858f77e8d31f816aa425bf0474d4970916f09cc9 --section "<heading>"` only when exact wording is needed.

## Approved phase input: planning

<!-- source=docs/stories/cfa-branch/planning/plan.md sha256=3a549ef1534fceb22c6e9b330e661dc2668893df3577a7e854996aff6795a183 status=captured projection=approved-summary representation-sha256=sha256:ae30ab6b0c1f51db1290dff9f823d3af35e32777a45b681973b9c02cef92c01d brief-sha256=ae30ab6b0c1f51db1290dff9f823d3af35e32777a45b681973b9c02cef92c01d expansion=sfref:v1:story:cfa-branch:abe5c5b7e6f6c9946678cdb0f9b2a20cc662b77179db5045fca4d325400fddac -->

# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `cfa-branch`
- Producer: `planning` generation 1
- Consumer: `verification`
- Source: `docs/stories/cfa-branch/planning/plan.md`
- Source SHA-256: `3a549ef1534fceb22c6e9b330e661dc2668893df3577a7e854996aff6795a183`

## Summary from “Agent brief”

Use the existing React keypad callbacks and evaluator rather than introducing a new operator model. Verify or complete button-to-expression mappings, then verify evaluation semantics and error handling through the existing App and evaluator tests. Main risks are the high-complexity App keyboard path, evaluator edge cases, and angle-unit behavior.

## Test strategy

The authoritative proof is automated Vitest behavior coverage, with `npm run build` as a compatibility check. Each row names exact product and test files and preserves the approved test method.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `CFA-BRANCH:AC-001` | `src/components/ScientificKeypad.jsx` `src/components/StandardKeypad.jsx` `src/App.jsx` `src/utils/evaluator.js` | `src/App.test.jsx` `src/utils/evaluator.test.js` | existing | Every displayed operator maps to insertion or execution and produces the expected display or result. |
| `CFA-BRANCH:REQ-001` | `src/components/ScientificKeypad.jsx` `src/utils/evaluator.js` | `src/utils/evaluator.test.js` | existing | Scientific buttons insert expected syntax and evaluate grouped, constant, power/root, factorial, absolute, and 2nd functions. |
| `CFA-BRANCH:REQ-002` | `src/components/StandardKeypad.jsx` `src/App.jsx` | `src/App.test.jsx` | existing | Standard buttons update expression/display state, memory controls operate, and equals records successful results. |
| `CFA-BRANCH:REQ-003` | `src/App.jsx` `src/utils/evaluator.js` | `src/utils/evaluator.test.js` | existing | Trigonometric and inverse-trigonometric results follow the selected degree/radian unit. |
| `CFA-BRANCH:REQ-004` | `src/App.jsx` `src/utils/evaluator.js` | `src/App.test.jsx` `src/utils/evaluator.test.js` | existing | Invalid, incomplete, non-finite, and out-of-domain expressions show an error and create no successful history entry. |
| `CFA-BRANCH:REQ-005` | - | `src/App.test.jsx` `src/utils/evaluator.test.js` | test-only | The listed behavior and reliability constraints are covered by focused tests. |

## Risks and rollback

Potential regressions include incorrect callback values, degree/radian conversion errors, and changed error/history behavior. Detect these with the clause-tagged App and evaluator tests plus `npm run build`; if a test or build fails, restore the smallest changed mapping or evaluator branch and rerun targeted checks. No data migration or external rollback is required.

> Exact source expansion: `sfref:v1:story:cfa-branch:abe5c5b7e6f6c9946678cdb0f9b2a20cc662b77179db5045fca4d325400fddac`. Use `singularity-flow show sfref:v1:story:cfa-branch:abe5c5b7e6f6c9946678cdb0f9b2a20cc662b77179db5045fca4d325400fddac --section "<heading>"` only when exact wording is needed.

## Approved phase input: implementation

<!-- source=docs/stories/cfa-branch/implementation/implementation-summary.md sha256=ce3e0bc76d5cb3017b38133d5e59edc48bb6346cdf564e4befff3a3d0c090906 status=captured projection=approved-summary representation-sha256=sha256:9d1698d46ac397dbea335f5a212596a02ff374bb46c550d83cf0c26d055c0941 brief-sha256=9d1698d46ac397dbea335f5a212596a02ff374bb46c550d83cf0c26d055c0941 expansion=sfref:v1:story:cfa-branch:7875fff885618e01ac63fae320d05e99f6ff8f5f4cf933e272baebb041540e5a -->

# Approved agent brief — Implementation

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `cfa-branch`
- Producer: `implementation` generation 1
- Consumer: `verification`
- Source: `docs/stories/cfa-branch/implementation/implementation-summary.md`
- Source SHA-256: `ce3e0bc76d5cb3017b38133d5e59edc48bb6346cdf564e4befff3a3d0c090906`

## Summary from “Agent brief”

Inverse-trigonometric evaluation now converts radians to degrees when the calculator is in DEG mode, while RAD mode remains unchanged. Focused App and evaluator tests cover scientific mappings, angle semantics, invalid expressions, and empty/history behavior; the governed test runner uses Node 22.14.0 because the shell's Node 26 localStorage path is incompatible with Vitest.

## Changed components and decisions

- `src/utils/evaluator.js` now normalizes `asin`, `acos`, and `atan` results to degrees in DEG mode, satisfying `@clause:cfa-branch:REQ-003` without changing RAD behavior.
- `src/utils/evaluator.test.js` adds `@ac:cfa-branch:AC-001` coverage for inverse angle units and scientific operators including roots, powers, factorial, absolute value, logarithms, and exponentials.
- `src/App.test.jsx` adds `@ac:cfa-branch:AC-001` coverage for scientific button/2nd-function mapping and invalid/empty evaluation behavior.
- The existing keypad components already provided the approved operator callback mappings, so no UI component change was required.

### Changes outside the plan

- `.nvmrc` — pinned by the governed implementation runner to Node 22 for reliable Vitest localStorage behavior.

## Tests and operational notes

Tests: `src/utils/evaluator.test.js` and `src/App.test.jsx`. `PATH=/opt/homebrew/opt/node@22/bin:$PATH npm test -- --reporter=json --outputFile=.sflow/results/node-tests.json` passed 42 tests across 10 suites. `PATH=/opt/homebrew/opt/node@22/bin:$PATH npm run build` passed; Vite emitted only its existing large-chunk advisory. Publication will rerun the governed test command; do not use bare Node 26 for Vitest because its localStorage behavior fails before application assertions.

> Exact source expansion: `sfref:v1:story:cfa-branch:7875fff885618e01ac63fae320d05e99f6ff8f5f4cf933e272baebb041540e5a`. Use `singularity-flow show sfref:v1:story:cfa-branch:7875fff885618e01ac63fae320d05e99f6ff8f5f4cf933e272baebb041540e5a --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->
