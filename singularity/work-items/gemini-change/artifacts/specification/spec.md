<!-- singularity-flow:metadata
{
  "schemaVersion": 1,
  "workId": "gemini-change",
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
      "sha256": "19d07327a96661707a530e18ba43f59c9198d229b23240c8872860c65eddd57e",
      "bytes": 11595
    },
    "generation": 1,
    "publishedAt": "2026-12-01T03:43:52.246Z"
  },
  "sourceCommit": "d74b39932d15e27b0d3c78f04fd1459d193bb36b",
  "generationCommit": "cc3a07ef4ce5c33df12a60bbdf52c56f2ba2c11d",
  "publicationCommit": "cc3a07ef4ce5c33df12a60bbdf52c56f2ba2c11d",
  "configSha256": "225caea811f22f0ad8f56799a69db66d09e0cf85e8d5ddc1b4804f672e98cf60",
  "sourceSha256": "688e27fc2d8118d704a8bda37dd04ee8d216d5d48d8d64bf5055d8f1056a88a3",
  "template": {
    "path": "singularity/work-items/gemini-change/config/wfa/blobs/sha256/c3b2d1434d1d37fefc2ae168f849e9f801992433a7b81c7eb9f27b78c7f66d4e",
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
    "path": "singularity/work-items/gemini-change/context/clarifications-specification-gen1.json",
    "sha256": "6db7dabeb17c8f8685f910d988ee4a9ab409fbe2b47ce6e58de7232c717dad00",
    "promptSha256": "d083e1c9037d5802c33600efbd18576dee5e62c169b7648cb8d825c4f5692b81",
    "responses": 5,
    "markers": [],
    "recordedAt": "2026-12-01T02:49:41.617Z",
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
      "path": "singularity/work-items/gemini-change/telemetry/specification-gen1.json",
      "sha256": "066a3c72f37db71e10ba61686605182cee7aaee411d9d4c717e95846c29b1bfb",
      "status": "pending",
      "models": [],
      "providerCost": null,
      "prompt": {
        "source": "sflow-composition",
        "bytes": 29482,
        "estimatedTokens": 7371,
        "estimation": "UTF-8 bytes divided by four, rounded up",
        "maximumBytes": 72000,
        "maximumEstimatedTokens": 18000,
        "budgetMode": "observe",
        "originalBytes": 29482,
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
      "startedAt": "2026-12-01T03:43:52.246Z",
      "completedAt": "2026-12-01T03:43:52.246Z",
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

# Specification — gemini-change

## Agent brief

The change provides a 2D Cartesian graph plotter for public visitors. It must plot 2D expressions, including the origin-centered circle `x^2 + y^2 = 36`, and prove the circle with both Playwright and visual verification. The plotter supports at most 10 expressions, each containing at most 500 characters. Authentication, exports, polar and parametric graphing, and additional graphing features are out of scope.

## Actors

| Actor | Authority |
|---|---|
| Public visitor | May open the plotter and enter expressions to plot; no account or elevated authority is required. |

## User scenarios

### S1 — Plot a valid Cartesian expression

**Priority:** P1
**Actor:** Public visitor
**Context:** The plotter is open and no expression has been entered yet.

- **Given** the public visitor is viewing an empty plot
  **When** the visitor enters a valid 2D Cartesian expression
  **Then** the expression is represented on the graph

- **Given** a valid expression is already plotted
  **When** the visitor enters an expression longer than 500 characters or attempts to add an eleventh expression
  **Then** the expression is not plotted and the existing graph remains unchanged

### S2 — Verify the origin-centered radius-6 circle

**Priority:** P2
**Actor:** Public visitor
**Context:** The plotter is open and supports Cartesian expressions.

- **Given** the origin-centered circle expression `x^2 + y^2 = 36`
  **When** the public visitor enters it and the plot is rendered
  **Then** the browser displays a circle whose center is at the origin and whose radius is 6 units

- **Given** a Playwright test has loaded the plotter
  **When** the test enters `x^2 + y^2 = 36` and observes the rendered graph
  **Then** the test verifies the circle is centered at the origin and has radius 6 units

## Failure and empty states

- **Empty:** Before any expression is entered, the plotter is available with no expression and no plotted graph result.
- **Failure:** When an expression is invalid or exceeds the 500-character limit, it is not added to the plot and the existing graph remains unchanged.
- **Partial:** When the plotter already contains expressions and an eleventh valid expression is attempted, none of the existing expressions is removed or replaced.

## Scenario coverage

| Clause | Scenario | Outcome |
|---|---|---|
| `GEMINI-CHANGE:REQ-001` | S1 | success |
| `GEMINI-CHANGE:REQ-002` | S1 | boundary |
| `GEMINI-CHANGE:REQ-002` | S2 | success |
| `GEMINI-CHANGE:REQ-003` | S1 | boundary |
| `GEMINI-CHANGE:REQ-004` | S1 | success |
| `GEMINI-CHANGE:AC-001` | S2 | success |
| `GEMINI-CHANGE:AC-002` | S2 | success |
| `GEMINI-CHANGE:AC-003` | S1 | success |

## Permissions

A public visitor may view the plotter and add expressions within the configured limits. No identity or permission check is required. There is no authenticated-only or administrative action in this change.

## Boundary conditions

- The plotter accepts at most 10 expressions. Attempting to add an expression when 10 are already present leaves the existing expressions unchanged and does not add the eleventh.
- An expression may contain at most 500 characters. At 500 characters it is accepted subject to validity; beyond 500 characters it is not added.
- The circle acceptance case is a 2D Cartesian expression with center `(0, 0)` and radius 6.

## Requirements

- The plotter must plot valid 2D Cartesian expressions entered by a public visitor. *(S1)* [GEMINI-CHANGE:REQ-001]
- The plotter must plot `x^2 + y^2 = 36` with center `(0, 0)` and radius 6 units. [scope:SRI-15d4e5bd263a] *(S1, S2)* [GEMINI-CHANGE:REQ-002]
- The plotter must accept no more than 10 expressions and no expression longer than 500 characters; the eleventh expression and over-length expressions must leave the existing graph unchanged. *(S1)* [GEMINI-CHANGE:REQ-003]
- The plotter must be available to public visitors without a sign-in requirement. *(S1)* [GEMINI-CHANGE:REQ-004]

- When a public visitor enters `x^2 + y^2 = 36`, the rendered browser graph is visually verified to show an origin-centered circle with radius 6 units. *(S2)* [GEMINI-CHANGE:AC-001]
- A Playwright test enters `x^2 + y^2 = 36` and verifies that the rendered circle is centered at `(0, 0)` and has radius 6 units. [scope:SRI-15d4e5bd263a] *(S2)* [GEMINI-CHANGE:AC-002]
- Inspection of the public plotter entry point confirms that no sign-in step is required. *(S1)* [GEMINI-CHANGE:AC-003]

## Verification intent

| Clause | Methods | Criterion |
|---|---|---|
| `GEMINI-CHANGE:REQ-001` | test, visual | `GEMINI-CHANGE:AC-001` |
| `GEMINI-CHANGE:REQ-002` | test, visual | `GEMINI-CHANGE:AC-001` |
| `GEMINI-CHANGE:REQ-003` | test | - |
| `GEMINI-CHANGE:REQ-004` | inspection | `GEMINI-CHANGE:AC-003` |
| `GEMINI-CHANGE:AC-001` | test, visual | `GEMINI-CHANGE:AC-001` |
| `GEMINI-CHANGE:AC-002` | test | `GEMINI-CHANGE:AC-002` |
| `GEMINI-CHANGE:AC-003` | inspection | `GEMINI-CHANGE:AC-003` |

## Non-functional requirements

No additional non-functional requirements are established by the pinned request or recorded clarification.

## Constitution articles

- None: this Story pinned no constitution.

## Assumptions

- The external Desmos reference demonstrates the style of graph plotter requested, but the implementation details and live page behavior are not assumed because no supporting export was attached.
- “Palyright” in the pinned acceptance text is interpreted as Playwright and requires automated browser verification for the radius-6 circle.

## Out of scope

- Authentication or account roles
- Polar and parametric graphing
- Export or download of plotted graphs
- Administrative controls
- Limits or features beyond the recorded 10-expression and 500-character boundaries

## Sources

- `DOC-001 — plot`: External reference at https://www.desmos.com/calculator?lang=en. Its live content was not fetched or treated as a pinned export.
- Pinned Story source: `singularity/work-items/gemini-change/source.json`, SHA-256 `688e27fc2d8118d704a8bda37dd04ee8d216d5d48d8d64bf5055d8f1056a88a3`.

