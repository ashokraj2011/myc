# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `bast5`
- Producer: `specification` generation 1
- Consumer: `implementation`
- Source: `.sflow-state/artifacts/specification/spec.md`
- Source SHA-256: `1f963d7ab9657fd4cf1c031fa629cfd90a869369fd5585f9c0d85ddd3e95fc52`

## Summary from “Agent brief”

Add a base5 calculation button to the existing calculator interface. The calculator user activates the button to convert the current input to base 5 and see the result through the existing output behavior. The scope is limited to the button, its calculation behavior, and unit-test coverage; no new validation rules or layout requirements are introduced.

## Actors

- **Calculator user:** may enter a value, activate the base5 button, and read the displayed result.
- **Test maintainer:** may run and maintain unit tests for the conversion and button-triggered calculation.

## User scenarios

### S1 — User converts the current input to base 5

**Priority:** P1
**Actor:** Calculator user
**Context:** The existing calculator interface is available and contains a current input value.

- **Given** the calculator has a current input value
  **When** the user activates the base5 calculation button
  **Then** the current input is converted to base 5 and the result is displayed using the existing output behavior.

- **Given** the current input is a value whose base5 representation contains more than one digit
  **When** the user activates the base5 calculation button
  **Then** the complete base5 representation is displayed without changing the requested operation.

### S2 — Maintainer verifies base5 calculation behavior

**Priority:** P1
**Actor:** Test maintainer
**Context:** The base5 conversion and calculator interaction are implemented in the existing application.

- **Given** representative current input values and the base5 button behavior
  **When** the unit-test suite runs
  **Then** it verifies both the base5 conversion result and the button-triggered calculation outcome. [scope:SRI-302075ced360]

## Failure and empty states

- **Empty:** No current input value is specified by the pinned request; the existing calculator input and output behavior remains the governing interface.
- **Failure:** No new failure behavior is requested; existing application behavior applies.
- **Partial:** A conversion is not considered complete unless the button-triggered calculation displays the complete result and the unit tests cover both calculation and interaction.

## Permissions

The calculator user may operate the button and view its result. The test maintainer may run the unit tests. No additional roles or authorization controls are requested; anyone outside these roles has no specified product action in this Story.

## Boundary conditions

No limits, sizes, counts, timeouts, special-value rules, or new validation boundaries are pinned by the request. The implementation uses the existing calculator input domain and platform behavior; extending that domain is out of scope.

## Requirements

- The existing calculator interface provides a base5 calculation button that the user can activate. *(S1)* [BAST5:REQ-001]
- Activating the button converts the current input to base 5 and displays the complete result through the existing output behavior. *(S1)* [BAST5:REQ-002]
    For any: current input accepted by the existing calculator
    Rule: activating the base5 button displays the complete base5 representation of that input

- Unit tests verify the base5 conversion and the button-triggered calculation outcome for representative inputs. *(S2)* [BAST5:AC-001] [scope:SRI-302075ced360]

## Non-functional requirements

None: this change has no pinned latency, throughput, availability, accessibility, privacy, or retention requirement.

## Assumptions

- The existing calculator interface, input handling, and output behavior remain available.
- The clarified scope does not add validation rules or layout requirements.

## Out of scope

- New validation rules, input-domain expansion, or error messaging.
- Changes to unrelated calculator operations or output formatting.
- New layout requirements beyond adding the requested button.
