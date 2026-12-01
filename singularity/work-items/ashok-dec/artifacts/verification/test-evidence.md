<!-- singularity-flow:metadata
{
  "schemaVersion": 1,
  "workId": "ashok-dec",
  "workType": "spec-driven-standard",
  "phase": "verification",
  "generation": 1,
  "status": "awaiting_approval",
  "generatedBy": {
    "name": "Ashok Raj",
    "email": "88361104+ashokraj2011@users.noreply.github.com",
    "login": "ashokraj2011",
    "githubLookup": "resolved"
  },
  "generatedAgent": "qa",
  "authorship": {
    "schemaVersion": 1,
    "producer": "governed-agent",
    "channel": "copilot-host",
    "actor": {
      "name": "Ashok Raj",
      "email": "88361104+ashokraj2011@users.noreply.github.com",
      "login": "ashokraj2011",
      "githubLookup": "resolved"
    },
    "governedAgentContext": {
      "agentId": "qa"
    },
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
      "copilot"
    ],
    "source": {
      "kind": "in-place",
      "filename": "test-evidence.md",
      "mediaType": "text/markdown",
      "sha256": "29a69bdf4dc2caf67fab37f595a3f59ca9b7c4c5e12d269d95908cfc2dbf87d7",
      "bytes": 2863
    },
    "generation": 1,
    "publishedAt": "2026-12-01T14:14:43.790Z"
  },
  "sourceCommit": "37c426f160cbd807b70ba5f296c8c8e9c3e27a23",
  "generationCommit": "c116ae2c0fef5d9a667afe69c4e83fc9e38ae73c",
  "publicationCommit": "c116ae2c0fef5d9a667afe69c4e83fc9e38ae73c",
  "configSha256": "225caea811f22f0ad8f56799a69db66d09e0cf85e8d5ddc1b4804f672e98cf60",
  "sourceSha256": "598d9be1dd83bfe588bf723859659ad5319c466ffba2e840217539dcdfd51be3",
  "template": {
    "path": "singularity/work-items/ashok-dec/config/wfa/blobs/sha256/4f559684330b34b509cd27e959615ef48fdbda1bf0c44e05456bf70cb7754532",
    "sha256": "4f559684330b34b509cd27e959615ef48fdbda1bf0c44e05456bf70cb7754532",
    "source": "workflow-snapshot",
    "sourcePath": "singularity/templates/common/verification.md"
  },
  "inputs": {
    "generation": 1,
    "path": "singularity/work-items/ashok-dec/context/inputs-verification-gen1.json",
    "sha256": "e716087ce0774f3d4d06dbda0403f25c57ad57fb0ecfe8960c6eb8527dbcdac7",
    "renderedSha256": "e7778095851faf69dd73ad980e23edb1cc2c583045e78450f3d9eb159407da0e",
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
      "path": "singularity/work-items/ashok-dec/telemetry/verification-gen1.json",
      "sha256": "6d9933ed64ccfedca3e8db7c91678b3d8e00dc68666b24ea8ae504f866102eea",
      "status": "pending",
      "models": [],
      "providerCost": null,
      "prompt": {
        "source": "sflow-composition",
        "bytes": 39084,
        "estimatedTokens": 9771,
        "estimation": "UTF-8 bytes divided by four, rounded up",
        "maximumBytes": 72000,
        "maximumEstimatedTokens": 18000,
        "budgetMode": "observe",
        "originalBytes": 39084,
        "omittedSections": 0
      },
      "captureGap": "no-metered-session"
    }
  ],
  "remoteOutputs": [],
  "usage": [
    {
      "status": "unavailable",
      "source": "copilot-otel-unavailable",
      "provider": null,
      "model": null,
      "requestedModel": null,
      "resolvedModel": null,
      "resolvedModelAssurance": "unavailable",
      "inputTokens": null,
      "outputTokens": null,
      "cachedInputTokens": null,
      "cacheWriteInputTokens": null,
      "totalTokens": null,
      "providerCost": null,
      "costStatus": "unavailable",
      "spans": null,
      "startedAt": "2026-12-01T14:14:43.790Z",
      "completedAt": "2026-12-01T14:14:43.790Z",
      "agent": "qa",
      "generation": 1
    }
  ],
  "sequenceOverrides": [],
  "approvals": [],
  "selfApproval": false,
  "conformanceTree": null
}
-->

<!-- singularity-flow:record-document sha256:c2581747baf7b13776de57fda0bdb09220618f1eede68a52983c22a1e335f96f -->
# ashok-dec — Verification Evidence

> Written by SFlow from its records. Leave it as it is: SFlow writes it again from those records when this step is published.

## Agent brief

7 of 7 requirements verified; 1 of 1 test run passed. Recommendation: release: every requirement is verified by a passing run.

## Commands and environment

| Command | Step | Run | Result | Tests | Environment |
|---|---|---|---|---|---|
| `.-node-tests` | implementation, reused by verification on unchanged code | `TA-b023465e40fbc7b519f1` | passed | 32 passed, 0 failed, 0 skipped | node 26.12.0, darwin, arm64 |

Verification ran the repository's tests itself, or reused a run on unchanged code, when it was published.

## Acceptance and specification results

| Clause | Test evidence | Source | Result |
|---|---|---|---|
| `ASHOK-DEC:REQ-001` | through `ASHOK-DEC:AC-001` | `src/App.jsx`, `src/components/Display.jsx` | verified |
| `ASHOK-DEC:REQ-002` | through `ASHOK-DEC:AC-002` | `src/App.jsx` | verified |
| `ASHOK-DEC:REQ-003` | through `ASHOK-DEC:AC-003` | `src/App.jsx`, `src/components/Display.jsx` | verified |
| `ASHOK-DEC:REQ-004` | through `ASHOK-DEC:AC-001` | `singularity/work-items/ashok-dec/evidence/binary-2-10.png` | verified |
| `ASHOK-DEC:AC-001` | 'App functional regression (all modes/features unchanged) › converts valid decimal results to binary and disables invalid conversion' in src/App.test.jsx, run `TA-b023465e40fbc7b519f1`: passed; visual sign-off `WIT-001` (`singularity/work-items/ashok-dec/evidence/binary-2-10.png`), confirmed by a person | `singularity/work-items/ashok-dec/evidence/binary-2-10.png` | verified |
| `ASHOK-DEC:AC-002` | 'App functional regression (all modes/features unchanged) › converts valid decimal results to binary and disables invalid conversion' in src/App.test.jsx, run `TA-b023465e40fbc7b519f1`: passed; signed off by ashokraj2011 without a screenshot (`WIT-002`): "Accepted without a screenshot with the approval of Implementation v2: the plan names no screenshot for it, and none of this version was taken here." | `src/App.jsx`, `src/components/Display.jsx` | verified |
| `ASHOK-DEC:AC-003` | 'App functional regression (all modes/features unchanged) › converts valid decimal results to binary and disables invalid conversion' in src/App.test.jsx, run `TA-b023465e40fbc7b519f1`: passed | `src/App.jsx`, `src/components/Display.jsx` | verified |

A source tag binds a requirement to its code; only a test result or a person's recorded sign-off above verifies it.

## Negative, regression, security, and non-functional checks

- Scanners: no scanner findings are recorded for the changed code.
- Tests: every tagged test asserts what it checks.
- Failed runs: none.
- Residual risk: none the records show.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=singularity/work-items/ashok-dec/artifacts/specification/spec.md sha256=699184630b860b696774e7cd952a0f5717d02d512571ce33e780a2ce689fafa7 status=captured projection=approved-summary representation-sha256=sha256:08c03bfd5d1e1da3d7cbf2dfc5ccf2cd03f2cb59915f4aadfe2ff23383da5ce9 brief-sha256=08c03bfd5d1e1da3d7cbf2dfc5ccf2cd03f2cb59915f4aadfe2ff23383da5ce9 expansion=sfref:v1:story:ashok-dec:2914e1f2d68feccc89154004f083c9e202d0304a2c49bb7872fc5da7da645939 -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `ashok-dec`
- Producer: `specification` generation 1
- Consumer: `verification`
- Source: `singularity/work-items/ashok-dec/artifacts/specification/spec.md`
- Source SHA-256: `d2a743cbd13a5b68c163fca185fe33c8b7e2992081928ed7bbb312108b6e7526`

## Summary from “Agent brief”

The calculator will add a binary-conversion control that converts the decimal integer currently displayed in the calculator result. A user selects the control after entering or obtaining a valid displayed integer; the result area is replaced with the corresponding binary string. Invalid or non-integer displayed values leave conversion unavailable by disabling the control. The change covers general decimal-to-binary conversion, npm test coverage, and screenshot evidence for decimal 2 producing 10.

## Actors

The calculator user is the only actor. The user may enter or obtain a value in the calculator and may activate conversion controls available for the current displayed value.

## User scenarios

### S1 — Convert a valid displayed decimal integer

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator displays a valid decimal integer.

- **Given** the calculator is displaying the decimal integer 2
  **When** the user activates the binary conversion button
  **Then** the calculator replaces the displayed current value with `10`

- **Given** the calculator is displaying another valid decimal integer
  **When** the user activates the binary conversion button
  **Then** the calculator replaces the displayed current value with that integer's binary representation

### S2 — Reject conversion when the displayed value is invalid

**Priority:** P2
**Actor:** Calculator user
**Context:** The calculator displays a value that is not a valid decimal integer.

- **Given** the calculator displays a non-integer or otherwise invalid value
  **When** the user views the binary conversion control
  **Then** the control is disabled

- **Given** a previously valid displayed integer has become invalid
  **When** the invalid state is reflected by the calculator
  **Then** the binary conversion control is disabled and the displayed value is not replaced

## Failure and empty states

- **Empty:** No conversion occurs when no displayed value is available; the binary conversion control is disabled.
- **Failure:** Invalid or non-integer displayed values do not replace the current result and leave the binary conversion control disabled.
- **Partial:** Not applicable: conversion of a single displayed integer is atomic; there is no partial conversion state.

## Permissions

Not applicable: the calculator exposes the conversion control to the user without a role or permission distinction.

## Boundary conditions

The conversion input is the decimal integer currently displayed by the calculator. General decimal-to-binary conversion applies only to valid decimal integers; non-integer values have no conversion action. No numeric magnitude limit is established by the pinned source, so the implementation must use the calculator's supported integer range and must not silently truncate conversion outside that range. The displayed result is replaced only after a valid conversion is produced.

## Requirements

- The calculator shall expose a binary conversion button and convert the decimal integer currently displayed when the button is activated. *(S1)* [ASHOK-DEC:REQ-001]
- Converting a valid decimal integer shall replace the calculator's current result with the integer's binary representation. *(S1)* [ASHOK-DEC:REQ-002]
- The binary conversion button shall be disabled whenever the displayed value is unavailable, invalid, or not an integer. *(S2)* [ASHOK-DEC:REQ-003]
- The pinned acceptance evidence requires npm test coverage and screenshot evidence showing decimal 2 converted to binary `10`. *(S1)* [scope:SRI-0e661187eaf1] [ASHOK-DEC:REQ-004]

- When decimal 2 is the currently displayed value and the enabled binary conversion button is activated, the calculator shall replace it with `10`, with npm test coverage and screenshot evidence for this result. *(S1)* [scope:SRI-0e661187eaf1] [ASHOK-DEC:AC-001]
- When another valid decimal integer is displayed, activating the enabled binary conversion button shall replace it with the correct binary representation. *(S1)* [ASHOK-DEC:AC-002]
- When the displayed value is invalid or non-integer, the binary conversion button shall remain disabled and shall not replace the displayed value. *(S2)* [ASHOK-DEC:AC-003]

## Non-functional requirements

None for this change. The pinned request establishes observable behavior and evidence requirements but no latency, throughput, availability, accessibility, privacy, or retention threshold.

## Assumptions

The calculator already has a displayed current value that can be interpreted as a decimal integer. The new control operates on that existing value rather than on a separate input field. The implementation will use the calculator's supported integer range.

## Out of scope

The change does not add a separate decimal input field, add a distinct read-only output area, or define a custom numeric range beyond the calculator's existing integer support.

> Exact source expansion: `sfref:v1:story:ashok-dec:2914e1f2d68feccc89154004f083c9e202d0304a2c49bb7872fc5da7da645939`. Use `singularity-flow show sfref:v1:story:ashok-dec:2914e1f2d68feccc89154004f083c9e202d0304a2c49bb7872fc5da7da645939 --section "<heading>"` only when exact wording is needed.

## Approved phase input: planning

<!-- source=singularity/work-items/ashok-dec/artifacts/planning/plan.md sha256=65eb681e3855a7085305b8f8261a5cdf1d32be36d6dd83a8e5bba5faa90a5dc4 status=captured projection=approved-summary representation-sha256=sha256:9c79c134bd0c64afb5f0d0a4209d61cc94da0abdb799c1c451826a581ba3799b brief-sha256=9c79c134bd0c64afb5f0d0a4209d61cc94da0abdb799c1c451826a581ba3799b expansion=sfref:v1:story:ashok-dec:34482676385a9ce0f9c31835454644ddba5a264f60b79f03f37b0d398bb87def -->

# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `ashok-dec`
- Producer: `planning` generation 1
- Consumer: `verification`
- Source: `singularity/work-items/ashok-dec/artifacts/planning/plan.md`
- Source SHA-256: `530e89243c272162a9337b4883fa78e79d528df0f4ac9b085e09f5435c018969`

## Summary from “Agent brief”

Add a binary conversion control to the shared calculator display and implement the conversion in `src/App.jsx`, where the currently displayed result is already owned. The control will use integer validation derived from the displayed result, be disabled for missing, invalid, decimal, or unsupported values, and replace the result with the binary string on activation. App-level tests will cover general conversion, decimal 2 showing `10`, invalid states, and the existing result behavior; visual evidence will capture the decimal 2 success state.

## Test strategy

Run `npm test` for tagged behavior and `npm run build` for delivery integrity. Retain visual evidence only after the decimal 2 scenario is observed in the running app.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `ASHOK-DEC:AC-001` | `singularity/work-items/ashok-dec/evidence/binary-2-10.png` | `src/App.test.jsx` | evidence | Decimal 2 is converted to `10` and is visibly displayed; the npm test passes and the screenshot is retained. |
| `ASHOK-DEC:AC-002` | `src/App.jsx`, `src/components/Display.jsx` | `src/App.test.jsx` | modified | General valid decimal integers are replaced with their correct binary representation. |
| `ASHOK-DEC:AC-003` | `src/App.jsx`, `src/components/Display.jsx` | `src/App.test.jsx` | modified | Invalid or non-integer displayed values leave the control disabled and the result unchanged. |
| `ASHOK-DEC:REQ-001` | `src/App.jsx`, `src/components/Display.jsx` | `src/App.test.jsx` | modified | The shared display exposes the action and activating it converts the current displayed integer. |
| `ASHOK-DEC:REQ-002` | `src/App.jsx` | `src/App.test.jsx` | modified | The existing result value is replaced atomically with the binary string. |
| `ASHOK-DEC:REQ-003` | `src/App.jsx`, `src/components/Display.jsx` | `src/App.test.jsx` | modified | The control is disabled rather than performing conversion for invalid or missing values. |
| `ASHOK-DEC:REQ-004` | `singularity/work-items/ashok-dec/evidence/binary-2-10.png` | `src/App.test.jsx` | evidence | A screenshot and npm test evidence show decimal 2 producing `10`. |

## Risks and rollback

If integer validation is inconsistent with the calculator's state, the control could enable on an unsupported value or replace a valid result incorrectly. Detection: tagged Vitest cases and npm test output; mitigation: use one shared validation predicate and JavaScript safe-integer bounds. Rollback: remove the display action and conversion handler, then restore `src/components/Display.jsx` and `src/App.jsx` from the pre-change source while preserving the test and evidence files.

> Exact source expansion: `sfref:v1:story:ashok-dec:34482676385a9ce0f9c31835454644ddba5a264f60b79f03f37b0d398bb87def`. Use `singularity-flow show sfref:v1:story:ashok-dec:34482676385a9ce0f9c31835454644ddba5a264f60b79f03f37b0d398bb87def --section "<heading>"` only when exact wording is needed.

## Approved phase input: implementation

<!-- source=singularity/work-items/ashok-dec/artifacts/implementation/implementation-summary.md sha256=092582f2ce5a395f6f3f37482e5d1f8fff79a310772be5c285b3d1d6647061c5 status=captured projection=approved-summary representation-sha256=sha256:843557f5ddc5c40c51e495716cdf726f7227c37ca1a6d4288be2d17d9367a095 brief-sha256=843557f5ddc5c40c51e495716cdf726f7227c37ca1a6d4288be2d17d9367a095 expansion=sfref:v1:story:ashok-dec:c32fc5ff6eb4110eddcdea4d3e2a0584da8ce6405dfd1b9c30ea9647c3a5581d -->

# Approved agent brief — Implementation

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `ashok-dec`
- Producer: `implementation` generation 2
- Consumer: `verification`
- Source: `singularity/work-items/ashok-dec/artifacts/implementation/implementation-summary.md`
- Source SHA-256: `2a24771ccd3b471265cd238f9db93292843ef15ace462e2623bec812424b1ed1`

## Summary from “Agent brief”

The shared calculator display now exposes a binary conversion action that converts the current valid integer result and replaces the displayed value. Invalid or non-integer results leave the action disabled. The implementation adds an app-level Vitest scenario for decimal 2, general conversion, and invalid-state disablement.

## Changed components and decisions

- `src/App.jsx` — added safe-integer validation and current-result conversion, binding `ASHOK-DEC:REQ-001`, `ASHOK-DEC:REQ-002`, and `ASHOK-DEC:REQ-003`.
- `src/components/Display.jsx` — added the shared BIN control and disabled state, binding `ASHOK-DEC:REQ-001` and `ASHOK-DEC:REQ-003`.
- `src/App.test.jsx` — added tagged decimal 2, general integer, and invalid-state coverage for `ASHOK-DEC:AC-001`, `ASHOK-DEC:AC-002`, and `ASHOK-DEC:AC-003`.

No changes outside the approved plan were made.

## Tests and operational notes

`src/App.test.jsx` contains a tagged App scenario covering conversion of 2 to `10`, another general integer, and a disabled invalid state. Operator note: conversion supports signed safe integers and the control is unavailable outside that range.

> Exact source expansion: `sfref:v1:story:ashok-dec:c32fc5ff6eb4110eddcdea4d3e2a0584da8ce6405dfd1b9c30ea9647c3a5581d`. Use `singularity-flow show sfref:v1:story:ashok-dec:c32fc5ff6eb4110eddcdea4d3e2a0584da8ce6405dfd1b9c30ea9647c3a5581d --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->
