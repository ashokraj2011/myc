<!-- singularity-flow:metadata
{
  "schemaVersion": 1,
  "workId": "love-gem",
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
      "sha256": "438d2be7d8a0a8e762fab1133ba6d6060999a75f3e0cc6a9d90550a09d0cc2b5",
      "bytes": 10863
    },
    "generation": 1,
    "publishedAt": "2026-12-02T14:36:12.532Z"
  },
  "sourceCommit": "ebe7333fbfb9c8520734d879469b88e0d45027a8",
  "generationCommit": "dda347bb6c70e04664c972162bb182de12e4b78a",
  "publicationCommit": "dda347bb6c70e04664c972162bb182de12e4b78a",
  "configSha256": "225caea811f22f0ad8f56799a69db66d09e0cf85e8d5ddc1b4804f672e98cf60",
  "sourceSha256": "8affad9be0c2c8548e033dd4d907acc1bbdf779795f12f8e11151ee499eab84a",
  "template": {
    "path": "singularity/work-items/love-gem/config/wfa/blobs/sha256/c3b2d1434d1d37fefc2ae168f849e9f801992433a7b81c7eb9f27b78c7f66d4e",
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
    "path": "singularity/work-items/love-gem/context/clarifications-specification-gen1.json",
    "sha256": "9178f3ef09d6647d5b0f885b2c14372cd16c2581e0659337a15e4b9e5f9a2a14",
    "promptSha256": "3bb7e76def31081dcd54119c19ef3ed1e0983fbe0df1c2a0e4942d6ff17b7eba",
    "responses": 4,
    "markers": [],
    "recordedAt": "2026-12-02T13:57:25.818Z",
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
      "path": "singularity/work-items/love-gem/telemetry/specification-gen1.json",
      "sha256": "4c270b7f73573aed62e6a150ce756a766067df5eb158bfcb76548392733731a0",
      "status": "pending",
      "models": [],
      "providerCost": null,
      "prompt": {
        "source": "sflow-composition",
        "bytes": 28194,
        "estimatedTokens": 7049,
        "estimation": "UTF-8 bytes divided by four, rounded up",
        "maximumBytes": 72000,
        "maximumEstimatedTokens": 18000,
        "budgetMode": "observe",
        "originalBytes": 28194,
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
      "startedAt": "2026-12-02T14:36:12.532Z",
      "completedAt": "2026-12-02T14:36:12.532Z",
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

# Specification — love-gem

## Agent brief

The calculator keyboard currently lacks a direct binary conversion control; this Story adds a user-facing keyboard control labeled `BIN`. A calculator user may activate it while an integer is shown in the display; the control converts the current integer value to its binary representation and displays that result. The accepted integer boundary includes zero, while fractional or nonnumeric display states, other number bases, separate input modes, and signed-number formatting are out of scope. The Story requires npm tests and screenshot evidence showing that decimal 2 displays as 10.

## Actors

The calculator user can view the display and activate controls in the calculator keyboard. No separate role or authority is specified.

## User scenarios

### S1 — Convert a displayed integer to binary

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator display contains an integer.

- **Given** the calculator display shows 2
  **When** the user activates the BIN control
  **Then** the displayed value is 10

- **Given** the calculator display shows 0
  **When** the user activates the BIN control
  **Then** the displayed value remains 0 in binary

### S2 — Verify the keyboard control and conversion evidence

**Priority:** P2
**Actor:** Calculator user
**Context:** The calculator keyboard is visible.

- **Given** the keyboard is displayed
  **When** the user inspects its controls
  **Then** a control labeled BIN is present for binary conversion

- **Given** a test suite run and a visual capture of the 2-to-10 conversion
  **When** the accepted npm test and screenshot evidence are reviewed
  **Then** the evidence shows the binary value 10 for decimal 2 [scope:SRI-0e661187eaf1]

## Failure and empty states

- **Empty:** When no integer is available in the display, no conversion result is established.
- **Failure:** No dependency or runtime failure behavior is specified; the interaction depends on the calculator display and keyboard being available.
- **Partial:** Partial conversion behavior is not specified.

## Scenario coverage

| Clause | Scenario | Outcome |
|---|---|---|
| `LOVE-GEM:REQ-001` | S1 | success |
| `LOVE-GEM:REQ-001` | S2 | success |
| `LOVE-GEM:REQ-002` | S1 | boundary |
| `LOVE-GEM:REQ-003` | S2 | success |
| `LOVE-GEM:REQ-004` | S1 | success |
| `LOVE-GEM:AC-001` | S1 | success |
| `LOVE-GEM:AC-002` | S2 | success |
| `LOVE-GEM:AC-003` | S1 | boundary |
| `LOVE-GEM:AC-004` | S1 | success |

## Permissions

Not applicable: the calculator keyboard is available to the user without a separate permission or authority model.

## Boundary conditions

- The conversion applies only to an integer currently in the calculator display.
- Zero is an accepted integer and converts to 0.
- Decimal 2 converts to 10.
- Fractional, nonnumeric, and display states outside the integer boundary are not specified by this Story.

## Requirements

- The calculator keyboard shall provide a control labeled `BIN` that converts the current integer display value to binary. *(S1, S2)* [LOVE-GEM:REQ-001]
- When the current integer is 0, activation of the BIN control shall leave the displayed binary value as 0. *(S1)* [LOVE-GEM:REQ-002]
- Verification of the binary conversion control shall include npm tests and a screenshot showing binary value 10 for decimal 2 [scope:SRI-0e661187eaf1]. *(S2)* [LOVE-GEM:REQ-003]
- Conversion shall apply to the currently displayed integer rather than an unspecified later or separately entered value. *(S1)* [LOVE-GEM:REQ-004]

- With decimal 2 in the display, activating BIN shall change the display to 10 [scope:SRI-0e661187eaf1]. *(S1)* [LOVE-GEM:AC-001]
- npm tests and a screenshot shall verify and show the binary value 10 for decimal 2 [scope:SRI-0e661187eaf1]. *(S2)* [LOVE-GEM:AC-002]
- With 0 in the display, activating BIN shall keep the display at 0. *(S1)* [LOVE-GEM:AC-003]
- The conversion operation shall replace the currently displayed integer with its binary result. *(S1)* [LOVE-GEM:AC-004]

## Verification intent

| Clause | Methods | Criterion |
|---|---|---|
| `LOVE-GEM:REQ-001` | test, visual | `LOVE-GEM:AC-001` |
| `LOVE-GEM:REQ-002` | test | `LOVE-GEM:AC-003` |
| `LOVE-GEM:REQ-003` | test, visual | `LOVE-GEM:AC-002` |
| `LOVE-GEM:REQ-004` | test | `LOVE-GEM:AC-004` |
| `LOVE-GEM:AC-001` | test, visual | `LOVE-GEM:AC-001` |
| `LOVE-GEM:AC-002` | test, visual | `LOVE-GEM:AC-002` |
| `LOVE-GEM:AC-003` | test | `LOVE-GEM:AC-003` |
| `LOVE-GEM:AC-004` | test | `LOVE-GEM:AC-004` |

## Non-functional requirements

None: the pinned request specifies behavior and evidence obligations only.

## Constitution articles

- None: this Story pinned no constitution.

## Assumptions

- The calculator display contains a usable integer value before BIN is activated.
- `BIN` is the human-facing label for the binary conversion control.
- The binary conversion result replaces the current integer shown in the display.

## Out of scope

- Binary conversion is not extended to fractional or nonnumeric display states.
- This phase does not define other number bases, input modes, or signed-number formatting.

## Sources

- Pinned Story source: `singularity/work-items/love-gem/source.json`
- Scope evidence: `- npm tests and screenshot of binary value for 2 as 10` [scope:SRI-0e661187eaf1]
- Supporting documents: None supplied.
