<!-- singularity-flow:record-document sha256:4036f65bd75d2a9c3eb8e4602844ab56dcdfb6c3b9b7d50a26b68dbec5639f1b -->
# achan-2 — Verification Evidence

> Written by SFlow from its records. Leave it as it is: SFlow writes it again from those records when this step is published.

## Agent brief

3 of 3 requirements verified; 1 of 1 test run passed. Recommendation: release: every requirement is verified by a passing run.

## Commands and environment

| Command | Step | Run | Result | Tests | Environment |
|---|---|---|---|---|---|
| `.-node-tests` | implementation, reused by verification on unchanged code | `TA-4dbf8f8846b854ba690e` | passed | 34 passed, 0 failed, 0 skipped | node 26.12.0, darwin, arm64 |

Verification ran the repository's tests itself, or reused a run on unchanged code, when it was published.

## Acceptance and specification results

| Clause | Test evidence | Source | Result |
|---|---|---|---|
| `ACHAN-2:REQ-001` | planned test `src/App.test.jsx` (run `TA-4dbf8f8846b854ba690e`: passed) | `src/components/StandardKeypad.jsx` | verified |
| `ACHAN-2:REQ-002` | planned test `src/App.test.jsx` (run `TA-4dbf8f8846b854ba690e`: passed) | `src/App.jsx` | verified |
| `ACHAN-2:AC-001` | 'Binary conversion › converts displayed 2 to 10 and clears the previous expression' in src/App.test.jsx, run `TA-4dbf8f8846b854ba690e`: passed; visual sign-off `WIT-001` (`docs/stories/achan-2/evidence/binary-conversion-2.png`), confirmed by a person | `docs/stories/achan-2/evidence/binary-conversion-2.png` | verified |

A source tag binds a requirement to its code; only a test result or a person's recorded sign-off above verifies it.

## Negative, regression, security, and non-functional checks

- Scanners: 3 existing finding(s) on lines this Story did not change count for nothing.
- Tests: every tagged test asserts what it checks.
- Failed runs: none.
- Residual risk: none the records show.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=docs/stories/achan-2/specification/spec.md sha256=6b059926cc5752f38f3cf4cfc9a5329670546c9941c7e0d99d2d88f8f2438c2b status=captured projection=approved-summary representation-sha256=sha256:bb430ba100bceaf7e86f6754da2a5cdeae4473c2d1b5ad5a89737d47ceb86f35 brief-sha256=bb430ba100bceaf7e86f6754da2a5cdeae4473c2d1b5ad5a89737d47ceb86f35 expansion=sfref:v1:story:achan-2:f43873f178e000dfb16f86f64664e41f61bfd50e9567532d63b76b6d7f23a2e4 -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `achan-2`
- Producer: `specification` generation 1
- Consumer: `verification`
- Source: `docs/stories/achan-2/specification/spec.md`
- Source SHA-256: `6b059926cc5752f38f3cf4cfc9a5329670546c9941c7e0d99d2d88f8f2438c2b`

## Summary from “Agent brief”

Add a binary-conversion button to the calculator keyboard. A calculator user applies it to the current displayed value; conversion produces that value in binary in the display. Support calculator values generally, with 2→10 as the explicitly required example. Verify the conversion with a test and provide a screenshot showing 10 after converting 2.

## Actors

- Calculator user: enters or otherwise obtains a value in the calculator and activates the binary-conversion button.

## User scenarios

### S1 — Convert the current calculator value to binary

**Priority:** P1  
**Actor:** Calculator user  
**Context:** A current value is displayed by the calculator.

- **Given** the calculator displays the value 2
  **When** the user activates the binary-conversion button
  **Then** the display shows 10.

- **Given** the calculator displays another value
  **When** the user activates the binary-conversion button
  **Then** the display shows that current value in binary.

## Failure and empty states

- **Empty:** No separate empty-state behavior is specified; conversion applies to the current displayed value.
- **Failure:** No conversion-failure behavior is specified by the Story or clarification.
- **Partial:** No partial-completion behavior is specified.

## Permissions

The calculator user may activate the button. No additional roles or authority restrictions are specified.

## Boundary conditions

General calculator values are in scope. The required concrete example is 2 converting to 10. No value range, precision, signed-number, or invalid-input behavior is specified.

## Requirements

- Provide a binary-conversion button in the calculator keyboard that acts on the current displayed value. *(S1)* [ACHAN-2:REQ-001]
- On activation, convert the current displayed calculator value to binary and show the result in the display; support values generally, not only the example 2. *(S1)* [ACHAN-2:REQ-002]
- A test demonstrates that converting displayed value 2 results in displayed value 10, and a screenshot shows 10 after that conversion. This fulfills the Story's explicit acceptance request [scope:SRI-0e661187eaf1]. *(S1)* [ACHAN-2:AC-001]

## Non-functional requirements

None for this change.

## Assumptions

- The calculator's displayed value is the value the user intends to convert.
- The binary result replaces the current display value.

## Out of scope

- Defining behavior for unsupported or invalid values, precision and formatting rules beyond the specified example.
- Other numeral-base conversions or changes to calculator operations unrelated to binary conversion.

> Exact source expansion: `sfref:v1:story:achan-2:f43873f178e000dfb16f86f64664e41f61bfd50e9567532d63b76b6d7f23a2e4`. Use `singularity-flow show sfref:v1:story:achan-2:f43873f178e000dfb16f86f64664e41f61bfd50e9567532d63b76b6d7f23a2e4 --section "<heading>"` only when exact wording is needed.

## Approved phase input: planning

<!-- source=docs/stories/achan-2/planning/plan.md sha256=de2b0a8ef8769dd2152f0476ffb3761f2e0459058cb29d004dbd97e9d007258f status=captured projection=approved-summary representation-sha256=sha256:770576c27f66c0c291ca5382266e36b4807b4a2cdf45f76f1a78a77563984dc5 brief-sha256=770576c27f66c0c291ca5382266e36b4807b4a2cdf45f76f1a78a77563984dc5 expansion=sfref:v1:story:achan-2:b3c520150be0e7667226dc01482cf9eda99a49ce39727e9c0d35b6eb77b50b08 -->

# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `achan-2`
- Producer: `planning` generation 1
- Consumer: `verification`
- Source: `docs/stories/achan-2/planning/plan.md`
- Source SHA-256: `de2b0a8ef8769dd2152f0476ffb3761f2e0459058cb29d004dbd97e9d007258f`

## Summary from “Agent brief”

Add the conversion action to the shared standard keypad so it is available in both standard and scientific calculator modes, and connect it to App's displayed-value state. Cover the button and conversion results with focused App tests. Capture and retain a screenshot of the standard calculator showing 10 after converting 2 at `docs/stories/achan-2/evidence/binary-conversion-2.png`. No new dependencies or configuration changes are planned.

## Test strategy

Test the App interaction and conversion using Vitest and Testing Library in `src/App.test.jsx`; include the 2→10 acceptance case and at least one other value for the general-value requirement. Run `npm test` for the repository-declared test suite. For the visual acceptance criterion, run the app using the repository's Vite development server, enter 2, activate the conversion button, and capture the displayed 10. Save the retained screenshot once at the planned evidence path after capture; the test runner must not write directly to that retained path.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `ACHAN-2:AC-001` | `docs/stories/achan-2/evidence/binary-conversion-2.png` | `src/App.test.jsx` | evidence | Test verifies 2 converts to 10; screenshot shows 10 after conversion. |
| `ACHAN-2:REQ-001` | `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | new | The binary-conversion button is available in the shared calculator keypad. |
| `ACHAN-2:REQ-002` | `src/App.jsx` | `src/App.test.jsx` | new | Activating the button displays the current calculator value in binary, including values other than 2. |

## Risks and rollback

Potential risk: the shared keypad is used by both standard and scientific modes, so changing its props or rendering may affect one or both modes. Verify both mode interactions in tests. If the callback or display state causes regression, revert the focused App/keypad changes; there are no planned data migrations or configuration changes. The screenshot is generated from the tested conversion flow and retained separately as evidence.

> Exact source expansion: `sfref:v1:story:achan-2:b3c520150be0e7667226dc01482cf9eda99a49ce39727e9c0d35b6eb77b50b08`. Use `singularity-flow show sfref:v1:story:achan-2:b3c520150be0e7667226dc01482cf9eda99a49ce39727e9c0d35b6eb77b50b08 --section "<heading>"` only when exact wording is needed.

## Approved phase input: implementation

<!-- source=docs/stories/achan-2/implementation/implementation-summary.md sha256=5a84f830e76951895b7edb7824f45e952b2fc71cd9bcc2433a6fbbfded9309db status=captured projection=approved-summary representation-sha256=sha256:a0ab16a95afc67ffb15779b27d66aca50a6030324a2baf7950bf2caf129aff8b brief-sha256=a0ab16a95afc67ffb15779b27d66aca50a6030324a2baf7950bf2caf129aff8b expansion=sfref:v1:story:achan-2:9b019d0eddf1a0b4d45e9c9ea3fb7b8ce9c82347254a45f2b7ce890340c9f956 -->

# Approved agent brief — Implementation

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `achan-2`
- Producer: `implementation` generation 1
- Consumer: `verification`
- Source: `docs/stories/achan-2/implementation/implementation-summary.md`
- Source SHA-256: `5a84f830e76951895b7edb7824f45e952b2fc71cd9bcc2433a6fbbfded9309db`

## Summary from “Agent brief”

Added a binary conversion action to the shared keypad and connected it to the calculator's displayed result. It converts supported finite numeric displays to base two, resets the previous expression, and is available in both standard and scientific modes. A browser screenshot records the required 2→10 result.

## Changed components and decisions

- `src/App.jsx` — Added the conversion handler and passed it to both calculator keypad modes. The handler parses the formatted displayed result, converts finite numeric values to binary, and clears stale expression state (`ACHAN-2:REQ-002`).
- `src/components/StandardKeypad.jsx` — Added the labeled BIN action in the shared keypad, making it available in standard and scientific modes (`ACHAN-2:REQ-001`).
- `src/App.test.jsx` — Added focused tests for the required 2→10 result, another value, and availability across both modes; the acceptance test is tagged `@ac:achan-2:AC-001`.

## Tests and operational notes

`PATH=/opt/homebrew/opt/node@22/bin:$PATH npm test -- --run src/App.test.jsx` passed: 20 tests. The first run exposed a whitespace-normalization issue in a test assertion; after correcting the assertion, the focused suite passed. Browser verification used the repository's Vite dev server at `http://127.0.0.1:4173/`; entered 2, evaluated it, activated BIN, observed 10, and saved `docs/stories/achan-2/evidence/binary-conversion-2.png`. SFlow's publication runner remains responsible for the required fresh full test run.

> Exact source expansion: `sfref:v1:story:achan-2:9b019d0eddf1a0b4d45e9c9ea3fb7b8ce9c82347254a45f2b7ce890340c9f956`. Use `singularity-flow show sfref:v1:story:achan-2:9b019d0eddf1a0b4d45e9c9ea3fb7b8ce9c82347254a45f2b7ce890340c9f956 --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->
