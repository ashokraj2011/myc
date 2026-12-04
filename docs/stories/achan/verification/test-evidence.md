<!-- singularity-flow:record-document sha256:9fcffd772ceb1cce6d85acb4896686c10d244cd4e260517d2c9a9e9f3f17278d -->
# achan — Verification Evidence

> Written by SFlow from its records. Leave it as it is: SFlow writes it again from those records when this step is published.

## Agent brief

3 of 4 requirements verified; 1 of 1 test run passed. Recommendation: hold the release until 1 requirement is verified or decided.

## Commands and environment

| Command | Step | Run | Result | Tests | Environment |
|---|---|---|---|---|---|
| `.-node-tests` | implementation, reused by verification on unchanged code | `TA-a5115e2bc44602959388` | passed | 34 passed, 0 failed, 0 skipped | node 26.12.0, darwin, arm64 |

Verification ran the repository's tests itself, or reused a run on unchanged code, when it was published.

## Acceptance and specification results

| Clause | Test evidence | Source | Result |
|---|---|---|---|
| `ACHAN:REQ-001` | planned test `src/App.test.jsx` (run `TA-a5115e2bc44602959388`: passed) | `src/App.jsx`, `src/components/StandardKeypad.jsx` | verified |
| `ACHAN:REQ-002` | planned test `src/App.test.jsx` (run `TA-a5115e2bc44602959388`: passed) | `src/App.jsx`, `src/components/StandardKeypad.jsx` | verified |
| `ACHAN:REQ-003` | planned test `src/App.test.jsx` (run `TA-a5115e2bc44602959388`: passed) | `src/App.jsx`, `src/components/StandardKeypad.jsx` | verified |
| `ACHAN:AC-001` | 'Binary conversion › converts the current editable entry to binary before evaluation' in src/App.test.jsx, run `TA-a5115e2bc44602959388`: passed | `docs/stories/achan/evidence/binary-conversion-2.png` | missing |

A source tag binds a requirement to its code; only a test result or a person's recorded sign-off above verifies it.

## Negative, regression, security, and non-functional checks

- Scanners: 3 existing finding(s) on lines this Story did not change count for nothing.
- Tests: every tagged test asserts what it checks.
- Failed runs: none.
- Residual risk: `ACHAN:AC-001` reads missing

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=docs/stories/achan/specification/spec.md sha256=902a91abe13d1a84199619151722cff0d1de78f7c04e21a118b2ccdd48641fd4 status=captured projection=approved-summary representation-sha256=sha256:8edf2b0d80b341a79cfe229e58b99327f8238f07365f877d090587d865876523 brief-sha256=8edf2b0d80b341a79cfe229e58b99327f8238f07365f877d090587d865876523 expansion=sfref:v1:story:achan:b41ba271f957322b502597076257840137b690db672b579031b34a6924dfe71f -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `achan`
- Producer: `specification` generation 1
- Consumer: `verification`
- Source: `docs/stories/achan/specification/spec.md`
- Source SHA-256: `902a91abe13d1a84199619151722cff0d1de78f7c04e21a118b2ccdd48641fd4`

## Summary from “Agent brief”

Add a binary conversion control to the calculator keyboard. A calculator user can convert the currently displayed non-negative whole number to its base-2 representation, replacing the displayed value. The control is disabled for negative or fractional values. Acceptance requires the npm test suite and a screenshot showing 2 converted to 10. Conversion of unsupported values is excluded.

## Actors

The calculator user enters or views a value and invokes the binary conversion control. No separate administrative role or authorization is specified.

## User scenarios

### S1 — Convert a supported displayed value to binary

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator displays a non-negative whole number.

- **Given** the calculator displays the non-negative whole number 2
  **When** the user taps the binary conversion control on the calculator keyboard
  **Then** the displayed value is replaced by its binary representation, 10

### S2 — Unsupported displayed values

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator displays a negative or fractional value.

- **Given** the calculator displays a negative or fractional value
  **When** the calculator keyboard presents the binary conversion control
  **Then** the control is disabled

## Failure and empty states

- **Empty:** No record collection is involved; behavior for an empty calculator display is not specified by this Story.
- **Failure:** No external dependency or user-facing failure behavior is specified.
- **Partial:** Not applicable; the operation changes one displayed value and no multi-step partial operation is specified.

## Permissions

No separate access-control rules are specified. The calculator user may use the control as part of ordinary calculator interaction.

## Boundary conditions

The supported input domain is non-negative whole numbers. The control is disabled when the displayed value is negative or fractional. No further numeric limit or timing guarantee is specified.

## Requirements

- The calculator keyboard provides an enabled binary conversion control while the displayed value is a non-negative whole number. *(S1)* [ACHAN:REQ-001]
- When invoked for a non-negative whole number, the control replaces the displayed value with that value's base-2 representation; for example, 2 becomes 10. *(S1)* [ACHAN:REQ-002]
- The calculator keyboard disables the binary conversion control while the displayed value is negative or fractional. *(S2)* [ACHAN:REQ-003]

- The repository's npm test suite passes, and a screenshot shows the calculator's binary value 10 for input 2. *(S1)* [ACHAN:AC-001] [scope:SRI-0e661187eaf1]

## Non-functional requirements

None for this change.

## Assumptions

The calculator has a current displayed numeric value and a keyboard control surface. Binary conversion applies to the current displayed value.

## Out of scope

Conversion of negative or fractional values is not supported; the control is disabled for those values. No conversion format other than binary is requested.

> Exact source expansion: `sfref:v1:story:achan:b41ba271f957322b502597076257840137b690db672b579031b34a6924dfe71f`. Use `singularity-flow show sfref:v1:story:achan:b41ba271f957322b502597076257840137b690db672b579031b34a6924dfe71f --section "<heading>"` only when exact wording is needed.

## Approved phase input: planning

<!-- source=docs/stories/achan/planning/plan.md sha256=016499413492e4a94e1bc89765d0fe6f8391f03f49bde6e1c1bce1fd82c11df8 status=captured projection=approved-summary representation-sha256=sha256:1f7bbd06b6b9bb058e873321f3b4ebe54d4366aa0af953f19f0c9eb806f5506e brief-sha256=1f7bbd06b6b9bb058e873321f3b4ebe54d4366aa0af953f19f0c9eb806f5506e expansion=sfref:v1:story:achan:2e9987345994be620fa82637bbfa2fe94c35dbdaabae8a3ca427327c69c5e5e1 -->

# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `achan`
- Producer: `planning` generation 1
- Consumer: `verification`
- Source: `docs/stories/achan/planning/plan.md`
- Source SHA-256: `016499413492e4a94e1bc89765d0fe6f8391f03f49bde6e1c1bce1fd82c11df8`

## Summary from “Agent brief”

Use the existing App state and shared keypad to convert the current editable entry to base 2. Add focused Vitest coverage in `src/App.test.jsx`, run the existing `npm test` suite, and capture the required 2-to-10 browser screenshot as retained Story evidence. The main risk is disrupting normal entry or keypad behavior; keep the change to the shared keypad and its App callback, with no dependency or configuration changes.

## Test strategy

Use Vitest via `npm test` (the existing script runs `vitest run`) and UI interactions in `src/App.test.jsx`. Verify both Standard and Scientific mode availability, immediate conversion of an editable `2` without first evaluating it, and disabled state for negative and fractional entries. Capture the visual acceptance separately in the browser; it is retained evidence, not a generated test-run output.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `ACHAN:AC-001` | `docs/stories/achan/evidence/binary-conversion-2.png` | `src/App.test.jsx` | evidence | The `npm test` suite passes, and the retained screenshot shows the result 10 after converting the current entry 2. |
| `ACHAN:REQ-001` | `src/App.jsx`, `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | new | The binary control is enabled for a non-negative whole-number entry in Standard and Scientific modes. |
| `ACHAN:REQ-002` | `src/App.jsx`, `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | new | Converting the editable entry 2 immediately displays 10 without pressing equals. |
| `ACHAN:REQ-003` | `src/App.jsx`, `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | new | The control is disabled for negative and fractional entries. |

## Risks and rollback

The shared keypad appears in both Standard and Scientific modes; verify both to avoid a mode-specific omission. Guard conversion to a single non-negative whole-number entry so expressions, negative values, and fractions are not silently converted. Regression tests in `src/App.test.jsx` detect broken entry or disabled-state behavior, and the screenshot confirms the required visible result. If the handler or keypad causes a regression, remove the new control/callback and restore the existing expression/result flow; no persisted data or configuration migration is involved.

> Exact source expansion: `sfref:v1:story:achan:2e9987345994be620fa82637bbfa2fe94c35dbdaabae8a3ca427327c69c5e5e1`. Use `singularity-flow show sfref:v1:story:achan:2e9987345994be620fa82637bbfa2fe94c35dbdaabae8a3ca427327c69c5e5e1 --section "<heading>"` only when exact wording is needed.

## Approved phase input: implementation

<!-- source=docs/stories/achan/implementation/implementation-summary.md sha256=7706133e827f675cfa8629a7e1d3d11ec1f54c2848736b2b9b83898759ae9a07 status=captured projection=approved-summary representation-sha256=sha256:97fbc8f7272fa7e9004baa5b957f6045b0402f4605e4b464b95a4a5f11340762 brief-sha256=97fbc8f7272fa7e9004baa5b957f6045b0402f4605e4b464b95a4a5f11340762 expansion=sfref:v1:story:achan:175d440fd2c0d4fa701145cd655bf78b46ebcfd8855877447b122b71a93f4d46 -->

# Approved agent brief — Implementation

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `achan`
- Producer: `implementation` generation 1
- Consumer: `verification`
- Source: `docs/stories/achan/implementation/implementation-summary.md`
- Source SHA-256: `7706133e827f675cfa8629a7e1d3d11ec1f54c2848736b2b9b83898759ae9a07`

## Summary from “Agent brief”

The shared calculator keypad now provides a BIN control for a single non-negative whole-number entry. It replaces the displayed result with the base-2 representation and preserves normal follow-on arithmetic; negative and fractional entries disable the control. No dependencies were added, and the generated `.nvmrc` remains unchanged pending its human disposition.

## Changed components and decisions

- `src/App.jsx`: derives eligibility from the current editable entry and converts it with `BigInt`, clearing the expression and marking the result evaluated so subsequent operators continue from the converted value. Clause comments bind the behavior to `ACHAN:REQ-001` through `ACHAN:REQ-003`.
- `src/components/StandardKeypad.jsx`: adds an accessible BIN button spanning the existing keypad grid, with disabled state for unsupported entries. The shared component supplies it in both Standard and Scientific modes.
- `src/App.test.jsx`: covers availability in both modes, conversion of editable 2 before evaluation, continued arithmetic from 10, and disabled states for negative and fractional entries.
- `docs/stories/achan/evidence/binary-conversion-2.png`: retained browser evidence for the 2-to-10 conversion.

The implementation follows the approved plan's editable-entry behavior. A digits-only guard restricts conversion to a single non-negative whole-number entry; `BigInt` avoids losing precision for large integer entries.

### Changes outside the plan

- `.nvmrc` — generated by SFlow setup to select Node 22.14.0 for the configured Vitest runner; it is not part of the product change and remains untracked pending human disposition.

## Tests and operational notes

The focused tests are in `src/App.test.jsx`; the conversion test is tagged `@ac:ACHAN:AC-001`. The required suite is `npm test -- --reporter=json --outputFile=.sflow/results/node-tests.json`; the current generation still needs its fresh governed publication run. The configured runner uses Node 22.14.0; the shell's default Node 26.12.0 causes localStorage issues with bare-shell Vitest runs. No runner or dependency changes are required.

> Exact source expansion: `sfref:v1:story:achan:175d440fd2c0d4fa701145cd655bf78b46ebcfd8855877447b122b71a93f4d46`. Use `singularity-flow show sfref:v1:story:achan:175d440fd2c0d4fa701145cd655bf78b46ebcfd8855877447b122b71a93f4d46 --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->
