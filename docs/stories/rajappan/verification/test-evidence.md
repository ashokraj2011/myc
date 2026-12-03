<!-- singularity-flow:record-document sha256:27d6a87ff304f5009ccc536d9959e710bc8a74e9c5180396c2706fe45aae38a9 -->
# rajappan — Verification Evidence

> Written by SFlow from its records. Leave it as it is: SFlow writes it again from those records when this step is published.

## Agent brief

5 of 5 requirements verified; 2 of 2 test runs passed. Recommendation: release: every requirement is verified by a passing run.

## Commands and environment

| Command | Step | Run | Result | Tests | Environment |
|---|---|---|---|---|---|
| `.-node-tests` | implementation | `TA-06d0ffbc92af5509d26c` | passed | 36 passed, 0 failed, 0 skipped | node 26.12.0, darwin, arm64 |
| `node-tests` | verification | `TA-1e9e19781430b2d9f4bb` (reused from implementation, code unchanged) | passed | 36 passed, 0 failed, 0 skipped | not recorded |

Verification ran the repository's tests itself, or reused a run on unchanged code, when it was published.

## Acceptance and specification results

| Clause | Test evidence | Source | Result |
|---|---|---|---|
| `RAJAPPAN:REQ-001` | through `RAJAPPAN:AC-001` | `src/components/ScientificKeypad.jsx`, `src/components/StandardKeypad.jsx` | verified |
| `RAJAPPAN:REQ-002` | through `RAJAPPAN:AC-001` | `src/App.jsx`, `src/components/StandardKeypad.jsx` | verified |
| `RAJAPPAN:REQ-003` | through `RAJAPPAN:AC-002` | `src/App.jsx`, `src/components/StandardKeypad.jsx` | verified |
| `RAJAPPAN:AC-001` | 'App functional regression (all modes/features unchanged) › converts the current value 2 to binary 10' in src/App.test.jsx, run `TA-06d0ffbc92af5509d26c`: passed; 'App functional regression (all modes/features unchanged) › converts an evaluated zero to binary zero' in src/App.test.jsx, run `TA-06d0ffbc92af5509d26c`: passed; 'App functional regression (all modes/features unchanged) › shows BIN in scientific mode' in src/App.test.jsx, run `TA-06d0ffbc92af5509d26c`: passed; signed off by ashokraj2011 without a screenshot (`WIT-003`): "Accepted without a screenshot with the approval of Implementation v2: the plan names no screenshot for it, and none of this version was taken here." | `src/App.jsx`, `src/components/StandardKeypad.jsx` | verified |
| `RAJAPPAN:AC-002` | 'App functional regression (all modes/features unchanged) › shows a clear validation state for empty or unsupported binary conversion' in src/App.test.jsx, run `TA-06d0ffbc92af5509d26c`: passed; 'App functional regression (all modes/features unchanged) › shows a clear validation state for a non-empty unsupported value' in src/App.test.jsx, run `TA-06d0ffbc92af5509d26c`: passed; visual sign-off `WIT-004` (`docs/stories/rajappan/evidence/binary-2-result.png`), confirmed by a person | `docs/stories/rajappan/evidence/binary-2-result.png` | verified |

A source tag binds a requirement to its code; only a test result or a person's recorded sign-off above verifies it.

## Negative, regression, security, and non-functional checks

- Scanners: 3 existing finding(s) on lines this Story did not change count for nothing.
- Tests: every tagged test asserts what it checks.
- Failed runs: none.
- Residual risk: none the records show.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=docs/stories/rajappan/specification/spec.md sha256=3af5f4dcefeb956fb770d5bd36f03235183d3125f381c7691dcf6f127c283f80 status=captured projection=approved-summary representation-sha256=sha256:fa4f32161e2038ed16a9436b915fadd760da887c3a27eac993eaafce8286b285 brief-sha256=fa4f32161e2038ed16a9436b915fadd760da887c3a27eac993eaafce8286b285 expansion=sfref:v1:story:rajappan:6b97fb2cb6e2d55af0c46d7aba699b0ced3ccfa8ad8613e2e9c3a788b255446a -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `rajappan`
- Producer: `specification` generation 1
- Consumer: `verification`
- Source: `docs/stories/rajappan/specification/spec.md`
- Source SHA-256: `3af5f4dcefeb956fb770d5bd36f03235183d3125f381c7691dcf6f127c283f80`

## Summary from “Agent brief”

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

## Non-functional requirements

None for this change.

## Assumptions

- The current displayed value is the value to be converted.
- The label `BIN` is the requested button label.
- “Unsupported” means a displayed value the calculator cannot validly convert to binary.

## Out of scope

- Changing existing arithmetic operations.
- Adding labels or conversion controls other than `BIN`.
- Defining decimal precision or conversion limits not present in the pinned request.
- Changing persisted state or account behavior.

> Exact source expansion: `sfref:v1:story:rajappan:6b97fb2cb6e2d55af0c46d7aba699b0ced3ccfa8ad8613e2e9c3a788b255446a`. Use `singularity-flow show sfref:v1:story:rajappan:6b97fb2cb6e2d55af0c46d7aba699b0ced3ccfa8ad8613e2e9c3a788b255446a --section "<heading>"` only when exact wording is needed.

## Approved phase input: planning

<!-- source=docs/stories/rajappan/planning/plan.md sha256=10430cf9e62701d3bb0c5bdf84c56944e482b796489c0e18a197724f1e7a9c5d status=captured projection=approved-summary representation-sha256=sha256:8eae2ea3006a6ea000fddc045062416e18be30ef0d32f6e0d4bae5f4de3f74e4 brief-sha256=8eae2ea3006a6ea000fddc045062416e18be30ef0d32f6e0d4bae5f4de3f74e4 expansion=sfref:v1:story:rajappan:fb467fb84679e82eeb43297f4b1056c3847734d9d3a2f4d2fc3c4108f553719d -->

# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `rajappan`
- Producer: `planning` generation 1
- Consumer: `verification`
- Source: `docs/stories/rajappan/planning/plan.md`
- Source SHA-256: `10430cf9e62701d3bb0c5bdf84c56944e482b796489c0e18a197724f1e7a9c5d`

## Summary from “Agent brief”

Implement a `BIN` control through the existing calculator UI and state handlers. The standard and scientific keypads share `StandardKeypad`, so both modes can expose the control consistently. Add an App-level binary conversion handler that uses the current display/result state, updates the display on supported values, and leaves unsupported or empty states in validation behavior. Prove success and failure with `src/App.test.jsx`, and retain the 2-to-10 screenshot under the Story evidence directory.

## Test strategy

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `RAJAPPAN:AC-001` | `src/App.jsx`, `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | modified | With the display set to `2`, pressing `BIN` shows `10` and a screenshot records that result. |
| `RAJAPPAN:AC-002` | `docs/stories/rajappan/evidence/binary-2-result.png` | `src/App.test.jsx` | evidence | npm tests execute the binary conversion; the retained screenshot shows `10` for input `2`. |
| `RAJAPPAN:REQ-001` | `src/components/StandardKeypad.jsx`, `src/components/ScientificKeypad.jsx` | `src/App.test.jsx` | modified | Both shared-keypad modes render a button labeled `BIN`. |
| `RAJAPPAN:REQ-002` | `src/App.jsx`, `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | modified | Pressing `BIN` replaces the displayed supported decimal value with its binary representation. |
| `RAJAPPAN:REQ-003` | `src/App.jsx`, `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | modified | Empty or unsupported input produces a clear validation message and no binary result is displayed. |

## Risks and rollback

- **Risk:** A decimal expression or unsupported display may be mistaken for an integer. **Detection:** Add focused tests for empty and unsupported display states in `src/App.test.jsx`. **Rollback:** Remove the `BIN` callback and keypad button while leaving existing arithmetic handlers unchanged.
- **Risk:** A screenshot is captured before the final `10` display is visible. **Detection:** Review the retained evidence against the exact 2-to-10 scenario. **Rollback:** Replace the evidence through a fresh local run before implementation publication.
- **Risk:** The shared keypad change affects both standard and scientific modes. **Detection:** Run the full Vitest suite and inspect both keypad modes. **Rollback:** Restrict the control to the standard composition only if the approved behavior is materially changed through the approved authority route.

> Exact source expansion: `sfref:v1:story:rajappan:fb467fb84679e82eeb43297f4b1056c3847734d9d3a2f4d2fc3c4108f553719d`. Use `singularity-flow show sfref:v1:story:rajappan:fb467fb84679e82eeb43297f4b1056c3847734d9d3a2f4d2fc3c4108f553719d --section "<heading>"` only when exact wording is needed.

## Approved phase input: implementation

<!-- source=docs/stories/rajappan/implementation/implementation-summary.md sha256=7d7d4da464d24d7a078ec8275641b9b3a3535e19481c09889b15d0f6a244263c status=captured projection=approved-summary representation-sha256=sha256:4b593c887b82a96b695e6bcd2e8c6f9a0a19c4bd512888455e838dd55ade009f brief-sha256=4b593c887b82a96b695e6bcd2e8c6f9a0a19c4bd512888455e838dd55ade009f expansion=sfref:v1:story:rajappan:0efe9ec585a9bc36e4afc77a7f9d7b70a91103831597e8d1a822e6b0df181128 -->

# Approved agent brief — Implementation

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `rajappan`
- Producer: `implementation` generation 2
- Consumer: `verification`
- Source: `docs/stories/rajappan/implementation/implementation-summary.md`
- Source SHA-256: `7d7d4da464d24d7a078ec8275641b9b3a3535e19481c09889b15d0f6a244263c`

## Summary from “Agent brief”

Version 2 corrects the review findings while preserving the approved `BIN` behavior: converting the current displayed decimal value replaces the result with binary, including zero, while empty or unsupported input shows a validation message. The source expression remains visible as conversion context, and subsequent operators continue from the converted result.

## Changed components and decisions

- `src/App.jsx` — Handles conversion of the current value, including evaluated zero, keeps the source expression visible, and uses the converted result for subsequent operations. Tagged for `RAJAPPAN:REQ-002` and `RAJAPPAN:REQ-003`.
- `src/components/StandardKeypad.jsx` — Provides the shared `BIN` button for standard and scientific modes. Tagged with `RAJAPPAN:REQ-001`.
- `src/components/ScientificKeypad.jsx` — Explicitly forwards `onBinary` to `StandardKeypad` so the shared control is available in scientific mode.
- `src/App.test.jsx` — Covers 2-to-10, scientific-mode button availability, evaluated zero, continued arithmetic from the converted result, and empty and non-empty unsupported input. Tests are tagged `@ac:RAJAPPAN:AC-001` and `@ac:RAJAPPAN:AC-002`.
- Evidence: `docs/stories/rajappan/evidence/binary-2-result.png` shows the source expression `2`, resulting value `10`, and visible `BIN` button.

### Changes outside the plan

- `.nvmrc` — Created by the governed implementation-generation lifecycle to pin Node 22 for its test run; it is not a product-code change.

## Tests and operational notes

- `src/App.test.jsx` includes `@ac:RAJAPPAN:AC-001` and `@ac:RAJAPPAN:AC-002` cases.
- The retained npm test command is `npm test -- --reporter=json --outputFile=.sflow/results/node-tests.json`.
- `npm test -- src/App.test.jsx` passed all 22 tests when rerun with Node 26's `--localstorage-file` option; the first attempt failed before assertions because the host Node runtime did not expose `localStorage` by default.
- A loopback app run entered `2`, evaluated it, pressed `BIN`, and captured the updated evidence image. The governed publication run still needs to provide this generation's required test result.

> Exact source expansion: `sfref:v1:story:rajappan:0efe9ec585a9bc36e4afc77a7f9d7b70a91103831597e8d1a822e6b0df181128`. Use `singularity-flow show sfref:v1:story:rajappan:0efe9ec585a9bc36e4afc77a7f9d7b70a91103831597e8d1a822e6b0df181128 --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->
