# Convergence — xy-story

> Deterministically rendered from the kernel-owned convergence projection. No model authored this artifact.

## Iteration

- Iteration: **1**
- Projection SHA-256: `8fa2951399e50cb563f173e67fb754d818b0905f5550f39db4fafe5103146d71`
- Reconciliation SHA-256: `237ce01d6129bcfebf670aa22eede64d85ccf838fca3dd1667eacef73be516c5`
- Source target: `659ef18fcf1d0a0b586de75f5f6bed9c0f9c32a3`

## Deterministic facts

- **CF-0c0616ecd958** · unclaimed-changed-path: src/components/StandardKeypad.jsx changed and no observed claim cites it; this is missing trace evidence, not a finding that the change was unplanned
- **CF-922548b6c893** · unclaimed-changed-path: src/index.css changed and no observed claim cites it; this is missing trace evidence, not a finding that the change was unplanned
- **CF-c8eb26ec954e** · unclaimed-changed-path: src/components/Display.jsx changed and no observed claim cites it; this is missing trace evidence, not a finding that the change was unplanned
- **CF-ee0010c17ba4** · unclaimed-changed-path: src/components/Header.jsx changed and no observed claim cites it; this is missing trace evidence, not a finding that the change was unplanned

## Settled by the approved plan

These changed paths no claim cites are ones the approved plan already accounts for, so no person is asked about them again.

- **CF-fcfa04dc67b1** · .nvmrc · Settled decision STL-001 · build-configuration: Pinned Node 22 in .nvmrc for Implementation's tests: Node 26.12.0 here breaks tests that use localStorage under Vitest, and Node 22.14.0 is installed.

## Assisted candidates

- No assisted candidates are bound to this iteration.

## Findings and dispositions

| Finding | Item | Clauses | Disposition | Reason |
|---|---|---|---|---|
| GF-074572a87f76 | CF-922548b6c893 | — | accepted-deviation | i am fnd with it afds dsfd |
| GF-7173dee6b42a | CF-ee0010c17ba4 | — | accepted-deviation | i am fnd with it afds dsfd |
| GF-d3a8be038163 | CF-0c0616ecd958 | — | accepted-deviation | i am fnd with it afds dsfd |
| GF-f960de0879b7 | CF-c8eb26ec954e | — | accepted-deviation | i am fnd with it afds dsfd |

## Unresolved blockers

- None.

## Allowed next actions

- `advance-to-verification`


<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=docs/stories/xy-story/specification/spec.md sha256=87f0f3584ece4def8449ec7b37e4f4da9cb632a08e4211b5b14429f33836e448 status=captured projection=approved-summary representation-sha256=sha256:4d993c98cc92c44e69b869f72666e7e89a6e1db3e5440fc7889bf78a3a2ed737 brief-sha256=4d993c98cc92c44e69b869f72666e7e89a6e1db3e5440fc7889bf78a3a2ed737 expansion=sfref:v1:story:xy-story:2502739c91e722274e62eba2492581c64f34b918e87b2d63035b0ba1109a0f11 -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `xy-story`
- Producer: `specification` generation 1
- Consumer: `convergence`
- Source: `docs/stories/xy-story/specification/spec.md`
- Source SHA-256: `87f0f3584ece4def8449ec7b37e4f4da9cb632a08e4211b5b14429f33836e448`

## Summary from “Agent brief”

Create a browser-based financial/business calculator modeled on DOC-001 and the pinned screenshot. The interface is for anonymous visitors and must reproduce the visible calculator layout on desktop while remaining usable on mobile. It must provide operational keypad and display behavior, including basic arithmetic and the visible financial, statistical, conversion, and scientific controls. The product does not require authentication or server-side account behavior.

## Actors

- **Anonymous visitor:** Opens the calculator, enters values, selects operations, and reads results. The visitor has no account or administrative authority.

## User scenarios

### S1 - Enter values and calculate

**Priority:** P1
**Actor:** Anonymous visitor
**Context:** The calculator is open and ready to accept input.

- **Given** the display is ready. **When** the visitor enters digits and a decimal point. **Then** the display shows the entered numeric value.
- **Given** two entered values are available. **When** the visitor selects an arithmetic key and presses enter. **Then** the display shows the calculated result.
- **Given** the visitor selects a scientific or financial function. **When** the function has enough entered or stored values. **Then** the display shows the function result and remains ready for subsequent input.

### S2 - Correct or clear an input

**Priority:** P1
**Actor:** Anonymous visitor
**Context:** A value or operation sequence is on the display.

- **Given** a value or operation is active. **When** the visitor selects DEL or clears the entry. **Then** the applicable input is removed or reset while unrelated state is preserved.
- **Given** the visitor selects a reset action. **When** the reset completes. **Then** the display and active calculation state return to their initial ready state.

### S3 - Handle an invalid calculation

**Priority:** P2
**Actor:** Anonymous visitor
**Context:** The visitor attempts a calculation that the browser calculator cannot evaluate.

- **Given** the visitor divides by zero. **When** the visitor requests the result. **Then** the display shows an explicit error and remains usable after the error is cleared.

## Failure and empty states

- **Empty:** On initial load, the display shows an ordinary ready numeric state rather than previously entered user data.
- **Failure:** Division by zero and other invalid operations show a clear error on the display and do not corrupt unrelated state.
- **Partial:** When a function is awaiting additional operands or mode values, the display remains usable and the next valid input is not silently discarded.

## Permissions

Not applicable: the calculator is anonymous, and no sign-in or role-based authorization is part of this change.

## Boundary conditions

- The display may represent standard JavaScript decimal values; display rounding does not alter the internal value for subsequent operations.
- Dividing by zero produces an explicit error instead of an ordinary numeric result.
- The layout must preserve the screenshot's desktop grouping and remain usable at mobile viewport widths without requiring horizontal page scrolling.
- A reset action restores the active calculation state to its initial ready state.
- Each visible labeled key must have an implemented action or mode, including the screenshot's arithmetic, financial, statistical, conversion, scientific, memory, and reset controls.

## Requirements

- The calculator UI shall reproduce the visible calculator layout and its key groups from DOC-001. *(S1)* [XY-STORY:REQ-001]
- The keypad shall accept digit, decimal, arithmetic, enter, and clear or delete input and update the display visibly. *(S1)* [XY-STORY:REQ-002]
- The visible scientific, financial, statistical, conversion, memory, and related function keys shall perform an implemented operation or mode and update the display or active state. *(S1)* [XY-STORY:REQ-003]
- The calculator shall support standard decimal number entry and display rounding without changing the internal value used for later operations. *(S1)* [XY-STORY:REQ-004]
- Division by zero and invalid function input shall show an explicit error and permit recovery through clear or reset controls. *(S3)* [XY-STORY:REQ-005]
- The calculator shall work in modern desktop and mobile browsers, preserving the screenshot's desktop appearance and avoiding layout overflow on mobile. *(S1)* [XY-STORY:REQ-006]
- The project shall include npm test coverage [scope:SRI-672815fca85c] for basic arithmetic and core calculator controls. [XY-STORY:REQ-007]

- Given a visitor enters a supported numeric sequence, pressing enter shall display the requested arithmetic result. *(S1)* [XY-STORY:AC-001]
- Given a visitor selects a visible core function key with valid input, the display or active state shall change to represent that function. *(S1)* [XY-STORY:AC-002]
- Given a valid decimal calculation is performed, the display shall be rounded only for presentation while later operations retain the internal value. *(S1)* [XY-STORY:AC-003]
- Given a calculation value or key sequence is active, selecting DEL or clear shall remove or reset the applicable input and remain ready for further use. *(S2)* [XY-STORY:AC-004]
- Given division by zero or invalid function input, the calculator shall show an explicit error and allow the user to clear or reset it. *(S3)* [XY-STORY:AC-005]

## Non-functional requirements

- The interface shall remain usable by keyboard and pointer input on supported modern desktop and mobile browsers. *(S1)* [XY-STORY:REQ-008]

## Assumptions

- The screenshot is the visual and functional reference for the calculator layout.
- "Every labeled key operational" means that each visible key is implemented as a control with the calculator behavior implied by its label and group.
- Standard JavaScript decimal behavior and display rounding are acceptable unless a later approved requirement specifies additional numeric rules.

## Out of scope

- User accounts, sign-in, and role-based permissions.
- Server-side persistence or synchronization of calculator state.
- A backend API or hosted service.
- Features outside the visible calculator controls in DOC-001.

> Exact source expansion: `sfref:v1:story:xy-story:2502739c91e722274e62eba2492581c64f34b918e87b2d63035b0ba1109a0f11`. Use `singularity-flow show sfref:v1:story:xy-story:2502739c91e722274e62eba2492581c64f34b918e87b2d63035b0ba1109a0f11 --section "<heading>"` only when exact wording is needed.

## Approved phase input: planning

<!-- source=docs/stories/xy-story/planning/plan.md sha256=2c7985c79acc737a289e033dc95d1fb0a01d9822743ca56b0f664822d88e3f60 status=captured projection=approved-summary representation-sha256=sha256:8c42ce888391711a859b9a5fe623ec207ec72d98fa99db1ec39afc7309527ecf brief-sha256=8c42ce888391711a859b9a5fe623ec207ec72d98fa99db1ec39afc7309527ecf expansion=sfref:v1:story:xy-story:8371cab1e89afa3685545bd4def8ecec9866b9c2b34785f3560c6cfadf64bef0 -->

# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `xy-story`
- Producer: `planning` generation 1
- Consumer: `convergence`
- Source: `docs/stories/xy-story/planning/plan.md`
- Source SHA-256: `2c7985c79acc737a289e033dc95d1fb0a01d9822743ca56b0f664822d88e3f60`

## Summary from “Agent brief”

Build a React/Vite calculator using the existing keypad, display, evaluator, and utility components to reproduce the screenshot and make the visible controls operational. Verify behavior with Vitest and layout with retained desktop/mobile visual evidence. Principal risk: broad "every labeled key" scope may exceed the behavior of existing components.

## Test strategy

Vitest proves arithmetic, formatting, invalid inputs, and core controls. Screenshot-style visual acceptance uses retained desktop/mobile captures rather than suite counts.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `XY-STORY:AC-001` | `src/App.jsx` | `src/App.test.jsx` | modified | Entered digits and Enter display the requested arithmetic result. |
| `XY-STORY:AC-002` | `src/App.jsx` | `src/App.test.jsx` | modified | Selecting a valid visible core function updates the display or active state. |
| `XY-STORY:AC-003` | `src/utils/evaluator.js` | `src/utils/evaluator.test.js` | modified | Decimal display rounding leaves the internal value suitable for later operations. |
| `XY-STORY:AC-004` | `src/App.jsx` | `src/App.test.jsx` | modified | DEL and clear reset only the applicable active input and the calculator remains usable. |
| `XY-STORY:AC-005` | `src/utils/evaluator.js` | `src/utils/evaluator.test.js` | modified | Invalid and zero-division input displays an explicit error and can be cleared. |
| `XY-STORY:REQ-001` | `docs/stories/xy-story/evidence/calculator-desktop.png` | `src/App.test.jsx` | evidence | Desktop layout and key groups visually match the pinned screenshot. |
| `XY-STORY:REQ-002` | `src/App.jsx` | `src/App.test.jsx` | modified | Digit, decimal, operator, Enter, clear, and delete controls visibly update state. |
| `XY-STORY:REQ-003` | `src/App.jsx` | `src/App.test.jsx` | modified | Scientific, financial, memory, and conversion controls perform an active operation or mode. |
| `XY-STORY:REQ-004` | `src/utils/evaluator.js` | `src/utils/evaluator.test.js` | modified | Standard decimal entries format cleanly without precision artifacts in later use. |
| `XY-STORY:REQ-005` | `src/utils/evaluator.js` | `src/utils/evaluator.test.js` | modified | Invalid input and division by zero show recoverable error output. |
| `XY-STORY:REQ-006` | `docs/stories/xy-story/evidence/calculator-mobile.png` | `src/App.test.jsx` | evidence | Desktop fidelity is preserved and the mobile viewport has no horizontal overflow. |
| `XY-STORY:REQ-007` | - | `src/App.test.jsx` | test-only | npm test executes focused basic arithmetic and core control coverage. |
| `XY-STORY:REQ-008` | `docs/stories/xy-story/evidence/calculator-mobile.png` | `src/App.test.jsx` | evidence | Pointer and keyboard input remain usable in supported browser viewports. |

## Risks and rollback

| Risk | Detection | Rollback |
|---|---|---|
| A visible control does not fit the existing model | Clause tests or visual inspection find an implemented key missing or inactive. | Reconcile the exact control gap in the code step and roll back only files changed for that control. |
| Screenshot fidelity differs on desktop or mobile | Visual evidence differs from the pinned screenshot or mobile layout overflows. | Restore the previous App/CSS changes, then amend only layout and style files. |
| Numeric rounding or errors differ across operations | Evaluator tests expose precision artifacts or non-recoverable errors. | Restore evaluator formatting/error branches and rerun evaluator and App tests. |
| npm test coverage does not reach core controls | Suite passes but AC-001 or AC-002 has no matching tagged test. | Add criterion-specific tagged tests before code publication. |

> Exact source expansion: `sfref:v1:story:xy-story:8371cab1e89afa3685545bd4def8ecec9866b9c2b34785f3560c6cfadf64bef0`. Use `singularity-flow show sfref:v1:story:xy-story:8371cab1e89afa3685545bd4def8ecec9866b9c2b34785f3560c6cfadf64bef0 --section "<heading>"` only when exact wording is needed.

## Approved phase input: implementation

<!-- source=docs/stories/xy-story/implementation/implementation-summary.md sha256=a81bb871548e194af08b50fa5d0b58bf90da9a8e86ab28c055bf7c59f5f957a1 status=captured projection=approved-summary representation-sha256=sha256:87e61ba39651abe6d055120ba9ac74a383d2783c3fc615e6f6c265649ae7e4cb brief-sha256=87e61ba39651abe6d055120ba9ac74a383d2783c3fc615e6f6c265649ae7e4cb expansion=sfref:v1:story:xy-story:e98bd6bcdf680a372cf6b453b1ab894f5afd93b80b59ffaac56e3be5e5fa564e -->

# Approved agent brief — Implementation

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `xy-story`
- Producer: `implementation` generation 1
- Consumer: `convergence`
- Source: `docs/stories/xy-story/implementation/implementation-summary.md`
- Source SHA-256: `a81bb871548e194af08b50fa5d0b58bf90da9a8e86ab28c055bf7c59f5f957a1`

## Summary from “Agent brief”

The calculator now uses a BA II Plus-inspired keypad and display while retaining the existing React/Vite application modes. It supports raw-result retention, calculator controls, memory and financial registers, cash-flow NPV/IRR, and responsive presentation. Use Node 22.14.0 for local Vitest runs; screenshot evidence is retained for desktop and mobile layouts.

## Changed components and decisions

* `src/App.jsx` — added calculator input/result handling, register and cash-flow actions, display-precision preservation, and powered/secondary-key actions including delete, hyperbolic/inverse trig, rounding, and date (`@clause:XY-STORY:REQ-002`, `@clause:XY-STORY:REQ-003`, `@clause:XY-STORY:REQ-004`, `@clause:XY-STORY:REQ-005`).
* `src/components/StandardKeypad.jsx` — replaced the previous keypad with the five-column BA II Plus-style grid and secondary legends (`@clause:XY-STORY:REQ-001`, `@clause:XY-STORY:REQ-003`).
* `src/components/Display.jsx` — added calculator status and powered-off presentation (`@clause:XY-STORY:REQ-002`, `@clause:XY-STORY:REQ-003`).
* `src/utils/evaluator.js` — retained raw evaluation values and added reusable core-function, viewport, NPV, and IRR helpers (`@clause:XY-STORY:REQ-004`, `@clause:XY-STORY:REQ-005`).
* `src/App.test.jsx` and `src/utils/evaluator.test.js` — added tagged interaction and deterministic generated-input checks for arithmetic, controls, precision, errors, function input, and viewport containment.

The display rounds values for presentation; subsequent operations use the raw result. Financial register and cash-flow state is held in the browser session only, consistent with the anonymous, no-server scope.

### Changes outside the plan

* `src/components/Header.jsx` — updated the visible branding to match the requested BA II Plus calculator.
* `src/index.css` — added the utility-class subset and responsive calculator styles required because the repository has no utility CSS runtime; this makes the planned layout render as an actual grid.

## Tests and operational notes

* `src/App.test.jsx` — tagged calculator acceptance cases cover arithmetic, scientific and secondary function use, initial-zero and raw-result retention through memory, powered-off input blocking, clear/re-entry, division-by-zero recovery, financial register storage/recall, IRR, delete, rounding, and date.
* `src/utils/evaluator.test.js` — deterministic generated values cover core-function input, display formatting, invalid/zero-denominator errors, viewport containment, and rejected NPV/IRR boundaries.
* `npm test` — 52 tests passed on Node 22.14.0 in the diagnostic run. Publication will execute the configured fresh test run.
* `npm run build` — succeeded; Vite reports a 897.59 kB minified JavaScript chunk. `npm run lint` reports repository-wide existing lint errors; no unrelated lint cleanup was included.
* Browser verification — `73 + 2 = 75`; desktop capture at 1440px and mobile capture at 375px. Mobile document width matched the viewport (375px), with no horizontal overflow.
* `.nvmrc` pins Node 22.14.0 for the configured publication test runtime.

> Exact source expansion: `sfref:v1:story:xy-story:e98bd6bcdf680a372cf6b453b1ab894f5afd93b80b59ffaac56e3be5e5fa564e`. Use `singularity-flow show sfref:v1:story:xy-story:e98bd6bcdf680a372cf6b453b1ab894f5afd93b80b59ffaac56e3be5e5fa564e --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->
