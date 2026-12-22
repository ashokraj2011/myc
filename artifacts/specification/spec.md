# Specification — base-6

## Agent brief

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

## Scenario coverage

| Clause | Scenario | Outcome |
|---|---|---|
| `BASE-6:REQ-001` | S1 | success |
| `BASE-6:AC-001` | S1 | success |

## Permissions

Not applicable: the pinned request specifies no roles or access restrictions beyond calculator use.

## Boundary conditions

No numeric limits, alternate base-selection behavior, or boundary cases are specified by the pinned request.

## Requirements

- The calculator presents a button that selects number base 5 when activated. *(S1)* [BASE-6:REQ-001] [scope:SRI-302075ced360]

- Unit tests verify that activating the base-5 button selects base 5 and applies the calculator's existing number input and display behavior in that base. *(S1)* [BASE-6:AC-001]

## Executable rules

None: this change selects an existing calculator mode; no independent computation rule is specified by the pinned request.

## Verification intent

| Clause | Methods | Criterion |
|---|---|---|
| `BASE-6:REQ-001` | test | - |
| `BASE-6:AC-001` | test | `BASE-6:AC-001` |

## Non-functional requirements

None: the pinned request specifies no non-functional requirement.

## Constitution articles

None: this Story pinned no constitution.

## Assumptions

- The base-5 button uses the calculator's existing number-base selection behavior; no new arithmetic operation or independent conversion feature is requested.

## Out of scope

- Adding a base-5 arithmetic operator distinct from selecting a number base.
- Changing calculator behavior unrelated to selecting base 5.

## Sources

- Pinned Story `base-6`: title “base 5 (copy),” description “need a button for base 5 operator,” acceptance criterion “unit tests.”
- Recorded clarification, specification generation 1: “Set the calculator’s number base to 5.”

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
