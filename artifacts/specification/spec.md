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
