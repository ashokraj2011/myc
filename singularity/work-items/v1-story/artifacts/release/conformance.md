<!-- singularity-flow:metadata
{
  "schemaVersion": 1,
  "workId": "v1-story",
  "workType": "spec-driven-standard",
  "phase": "release",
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
      "filename": "conformance.md",
      "mediaType": "text/markdown",
      "sha256": "bca39cc0ad3031fc9f6261c2907b3cd7273b3ad4c3c75793c1f8b433b0da5997",
      "bytes": 2674
    },
    "generation": 1,
    "publishedAt": "2026-11-29T21:43:57.192Z"
  },
  "sourceCommit": "9e8a2cc15ab953d0f07637fe492dc14b19a6e821",
  "generationCommit": "5d88cf6216d3c2a2d8553d3ff93d66944ac7fedf",
  "publicationCommit": "5d88cf6216d3c2a2d8553d3ff93d66944ac7fedf",
  "configSha256": "77dab191fa78ebdbe6f777cf68da8827f2447b711edc65a73b81e12b1b5fb8d2",
  "sourceSha256": "daf294f068eca2e43c09a45d7a686cf000d9640494447410988e299608c86532",
  "template": {
    "path": "singularity/work-items/v1-story/config/wfa/blobs/sha256/8f7c0be1d576e781de1724a50bc906ad8f511807e665328e753bf40fd4e881a6",
    "sha256": "8f7c0be1d576e781de1724a50bc906ad8f511807e665328e753bf40fd4e881a6",
    "source": "workflow-snapshot",
    "sourcePath": "singularity/templates/spec-driven/release.md"
  },
  "inputs": {
    "generation": 1,
    "path": "singularity/work-items/v1-story/context/inputs-release-gen1.json",
    "sha256": "25bb767c35f3a93a94ba7515e06cf1aeb6225c4d21cf68a48a518087335a37bd",
    "renderedSha256": "e136fd44c347fa654994498156f1b1a6b2b3a913ef8459cbd5fda1966ca7afbd",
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
      "path": "singularity/work-items/v1-story/telemetry/release-gen1.json",
      "sha256": "047049acb3e3ee2c62ea40473833af49a96990206beaac2d01c065e9c651982f",
      "status": "pending",
      "models": [],
      "providerCost": null,
      "prompt": {
        "source": "sflow-composition",
        "bytes": 47077,
        "estimatedTokens": 11770,
        "estimation": "UTF-8 bytes divided by four, rounded up",
        "maximumBytes": 72000,
        "maximumEstimatedTokens": 18000,
        "budgetMode": "observe",
        "originalBytes": 47077,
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
      "startedAt": "2026-11-29T21:43:57.192Z",
      "completedAt": "2026-11-29T21:43:57.192Z",
      "agent": "qa",
      "generation": 1
    }
  ],
  "sequenceOverrides": [],
  "approvals": [],
  "selfApproval": false,
  "conformanceTree": "sha256:3004e496181c422181ee8d82a144cd02d2bde5c7accc12d04a6704ad45277879"
}
-->

<!-- singularity-flow:record-document sha256:6590a85a418f514405dfed6d661dba6eef585af5978e6c52db3d259e7ed7fec2 -->
# Release conformance — v1-story

> Written by SFlow from its records. Leave it as it is: SFlow writes it again from those records when this step is published.

## Requirement trace

| Clause | Evidence | Verdict |
|---|---|---|
| `V1-STORY:REQ-001` | through `V1-STORY:AC-001`; source `src/components/FunctionGrapher.jsx` | matched |
| `V1-STORY:REQ-002` | through `V1-STORY:AC-002`; source `src/components/FunctionGrapher.jsx` | matched |
| `V1-STORY:REQ-003` | through `V1-STORY:AC-001`; source `src/components/FunctionGrapher.jsx` | matched |
| `V1-STORY:REQ-004` | through `V1-STORY:AC-001`; source `src/components/FunctionGrapher.jsx` | matched |
| `V1-STORY:CON-002` | through `V1-STORY:AC-001`; source `src/components/FunctionGrapher.jsx` | matched |
| `V1-STORY:CON-001` | through `V1-STORY:AC-001`; source no source path | matched |
| `V1-STORY:AC-001` | 'FunctionGrapher › plots valid expressions while retaining grid and axes' in src/components/FunctionGrapher.test.jsx, run `TA-59df747cc65cfff623a1`: passed; visual sign-off `WIT-004` (`singularity/work-items/v1-story/evidence/visual-sign-offs/V1-STORY-AC-001-screen-43e5039f32b2370a.png`), confirmed by a person; inspection sign-off `WIT-005` (`src/components/FunctionGrapher.jsx`), confirmed by a person; source `src/components/FunctionGrapher.jsx` | matched |
| `V1-STORY:AC-002` | 'FunctionGrapher › draws a radius-6 circle at the origin' in src/components/FunctionGrapher.test.jsx, run `TA-59df747cc65cfff623a1`: passed; visual sign-off `WIT-006` (`singularity/work-items/v1-story/evidence/circle-radius-6.png`), confirmed by a person; source `singularity/work-items/v1-story/evidence/circle-radius-6.png` | matched |

Statements of the Story's sources that its scope decisions keep out of its clauses:

- `DOC-001`, informative: Screenshot 2026 11 22 at 12.12.40 PM is attached (kept on one machine)

## Constitution conformance

No constitution article requires evidence in this Story.

## Exceptions

None recorded.

## Deviations

None accepted at convergence.

## Self-approval disclosures

Recorded from the retained approvals. Keep every line.

- `planning`: self-approved by ashokraj2011; not an independent review.
- `implementation`: self-approved by ashokraj2011; not an independent review.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: convergence

<!-- source=singularity/work-items/v1-story/artifacts/convergence/convergence.md sha256=918248885ca68bb727ecd00528a88f7b5ecf60e91bc512fc7530e23bcc76adcd status=captured projection=full representation-sha256=sha256:503dd95f0862dc5c9908fbb3e7e5a43b2fe88cb8eba900b43a39ca34840b7646 expansion=sfref:v1:story:v1-story:fa418dafffd4cc085fb0717c3ec9c22ad1f7fab05b6b4ed1371bb77fd8906cb1 -->

# Convergence — v1-story

> Deterministically rendered from the kernel-owned convergence projection. No model authored this artifact.

## Iteration

- Iteration: **3**
- Projection SHA-256: `e9e79977a80dffa5f73ad996a2f5f5d04036c4caf28fb7c2449bd3d2f2f1fcee`
- Reconciliation SHA-256: `1f3ee4753be57e29abebecd68ac6fcc1eb5fc3f8fa01a5ab764136a6d46b6829`
- Source target: `eae136a4c9acb7960ef7f8c909e308d4a822b42d`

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

> Exact source expansion: `sfref:v1:story:v1-story:fa418dafffd4cc085fb0717c3ec9c22ad1f7fab05b6b4ed1371bb77fd8906cb1`. Use `singularity-flow show sfref:v1:story:v1-story:fa418dafffd4cc085fb0717c3ec9c22ad1f7fab05b6b4ed1371bb77fd8906cb1 --section "<heading>"` only when exact wording is needed.

## Approved phase input: verification

<!-- source=singularity/work-items/v1-story/artifacts/verification/test-evidence.md sha256=497e8098c23590bc52e52e17a2203b604c1786493a5e203588e70842638cefce status=captured projection=approved-summary representation-sha256=sha256:4a2d501e771272b5a727b16f0447f3fa106b64a5c440b9bf2066e270d2671823 brief-sha256=4a2d501e771272b5a727b16f0447f3fa106b64a5c440b9bf2066e270d2671823 expansion=sfref:v1:story:v1-story:37f1e93dc667c57a053fee9b8afb347c813dfead640006f2c34bdae4c621e710 -->

# Approved agent brief — Verification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `v1-story`
- Producer: `verification` generation 1
- Consumer: `release`
- Source: `singularity/work-items/v1-story/artifacts/verification/test-evidence.md`
- Source SHA-256: `c2bc72a9ed72ef55fb04d0486eb72d6db243875f2485e5922bbf955a4e0738f3`

## Summary from “Agent brief”

8 of 8 requirements verified; 2 of 2 test runs passed. Recommendation: release: every requirement is verified by a passing run.

## Acceptance and specification results

| Clause | Test evidence | Source | Result |
|---|---|---|---|
| `V1-STORY:REQ-001` | through `V1-STORY:AC-001` | `src/components/FunctionGrapher.jsx` | verified |
| `V1-STORY:REQ-002` | through `V1-STORY:AC-002` | `src/components/FunctionGrapher.jsx` | verified |
| `V1-STORY:REQ-003` | through `V1-STORY:AC-001` | `src/components/FunctionGrapher.jsx` | verified |
| `V1-STORY:REQ-004` | through `V1-STORY:AC-001` | `src/components/FunctionGrapher.jsx` | verified |
| `V1-STORY:CON-002` | through `V1-STORY:AC-001` | `src/components/FunctionGrapher.jsx` | verified |
| `V1-STORY:CON-001` | through `V1-STORY:AC-001` | no source path | verified |
| `V1-STORY:AC-001` | 'FunctionGrapher › plots valid expressions while retaining grid and axes' in src/components/FunctionGrapher.test.jsx, run `TA-59df747cc65cfff623a1`: passed; visual sign-off `WIT-004` (`singularity/work-items/v1-story/evidence/visual-sign-offs/V1-STORY-AC-001-screen-43e5039f32b2370a.png`), confirmed by a person; inspection sign-off `WIT-005` (`src/components/FunctionGrapher.jsx`), confirmed by a person | `src/components/FunctionGrapher.jsx` | verified |
| `V1-STORY:AC-002` | 'FunctionGrapher › draws a radius-6 circle at the origin' in src/components/FunctionGrapher.test.jsx, run `TA-59df747cc65cfff623a1`: passed; visual sign-off `WIT-006` (`singularity/work-items/v1-story/evidence/circle-radius-6.png`), confirmed by a person | `singularity/work-items/v1-story/evidence/circle-radius-6.png` | verified |

Statements of the Story's sources that its scope decisions keep out of its clauses:

- `DOC-001`, informative: Screenshot 2026 11 22 at 12.12.40 PM is attached (kept on one machine)

A source tag binds a requirement to its code; only a test result or a person's recorded sign-off above verifies it.

## Negative, regression, security, and non-functional checks

- Scanners: no scanner findings are recorded for the changed code.
- Tests: every tagged test asserts what it checks.
- Failed runs: none.
- Residual risk: none the records show.

> Exact source expansion: `sfref:v1:story:v1-story:37f1e93dc667c57a053fee9b8afb347c813dfead640006f2c34bdae4c621e710`. Use `singularity-flow show sfref:v1:story:v1-story:37f1e93dc667c57a053fee9b8afb347c813dfead640006f2c34bdae4c621e710 --section "<heading>"` only when exact wording is needed.

## Approved phase input: implementation

<!-- source=singularity/work-items/v1-story/artifacts/implementation/implementation-summary.md sha256=3c5e9045f7babd19dfdb851a283b3af818e4129ca5be49b9ae809a7588fd445c status=captured projection=full representation-sha256=sha256:562995ce6d26a1098474d9819897195fe0f5e5a49de7f8eb6935ff7e12def60f expansion=sfref:v1:story:v1-story:3446defffc000054d3cbc0f25e6bc8eb13f54403143f0072132646ca4e977c48 -->

# v1-story — Implementation Summary

## Agent brief

Extended the existing React graph mode with arbitrary-expression plotting, circle auto-fit that persists across expression changes, grid/axis retention, pan/reset/zoom controls, and plot settings. A visible equation example explains how to plot the requested origin-centered circle; invalid expressions preserve the last valid canvas state.

## Constitution articles

None: this Story pinned no constitution.

## Changed components and decisions

- `src/components/FunctionGrapher.jsx` — uses one persistent graph scale when changing expressions, fits the supported circle by updating the shared scale state, and displays the circle equation inline; fulfills `@clause:V1-STORY:REQ-001`, `@clause:V1-STORY:REQ-002`, `@clause:V1-STORY:REQ-003`, `@clause:V1-STORY:REQ-004`, `@clause:V1-STORY:CON-002`, and `@clause:V1-STORY:AC-001`.
- `src/App.test.jsx` — added graph-mode coverage tags for `@ac:V1-STORY:CON-001` and `@ac:V1-STORY:REQ-004`.
- `src/components/FunctionGrapher.test.jsx` — adds coverage for the visible circle instructions and verifies that selecting the `sin(x)` preset after a fitted circle preserves the same coordinate scale; retains sampled circle geometry and invalid-input canvas preservation coverage tagged `@ac:V1-STORY:AC-001` and `@ac:V1-STORY:AC-002`.
- `package.json` — added the Playwright test dependency planned for browser acceptance coverage.
- `package-lock.json` — locked the Playwright test dependency.

### Changes outside the plan

- `src/test/setup.js` — repaired shared Vitest setup for Node 26 `localStorage` and the canvas `ellipse` API used by graph tests.
- `playwright.config.js` — added the browser runner configuration needed to execute the planned AC-002 visual test.
- `tests/graph.spec.js` — added the Playwright acceptance test and screenshot capture not separately listed as an exact test path in the approved plan.
- `vite.config.js` — limited Vitest discovery to `src` unit tests so Playwright specs are not executed by the wrong runner.

## Stakeholder change requests

- `CR-001` — “After your change, clicking 'sin(x)' zooms the graph (it didn't before) and how to draw a circle is not clear.” Addressed by retaining the circle's fitted scale in graph state for subsequent expressions and showing the exact radius-6 circle equation beside the input.

## Tests and operational notes

Vitest and Testing Library pass with coverage for expression and circle geometry, preserving the fitted scale when selecting `sin(x)`, circle-entry guidance, invalid-input canvas preservation, zoom/reset/settings, and existing graph-mode entry. Playwright passes its browser acceptance test and detects visible circle pixels in `singularity/work-items/v1-story/evidence/circle-radius-6.png` for AC-002. The first Vitest run exposed a test locator issue for text split across inline code; the assertion now targets the equation text directly.

> Exact source expansion: `sfref:v1:story:v1-story:3446defffc000054d3cbc0f25e6bc8eb13f54403143f0072132646ca4e977c48`. Use `singularity-flow show sfref:v1:story:v1-story:3446defffc000054d3cbc0f25e6bc8eb13f54403143f0072132646ca4e977c48 --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->

## Verdict summary

<!-- singularity-flow:verdict-summary:start -->
Engine-written from the clause table; keep it. The table is the only place a verdict is stated.

- No clause in the table is partial, missing, deviated or unplanned.
<!-- singularity-flow:verdict-summary:end -->
