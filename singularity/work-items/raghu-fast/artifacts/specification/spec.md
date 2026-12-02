<!-- singularity-flow:metadata
{
  "schemaVersion": 1,
  "workId": "raghu-fast",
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
      "sha256": "b7d3fb2038b3c2b78af3eba99a760baa920d5538cbf2e71a476081fa7b78ff44",
      "bytes": 10899
    },
    "generation": 1,
    "publishedAt": "2026-12-02T08:16:07.980Z"
  },
  "sourceCommit": "60a8ec1dda73d27c70b193f410adc0dafa51aa07",
  "generationCommit": "1e17fe820d1ae9d16e13897ba80b97d3e4affbea",
  "publicationCommit": "1e17fe820d1ae9d16e13897ba80b97d3e4affbea",
  "configSha256": "225caea811f22f0ad8f56799a69db66d09e0cf85e8d5ddc1b4804f672e98cf60",
  "sourceSha256": "2d19107a539dbacd9e6454698390a9b6179e383cd970a1d09d06fb68606ea449",
  "template": {
    "path": "singularity/work-items/raghu-fast/config/wfa/blobs/sha256/c3b2d1434d1d37fefc2ae168f849e9f801992433a7b81c7eb9f27b78c7f66d4e",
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
    "path": "singularity/work-items/raghu-fast/context/clarifications-specification-gen1.json",
    "sha256": "7e6490a64006d8cb9682921e47b940dd60e1a42c501275739d77be243e531a22",
    "promptSha256": "38ebe3ea24decdb9ad45043faf1efe345437369dfd26eda9a418d54925f35de8",
    "responses": 3,
    "markers": [],
    "recordedAt": "2026-12-02T08:14:51.170Z",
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
      "path": "singularity/work-items/raghu-fast/telemetry/specification-gen1.json",
      "sha256": "585209d53f41cbff316e88090a75c0cb96f448b83dfe41d19d2fa4f490c4a8fe",
      "status": "pending",
      "models": [],
      "providerCost": null,
      "prompt": {
        "source": "sflow-composition",
        "bytes": 28242,
        "estimatedTokens": 7061,
        "estimation": "UTF-8 bytes divided by four, rounded up",
        "maximumBytes": 72000,
        "maximumEstimatedTokens": 18000,
        "budgetMode": "observe",
        "originalBytes": 28242,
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
      "startedAt": "2026-12-02T08:16:07.980Z",
      "completedAt": "2026-12-02T08:16:07.980Z",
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

# Specification — raghu-fast

## Agent brief

The calculator keyboard gains a binary-conversion action for the user. When a non-negative whole-number integer is displayed, the user activates the action and the display changes to that integer's binary representation. Unsupported displayed values leave the display unchanged and produce a clear validation message. Verification includes npm tests and a visual screenshot showing that decimal 2 is represented as 10.

## Actors

- **Calculator user:** may select calculator keyboard actions and trigger binary conversion of the current display.
- **Calculator application:** validates and transforms the displayed value.

## User scenarios

### S1 — Convert a valid decimal display to binary

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator display contains a non-negative whole-number integer.

- **Given** the displayed value is 2
  **When** the user activates the binary conversion action
  **Then** the displayed value changes from 2 to 10

- **Given** the displayed value is 0
  **When** the user activates the binary conversion action
  **Then** the displayed value changes to 0

### S2 — Reject an unsupported displayed value

**Priority:** P2
**Actor:** Calculator user
**Context:** The calculator display is not a non-negative whole-number integer.

- **Given** the displayed value is negative or non-integer
  **When** the user activates the binary conversion action
  **Then** the display remains unchanged and a clear validation message is shown

## Failure and empty states

- **Empty:** With no displayed numeric value, treat the state as unsupported input: leave the display unchanged and show a clear validation message.
- **Failure:** If binary conversion cannot validate or transform the current display, leave the display unchanged and show a clear validation message.
- **Partial:** No partial conversion is accepted; the display changes only after the complete displayed integer has been validated and converted.

## Scenario coverage

| Clause | Scenario | Outcome |
|---|---|---|
| `RAGHU-FAST:REQ-001` | S1 | success |
| `RAGHU-FAST:REQ-002` | S2 | failure |
| `RAGHU-FAST:REQ-003` | S1 | boundary |
| `RAGHU-FAST:REQ-004` | S1 | success |
| `RAGHU-FAST:AC-001` | S1 | success |
| `RAGHU-FAST:AC-002` | S2 | failure |
| `RAGHU-FAST:AC-003` | S1 | success |

## Permissions

Every calculator user may activate the binary conversion action. No role-restricted UI or authorization behavior is specified; the action is available in the calculator keyboard to each user of the application.

## Boundary conditions

The supported input domain is non-negative whole-number integers. 0 is valid and converts to 0. Negative integers and non-integer values are unsupported and leave the display unchanged; no numeric precision, upper bound, or timeout was specified by the pinned source.

## Requirements

- When the binary conversion action is activated with a valid non-negative whole-number integer displayed, the calculator replaces the display with the integer's binary representation. *(S1)* [RAGHU-FAST:REQ-001]
- When the binary conversion action is activated with a negative integer or non-integer displayed, the calculator leaves the display unchanged and shows a clear validation message. *(S2)* [RAGHU-FAST:REQ-002]
- 0 is a supported boundary value and converts to 0. *(S1)* [RAGHU-FAST:REQ-003]
- Automated npm tests verify binary conversion behavior and a visual screenshot verifies that decimal 2 is shown as 10. [scope:SRI-0e661187eaf1] *(S1)* [RAGHU-FAST:REQ-004]

- Given a display of 2, activating the binary conversion action produces 10. *(S1)* [RAGHU-FAST:AC-001]
- Given an unsupported negative or non-integer display, activating the binary conversion action leaves the display unchanged and presents a clear validation message. *(S2)* [RAGHU-FAST:AC-002]
- Automated npm tests and a visual screenshot establish that 2 converts and appears as 10. [scope:SRI-0e661187eaf1] *(S1)* [RAGHU-FAST:AC-003]

## Verification intent

| Clause | Methods | Criterion |
|---|---|---|
| `RAGHU-FAST:REQ-001` | test, visual | `RAGHU-FAST:AC-001` |
| `RAGHU-FAST:REQ-002` | test | `RAGHU-FAST:AC-002` |
| `RAGHU-FAST:REQ-003` | test | `RAGHU-FAST:AC-001` |
| `RAGHU-FAST:REQ-004` | test, visual | `RAGHU-FAST:AC-003` |
| `RAGHU-FAST:AC-001` | test, visual | `RAGHU-FAST:AC-001` |
| `RAGHU-FAST:AC-002` | test | `RAGHU-FAST:AC-002` |
| `RAGHU-FAST:AC-003` | test, visual | `RAGHU-FAST:AC-003` |

## Non-functional requirements

None for this change. No latency, throughput, availability, accessibility, privacy, or retention requirement is established by the pinned source.

## Constitution articles

None: this Story pinned no constitution.

## Assumptions

- The action is presented in the existing calculator keyboard UI.
- "Decimal" means the currently displayed numeric value is parsed for base-10 conversion.
- The recorded npm test and screenshot are the required evidence forms for the binary conversion behavior.

## Out of scope

The Story does not add binary input, other numeric bases, persistent conversion history, or conversion of values outside the clarified non-negative whole-number domain.

## Sources

No supporting documents were supplied. Evidence is the pinned Story source `singularity/work-items/raghu-fast/source.json` and the recorded clarification responses for specification generation 1.
