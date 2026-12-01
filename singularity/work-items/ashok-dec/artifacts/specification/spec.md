<!-- singularity-flow:metadata
{
  "schemaVersion": 1,
  "workId": "ashok-dec",
  "workType": "spec-driven-standard",
  "phase": "specification",
  "generation": 1,
  "status": "awaiting_approval",
  "generatedBy": {
    "name": "Ashok Raj",
    "email": "88361104+ashokraj2011@users.noreply.github.com",
    "login": "ashokraj2011",
    "githubLookup": "resolved"
  },
  "generatedAgent": "product-owner",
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
      "agentId": "product-owner"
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
      "filename": "spec.md",
      "mediaType": "text/markdown",
      "sha256": "cb48c35ff9e7f4d7d0ced1986219fef93faa2fc0c801624610cf90760b0e357e",
      "bytes": 11480
    },
    "generation": 1,
    "publishedAt": "2026-12-01T13:43:15.658Z"
  },
  "sourceCommit": "289222475975ed444b083fb61650a9668ef3b6cd",
  "generationCommit": "686746cdd0b2d086777ca8ec622ea05cfc8d1b5f",
  "publicationCommit": "686746cdd0b2d086777ca8ec622ea05cfc8d1b5f",
  "configSha256": "225caea811f22f0ad8f56799a69db66d09e0cf85e8d5ddc1b4804f672e98cf60",
  "sourceSha256": "598d9be1dd83bfe588bf723859659ad5319c466ffba2e840217539dcdfd51be3",
  "template": {
    "path": "singularity/work-items/ashok-dec/config/wfa/blobs/sha256/c3b2d1434d1d37fefc2ae168f849e9f801992433a7b81c7eb9f27b78c7f66d4e",
    "sha256": "c3b2d1434d1d37fefc2ae168f849e9f801992433a7b81c7eb9f27b78c7f66d4e",
    "source": "workflow-snapshot",
    "sourcePath": "singularity/templates/spec-driven/spec.md"
  },
  "inputs": null,
  "designSources": {
    "sets": [],
    "approved": null
  },
  "remoteAgent": null,
  "clarification": {
    "generation": 1,
    "path": "singularity/work-items/ashok-dec/context/clarifications-specification-gen1.json",
    "sha256": "8ecf6316bfc3d73d6c7abcfcc5573245fb064011c328c0be39fb5e03a3d37506",
    "promptSha256": "3a76aaba117eb9ae0fbbe40714c0eeccb9679639d8ebf0a02a744813a2eabdfa",
    "responses": 4,
    "markers": [],
    "recordedAt": "2026-12-01T13:40:52.872Z",
    "recordedBy": {
      "name": "Ashok Raj",
      "email": "88361104+ashokraj2011@users.noreply.github.com",
      "login": null,
      "githubLookup": "not-checked"
    }
  },
  "telemetry": [
    {
      "generation": 1,
      "path": "singularity/work-items/ashok-dec/telemetry/specification-gen1.json",
      "sha256": "d776489072c4bd9fae51d7f5ff1908c5589a2a45ac5476a9b8488ab4d0494bf4",
      "status": "pending",
      "models": [],
      "providerCost": null,
      "prompt": {
        "source": "sflow-composition",
        "bytes": 28152,
        "estimatedTokens": 7038,
        "estimation": "UTF-8 bytes divided by four, rounded up",
        "maximumBytes": 72000,
        "maximumEstimatedTokens": 18000,
        "budgetMode": "observe",
        "originalBytes": 28152,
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
      "startedAt": "2026-12-01T13:43:15.658Z",
      "completedAt": "2026-12-01T13:43:15.658Z",
      "agent": "product-owner",
      "generation": 1
    }
  ],
  "sequenceOverrides": [],
  "approvals": [],
  "selfApproval": false,
  "conformanceTree": null
}
-->

# Specification — ashok-dec

## Agent brief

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

## Scenario coverage

| Clause | Scenario | Outcome |
|---|---|---|
| `ASHOK-DEC:REQ-001` | S1 | success |
| `ASHOK-DEC:REQ-002` | S1 | success |
| `ASHOK-DEC:REQ-003` | S2 | boundary |
| `ASHOK-DEC:REQ-004` | S1 | success |
| `ASHOK-DEC:AC-001` | S1 | success |
| `ASHOK-DEC:AC-002` | S1 | success |
| `ASHOK-DEC:AC-003` | S2 | failure |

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

## Verification intent

| Clause | Methods | Criterion |
|---|---|---|
| `ASHOK-DEC:REQ-001` | test, visual | `ASHOK-DEC:AC-001` |
| `ASHOK-DEC:REQ-002` | test, visual | `ASHOK-DEC:AC-002` |
| `ASHOK-DEC:REQ-003` | test | `ASHOK-DEC:AC-003` |
| `ASHOK-DEC:REQ-004` | test, visual | `ASHOK-DEC:AC-001` |
| `ASHOK-DEC:AC-001` | test, visual | `ASHOK-DEC:AC-001` |
| `ASHOK-DEC:AC-002` | test, visual | `ASHOK-DEC:AC-002` |
| `ASHOK-DEC:AC-003` | test | `ASHOK-DEC:AC-003` |

## Non-functional requirements

None for this change. The pinned request establishes observable behavior and evidence requirements but no latency, throughput, availability, accessibility, privacy, or retention threshold.

## Constitution articles

None: this Story pinned no constitution.

## Assumptions

The calculator already has a displayed current value that can be interpreted as a decimal integer. The new control operates on that existing value rather than on a separate input field. The implementation will use the calculator's supported integer range.

## Out of scope

The change does not add a separate decimal input field, add a distinct read-only output area, or define a custom numeric range beyond the calculator's existing integer support.

## Sources

None: no supporting documents were attached to this Story. The pinned Story source and the recorded specification clarification responses are the evidence.
