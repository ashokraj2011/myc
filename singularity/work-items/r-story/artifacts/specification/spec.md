<!-- singularity-flow:metadata
{
  "schemaVersion": 1,
  "workId": "r-story",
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
      "sha256": "b20954e6026a05c02dc10a2ede745269075474ed145d42e46572ebdf038c8c5a",
      "bytes": 11127
    },
    "generation": 1,
    "publishedAt": "2026-12-02T11:17:00.187Z"
  },
  "sourceCommit": "ba8edd4c2f54f523dbdbd056b041dcb74e202c46",
  "generationCommit": "550d09d282d558f240f2b2a9fb8ad13e7a2d4f55",
  "publicationCommit": "550d09d282d558f240f2b2a9fb8ad13e7a2d4f55",
  "configSha256": "225caea811f22f0ad8f56799a69db66d09e0cf85e8d5ddc1b4804f672e98cf60",
  "sourceSha256": "4d8b5959e7d146161660496b9407b16c3faf90503440db3a75ba55ce2956dbdf",
  "template": {
    "path": "singularity/work-items/r-story/config/wfa/blobs/sha256/c3b2d1434d1d37fefc2ae168f849e9f801992433a7b81c7eb9f27b78c7f66d4e",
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
    "path": "singularity/work-items/r-story/context/clarifications-specification-gen1.json",
    "sha256": "e87a48e98de3a2a3d685eb152e8976a1d023e55362d0e97c23fd4f6f6b60237b",
    "promptSha256": "07bcdb5ac102da58a40f45ce1259a6a626109d7a6dda04451ebd8f9900204e25",
    "responses": 5,
    "markers": [],
    "recordedAt": "2026-12-02T11:13:34.483Z",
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
      "path": "singularity/work-items/r-story/telemetry/specification-gen1.json",
      "sha256": "a25b6ded56f147c1022842d0d8b0065e0d7aaf34117c66c85e51c9096aa4af77",
      "status": "pending",
      "models": [],
      "providerCost": null,
      "prompt": {
        "source": "sflow-composition",
        "bytes": 28160,
        "estimatedTokens": 7040,
        "estimation": "UTF-8 bytes divided by four, rounded up",
        "maximumBytes": 72000,
        "maximumEstimatedTokens": 18000,
        "budgetMode": "observe",
        "originalBytes": 28160,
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
      "startedAt": "2026-12-02T11:17:00.187Z",
      "completedAt": "2026-12-02T11:17:00.187Z",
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

# Specification — r-story

## Agent brief

The calculator shall provide an additional keyboard control that converts the currently displayed non-negative base-10 integer to its binary representation when pressed. The principal actor is a calculator user. The P1 success case is that a displayed value of 2 becomes 10. Unsupported displayed values leave the display unchanged. This change does not alter the existing calculator operations or add conversion behavior for other value types.

## Actors

- **Calculator user:** May use the binary conversion control and the calculator's existing keyboard controls. No elevated role or permission is defined.
- **Automated test and screenshot reviewer:** May verify observable test output and the visible value in an application screenshot; this role has no runtime authority.

## User scenarios

### S1 — Convert a displayed integer

**Priority:** P1
**Actor:** Calculator user
**Context:** A non-negative base-10 integer is visible in the calculator display.

- **Given** the calculator display shows 2
  **When** the calculator user presses the binary conversion button
  **Then** the display shows 10

- **Given** the calculator display shows another supported non-negative base-10 integer
  **When** the calculator user presses the binary conversion button
  **Then** the display shows that value's binary representation

### S2 — Unsupported displayed value

**Priority:** P2
**Actor:** Calculator user
**Context:** The current display is not a non-negative base-10 integer supported by the conversion behavior.

- **Given** a displayed value that is unsupported for binary conversion
  **When** the calculator user presses the binary conversion button
  **Then** the existing display remains unchanged

### S3 — Verification of 2

**Priority:** P1
**Actor:** Automated test and screenshot reviewer
**Context:** The implementation is running and the calculator can display 2.

- **Given** the binary conversion flow is exercised for the displayed value 2
  **When** the npm test suite and screenshot verification run
  **Then** the test evidence covers the 2 to 10 conversion and the screenshot shows 10

## Failure and empty states

- **Empty:** There is no displayed value to convert; the binary conversion control may be present, but no conversion result is specified.
- **Failure:** When the current display is unsupported for conversion, the display remains unchanged and no new error text is added.
- **Partial:** Not applicable; conversion is a single display-state operation.

## Scenario coverage

| Clause | Scenario | Outcome |
|---|---|---|
| `R-STORY:REQ-001` | S1 | success |
| `R-STORY:REQ-002` | S1 | success |
| `R-STORY:REQ-003` | S2 | failure |
| `R-STORY:REQ-004` | S1 | boundary |
| `R-STORY:REQ-004` | S2 | failure |
| `R-STORY:AC-001` | S1 | success |
| `R-STORY:AC-001` | S3 | success |

## Permissions

The calculator user may press the binary conversion control. A user with no special role has the same permitted behavior as the calculator user. No control or state is restricted to an administrative role. Supporting test and screenshot artifacts do not grant runtime permissions.

## Boundary conditions

The Story specifies only non-negative base-10 integer values as supported input. At a supported value, pressing the control replaces the display with the corresponding binary representation. Unsupported displayed values leave the display unchanged. No maximum input size, timeout, or count limit is defined by the pinned evidence.

## Requirements

- The calculator keyboard shall include an additional binary conversion control. *(S1)* [R-STORY:REQ-001] [scope:SRI-0e661187eaf1]
- When pressed, the control shall convert the currently displayed non-negative base-10 integer to its binary representation. *(S1)* [R-STORY:REQ-002] [scope:SRI-0e661187eaf1]
- When the current display is unsupported for binary conversion, pressing the control shall leave the display unchanged and shall not add new error text. *(S2)* [R-STORY:REQ-003]
- A binary conversion shall not alter any existing calculator operation or keyboard behavior outside the display value selected by the new control. *(S1, S2)* [R-STORY:REQ-004] [scope:SRI-0e661187eaf1]

- With 2 displayed, pressing the binary conversion control shall change the visible display to 10. *(S1, S3)* [R-STORY:AC-001] [scope:SRI-0e661187eaf1]

## Verification intent

| Clause | Methods | Criterion |
|---|---|---|
| `R-STORY:REQ-001` | test, visual | `R-STORY:AC-001` |
| `R-STORY:REQ-002` | test, visual | `R-STORY:AC-001` |
| `R-STORY:REQ-003` | test | - |
| `R-STORY:REQ-004` | test, visual | `R-STORY:AC-001` |
| `R-STORY:AC-001` | test, visual | `R-STORY:AC-001` |

## Non-functional requirements

None for this change: the pinned evidence does not state a latency, throughput, availability, accessibility, privacy, retention, or other measurable non-functional requirement.

## Constitution articles

- None: this Story pinned no constitution.

## Assumptions

- The existing calculator display represents the source value for conversion.
- A control in the existing calculator keyboard is the intended interface.
- Non-negative base-10 integers are supported for conversion; unsupported display values leave the display unchanged.

## Out of scope

The change does not add a general number-base mode, add conversion for fractions or negative values, add a separate conversion endpoint or API, or change existing arithmetic operations.

## Sources

No supporting documents were provided. The governing pinned source is the Story source JSON; no additional visual or technical attachments are available.
