<!-- singularity-flow:record-document sha256:04615a5503bc49c7851e5056ec32a66092e8e94e5c0b7324be81382ab422df11 -->
# amma-storu — Verification Evidence

> Written by SFlow from its records. Leave it as it is: SFlow writes it again from those records when this step is published.

## Agent brief

3 of 3 requirements verified; 1 of 1 test run passed. Recommendation: release: every requirement is verified by a passing run.

## Commands and environment

| Command | Step | Run | Result | Tests | Environment |
|---|---|---|---|---|---|
| `.-node-tests` | implementation, reused by verification on unchanged code | `TA-46c1c04bf0b229011cd0` | passed | 34 passed, 0 failed, 0 skipped | node 26.12.0, darwin, arm64 |

Verification ran the repository's tests itself, or reused a run on unchanged code, when it was published.

## Acceptance and specification results

| Clause | Test evidence | Source | Result |
|---|---|---|---|
| `AMMA-STORU:REQ-001` | planned test `src/App.test.jsx` (run `TA-46c1c04bf0b229011cd0`: passed) | `src/App.jsx`, `src/components/StandardKeypad.jsx` | verified |
| `AMMA-STORU:REQ-002` | planned test `src/App.test.jsx` (run `TA-46c1c04bf0b229011cd0`: passed) | `src/App.jsx`, `src/components/StandardKeypad.jsx` | verified |
| `AMMA-STORU:AC-001` | 'App functional regression (all modes/features unchanged) › converts a displayed 2 to binary and continues from the converted value' in src/App.test.jsx, run `TA-46c1c04bf0b229011cd0`: passed; visual sign-off `WIT-001` (`docs/stories/amma-storu/evidence/binary-value-2.png`), confirmed by a person | `docs/stories/amma-storu/evidence/binary-value-2.png` | verified |

A source tag binds a requirement to its code; only a test result or a person's recorded sign-off above verifies it.

## Negative, regression, security, and non-functional checks

- Scanners: 3 existing finding(s) on lines this Story did not change count for nothing.
- Tests: every tagged test asserts what it checks.
- Failed runs: none.
- Residual risk: none the records show.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=docs/stories/amma-storu/specification/spec.md sha256=f519805b62e2583f4f5cf776f3e7c2f065420ff2b39e911779f4dd1202bf6663 status=captured projection=approved-summary representation-sha256=sha256:d019fe88ff52ff71ca086e173284d0063245ad75eefa33419994e2811c934378 brief-sha256=d019fe88ff52ff71ca086e173284d0063245ad75eefa33419994e2811c934378 expansion=sfref:v1:story:amma-storu:926b5e50c04e1700a49eb47c3381f1dc63da7bb2efa20fcf8401af279870eec6 -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `amma-storu`
- Producer: `specification` generation 1
- Consumer: `verification`
- Source: `docs/stories/amma-storu/specification/spec.md`
- Source SHA-256: `f519805b62e2583f4f5cf776f3e7c2f065420ff2b39e911779f4dd1202bf6663`

## Summary from “Agent brief”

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

## Permissions

Not applicable: no role-based permissions are specified; the calculator user operates the calculator.

## Boundary conditions

- Supported values for this change are integers, including negative integers.
- Behavior for non-integer values and other calculator states is unspecified.

## Requirements

- The calculator keyboard provides a binary-conversion button that converts the currently displayed integer, including a negative integer, to binary when activated. *(S1)* [AMMA-STORU:REQ-001]
- For a displayed value of 2, activating the binary-conversion button displays 10 in binary. *(S1)* [AMMA-STORU:REQ-002]
- npm tests verify the conversion behavior, and a screenshot shows the displayed binary value 10 for 2. *(S1)* [AMMA-STORU:AC-001] [scope:SRI-0e661187eaf1]

## Non-functional requirements

None for this change.

## Assumptions

- The calculator already displays the value to be converted.

## Out of scope

- Behavior for non-integer values and calculator states other than a displayed integer.
- Changes to conversion formats other than binary.

> Exact source expansion: `sfref:v1:story:amma-storu:926b5e50c04e1700a49eb47c3381f1dc63da7bb2efa20fcf8401af279870eec6`. Use `singularity-flow show sfref:v1:story:amma-storu:926b5e50c04e1700a49eb47c3381f1dc63da7bb2efa20fcf8401af279870eec6 --section "<heading>"` only when exact wording is needed.

## Approved phase input: planning

<!-- source=docs/stories/amma-storu/planning/plan.md sha256=68de97f8df0578f5d505d8d4d8513e752d85d5fe7d59453c0a942641c2777e53 status=captured projection=approved-summary representation-sha256=sha256:9182188626517eb42193051021df00cf043c7d058d66007eb418f0e134c8ed94 brief-sha256=9182188626517eb42193051021df00cf043c7d058d66007eb418f0e134c8ed94 expansion=sfref:v1:story:amma-storu:113590dfcc9d5196a378cec07c6fa6691921a580fa4dfb60e0c770c8ff0acc1d -->

# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `amma-storu`
- Producer: `planning` generation 1
- Consumer: `verification`
- Source: `docs/stories/amma-storu/planning/plan.md`
- Source SHA-256: `68de97f8df0578f5d505d8d4d8513e752d85d5fe7d59453c0a942641c2777e53`

## Summary from “Agent brief”

Use the existing React calculator flow: add a binary-conversion control to the shared keypad and wire it through `src/App.jsx` to convert the currently displayed integer, including negative integers. Keep existing keypad styling and calculator modes intact. Verify behavior with Vitest via `npm test`, and provide the requested screenshot of 2 displayed as 10 at `docs/stories/amma-storu/evidence/binary-value-2.png`. Main risks are keeping the result display and expression state consistent and avoiding regressions to the shared standard/scientific keypad.

## Test strategy

Run the repository's `npm test` (Vitest) for behavior. Keep the screenshot as a separately captured visual artifact, not a test output. The visual proof requires a reviewer to confirm the screenshot depicts the calculator displaying 10 after converting 2.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `AMMA-STORU:AC-001` | `docs/stories/amma-storu/evidence/binary-value-2.png` | `src/App.test.jsx` | evidence | Tests verify conversion; retained screenshot shows 2 converted to 10. |
| `AMMA-STORU:REQ-001` | `src/App.jsx` `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | new | The keypad control converts a displayed integer, including a negative integer, to binary. |
| `AMMA-STORU:REQ-002` | `src/App.jsx` `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | new | Activating the control for displayed 2 results in displayed 10. |

## Risks and rollback

The shared keypad is rendered in both standard and scientific modes, so wiring the button or callback incorrectly could affect either mode; cover both modes in rendered-app checks. Updating the displayed result without keeping the calculator's expression/result state coherent could cause subsequent calculations to behave unexpectedly; include a follow-up calculation check after conversion. If conversion behavior or layout causes a regression, revert the handler and keypad addition in the implementation change; no data migration or persistent state is involved.

> Exact source expansion: `sfref:v1:story:amma-storu:113590dfcc9d5196a378cec07c6fa6691921a580fa4dfb60e0c770c8ff0acc1d`. Use `singularity-flow show sfref:v1:story:amma-storu:113590dfcc9d5196a378cec07c6fa6691921a580fa4dfb60e0c770c8ff0acc1d --section "<heading>"` only when exact wording is needed.

## Approved phase input: implementation

<!-- source=docs/stories/amma-storu/implementation/implementation-summary.md sha256=6505cf5234e589b8245c274b6644300681b3cde36ec611650abbc2a508799f3a status=captured projection=approved-summary representation-sha256=sha256:7b5e5133c5d50fcc60729e2fc5034a5ef30045bc63e0e4f774c130bbfa96621b brief-sha256=7b5e5133c5d50fcc60729e2fc5034a5ef30045bc63e0e4f774c130bbfa96621b expansion=sfref:v1:story:amma-storu:b5c060f082fea8055cc498795c28f28adf6fd007bd9db1fecc098d5df0fe98f7 -->

# Approved agent brief — Implementation

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `amma-storu`
- Producer: `implementation` generation 1
- Consumer: `verification`
- Source: `docs/stories/amma-storu/implementation/implementation-summary.md`
- Source SHA-256: `6505cf5234e589b8245c274b6644300681b3cde36ec611650abbc2a508799f3a`

## Summary from “Agent brief”

Added a binary-conversion button to the shared keypad and wired it to convert the displayed integer result, including negative integers, while clearing the old expression so subsequent operations use the converted display. The calculator tests cover the requested 2-to-10 example, negative values, continued calculations, and availability in Scientific mode; a browser screenshot records the requested visual result.

## Changed components and decisions

### Planned changes

- `src/App.jsx` — Added the conversion handler and passed it to the shared keypad, preserving result/expression flow; tagged for `AMMA-STORU:REQ-001` and `AMMA-STORU:REQ-002`.
- `src/components/StandardKeypad.jsx` — Added the accessible BIN control using existing utility-button styling; tagged for `AMMA-STORU:REQ-001`.
- `src/App.test.jsx` — Added rendered-app checks for conversion, continued calculation, negative values, and Scientific mode; the 2-to-10 acceptance test carries `@ac:amma-storu:AC-001`.
- `docs/stories/amma-storu/evidence/binary-value-2.png` — Captured the calculator showing 10 after converting 2 for `AMMA-STORU:AC-001`.

### Changes outside the plan

- `src/index.css` — Changed the existing memory strip to five columns so BIN fits alongside its utility controls; this is a presentation-only extension of `AMMA-STORU:REQ-001`, tagged in the stylesheet.
- `.nvmrc` — SFlow created this untracked Node 22 pin when opening Implementation because the default Node 26 runtime breaks Vitest localStorage tests. SFlow notes it can be undone on the Story decisions card; no decision was made here.

## Tests and operational notes

`src/App.test.jsx` covers the 2-to-10 conversion, conversion of a negative integer, operation after conversion, and the button in Scientific mode. Full `npm test` passed (3 test files, 34 tests); `npm run build` succeeded with Vite's large-chunk advisory. Both ran from the repository root with Node 22.14.0. The screenshot at `docs/stories/amma-storu/evidence/binary-value-2.png` was captured from the running local app and visually confirmed to show 10. SFlow will run its configured fresh test command at publication.

> Exact source expansion: `sfref:v1:story:amma-storu:b5c060f082fea8055cc498795c28f28adf6fd007bd9db1fecc098d5df0fe98f7`. Use `singularity-flow show sfref:v1:story:amma-storu:b5c060f082fea8055cc498795c28f28adf6fd007bd9db1fecc098d5df0fe98f7 --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->
