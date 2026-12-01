<!-- singularity-flow:metadata
{
  "schemaVersion": 1,
  "workId": "opt-story",
  "workType": "spec-driven-standard",
  "phase": "convergence",
  "generation": 1,
  "status": "awaiting_approval",
  "generatedBy": {
    "name": "Ashok Raj",
    "email": "88361104+ashokraj2011@users.noreply.github.com",
    "login": "ashokraj2011",
    "githubLookup": "resolved"
  },
  "generatedAgent": null,
  "authorship": {
    "schemaVersion": 1,
    "producer": "deterministic",
    "channel": "kernel-generator",
    "actor": {
      "name": "Ashok Raj",
      "email": "88361104+ashokraj2011@users.noreply.github.com",
      "login": "ashokraj2011",
      "githubLookup": "resolved"
    },
    "governedAgentContext": null,
    "kernelModel": {
      "invoked": false,
      "status": "exact",
      "invocationIds": []
    },
    "externalAiUse": {
      "value": "unknown",
      "status": "unavailable"
    },
    "changeOrigins": [
      "code-generator"
    ],
    "source": {
      "kind": "in-place",
      "filename": "convergence.md",
      "mediaType": "text/markdown",
      "sha256": "98feb33e99041d9dbfb2ee71db721626df1da01d9b64c4bc96dbbffac64f2e04",
      "bytes": 823
    },
    "generation": 1,
    "publishedAt": "2026-12-01T12:23:15.960Z"
  },
  "sourceCommit": "583a4497f8c592e8629040362eaedffcab5dcdbc",
  "generationCommit": "667d293a78b3b3010321c0546e3b94762f418a25",
  "publicationCommit": "667d293a78b3b3010321c0546e3b94762f418a25",
  "configSha256": "225caea811f22f0ad8f56799a69db66d09e0cf85e8d5ddc1b4804f672e98cf60",
  "sourceSha256": "8c6d9aebd82a808112eec6ccb5884546faa547bb8a1488096ec16b178b3f521b",
  "template": {
    "path": "singularity/work-items/opt-story/config/wfa/blobs/sha256/922df3ebcd5e081ca202606f29f640f1b0439d9b9c17a94a2ff2478aad2a4d5a",
    "sha256": "922df3ebcd5e081ca202606f29f640f1b0439d9b9c17a94a2ff2478aad2a4d5a",
    "source": "workflow-snapshot",
    "sourcePath": "singularity/templates/spec-driven/convergence.md"
  },
  "inputs": {
    "generation": 1,
    "path": "singularity/work-items/opt-story/context/inputs-convergence-gen1.json",
    "sha256": "337b4b395e96fa48f06087226528b906386c23d8d8eaa577d8747bca2f1f3a02",
    "renderedSha256": "e20328e738235e89f423c44dc690280f83a420289cd49ee51658099cdb5f22e9",
    "mode": "enforce"
  },
  "designSources": {
    "sets": [],
    "approved": null
  },
  "remoteAgent": null,
  "clarification": null,
  "telemetry": [
    {
      "generation": 1,
      "path": "singularity/work-items/opt-story/telemetry/convergence-gen1.json",
      "sha256": "e5fb589f44c603c396556c868d9721367e1711b1591713290bc7faf1397c5fc0",
      "status": "not-invoked",
      "models": [],
      "providerCost": null
    }
  ],
  "remoteOutputs": [],
  "usage": [],
  "sequenceOverrides": [],
  "approvals": [],
  "selfApproval": false,
  "conformanceTree": null
}
-->

# Convergence — opt-story

> Deterministically rendered from the kernel-owned convergence projection. No model authored this artifact.

## Iteration

- Iteration: **3**
- Projection SHA-256: `652b7b6d499945c3d8f09ed5b33bb65431c6c1b9ee035ea52c3bd66158a8f236`
- Reconciliation SHA-256: `51ebfcf640d0d8d7ddb13257ff44c1f09134fbd567e05987f8418caae4f099dc`
- Source target: `524aa966838990e36c65ec90489900a94e42f1a9`

## Deterministic facts

- No deterministic trace-evidence gaps were found.

## Assisted candidates

- No assisted candidates are bound to this iteration.

## Findings and dispositions

| Finding | Item | Clauses | Disposition | Reason |
|---|---|---|---|---|
| — | — | — | — | No human dispositions recorded. |

## Unresolved blockers

- None.

## Allowed next actions

- `advance-to-verification`


<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=singularity/work-items/opt-story/artifacts/specification/spec.md sha256=d37bbbfcc9b85c8e639dd202729e3c9ccbe56ba059bded314d33a1f4af6b3a6a status=captured projection=approved-summary representation-sha256=sha256:2ffd214828115fa4f25bef52c8d1ce4c79e8cb480269cecde00865b55d6602f7 brief-sha256=2ffd214828115fa4f25bef52c8d1ce4c79e8cb480269cecde00865b55d6602f7 expansion=sfref:v1:story:opt-story:4fa4e3f2c0d39c0154ff1483000031e4e0095e64297912c3ec9f3c792cd9e883 -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `opt-story`
- Producer: `specification` generation 1
- Consumer: `convergence`
- Source: `singularity/work-items/opt-story/artifacts/specification/spec.md`
- Source SHA-256: `bc8753c258d5ee689ddd3f8dfda3fbb2f6ddbbb3b7dd86d3734127b9c05debe1`

## Summary from “Agent brief”

Add a binary conversion button for a calculator user. It converts the current displayed non-negative whole number and displays its binary representation in the same display. Invalid or unsupported input produces an error. Playwright coverage must demonstrate that 2 converts to 10. Negative and fractional conversions are outside the supported domain.

## Actors

The calculator user can enter a value and invoke the binary conversion button. No new roles or permissions are specified.

## User scenarios

### S1 — Convert a displayed whole number

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator displays a non-negative whole number.

- **Given** the display contains 2
  **When** the user activates the binary conversion button
  **Then** the same display shows 10.
- **Given** the display contains 5
  **When** the user activates the binary conversion button
  **Then** the same display shows 101.

### S2 — Convert zero

**Priority:** P1

- **Given** the display contains 0
  **When** the user activates the binary conversion button
  **Then** the same display shows 0.

### S3 — Reject invalid or unsupported input

**Priority:** P1

- **Given** the display contains a negative number
  **When** the user activates the binary conversion button
  **Then** an error is shown.
- **Given** the display contains a fractional number
  **When** the user activates the binary conversion button
  **Then** an error is shown.
- **Given** the display contains an invalid value
  **When** the user activates the binary conversion button
  **Then** an error is shown.

## Failure and empty states

- **Empty:** An empty display is invalid input and results in an error when conversion is requested.
- **Failure:** Invalid, negative, or fractional input produces an error; its wording is not prescribed.
- **Partial:** Not applicable: this is a single conversion action.

## Permissions

Calculator users may invoke conversion. No additional permission or role is specified for this action.

## Boundary conditions

Zero is included. Negative numbers, fractional numbers and invalid values are outside the supported input domain and produce an error. The Story specifies no numeric maximum or timeout.

## Requirements

- A binary conversion button converts the currently displayed non-negative whole number to base two and shows the result in the same calculator display. *(S1, S2)* [OPT-STORY:REQ-001]
- Invoking the conversion button on invalid or unsupported input shows an error. *(S3)* [OPT-STORY:REQ-002]

- A Playwright test exercises the button with displayed input 2 and verifies that the display shows 10. [scope:SRI-4a85034273d9] *(S1)* [OPT-STORY:AC-001]
- With displayed input 0, activating the button shows 0 in the display. *(S2)* [OPT-STORY:AC-002]
- Activating the button with a negative, fractional or invalid displayed value shows an error. *(S3)* [OPT-STORY:AC-003]
- With displayed input 5, activating the button shows 101 in the display. *(S1)* [OPT-STORY:AC-004]

## Non-functional requirements

None for this change.

## Assumptions

The calculator has a display that can provide the current input and show the result.

## Out of scope

Conversion of negative numbers or fractions is not supported. This Story does not prescribe error wording or add new roles.

> Exact source expansion: `sfref:v1:story:opt-story:4fa4e3f2c0d39c0154ff1483000031e4e0095e64297912c3ec9f3c792cd9e883`. Use `singularity-flow show sfref:v1:story:opt-story:4fa4e3f2c0d39c0154ff1483000031e4e0095e64297912c3ec9f3c792cd9e883 --section "<heading>"` only when exact wording is needed.

## Approved phase input: planning

<!-- source=singularity/work-items/opt-story/artifacts/planning/plan.md sha256=4419928d847afe545097bdfcec529800210d4d7151dc55aee69c295572982c2c status=captured projection=approved-summary representation-sha256=sha256:6465ed68cc290548734ac202bb76c068859bfae4946b1f4465e0559ffb0d52d8 brief-sha256=6465ed68cc290548734ac202bb76c068859bfae4946b1f4465e0559ffb0d52d8 expansion=sfref:v1:story:opt-story:dee26f2945ff7c68c7e1422c7116a751fcda70ae509697149c65fd7159795634 -->

# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `opt-story`
- Producer: `planning` generation 1
- Consumer: `convergence`
- Source: `singularity/work-items/opt-story/artifacts/planning/plan.md`
- Source SHA-256: `7a706a35e904295ee702dc0aa7dc560c7d712eb34b5275e5f2d7863e31fcf54f`

## Summary from “Agent brief”

Add a conversion action to the shared standard keypad and connect it to calculator state in `src/App.jsx`; scientific mode reuses that keypad. Verify the approved examples and rejection cases with focused component tests and a Playwright browser test for 2 to 10. Preserve calculator display, arithmetic and input behavior, and avoid precision loss for supported whole-number inputs.

## Test strategy

Use browser interaction for the explicitly requested Playwright case and focused component tests for the remaining outcomes and regressions. The Playwright test starts the actual app, enters and evaluates 2, invokes the button, and checks the result display. Tests must exercise real conversion, not substitute a mocked result.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `OPT-STORY:AC-001` | `src/App.jsx` `src/components/StandardKeypad.jsx` | `e2e/binary.pw.js` | modified | Playwright observes 2 become 10 in the display. |
| `OPT-STORY:AC-002` | `src/App.jsx` `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | modified | Zero converts to 0. |
| `OPT-STORY:AC-003` | `src/App.jsx` `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | modified | Negative, fractional and invalid values show an error. |
| `OPT-STORY:AC-004` | `src/App.jsx` `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | modified | Five converts to 101. |
| `OPT-STORY:REQ-001` | `src/App.jsx` `src/components/StandardKeypad.jsx` | `src/App.test.jsx` `e2e/binary.pw.js` | modified | The button converts the displayed non-negative whole number to binary in the same display. |
| `OPT-STORY:REQ-002` | `src/App.jsx` `src/components/StandardKeypad.jsx` | `src/App.test.jsx` | modified | Invalid or unsupported input shows an error. |

## Risks and rollback

The app renders expression and result separately, so selecting the wrong value can convert stale output; test both entry and evaluated-result flows. Display formatting and JavaScript number precision can corrupt large inputs; exercise formatted and large whole values without rounding. Regression tests detect interference with arithmetic, clearing, and subsequent entry. If the feature fails, revert its implementation and test/setup changes as a unit without changing the prior specification.

> Exact source expansion: `sfref:v1:story:opt-story:dee26f2945ff7c68c7e1422c7116a751fcda70ae509697149c65fd7159795634`. Use `singularity-flow show sfref:v1:story:opt-story:dee26f2945ff7c68c7e1422c7116a751fcda70ae509697149c65fd7159795634 --section "<heading>"` only when exact wording is needed.

## Approved phase input: implementation

<!-- source=singularity/work-items/opt-story/artifacts/implementation/implementation-summary.md sha256=89b9d2364e3c67fa14bf5f46a566bf514377ddcebcc3a4f1dddba01897bd75db status=captured projection=approved-summary representation-sha256=sha256:8b5aa6c34aa5280dc985d574eea6d0bfd893f69ce31e3794199e36951e4107c9 brief-sha256=8b5aa6c34aa5280dc985d574eea6d0bfd893f69ce31e3794199e36951e4107c9 expansion=sfref:v1:story:opt-story:caf70460c804816ff3bad22e285793db5a2bc79b1540c2557e63788c437d3b6c -->

# Approved agent brief — Implementation

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `opt-story`
- Producer: `implementation` generation 3
- Consumer: `convergence`
- Source: `singularity/work-items/opt-story/artifacts/implementation/implementation-summary.md`
- Source SHA-256: `84a8d308d58ef3f4b975383d15308253355e97c39426bf00b897dd2f414910c9`

## Summary from “Agent brief”

The shared standard/scientific keypad exposes a Binary action. It converts the current entry, evaluated result, or recalled history result using exact decimal digits and enters the normal post-result state. Unsupported values use the calculator's existing `Error` display; values exceeding the resource limit show a distinct size error.

## Changed components and decisions

- `src/App.jsx` converts the current entry, evaluated result, or recalled result to binary using integer arithmetic, rejecting negative, fractional, and invalid values. The source binds `@clause:OPT-STORY:REQ-001`, `@clause:OPT-STORY:REQ-002`, and all four acceptance clauses.
- `src/components/StandardKeypad.jsx` adds the shared Binary button using existing sound and style conventions, bound to `@clause:OPT-STORY:REQ-001`.
- `src/App.test.jsx` verifies the supported examples, invalid values, precision, subsequent entry, and shared scientific-mode behavior.
- `e2e/binary.pw.js` exercises entering and evaluating 2, activating Binary, and observing 10 in the display; it binds `OPT-STORY:REQ-001` and `OPT-STORY:AC-001`.
- `.nvmrc` selects Node 22 for verification because the newer local Node runtime does not provide the expected test `localStorage` behavior. PAM-002 added it to the plan as a supporting build-configuration change; it is not product code.
- For an unfinished entry the expression is converted; after evaluation or history recall the result is converted. Grouping separators and scientific notation in evaluated results are interpreted as decimal values.
- Conversion uses exact integer arithmetic without a 4096-significant-digit maximum. An implementation allocation guard rejects values that would expand beyond one million resulting decimal digits; zero remains valid regardless of exponent.

### Changes outside the plan

- `package.json`: adds the Playwright dependency and `test:e2e` script. Inspection confirms the script invokes the configured Playwright runner. Not applicable: test tooling is not product code.
- `package-lock.json`: records the Playwright dependency tree. Inspection confirms it matches the manifest. Not applicable: dependency lock data is not product code.
- `playwright.config.js`: configures the E2E test location and a loopback Vite server. Inspection confirms the test URL and server command match. Not applicable: test configuration is not product code.

## Tests and operational notes

`src/App.test.jsx` covers zero, five, rejected inputs, large and formatted values, history recall, the resource limit, subsequent entry, and scientific mode. `e2e/binary.pw.js` verifies 2 converts to 10 through the real browser interface. The Playwright configuration starts Vite on loopback at `127.0.0.1:4177`; no external service or rollout change is required.

> Exact source expansion: `sfref:v1:story:opt-story:caf70460c804816ff3bad22e285793db5a2bc79b1540c2557e63788c437d3b6c`. Use `singularity-flow show sfref:v1:story:opt-story:caf70460c804816ff3bad22e285793db5a2bc79b1540c2557e63788c437d3b6c --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->
