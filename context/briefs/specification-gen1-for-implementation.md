# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `base5-1`
- Producer: `specification` generation 1
- Consumer: `implementation`
- Source: `.sflow-state/artifacts/specification/spec.md`
- Source SHA-256: `b7c598e93e14bae9dfc9e26291bf448d8ad32248d1bb76ef55baa8765b5d3c23`

## Summary from “Agent brief”

The existing calculator user needs a base5 calculation button in the existing calculation controls. The button must invoke the existing base5 calculation flow, use the calculator's established input validation and error behavior, and display the result through the existing UI pattern. Scope is limited to the existing calculator UI, calculation wiring, and focused unit tests; no new validation policy or unrelated calculator behavior is introduced.

## Actors

The existing calculator user may enter calculator inputs and activate the base5 button. The calculator owns input validation, calculation execution, and result presentation according to existing behavior.

## User scenarios

### S1 — Calculate a value with the base5 button

**Priority:** P1
**Actor:** Existing calculator user
**Context:** The existing calculator controls and input are available.

- **Given** a valid calculator input
  **When** the user activates the base5 calculation button
  **Then** the existing base5 calculation flow runs and its result is displayed using the existing result presentation pattern.

### S2 — Calculate with an invalid or empty input

**Priority:** P2
**Actor:** Existing calculator user
**Context:** The calculator input is empty or invalid according to the existing calculator rules.

- **Given** an empty or invalid calculator input
  **When** the user activates the base5 calculation button
  **Then** the existing calculator validation and error behavior is preserved, and no new validation or error presentation is introduced.

## Failure and empty states

- **Empty:** An empty input follows the existing calculator validation and error behavior.
- **Failure:** An invalid input follows the existing calculator validation and error behavior; this Story does not define a new error message.
- **Partial:** Not applicable: the button either follows the existing calculation flow for valid input or the existing validation behavior for invalid input.

## Permissions

The existing calculator user may activate the button. No additional roles, authentication, or authorization rules are introduced; a person outside the calculator UI has no access to this control.

## Boundary conditions

The button accepts the same input domain as the existing calculator. Empty and invalid values use the existing validation behavior. No new limits, sizes, timeouts, special-value rules, or input transformations are specified by this Story.

## Requirements

- The existing calculation controls expose a base5 calculation button, and activating it invokes the existing base5 calculation flow for valid input. *(S1)* [BASE5-1:REQ-001]
    For any: valid calculator input accepted by the existing calculator
    Rule: base5 button outcome equals the existing base5 calculation flow outcome for that input
- The button uses the existing calculator input validation and error behavior for empty or invalid input, and displays successful results using the existing result presentation pattern. *(S1, S2)* [BASE5-1:REQ-002]
    For any: empty or invalid calculator input rejected by the existing calculator
    Rule: base5 button validation outcome equals the existing calculator validation and error behavior

- Focused unit tests cover the button's visibility and activation wiring, successful base5 result handling, and preservation of existing invalid-input behavior. *(S1, S2)* [BASE5-1:AC-001] [scope:SRI-302075ced360]

## Non-functional requirements

None: this Story pins no new latency, throughput, availability, accessibility, privacy, or retention requirement.

## Assumptions

The existing calculator already provides the base5 calculation flow, input validation, error behavior, and result presentation pattern. Focused unit tests can exercise the control and wiring without introducing a new interface or test framework.

## Out of scope

This Story does not change the base5 calculation algorithm, define new validation rules or error text, redesign the calculator controls, add authentication or authorization, add new interfaces, or change unrelated calculator behavior.
