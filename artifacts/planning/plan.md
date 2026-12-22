# Implementation plan — base-6

## Agent brief

Add a Base 5 selection button available only in Standard mode. On selection, accept conventional base-5 input digits (0–4), interpret entered numerals in radix 5, and display calculated results in radix 5 with at most 10 fractional digits and trailing zeros removed. Base 5 remains selected when returning to Standard mode, while Scientific mode continues to use decimal. The calculator starts in decimal; the button selects Base 5 only and does not toggle back. Keep the change within the Standard calculator UI and expression evaluation/formatting; verify both interaction and radix behavior with clause-tagged Vitest tests. Preserve decimal behavior in all existing paths and record the actual runtime and build outcome during governed execution.

## Approach

Add base-selection state to `App` and pass it to the Standard keypad and expression evaluator. Render a Base 5 button only in Standard mode; activating it sets the retained Standard-mode base to 5. In Base 5, prevent digit keys 5–9 from entering expressions and hide or disable their Standard keypad buttons. When evaluating, parse base-5 numeric tokens to their decimal numeric values before using the existing mathjs evaluator, then convert finite numeric results to base 5 with no more than 10 fractional digits and trim trailing zeros. Keep expression evaluation in Scientific mode and the initial Standard state in decimal. Do not modify global formatting or non-Standard calculator behavior.

The repository has a single React `App` entry, separate Standard and Scientific keypad components, and a shared expression evaluator. Keep the selector in the Standard keypad, mode-aware state and keyboard filtering in `App`, and radix-aware parsing/result formatting in `evaluateExpression`; this reuses the existing calculator flow without adding dependencies or a second expression engine.

## Affected surfaces

| Surface | Change | Serves |
|---|---|---|
| `src/App.jsx` | Retain the Standard-mode radix state, provide a setter to the Standard keypad, pass the effective radix to evaluation, and reject keyboard digits 5–9 only while Standard mode is in Base 5. | [BASE-6:REQ-001] |
| `src/components/StandardKeypad.jsx` | Add the Base 5 selection button and prevent selection of digit keys 5–9 while Base 5 is active. | [BASE-6:REQ-001] |
| `src/utils/evaluator.js` | Add optional radix-aware numeric-token parsing and Base 5 result formatting while preserving the current decimal default and Scientific-mode behavior. | [BASE-6:AC-001] |
| `src/App.test.jsx` | Verify the Standard-mode control, input restrictions, retained Standard setting, and decimal behavior in Scientific mode; tag tests with the full approved clause IDs. | [BASE-6:REQ-001], [BASE-6:AC-001] |
| `src/utils/evaluator.test.js` | Verify Base 5 token interpretation, arithmetic output, fractional precision/trimming, invalid Base 5 digits, and unchanged decimal evaluation; tag tests with the full approved clause IDs. | [BASE-6:AC-001] |

## Sequencing

1. Extend `evaluateExpression` with an opt-in radix path and focused evaluator tests; leave its default decimal behavior unchanged.
2. Add retained Base 5 selection state and mode-sensitive keyboard handling in `App`, then add the button and invalid-digit behavior to `StandardKeypad`.
3. Add App interaction/regression tests for the button, Standard-mode-only scope, and retained Base 5 selection across a Scientific-mode visit.
4. Run the complete Vitest suite and production build; record exact runtime and build outcome in the governed execution evidence.

## Test strategy

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `BASE-6:REQ-001` | `src/App.jsx`, `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | new | Base 5 selection is available in Standard mode only; it selects and retains Base 5, and digits 5–9 cannot be entered in that mode. |
| `BASE-6:AC-001` | - | `src/App.test.jsx`, `src/utils/evaluator.test.js` | test-only | Clause-tagged unit tests establish base-5 input interpretation and result display, the 10-fractional-digit limit and zero trimming, plus unchanged decimal evaluation in Scientific mode. |

Test runner: `npm test -- --run` (Vitest). Build check: `npm run build`. During governed execution, record the actual runtime and build result; expected build outcome is success. Each criterion must be tied to its own test results in the retained execution packet; suite totals alone do not establish clause coverage.

## Correctness properties

| Property | Validates | Kind | Input domain | Function | Invariant |
|---|---|---|---|---|---|
| P1 | `BASE-6:AC-001` | property | Valid expressions with base-5 integer and fractional tokens using digits 0–4 and supported operators | `evaluateExpression` | Evaluating radix-5 tokens yields the same numeric value as the equivalent decimal expression; formatted finite results contain at most 10 fractional radix-5 digits and no trailing fractional zeros. |

## Independent check

```sflow-holdout
{"target":"node-test","source":"src/utils/evaluator.js","function":"evaluateExpression"}
```

## Verification contracts

| Criterion | Slot | Method | Witness | Role | Required assurance |
|---|---|---|---|---|---|
| `BASE-6:AC-001` | app-interaction | test | `src/App.test.jsx` | primary | module-observed |
| `BASE-6:AC-001` | radix-evaluation | test | `src/utils/evaluator.test.js` | supporting | module-observed |

## Supporting files

None: no manifests, lockfiles, CI/runtime configuration, or documentation changes are planned.

## Constitution articles

None: this Story pinned no constitution.

## Risks and rollback

- Changing expression token conversion or output formatting could affect decimal and Scientific calculations. Keep radix handling opt-in, retain the current default decimal evaluator path, and test decimal regressions and mode switching. If regressions appear, revert the radix-specific evaluator and UI changes without changing shared mathjs behavior.
- The 10-digit fractional display cap necessarily rounds or truncates repeating base-5 expansions. Apply the clarified precision consistently and test terminating and repeating values.
- Keyboard input can bypass disabled keypad buttons. Apply the same digit guard to the Standard-mode keyboard handler and verify it with interaction tests.

## Prior lessons addressed

- `K-29095c1206d3`: governed execution records the actual runtime and `npm run build` outcome; the plan expects a successful production build.
- `K-8744752e0e28`: clause-specific tagged tests and criterion-result bindings in the retained execution packet are required; run the tests per criterion and do not infer clause results from suite counts.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=.sflow-state/artifacts/specification/spec.md sha256=7f25927573593ef1f557b255d8202f444495e8b0c75fdcb7f4d7b7d8a7a95951 status=captured projection=approved-summary representation-sha256=sha256:bfe126508ff98a09066138622b49ca8abd08f0792f237670f419e672a389f477 brief-sha256=bfe126508ff98a09066138622b49ca8abd08f0792f237670f419e672a389f477 expansion=sfref:v1:story:base-6:3e93e7810d46220f784a3518d96bbcee3e293d58f987c9da04bc69c49aa0bfd4 -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `base-6`
- Producer: `specification` generation 1
- Consumer: `planning`
- Source: `.sflow-state/artifacts/specification/spec.md`
- Source SHA-256: `7f25927573593ef1f557b255d8202f444495e8b0c75fdcb7f4d7b7d8a7a95951`

## Summary from “Agent brief”

Calculator users need a control to switch the calculator's number base to five. The user clarified that “base 5 operator” means setting the calculator's number base to 5. The change is limited to this UI action and its unit-test coverage; existing calculator behavior outside base selection is unchanged.

## Actors

- Calculator user: selects the base-5 control.

## User scenarios

### S1 — Select base five

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator is available for interaction.

- **Given** the calculator is available
  **When** the user activates the base-5 button
  **Then** the calculator selects number base 5 and uses that base for its existing number input and display behavior.

## Failure and empty states

- **Empty:** No special empty state is specified for selecting a number base.
- **Failure:** No failure behavior is specified by the pinned request; preserve the calculator's existing error behavior.
- **Partial:** Not applicable: selecting a base is one calculator UI action.

## Permissions

Not applicable: the pinned request specifies no roles or access restrictions beyond calculator use.

## Boundary conditions

No numeric limits, alternate base-selection behavior, or boundary cases are specified by the pinned request.

## Requirements

- The calculator presents a button that selects number base 5 when activated. *(S1)* [BASE-6:REQ-001] [scope:SRI-302075ced360]

- Unit tests verify that activating the base-5 button selects base 5 and applies the calculator's existing number input and display behavior in that base. *(S1)* [BASE-6:AC-001]

## Non-functional requirements

None: the pinned request specifies no non-functional requirement.

## Assumptions

- The base-5 button uses the calculator's existing number-base selection behavior; no new arithmetic operation or independent conversion feature is requested.

## Out of scope

- Adding a base-5 arithmetic operator distinct from selecting a number base.
- Changing calculator behavior unrelated to selecting base 5.

> Exact source expansion: `sfref:v1:story:base-6:3e93e7810d46220f784a3518d96bbcee3e293d58f987c9da04bc69c49aa0bfd4`. Use `singularity-flow show sfref:v1:story:base-6:3e93e7810d46220f784a3518d96bbcee3e293d58f987c9da04bc69c49aa0bfd4 --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->

<!-- singularity-flow:planning-clarifications:start -->
## Planning clarifications

> Answers people gave during `planning` (through version 1), recorded with `clarification record`. SFlow writes this block; a new answer is a new clarification, never an edit here.

- **Q-001:** The app has Standard and Scientific calculator modes, but no existing number-base selector. To make the plan concrete, where should the new base-5 control appear? _(version 1)_
  - **Answer:** Standard mode only
- **Q-002:** The current calculator evaluates decimal expressions and accepts digits 0–9. For the Standard-mode base-5 button, should entering `10` mean the base-5 value ten (decimal 5), with digits limited to 0–4 and results shown in base 5? _(version 1)_
  - **Answer:** Use conventional base-5 input and output
- **Q-003:** The calculator currently has no base mode, so it starts in decimal. Should the Standard-mode Base 5 button only select base 5, or should it also act as a toggle back to decimal? _(version 1)_
  - **Answer:** Base 5 selection only
- **Q-004:** The calculator has a decimal-point key, and some fractional values have repeating base-5 expansions. How should base-5 results handle fractions? _(version 1)_
  - **Answer:** Show up to 10 base-5 fractional digits and trim trailing zeros
- **Q-005:** Since the Base 5 control is Standard-mode only, what should happen to the number base if the user switches from Standard to Scientific mode after selecting Base 5? _(version 1)_
  - **Answer:** Use decimal in Scientific mode; retain Base 5 for when returning to Standard
<!-- singularity-flow:planning-clarifications:end -->
