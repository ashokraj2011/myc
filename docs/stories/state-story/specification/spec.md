# Specification — state-story

## Agent brief

The calculator shall give an end user a **BIN** keyboard control that converts the currently displayed whole, non-negative integer into its binary representation. The primary success case is 2 becoming 10. Unsupported displayed values must receive a visible rejection indication without changing existing operations or layout except for the added control. Verification shall include npm tests and a screenshot of the displayed binary value for 2.

## Actors

**End user:** can use the calculator and press the BIN control. They are permitted to convert eligible displayed values.

**Automated test runner:** can execute the npm test suite and provide executable evidence for the conversion behavior.

## User scenarios

### S1 — Convert a displayed whole number

**Priority:** P1
**Actor:** End user
**Context:** The calculator is displaying a whole, non-negative integer.

- **Given** the calculator display is 2
  **When** the end user presses the BIN control
  **Then** the display shows 10

### S2 — Reject an unsupported displayed value

**Priority:** P2
**Actor:** End user
**Context:** The calculator is displaying a value outside the whole, non-negative integer boundary.

- **Given** the calculator is displaying a decimal or negative value
  **When** the end user presses the BIN control
  **Then** the calculator visibly indicates that the value cannot be converted and does not replace the displayed value

### S3 — Preserve existing calculator behavior

**Priority:** P2
**Actor:** End user
**Context:** The calculator is offering its existing operations.

- **Given** the BIN control is present
  **When** the end user uses an existing calculator operation
  **Then** the operation behaves as it did before the control was added

## Failure and empty states

- **Empty:** If no numeric value is displayed, pressing BIN visibly indicates that there is no value to convert and leaves the display unchanged.
- **Failure:** If conversion is attempted for a decimal or negative value, the calculator visibly rejects the value and leaves the display unchanged.
- **Partial:** Not applicable: this change does not introduce a partial conversion workflow.

## Scenario coverage

| Clause | Scenario | Outcome |
|---|---|---|
| `STATE-STORY:REQ-001` | S1 | success |
| `STATE-STORY:REQ-002` | S2 | failure |
| `STATE-STORY:REQ-003` | S3 | success |
| `STATE-STORY:AC-001` | S1 | success |
| `STATE-STORY:AC-002` | S1 | success |
| `STATE-STORY:AC-003` | S2 | failure |
| `STATE-STORY:AC-004` | S3 | success |

## Permissions

Any person using the calculator may view and press the BIN control. There are no privileged calculator roles or restricted conversion actions.

## Boundary conditions

- BIN conversion applies only to whole, non-negative integers currently shown on the display.
- Pressing BIN for a decimal or negative displayed value visibly rejects the conversion and leaves the displayed value unchanged.
- Pressing BIN when no numeric value is displayed visibly rejects the conversion and leaves the display unchanged.
- Existing calculator operations and layout are unchanged except for the addition and placement of the BIN control.

## Requirements

- The calculator keyboard provides a control labeled BIN that converts the currently displayed whole, non-negative integer to its binary representation when pressed. *(S1)* [STATE-STORY:REQ-001] [scope:SRI-0e661187eaf1]
- When the displayed value is decimal, negative, or absent, pressing BIN visibly indicates that conversion is unsupported and leaves the displayed value unchanged. *(S2)* [STATE-STORY:REQ-002]
- Adding the BIN control must not alter the behavior or layout of existing calculator operations; the existing layout may change only as needed to accommodate the added control. *(S3)* [STATE-STORY:REQ-003]

- A conversion test demonstrates that the BIN action converts 2 to 10. The npm test suite passes this assertion. *(S1)* [STATE-STORY:AC-001] [scope:SRI-0e661187eaf1]
- A calculator screenshot shows 2 converting to the displayed binary value 10. *(S1)* [STATE-STORY:AC-002] [scope:SRI-0e661187eaf1]
- Pressing BIN for a decimal or negative display visibly indicates unsupported conversion and leaves the display unchanged. *(S2)* [STATE-STORY:AC-003]
- Existing calculator operations and layout retain their prior behavior and appearance apart from the added BIN control. *(S3)* [STATE-STORY:AC-004]

## Verification intent

| Clause | Methods | Criterion |
|---|---|---|
| `STATE-STORY:REQ-001` | test, visual | `STATE-STORY:AC-001` |
| `STATE-STORY:REQ-002` | test, inspection | `STATE-STORY:AC-003` |
| `STATE-STORY:REQ-003` | test, visual | `STATE-STORY:AC-004` |
| `STATE-STORY:AC-001` | test, visual | `STATE-STORY:AC-001` |
| `STATE-STORY:AC-002` | visual | `STATE-STORY:AC-002` |
| `STATE-STORY:AC-003` | test, inspection | `STATE-STORY:AC-003` |
| `STATE-STORY:AC-004` | test, visual | `STATE-STORY:AC-004` |

## Non-functional requirements

None for this change.

## Constitution articles

None: this Story pinned no constitution.

## Assumptions

The calculator already displays the input value that BIN will convert.
The control is labeled BIN, as confirmed by the specification clarification.
The screenshot will show the calculator display after conversion and is visual evidence rather than an executable test itself.

## Out of scope

- Converting decimal or negative values to binary.
- Changing existing calculator operations or their layout beyond adding the BIN control.
- Adding another conversion control or conversion format in this Story.

## Sources

- Pinned Story source: `.sflow-state/source.json`, immutable request description and acceptance criteria.
- Human clarification record: `context/clarifications-specification-gen1.json`, recorded 4 responses for scope, trigger, acceptance evidence, and out-of-scope behavior.
- No supporting documents or images were attached to this Story.
