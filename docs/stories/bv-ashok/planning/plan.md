# Implementation plan — bv-ashok

## Agent brief

Implement the approved calculator behavior in the existing React/Vite application by reusing the standard keypad, display, and expression evaluator. The work must preserve clear and arithmetic flows, return an error for division by zero, and keep the keypad and display usable across responsive viewports. Planned proof uses Vitest for arithmetic and UI behavior, plus visual and inspection evidence for layout. No application code is authored in this planning step.

## Approach

Use `src/App.jsx` as the interaction coordinator, `src/components/StandardKeypad.jsx` for the numeric and operator controls, `src/components/Display.jsx` for visible results, and `src/utils/evaluator.js` for expression evaluation and error normalization. Keep the existing React state model and add or repair focused tests rather than introducing a new architecture. The implementation should preserve existing app modes and only adjust the standard calculator behavior, clear flow, and responsive layout needed by the approved clauses.

## Affected surfaces

| Surface | Change | Serves |
|---|---|---|
| `src/App.jsx` | Coordinate digit, operator, clear, equals, and error display behavior for the standard calculator. | `BV-ASHOK:REQ-001`, `BV-ASHOK:REQ-002`, `BV-ASHOK:REQ-003`, `BV-ASHOK:AC-001` |
| `src/components/StandardKeypad.jsx` | Keep the numeric keypad and four basic operator controls accessible and correctly wired. | `BV-ASHOK:REQ-001` |
| `src/components/Display.jsx` | Display arithmetic results and the division-by-zero error state readably. | `BV-ASHOK:REQ-003`, `BV-ASHOK:AC-001` |
| `src/utils/evaluator.js` | Evaluate supported arithmetic and normalize invalid or non-finite results to an error state. | `BV-ASHOK:REQ-001`, `BV-ASHOK:REQ-003`, `BV-ASHOK:AC-001` |
| `src/App.css` | Preserve responsive keypad and display layout without horizontal overflow. | `BV-ASHOK:REQ-004` |
| `src/App.test.jsx` | Add or repair UI interactions for arithmetic, clear, and error states. | `BV-ASHOK:REQ-001`, `BV-ASHOK:REQ-002`, `BV-ASHOK:REQ-003`, `BV-ASHOK:REQ-005`, `BV-ASHOK:AC-001` |
| `src/utils/evaluator.test.js` | Add or repair criterion-focused arithmetic and division-by-zero tests. | `BV-ASHOK:REQ-001`, `BV-ASHOK:REQ-003`, `BV-ASHOK:REQ-005`, `BV-ASHOK:AC-001` |
| `docs/stories/bv-ashok/evidence/responsive-calculator.png` | Retain the reviewed responsive visual proof produced once after a fresh browser run. | `BV-ASHOK:REQ-004` |

## Sequencing

1. Verify the existing standard-mode entry points and evaluator behavior.
2. Add focused arithmetic and error tests before or alongside the implementation repair.
3. Repair keypad, display, clear, and evaluator behavior in the existing React paths.
4. Run the configured Vitest and build commands, including responsive visual review.
5. Capture the fresh visual result under the runner output, then copy it once to the Story evidence path.

## Test strategy

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `BV-ASHOK:AC-001` | `src/App.jsx`, `src/components/Display.jsx`, `src/utils/evaluator.js` | `src/App.test.jsx`, `src/utils/evaluator.test.js` | modified | The supported arithmetic operations show results and division by zero shows an error instead of a numeric result. |
| `BV-ASHOK:REQ-001` | `src/App.jsx`, `src/components/StandardKeypad.jsx`, `src/utils/evaluator.js` | `src/App.test.jsx`, `src/utils/evaluator.test.js` | modified | Digit and operator controls produce the result of addition, subtraction, multiplication, or division. |
| `BV-ASHOK:REQ-002` | `src/App.jsx` | `src/App.test.jsx` | modified | Activating clear resets the display and removes the pending expression. |
| `BV-ASHOK:REQ-003` | `src/App.jsx`, `src/components/Display.jsx`, `src/utils/evaluator.js` | `src/App.test.jsx`, `src/utils/evaluator.test.js` | modified | Division by zero changes the display to an error state and no numeric quotient. |
| `BV-ASHOK:REQ-004` | `docs/stories/bv-ashok/evidence/responsive-calculator.png` | verification: BV-ASHOK:AC-001 | evidence | At mobile, tablet, and desktop widths, the keypad remains accessible and the display remains readable without horizontal overflow. |
| `BV-ASHOK:REQ-005` | - | `src/App.test.jsx`, `src/utils/evaluator.test.js` | test-only | npm test execution exercises all four operations and division-by-zero behavior. |

## Verification contracts

| Criterion | Slot | Method | Witness | Role | Required assurance |
|---|---|---|---|---|---|
| `BV-ASHOK:AC-001` | arithmetic-ui | test | `src/App.test.jsx` | primary | exact-local-observed |
| `BV-ASHOK:AC-001` | arithmetic-evaluator | test | `src/utils/evaluator.test.js` | supporting | module-observed |
| `BV-ASHOK:AC-001` | responsive-screen | visual | `docs/stories/bv-ashok/evidence/responsive-calculator.png` | primary | source-bound |
| `BV-ASHOK:AC-001` | responsive-layout | inspection | `src/App.css` | primary | source-bound |

## Supporting files

- `package.json` — declares the existing npm test and build commands used for verification.
- `vite.config.js` — declares the existing Vitest/Vite runtime configuration and must not be changed merely to emit passing reports.

## Constitution articles

- None: this Story pinned no constitution.

## Prior lessons addressed

- **K-29095c1206d3:** The test strategy uses the configured npm scripts and planned evidence, and later execution must record the exact runtime and build outcome.
- **K-8744752e0e28:** Each `BV-ASHOK:AC-001` contract names exact test witnesses so retained results can bind the criterion rather than relying on suite counts.

## Correctness properties

| Property | Validates | Kind | Input domain | Invariant |
|---|---|---|---|---|
| P1 | `BV-ASHOK:AC-001` | property | Finite decimal operands passed to `evaluateExpression`, plus UI operator selection in `handleEquals` | A supported operator produces the corresponding numeric result and division by zero never produces a numeric quotient. |
| P2 | `BV-ASHOK:REQ-003` | invalid-input-rejection | Dividend values with divisor exactly zero passed to `evaluateExpression` | The evaluator returns an error state and the UI display does not present a numeric result. |
| P3 | `BV-ASHOK:REQ-004` | property | Mobile, tablet, and desktop viewport widths rendered from `src/components/StandardKeypad.jsx` | The keypad and display remain visible and the page has no horizontal overflow. |

## Risks and rollback

- **Evaluator inconsistency:** Existing expression formatting or mathjs behavior may return a non-finite or unexpected value. Detection: focused evaluator tests; rollback: preserve the current implementation and narrow the repair to evaluator normalization.
- **UI/layout regression:** Responsive changes could hide controls or overflow the page. Detection: visual review and App tests; rollback: revert only the layout and standard keypad changes.
- **Test mismatch:** Existing tests may cover unrelated features and miss criterion-specific behavior. Detection: criterion-tagged tests under `src/App.test.jsx` and `src/utils/evaluator.test.js`; rollback: add the missing tags and cases, not fabricated passes.
- **Screenshot unavailable:** The pinned request names a screenshot but no image attachment exists. Use the approved responsive requirements as the visual target and retain the new evidence once, without inventing pixel-level claims.

## Upstream discrepancies

- None. The approved specification settles the supported operations, clear behavior, division-by-zero failure, responsive layout, and npm test scope.

# Approved upstream artifact evidence

These are this step's governed inputs.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=docs/stories/bv-ashok/specification/spec.md sha256=3b8fce020b1521b97f51e45b42ae60a6bad37f19002a12b6b46e01973d961063 status=captured projection=approved-summary representation-sha256=sha256:05090cb7de502d985c9df8e47117a5e013897a4cd9fb6ffe3b4881ab8d38e63f brief-sha256=05090cb7de502d985c9df8e47117a5e013897a4cd9fb6ffe3b4881ab8d38e63f expansion=sfref:v1:story:bv-ashok:e02cacccbf20ea1f0ef0e2e36e8b3427392291ae801fce62f576c59e4d8dad61 -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `bv-ashok`
- Producer: `specification` generation 1
- Consumer: `planning`
- Source: `docs/stories/bv-ashok/specification/spec.md`
- Source SHA-256: `3b8fce020b1521b97f51e45b42ae60a6bad37f19002a12b6b46e01973d961063`

## Summary from “Agent brief”

Build a calculator for an end user that provides a numeric keypad and the four basic arithmetic operations. The calculator must show the current input and result, handle division by zero as an error state, and remain usable across standard responsive viewport sizes. npm tests must verify the arithmetic behavior and error handling. The pinned request names a screenshot as visual reference, but no screenshot is available in this checkout, so this specification does not invent a separate visual design.

## Actors

- **End user:** May enter numbers, choose the four basic operations, calculate results, clear input, and view the result or error state.
- **No remote or administrative actor:** The calculator specification defines no account, role, API, or administrative authority.

## User scenarios

### S1 — Calculate a basic arithmetic result

**Priority:** P1
**Actor:** End user
**Context:** The calculator is open and the display is ready for input.

- **Given** the display is clear
  **When** the user enters two numbers and selects addition, subtraction, multiplication, or division
  **Then** the display shows the calculated result for the selected operation

- **Given** a calculation has produced a result
  **When** the user starts a subsequent calculation
  **Then** the new input replaces or clears the previous result consistently so the next arithmetic operation can continue

### S2 — Clear or revise entered input

**Priority:** P1
**Actor:** End user
**Context:** The user has entered a number or an operator.

- **Given** input is present on the display
  **When** the user activates the clear control
  **Then** the display and pending calculation are cleared

### S3 — Division by zero

**Priority:** P1
**Actor:** End user
**Context:** The user has entered a divisor of zero.

- **Given** a valid dividend and the division operator are present
  **When** the user requests the result with a divisor of zero
  **Then** the calculator shows an error state and does not display a numeric result

### S4 — Use the calculator on a smaller viewport

**Priority:** P2
**Actor:** End user
**Context:** The calculator is rendered in a standard mobile or tablet viewport.

- **Given** the calculator is visible within the viewport
  **When** the user activates the numeric keypad and operation controls
  **Then** the controls remain accessible and the display remains readable without horizontal page overflow

## Failure and empty states

- **Empty:** A cleared calculator has an empty or zero display and no pending operation.
- **Failure:** Division by zero produces a visible error state; no numeric result is shown for that operation.
- **Partial:** Not applicable because the calculator has no asynchronous or multi-part workflow.

## Permissions

Not applicable: this is a local user interface action and no role or protected resource is defined.

## Boundary conditions

- The keypad and operation controls support decimal numbers and the four basic operations: addition, subtraction, multiplication, and division.
- Clear resets the display and pending operation.
- Division by zero is rejected with an error state rather than a numeric result.
- If input is not a valid number, it is not added to the pending calculation.
- The responsive layout must not introduce horizontal page overflow at standard mobile, tablet, or desktop viewport widths.

## Requirements

- The calculator shall provide a numeric keypad and controls for addition, subtraction, multiplication, and division. *(S1)* [BV-ASHOK:REQ-001]
- The calculator shall provide a clear control that resets the display and pending operation. *(S2)* [BV-ASHOK:REQ-002]
- When division is requested with a divisor of zero, the calculator shall show an error state and shall not show a numeric result. *(S3)* [BV-ASHOK:REQ-003]
- The calculator interface shall remain readable and its keypad controls shall remain accessible without horizontal overflow across mobile, tablet, and desktop viewport widths. *(S4)* [BV-ASHOK:REQ-004]
- The implementation shall include npm tests covering the four basic operations and division-by-zero error behavior; this scope is explicitly covered by source reference [scope:SRI-672815fca85c]. *(S1, S3)* [BV-ASHOK:REQ-005]
- The implementation shall expose an observable result of each supported arithmetic operation and the division-by-zero error state. *(S1, S3)* [BV-ASHOK:AC-001]

## Non-functional requirements

- **BV-ASHOK:REQ-006:** The calculator controls shall remain usable at standard mobile, tablet, and desktop viewport widths without horizontal overflow, verified by visual and responsive layout inspection.
- **BV-ASHOK:REQ-007:** The npm test suite shall complete successfully and report the arithmetic and division-by-zero cases under the project's configured test command.

## Assumptions

- The screenshot was named by the pinned request but is not available as a source attachment in the governed evidence, so the visual layout is not specified beyond a numeric keypad and a readable responsive interface.
- Decimal and signed-number entry are supported unless a later approved source establishes different behavior.
- Numeric limits are not specified; calculations use the application's normal JavaScript or runtime numeric behavior.

## Out of scope

- Scientific functions, memory controls, calculation history, clipboard operations, or account-based behavior.
- API endpoints, persistence, authentication, and server-side calculation.
- A pixel-perfect implementation of the unnamed screenshot because it is not available as governed evidence.

> Exact source expansion: `sfref:v1:story:bv-ashok:e02cacccbf20ea1f0ef0e2e36e8b3427392291ae801fce62f576c59e4d8dad61`. Use `singularity-flow show sfref:v1:story:bv-ashok:e02cacccbf20ea1f0ef0e2e36e8b3427392291ae801fce62f576c59e4d8dad61 --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->

# Pinned Story source

- Immutable source: `.sflow-state/source.json`
- SHA-256: `5439c4fbad456ecc57d1f9d25ca4e454becb8440cb1637c773076158bd6a4936`
- Authority: the pinned requested outcome.

```json
{
  "type": "manual",
  "id": "bv-ashok",
  "title": "calc",
  "description": "Create a caluclator like the one given in the screenshot",
  "acceptanceCriteria": "- npm  tests"
}
```

# Active Clause Capsule

```json
{
  "workId":"bv-ashok",
  "phase":"planning",
  "clauses":[
    {"id":"BV-ASHOK:AC-001","source":"S1","text":"The implementation shall expose an observable result of each supported arithmetic operation and the division-by-zero error state.","verification":{"criterionId":"BV-ASHOK:AC-001","methods":["inspection","test","visual"]}},
    {"id":"BV-ASHOK:REQ-001","source":"S1","text":"The calculator shall provide a numeric keypad and controls for addition, subtraction, multiplication, and division.","verification":{"criterionId":"BV-ASHOK:AC-001","methods":["test"]}},
    {"id":"BV-ASHOK:REQ-002","source":"S1","text":"The calculator shall provide a clear control that resets the display and pending operation.","verification":{"criterionId":"BV-ASHOK:AC-001","methods":["test"]}},
    {"id":"BV-ASHOK:REQ-003","source":"S1","text":"When division is requested with a divisor of zero, the calculator shall show an error state and shall not show a numeric result.","verification":{"criterionId":"BV-ASHOK:AC-001","methods":["test"]}},
    {"id":"BV-ASHOK:REQ-004","source":"S1","text":"The calculator interface shall remain readable and its keypad controls shall remain accessible without horizontal overflow across mobile, tablet, and desktop viewport widths.","verification":{"criterionId":"BV-ASHOK:AC-001","methods":["inspection","visual"]}},
    {"id":"BV-ASHOK:REQ-005","source":"S1","text":"The implementation shall include npm tests covering the four basic operations and division-by-zero error behavior.","verification":{"criterionId":"BV-ASHOK:AC-001","methods":["test"]}}
  ]
}
```
