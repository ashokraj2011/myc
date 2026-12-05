# Specification — amma-storu

## Agent brief

Add a binary-conversion button to the calculator keyboard. A user can convert the currently displayed integer, including a negative integer, to binary. For the requested example, converting 2 displays 10. Verification requires npm tests and a screenshot showing that example.

## Actors

- Calculator user: enters or views a value and activates the conversion button.

## User scenarios

### S1 — Convert the displayed value to binary

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator displays an integer.

- **Given** the calculator displays an integer, including a negative integer
  **When** the user activates the binary-conversion button in the calculator keyboard
  **Then** the displayed value is converted to binary.

- **Given** the calculator displays 2
  **When** the user activates the binary-conversion button
  **Then** the displayed value is 10 in binary.

## Failure and empty states

- **Empty:** Not applicable: this feature converts a displayed value and does not define a record collection.
- **Failure:** No failure behavior is specified by the pinned request or clarification.
- **Partial:** Not applicable: the requested outcome is a single displayed-value conversion.

## Scenario coverage

| Clause | Scenario | Outcome |
|---|---|---|
| `AMMA-STORU:REQ-001` | S1 | success |
| `AMMA-STORU:REQ-002` | S1 | success |
| `AMMA-STORU:AC-001` | S1 | success |

## Permissions

Not applicable: no role-based permissions are specified; the calculator user operates the calculator.

## Boundary conditions

- Supported values for this change are integers, including negative integers.
- Behavior for non-integer values and other calculator states is unspecified.

## Requirements

- The calculator keyboard provides a binary-conversion button that converts the currently displayed integer, including a negative integer, to binary when activated. *(S1)* [AMMA-STORU:REQ-001]
- For a displayed value of 2, activating the binary-conversion button displays 10 in binary. *(S1)* [AMMA-STORU:REQ-002]
- npm tests verify the conversion behavior, and a screenshot shows the displayed binary value 10 for 2. *(S1)* [AMMA-STORU:AC-001] [scope:SRI-0e661187eaf1]

## Verification intent

| Clause | Methods | Criterion |
|---|---|---|
| `AMMA-STORU:REQ-001` | test | - |
| `AMMA-STORU:REQ-002` | test | - |
| `AMMA-STORU:AC-001` | test, visual | `AMMA-STORU:AC-001` |

## Non-functional requirements

None for this change.

## Constitution articles

None: this Story pinned no constitution.

## Assumptions

- The calculator already displays the value to be converted.

## Out of scope

- Behavior for non-integer values and calculator states other than a displayed integer.
- Changes to conversion formats other than binary.

## Sources

- Pinned Story source: `achan (copy) (copy)` — “Create binary conversion button in the calculator keyboard”; acceptance criterion: “npm tests and screenshot of binary value for 2 as 10”.
- Human clarification: convert the currently displayed value to binary; support integers including negative integers, leaving other cases unspecified.
