<!-- singularity-flow:metadata
{
  "schemaVersion": 1,
  "workId": "opt-story",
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
      "sha256": "c17a2ffcf0c15076e1fac8ae67963a45e298f9ed79a5ce1394f4961d229c21cc",
      "bytes": 9785
    },
    "generation": 1,
    "publishedAt": "2026-12-01T09:13:36.927Z"
  },
  "sourceCommit": "bdb1888568f1ef812a73ec10678d54fd8bbba689",
  "generationCommit": "693537774075a293c51dd7b315a394eb9112ac09",
  "publicationCommit": "693537774075a293c51dd7b315a394eb9112ac09",
  "configSha256": "225caea811f22f0ad8f56799a69db66d09e0cf85e8d5ddc1b4804f672e98cf60",
  "sourceSha256": "8c6d9aebd82a808112eec6ccb5884546faa547bb8a1488096ec16b178b3f521b",
  "template": {
    "path": "singularity/work-items/opt-story/config/wfa/blobs/sha256/c3b2d1434d1d37fefc2ae168f849e9f801992433a7b81c7eb9f27b78c7f66d4e",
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
    "path": "singularity/work-items/opt-story/context/clarifications-specification-gen1.json",
    "sha256": "012d18570ffa24d6843e4a06e8c2e611a750a603e3c9deda5ba030e7f2afccbc",
    "promptSha256": "9a4606af43de69a8c005d702224ad4a8f62b2839db4ac0c0e11e4e3421f3c9de",
    "responses": 3,
    "markers": [],
    "recordedAt": "2026-12-01T09:12:39.927Z",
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
      "path": "singularity/work-items/opt-story/telemetry/specification-gen1.json",
      "sha256": "6fd1f3ffd74f0f5b3200f6ea1c6e281716d40edc7a6cce89213d14bc4ea1403f",
      "status": "pending",
      "models": [],
      "providerCost": null,
      "prompt": {
        "source": "sflow-composition",
        "bytes": 28148,
        "estimatedTokens": 7037,
        "estimation": "UTF-8 bytes divided by four, rounded up",
        "maximumBytes": 72000,
        "maximumEstimatedTokens": 18000,
        "budgetMode": "observe",
        "originalBytes": 28148,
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
      "startedAt": "2026-12-01T09:13:36.927Z",
      "completedAt": "2026-12-01T09:13:36.927Z",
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

# Specification — opt-story

## Agent brief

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

## Scenario coverage

| Clause | Scenario | Outcome |
|---|---|---|
| `OPT-STORY:REQ-001` | S1 | success |
| `OPT-STORY:REQ-001` | S2 | boundary |
| `OPT-STORY:REQ-002` | S3 | failure |
| `OPT-STORY:AC-001` | S1 | success |
| `OPT-STORY:AC-002` | S2 | boundary |
| `OPT-STORY:AC-003` | S3 | failure |
| `OPT-STORY:AC-004` | S1 | success |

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

## Verification intent

| Clause | Methods | Criterion |
|---|---|---|
| `OPT-STORY:REQ-001` | test | - |
| `OPT-STORY:REQ-002` | test | - |
| `OPT-STORY:AC-001` | test | `OPT-STORY:AC-001` |
| `OPT-STORY:AC-002` | test | `OPT-STORY:AC-002` |
| `OPT-STORY:AC-003` | test | `OPT-STORY:AC-003` |
| `OPT-STORY:AC-004` | test | `OPT-STORY:AC-004` |

## Non-functional requirements

None for this change.

## Constitution articles

None: this Story pinned no constitution.

## Assumptions

The calculator has a display that can provide the current input and show the result.

## Out of scope

Conversion of negative numbers or fractions is not supported. This Story does not prescribe error wording or add new roles.

## Sources

The pinned Story request and recorded clarification answers are the sources. No supporting documents were supplied; the copied Story's notes say supporting documents were not copied.
