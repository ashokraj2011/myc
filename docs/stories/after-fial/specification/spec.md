# Specification — after-fial

## Agent brief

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

## Scenario coverage

| Clause | Scenario | Outcome |
|---|---|---|
| `AFTER-FIAL:REQ-001` | S1 | success |
| `AFTER-FIAL:REQ-002` | S1 | success |
| `AFTER-FIAL:AC-001` | S1 | success |

## Permissions

Any calculator user may interact with the calculator. No restricted actions or differentiated authorities are specified.

## Boundary conditions

No input-size, numeric-range, precision, count, or timeout limits are specified by the pinned request or clarification. Do not treat any particular limit as a requirement without an approved decision.

## Requirements

- The application shall provide a browser calculator whose visible layout and key arrangement are modeled on DOC-001, the supplied BA II Plus calculator image. *(S1)* [AFTER-FIAL:REQ-001]
- The calculator shall accept user interaction for arithmetic and the financial-calculator operations represented by the financial keys in DOC-001, and show the resulting state or result in its display. *(S1)* [AFTER-FIAL:REQ-002]

- The project's npm test setup shall run unit tests that verify calculator interactions and calculation behavior; the browser presentation shall also be visually checked against DOC-001. This is the requested “npm tests” scope, not evidence that tests have already passed. *(S1)* [AFTER-FIAL:AC-001] [scope:SRI-672815fca85c]

## Verification intent

| Clause | Methods | Criterion |
|---|---|---|
| `AFTER-FIAL:REQ-001` | visual | `AFTER-FIAL:AC-001` |
| `AFTER-FIAL:REQ-002` | test | - |
| `AFTER-FIAL:AC-001` | test, visual | `AFTER-FIAL:AC-001` |

## Non-functional requirements

None specified for this change.

## Constitution articles

None: this Story pinned no constitution.

## Assumptions

- “Like the one given in the screenshot” means a browser calculator modeled on the visible reference; the user confirmed that financial-calculator functionality is in scope.
- The acceptance criterion calls for unit tests in the project's npm test setup; the exact script name and test cases are not specified.

## Out of scope

- Accounts, remote services, cloud synchronization, saved calculation history, or deployment requirements are not requested.
- Exact error messages, numeric bounds, precision guarantees, and financial-operation edge-case policies are not specified.

## Sources

- Pinned Story source: `after-fial`, including its “npm tests” acceptance criterion.
- `DOC-001 — Screenshot 2026 12 06 at 9.53.21 AM`
- Clarification, specification generation 1: the calculator should match the pictured financial calculator including financial functions; target is a browser app; acceptance criterion is unit tests.
