# Specification — state-story

## Agent brief

Add a binary-conversion button to the calculator keyboard. When used with a displayed nonnegative whole number, it replaces the displayed value with that number's binary representation. The required example is 2 becoming 10. Verification includes the npm test suite and a screenshot showing 10 after converting 2.

## Actors

**Calculator user:** uses the calculator keyboard and can activate the binary-conversion button.

## User scenarios

### S1 — Convert the displayed value

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator displays the value 2.

- **Given** the calculator display is 2
  **When** the calculator user activates the binary-conversion button
  **Then** the display shows 10

## Failure and empty states

- The pinned request and clarification do not specify failure, empty, or partial-conversion behavior.

## Scenario coverage

| Clause | Scenario | Outcome |
|---|---|---|
| `STATE-STORY:REQ-001` | S1 | success |
| `STATE-STORY:AC-001` | S1 | success |

## Permissions

No role-based permission or authorization behavior is specified for the calculator user or this action.

## Boundary conditions

- The clarified conversion scope is nonnegative whole numbers currently shown on the display.
- Behavior for negative, fractional, or absent display values is not specified by this Story.

## Requirements

- The calculator keyboard provides a button for binary conversion. When activated while a nonnegative whole number is displayed, the button replaces the displayed value with its binary representation. When activated while a negative or fractional value is displayed, the calculator visibly rejects the conversion without converting that value. *(S1)* [STATE-STORY:REQ-001] [scope:SRI-0e661187eaf1]

- The npm test suite verifies that converting the displayed value 2 produces 10, and a screenshot shows 10 on the calculator display after that conversion. *(S1)* [STATE-STORY:AC-001]

## Verification intent

| Clause | Methods | Criterion |
|---|---|---|
| `STATE-STORY:REQ-001` | test, visual | `STATE-STORY:AC-001` |
| `STATE-STORY:AC-001` | test, visual | `STATE-STORY:AC-001` |

## Non-functional requirements

None for this change.

## Constitution articles

None: this Story pinned no constitution.

## Assumptions

The calculator already displays the numeric value that the user will convert.
The control's exact label and placement within the keyboard are not specified.

## Out of scope

- Conversion of negative or fractional values.
- Behavior when the display has no value.
- Conversion formats other than binary.

## Sources

- Pinned Story source: `.sflow-state/source.json`, immutable request description and acceptance criteria.
- Human clarification record: `context/clarifications-specification-gen2.json`, defining conversion of the currently displayed value by replacement and limiting scope to nonnegative whole numbers.
- No supporting documents or images were attached to this Story.
