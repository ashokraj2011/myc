# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `after-fial`
- Producer: `specification` generation 1
- Consumer: `implementation`
- Source: `docs/stories/after-fial/specification/spec.md`
- Source SHA-256: `27afb4081a4c3e23545d93e453e02576eaf3f22fee1133db9ff0c998cace8c39`

## Summary from “Agent brief”

Create a browser-based financial calculator modeled on the calculator shown in DOC-001. A single user interacts with its displayed keys and reads values and results from its display. Include the financial-calculator functionality represented by the pictured financial keys, alongside arithmetic. Verify the browser presentation against the supplied screenshot and verify calculation behavior with unit tests run through the project's npm test setup. No particular numeric limits, persistence, accounts, or deployment behavior were requested.

## Actors

- **Calculator user:** enters values and chooses calculator operations; no privileged role is specified.

## User scenarios

### S1 — Use the pictured financial calculator in a browser

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator is open in a browser with its display ready for input.

- **Given** the calculator is open
  **When** the user enters values and selects arithmetic or a financial-calculator operation represented by the pictured keys
  **Then** the browser calculator accepts the interaction and presents the resulting calculator state or result in its display.

- **Given** the calculator is rendered in the browser
  **When** its presentation is compared with DOC-001
  **Then** its calculator layout and visible key arrangement correspond to the supplied reference image.

## Failure and empty states

- **Empty:** On initial load, the display is ready for the user to begin an entry; no prior calculation is required.
- **Failure:** No dependency or service is specified. Behavior for invalid financial inputs or unsupported operations remains unspecified and must not be inferred from this specification.
- **Partial:** No partial-completion behavior is requested; the calculator is a local interactive browser interface.

## Permissions

Any calculator user may interact with the calculator. No restricted actions or differentiated authorities are specified.

## Boundary conditions

No input-size, numeric-range, precision, count, or timeout limits are specified by the pinned request or clarification. Do not treat any particular limit as a requirement without an approved decision.

## Requirements

- The application shall provide a browser calculator whose visible layout and key arrangement are modeled on DOC-001, the supplied BA II Plus calculator image. *(S1)* [AFTER-FIAL:REQ-001]
- The calculator shall accept user interaction for arithmetic and the financial-calculator operations represented by the financial keys in DOC-001, and show the resulting state or result in its display. *(S1)* [AFTER-FIAL:REQ-002]

- The project's npm test setup shall run unit tests that verify calculator interactions and calculation behavior; the browser presentation shall also be visually checked against DOC-001. This is the requested “npm tests” scope, not evidence that tests have already passed. *(S1)* [AFTER-FIAL:AC-001] [scope:SRI-672815fca85c]

## Non-functional requirements

None specified for this change.

## Assumptions

- “Like the one given in the screenshot” means a browser calculator modeled on the visible reference; the user confirmed that financial-calculator functionality is in scope.
- The acceptance criterion calls for unit tests in the project's npm test setup; the exact script name and test cases are not specified.

## Out of scope

- Accounts, remote services, cloud synchronization, saved calculation history, or deployment requirements are not requested.
- Exact error messages, numeric bounds, precision guarantees, and financial-operation edge-case policies are not specified.
