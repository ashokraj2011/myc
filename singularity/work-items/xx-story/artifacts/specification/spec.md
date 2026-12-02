<!-- singularity-flow:metadata
{
  "schemaVersion": 1,
  "workId": "xx-story",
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
      "sha256": "bf1ac0363627f34b778b4540d8fe8c66761f2c520c2de25d6bf85c433005624a",
      "bytes": 8394
    },
    "generation": 1,
    "publishedAt": "2026-12-02T16:23:12.186Z"
  },
  "sourceCommit": "4cf058fd4ef319d3aaea8f0841ad1b504eba6d1c",
  "generationCommit": "e407a70177bdc0364f56b7b131026bfe7512a1e8",
  "publicationCommit": "e407a70177bdc0364f56b7b131026bfe7512a1e8",
  "configSha256": "225caea811f22f0ad8f56799a69db66d09e0cf85e8d5ddc1b4804f672e98cf60",
  "sourceSha256": "d0c92bc86a6c3bd35dd2c53b0b098734ec337b22a3581a5dc98565eca9fca738",
  "template": {
    "path": "singularity/work-items/xx-story/config/wfa/blobs/sha256/c3b2d1434d1d37fefc2ae168f849e9f801992433a7b81c7eb9f27b78c7f66d4e",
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
    "path": "singularity/work-items/xx-story/context/clarifications-specification-gen1.json",
    "sha256": "fb0e04be01f339286a4576d047baafe96fb5109c507a1e484c7213cd1ebd4b28",
    "promptSha256": "1421fb070b421d21618dc1e8ab4278881998223ce963504ac72b503e948590fe",
    "responses": 1,
    "markers": [],
    "recordedAt": "2026-12-02T16:22:19.783Z",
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
      "path": "singularity/work-items/xx-story/telemetry/specification-gen1.json",
      "sha256": "8c8bce0eb49b96005ff74485a2cf237694a80252c8870738193679092b7a768f",
      "status": "pending",
      "models": [],
      "providerCost": null,
      "prompt": {
        "source": "sflow-composition",
        "bytes": 22728,
        "estimatedTokens": 5682,
        "estimation": "UTF-8 bytes divided by four, rounded up",
        "maximumBytes": 72000,
        "maximumEstimatedTokens": 18000,
        "budgetMode": "observe",
        "originalBytes": 22728,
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
      "startedAt": "2026-12-02T16:23:12.186Z",
      "completedAt": "2026-12-02T16:23:12.186Z",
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

# Specification — xx-story

## Agent brief

Add a binary-conversion button to the calculator keyboard. A calculator user presses it to convert the current decimal value to its binary representation without changing the existing calculation flow. The specified example is 2 converting to 10; verification includes the npm test suite and a screenshot demonstrating that result. Binary conversion beyond the current calculator value is out of scope.

## Actors

Calculator user: may use the calculator keyboard and its binary-conversion button. No separate roles or permission levels are specified.

## User scenarios

### S1 — Convert the current decimal value to binary

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator has a current decimal value.

- **Given** the calculator's current decimal value is 2
  **When** the user presses the binary-conversion button on the calculator keyboard
  **Then** the calculator presents the binary value 10.

- **Given** the calculator has a current decimal value
  **When** the user presses the binary-conversion button
  **Then** that current value is converted to its binary representation without changing the existing calculation flow.

## Failure and empty states

- **Empty:** No current calculator value; behavior is not specified by the request.
- **Failure:** Conversion failure behavior is not specified by the request.
- **Partial:** Not applicable: this request specifies conversion of the current value, not a multi-part operation.

## Scenario coverage

| Clause | Scenario | Outcome |
|---|---|---|
| `XX-STORY:REQ-001` | S1 | success |
| `XX-STORY:AC-001` | S1 | success |

## Permissions

The calculator user may press the conversion button. No restricted role or behavior for an unauthorized user is specified.

## Boundary conditions

The request specifies the example value 2 and its binary result 10. It does not specify a supported numeric range, precision, or behavior at limits; this specification adds none.

## Requirements

- Pressing the calculator keyboard's binary-conversion button converts the current decimal value to its binary representation without changing the existing calculation flow. *(S1)* [XX-STORY:REQ-001]

- The calculator's npm test suite passes, and a screenshot demonstrates that converting the decimal value 2 displays the binary value 10. *(S1)* [XX-STORY:AC-001] [scope:SRI-0e661187eaf1]

## Verification intent

| Clause | Methods | Criterion |
|---|---|---|
| `XX-STORY:REQ-001` | test, visual | `XX-STORY:AC-001` |
| `XX-STORY:AC-001` | test, visual | `XX-STORY:AC-001` |

## Non-functional requirements

None specified for this change.

## Constitution articles

None: this Story pinned no constitution.

## Assumptions

The calculator exposes a current decimal value when the conversion button is pressed. This follows the recorded clarification and is not a claim about unsupported input values.

## Out of scope

This change does not specify binary input/toggle behavior, conversion of values other than the calculator's current value, or a new numeric range, precision, or error policy.

## Sources

No supporting documents were provided.
