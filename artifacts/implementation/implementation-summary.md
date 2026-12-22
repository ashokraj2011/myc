# base-6 — Implementation Summary

## Agent brief

Added a Standard-mode-only Base 5 selector with radix-aware input and result display. Base 5 remains selected when returning from Scientific mode, which continues to evaluate decimal expressions. Invalid Base 5 digits are blocked at keypad and keyboard entry, and unit tests cover conversion, rounding, mode behavior, and decimal regressions.

## Changed components and decisions

- `src/App.jsx` — retained Base 5 state, filters invalid keyboard digits in Standard mode, passes the effective radix to evaluation, and preserves the numeric value for M+/M-/MR. `@clause:BASE-6:REQ-001`.
- `src/components/StandardKeypad.jsx` — adds the Base 5 selector only when used by the Standard keypad and disables digits 5–9 in Base 5. `@clause:BASE-6:REQ-001`.
- `src/utils/evaluator.js` — parses Base 5 number tokens, formats finite results and recalled memory values to at most 10 fractional digits, and trims zeros; the default decimal path remains unchanged. `@clause:BASE-6:AC-001`.
- `src/App.test.jsx` and `src/utils/evaluator.test.js` — clause-tagged integration and evaluator tests cover the selector, invalid digits, radix arithmetic and memory recall, fractional formatting, mode retention, decimal Scientific mode, and empty-expression behavior.

Base 5 is a one-way selector as confirmed during clarification. Fractional results round to nearest at the 10-digit limit. No dependencies or configuration were changed.

## Tests and operational notes

Added tests in `src/App.test.jsx` and `src/utils/evaluator.test.js`; the radix reference-oracle property checks 200 seeded valid expressions and round-trips formatted values. The empty-expression test protects the evaluator's early return. Full test suite passed: 3 files, 42 tests. Production build passed with Vite's large-chunk warning (895.83 kB minified JavaScript).

Diagnostic commands ran from the repository root with Node 22 selected via `/opt/homebrew/opt/node@22/bin`: `npm test -- --run` and `npm run build`. The shell's default Node 26 was not used because its `localStorage` behavior can break Vitest. Publication still owns the fresh governed test run.

The separately configured mutation proof did not establish changed-line coverage during the first readiness run; no mutation-testing claim is made here. The earlier binary-mode lesson does not apply because this Story adds no Binary control or conversion.

## Learnings to carry forward

None.

## Changes outside the plan

None.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=.sflow-state/artifacts/specification/spec.md sha256=7919f0249dacbf2a46b7ee0a857b2d844de46b22fc8d0ac2228fb76b7039bd65 status=captured projection=approved-summary representation-sha256=sha256:0fc2fe0d42204234afe60fbe50ceaad95903b378c8e1a7bb05cf6be505aeff92 brief-sha256=45884467451d82d88f5c9d6dcc0f8220b90624accb27ae2c02123bb52dcb50cb expansion=sfref:v1:story:base-6:3e93e7810d46220f784a3518d96bbcee3e293d58f987c9da04bc69c49aa0bfd4 -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `base-6`
- Producer: `specification` generation 1
- Consumer: `implementation`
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

> Exact source expansion: `sfref:v1:story:base-6:3e93e7810d46220f784a3518d96bbcee3e293d58f987c9da04bc69c49aa0bfd4`. Use `singularity-flow show sfref:v1:story:base-6:3e93e7810d46220f784a3518d96bbcee3e293d58f987c9da04bc69c49aa0bfd4 --section "<heading>"` only when exact wording is needed.

## Approved phase input: planning

<!-- source=.sflow-state/artifacts/planning/plan.md sha256=808857f4abb2b2bf788b9f9f5c8baa2ce3f9b44e221924a1d6325688798c38c1 status=captured projection=approved-summary representation-sha256=sha256:b7bd859d6f467cf6838e6eefb932250738fd6151851c2698f719d639b6a32791 brief-sha256=5016e1c3a3b7b5d02571fb0a45fbedfd49cd45071e46aa8688d8b65f4ebebbeb expansion=sfref:v1:story:base-6:dcd39d54a56f37896074244c6013df65ee5b54580c02fcc8ea2a6ed1e93d0e87 -->

# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `base-6`
- Producer: `planning` generation 1
- Consumer: `implementation`
- Source: `.sflow-state/artifacts/planning/plan.md`
- Source SHA-256: `808857f4abb2b2bf788b9f9f5c8baa2ce3f9b44e221924a1d6325688798c38c1`

## Summary from “Agent brief”

Add a Base 5 selection button available only in Standard mode. On selection, accept conventional base-5 input digits (0–4), interpret entered numerals in radix 5, and display calculated results in radix 5 with at most 10 fractional digits and trailing zeros removed. Base 5 remains selected when returning to Standard mode, while Scientific mode continues to use decimal. The calculator starts in decimal; the button selects Base 5 only and does not toggle back. Keep the change within the Standard calculator UI and expression evaluation/formatting; verify both interaction and radix behavior with clause-tagged Vitest tests. Preserve decimal behavior in all existing paths and record the actual runtime and build outcome during governed execution.

## Test strategy

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `BASE-6:REQ-001` | `src/App.jsx`, `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | new | Base 5 selection is available in Standard mode only; it selects and retains Base 5, and digits 5–9 cannot be entered in that mode. |
| `BASE-6:AC-001` | - | `src/App.test.jsx`, `src/utils/evaluator.test.js` | test-only | Clause-tagged unit tests establish base-5 input interpretation and result display, the 10-fractional-digit limit and zero trimming, plus unchanged decimal evaluation in Scientific mode. |

Test runner: `npm test -- --run` (Vitest). Build check: `npm run build`. During governed execution, record the actual runtime and build result; expected build outcome is success. Each criterion must be tied to its own test results in the retained execution packet; suite totals alone do not establish clause coverage.

## Risks and rollback

- Changing expression token conversion or output formatting could affect decimal and Scientific calculations. Keep radix handling opt-in, retain the current default decimal evaluator path, and test decimal regressions and mode switching. If regressions appear, revert the radix-specific evaluator and UI changes without changing shared mathjs behavior.
- The 10-digit fractional display cap necessarily rounds or truncates repeating base-5 expansions. Apply the clarified precision consistently and test terminating and repeating values.
- Keyboard input can bypass disabled keypad buttons. Apply the same digit guard to the Standard-mode keyboard handler and verify it with interaction tests.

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

> Exact source expansion: `sfref:v1:story:base-6:dcd39d54a56f37896074244c6013df65ee5b54580c02fcc8ea2a6ed1e93d0e87`. Use `singularity-flow show sfref:v1:story:base-6:dcd39d54a56f37896074244c6013df65ee5b54580c02fcc8ea2a6ed1e93d0e87 --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->
