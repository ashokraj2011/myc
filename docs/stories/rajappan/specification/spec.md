# Specification - rajappan

## Agent brief

Add a `BIN` button to the calculator keyboard. When the user activates it, the calculator converts the current displayed value from decimal to binary and replaces the displayed value with the binary representation. Empty or unsupported values produce a clear validation message and leave the result state unambiguous. The change does not add unrelated calculator operations or alter existing arithmetic behavior.

## Actors

- **Calculator user:** May enter or display a value and activate the `BIN` control; this actor holds no elevated authority.
- **Application:** Performs the conversion and validation and updates the calculator display.

## User scenarios

### S1 - Convert the current value

**Priority:** P1

**Actor:** Calculator user

**Context:** The calculator has a valid current numeric value displayed.

- **Given** the calculator displays `2`
  **When** the user presses `BIN`
  **Then** the calculator replaces the displayed value with `10`

- **Given** the calculator displays a valid supported decimal value
  **When** the user presses `BIN`
  **Then** the calculator replaces the displayed value with that value's binary representation

### S2 - Reject an unsupported or empty value

**Priority:** P1

**Actor:** Calculator user

**Context:** The calculator has no value or a value that cannot be converted to binary.

- **Given** the displayed value is empty or unsupported
  **When** the user presses `BIN`
  **Then** the calculator shows a clear validation message

- **Given** conversion is not performed because the value is empty or unsupported
  **When** the validation message is shown
  **Then** the calculator does not claim a binary conversion result

## Failure and empty states

- **Empty:** With no current value, `BIN` shows a clear validation message and does not replace the display with a result.
- **Failure:** With an unsupported value, `BIN` shows a clear validation message and does not claim a binary result.
- **Partial:** This change has no partial-conversion state; a conversion either replaces the displayed value or it does not.

## Scenario coverage

| Clause | Scenario | Outcome |
|---|---|---|
| `RAJAPPAN:REQ-001` | S1 | success |
| `RAJAPPAN:REQ-002` | S1 | success |
| `RAJAPPAN:REQ-003` | S2 | failure |
| `RAJAPPAN:AC-001` | S1 | success |
| `RAJAPPAN:AC-002` | S2 | failure |

## Permissions

- The calculator user may use the `BIN` button with no elevated permission.
- The application owns and may update the current display and validation message.
- Not applicable: no remote service or privileged actor is involved.

## Boundary conditions

- The button label is `BIN`.
- Conversion applies to the calculator's current displayed value.
- Empty and unsupported values enter the validation failure behavior.
- No decimal precision, maximum value, or conversion timeout is specified by the pinned request; implementation must not invent a limit in this specification.

## Requirements

- The calculator keyboard provides a `BIN` button. *(S1)* [RAJAPPAN:REQ-001]
- Activating `BIN` converts the current calculator value to binary and replaces the displayed value with the binary representation. *(S1)* [RAJAPPAN:REQ-002]
- Activating `BIN` with an empty or unsupported value shows a clear validation message and does not claim a binary result. *(S2)* [RAJAPPAN:REQ-003]
- When the current value is `2`, activating `BIN` produces the displayed binary value `10`. *(S1)* [scope:SRI-0e661187eaf1] [RAJAPPAN:AC-001]
- npm tests cover the `BIN` conversion behavior and a screenshot records the `10` result for the current value `2`. *(S1)* [scope:SRI-0e661187eaf1] [RAJAPPAN:AC-002]

## Verification intent

| Clause | Methods | Criterion |
|---|---|---|
| `RAJAPPAN:REQ-001` | test, visual | `RAJAPPAN:AC-001` |
| `RAJAPPAN:REQ-002` | test, visual | `RAJAPPAN:AC-001` |
| `RAJAPPAN:REQ-003` | test, visual | `RAJAPPAN:AC-002` |
| `RAJAPPAN:AC-001` | test, visual | `RAJAPPAN:AC-001` |
| `RAJAPPAN:AC-002` | test, visual | `RAJAPPAN:AC-002` |

## Non-functional requirements

None for this change.

## Constitution articles

None: this Story pinned no constitution.

## Assumptions

- The current displayed value is the value to be converted.
- The label `BIN` is the requested button label.
- “Unsupported” means a displayed value the calculator cannot validly convert to binary.

## Out of scope

- Changing existing arithmetic operations.
- Adding labels or conversion controls other than `BIN`.
- Defining decimal precision or conversion limits not present in the pinned request.
- Changing persisted state or account behavior.

## Sources

- Pinned Story source: `.sflow-state/source.json`
- No supporting documents were copied or attached to this Story.
