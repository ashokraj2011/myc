<!-- singularity-flow:metadata
{
  "schemaVersion": 1,
  "workId": "v1-story",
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
      "sha256": "2298111597c62dde39b9ee933573f8f66a793fa4cdbe97ddaad30225cd7e2f31",
      "bytes": 3010
    },
    "generation": 1,
    "publishedAt": "2026-11-29T21:40:44.449Z"
  },
  "sourceCommit": "df1aff1db9e29136ee641a5e09dae8c8aca5bf4b",
  "generationCommit": "e3867c8ae08c101380c1c0c1c1d7da8079c40e61",
  "publicationCommit": "e3867c8ae08c101380c1c0c1c1d7da8079c40e61",
  "configSha256": "77dab191fa78ebdbe6f777cf68da8827f2447b711edc65a73b81e12b1b5fb8d2",
  "sourceSha256": "daf294f068eca2e43c09a45d7a686cf000d9640494447410988e299608c86532",
  "template": {
    "path": "singularity/work-items/v1-story/config/wfa/blobs/sha256/4f559684330b34b509cd27e959615ef48fdbda1bf0c44e05456bf70cb7754532",
    "sha256": "4f559684330b34b509cd27e959615ef48fdbda1bf0c44e05456bf70cb7754532",
    "source": "workflow-snapshot",
    "sourcePath": "singularity/templates/common/verification.md"
  },
  "inputs": {
    "generation": 1,
    "path": "singularity/work-items/v1-story/context/inputs-verification-gen1.json",
    "sha256": "6bdfc5c754674c1cc3a701331817914c6558ff9bb221fb496e3b182f15864cc8",
    "renderedSha256": "7dc471d6a290f79346e67140b8820fb0b74e606b336f8dd03b935b6311885577",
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
      "path": "singularity/work-items/v1-story/telemetry/verification-gen1.json",
      "sha256": "a946aa08f4758a4425a95f84fac2bbfa605dd97d729c1a73c167621d8296276c",
      "status": "pending",
      "models": [],
      "providerCost": null,
      "prompt": {
        "source": "sflow-composition",
        "bytes": 44346,
        "estimatedTokens": 11087,
        "estimation": "UTF-8 bytes divided by four, rounded up",
        "maximumBytes": 72000,
        "maximumEstimatedTokens": 18000,
        "budgetMode": "observe",
        "originalBytes": 44346,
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
      "startedAt": "2026-11-29T21:40:44.449Z",
      "completedAt": "2026-11-29T21:40:44.449Z",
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

<!-- singularity-flow:record-document sha256:4f32af344520ffe439c1f7d222afb14f9f82156492d1f37ed7affce2a052bc75 -->
# v1-story — Verification Evidence

> Written by SFlow from its records. Leave it as it is: SFlow writes it again from those records when this step is published.

## Agent brief

8 of 8 requirements verified; 2 of 2 test runs passed. Recommendation: release: every requirement is verified by a passing run.

## Commands and environment

| Command | Step | Run | Result | Tests | Environment |
|---|---|---|---|---|---|
| `.-node-tests` | implementation, reused by verification on unchanged code | `TA-59df747cc65cfff623a1` | passed | 36 passed, 0 failed, 0 skipped | node 26.12.0, darwin, arm64 |
| `playwright-tests` | implementation, reused by verification on unchanged code | `TA-e002257d0665e4e02a8d` | passed | 1 passed, 0 failed, 0 skipped | node 26.12.0, darwin, arm64 |

Verification ran the repository's tests itself, or reused a run on unchanged code, when it was published.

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

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=singularity/work-items/v1-story/artifacts/specification/spec.md sha256=2ac594015b6b962474cd41c4fe859acb4cb18af62703be9aa631e25f840b1024 status=captured projection=approved-summary representation-sha256=sha256:11d8327622a96ed8ddd5edc28ab2a671413de00160ff386dc32611a712913627 brief-sha256=11d8327622a96ed8ddd5edc28ab2a671413de00160ff386dc32611a712913627 expansion=sfref:v1:story:v1-story:6e7a573caaccae295471d415573922d8edce8855a412a8060994d6f5492cd348 -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `v1-story`
- Producer: `specification` generation 2
- Consumer: `verification`
- Source: `singularity/work-items/v1-story/artifacts/specification/spec.md`
- Source SHA-256: `28a47ed082553a5212a397690c319c334ce48d30b1940c5ed90e98396a4c7047`

## Summary from “Agent brief”

Build a graph plotter whose visual baseline is the supplied screenshot: a coordinate grid and axes, an expression-entry panel, and controls for pan and zoom. It accepts arbitrary plotted expressions and explicitly renders the circle of radius 6 centered at the origin. The principal actor is a visitor using the graph plotter. Save, login, signup, and help behavior are not required by this Story.

## Actors

- **Visitor:** May enter expressions, view the graph, pan or zoom the coordinate view, and open plot settings. The Story does not grant or require account-specific authority.

## User scenarios

### S1 — Plot an expression in the graph plotter

**Priority:** P1
**Actor:** Visitor
**Context:** The plotter is open and the coordinate grid and expression-entry area are visible.

- **Given** the expression entry is empty
  **When** the visitor enters a valid expression
  **Then** the expression is represented as a plotted curve on the coordinate grid

- **Given** a valid expression is already plotted
  **When** the visitor changes the expression
  **Then** the displayed plot updates to represent the new expression

### S2 — Verify a circle of radius 6 at the origin

**Priority:** P2
**Actor:** Visitor
**Context:** The coordinate plot shows the grid and axes from the visual baseline.

- **Given** the plotter is ready to accept an expression
  **When** the visitor enters the circle equation for a radius of 6 centered at the origin
  **Then** the visible curve has a centered origin and an observed radius of 6 coordinate units

- **Given** the Playwright acceptance test runs against the implementation
  **When** it inspects the rendered circle and the origin-centered geometry
  **Then** the test passes because the circle is visible and has radius 6 in the configured coordinate system

## Failure and empty states

- **Empty:** With no entered expression, no expression curve is plotted and the coordinate grid remains visible.
- **Failure:** An invalid or unparsable expression does not produce a curve or change an already rendered plot to that invalid expression.
- **Partial:** Multiple valid expressions may be displayed together; changing or removing one expression leaves the remaining expressions visible.

## Permissions

All visitors may plot expressions and use the graph view controls. There are no account-only actions required by this Story.

## Boundary conditions

- The initial view uses a coordinate grid and visibly labeled axes like the screenshot; no fixed numeric zoom range or expression count was supplied.
- An empty expression has no plotted curve.
- A valid circle at the origin is represented as `x^2 + y^2 = 36`, so both axes pass through the origin and the radius remains 6 coordinate units.
- Invalid or unparsable expressions do not create a new curve.

## Requirements

- The plotter shall provide an expression-entry interface and plot a valid entered expression on the coordinate grid. *(S1)* [V1-STORY:REQ-001]
- The plotter shall support the circle equation `x^2 + y^2 = 36` and render the circle with center `(0, 0)` and radius 6 coordinate units. *(S2)* [scope:SRI-15d4e5bd263a] [V1-STORY:REQ-002]
- The graph view shall retain visible grid lines and axes while expressions are entered or changed. *(S1)* [V1-STORY:REQ-003]
- The visitor shall be able to pan and zoom the graph view, and shall have access to plot settings. *(S1)* [V1-STORY:REQ-004]
- The plotter shall treat invalid or unparsable input as a failed plot attempt that leaves the existing valid graph state unchanged. This boundary implements the arbitrary-expression scope confirmed by `specification-v1-Q-001`. *(S1)* [V1-STORY:CON-002]
- The plotter shall not require sign-in or account operations for expression plotting or graph viewing. *(S1)* [V1-STORY:CON-001]

- Entering a valid expression produces the corresponding curve in the coordinate grid without removing the grid or axes. *(S1)* [V1-STORY:AC-001]
- A Playwright test verifies that the radius-6 circle is visible, centered at the origin, and geometrically correct in the rendered coordinate system. *(S2)* [scope:SRI-15d4e5bd263a] [V1-STORY:AC-002]

## Non-functional requirements

- None: the pinned request and clarification define visual behavior and acceptance, but state no measurable latency, throughput, availability, accessibility, privacy, or retention target.

## Assumptions

- The attached screenshot establishes the visual style and core graphing controls, while the Story text establishes the radius-6 circle acceptance obligation.
- No fixed coordinate range, expression parser, or implementation technology is specified; these are implementation decisions resolved in later phases.

## Out of scope

- Save or stored graph accounts.
- Login, signup, and help workflows.
- Account-specific permissions or collaboration.
- A mobile layout was not specified and is outside the pinned requirements.

> Exact source expansion: `sfref:v1:story:v1-story:6e7a573caaccae295471d415573922d8edce8855a412a8060994d6f5492cd348`. Use `singularity-flow show sfref:v1:story:v1-story:6e7a573caaccae295471d415573922d8edce8855a412a8060994d6f5492cd348 --section "<heading>"` only when exact wording is needed.

## Approved phase input: planning

<!-- source=singularity/work-items/v1-story/artifacts/planning/plan.md sha256=0dc9df9a68a98213bc6b160220ec587ef4f958c8479b370cc9dfca2497488d56 status=captured projection=approved-summary representation-sha256=sha256:07b76a014102c03a43430bd9dc20116f7a586ac2f8812d934fcf6673e48720a4 brief-sha256=07b76a014102c03a43430bd9dc20116f7a586ac2f8812d934fcf6673e48720a4 expansion=sfref:v1:story:v1-story:5f300c08e62dd68c141119969f2ab0ae8462c752a07987bf33607eaf0a059303 -->

# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `v1-story`
- Producer: `planning` generation 2
- Consumer: `verification`
- Source: `singularity/work-items/v1-story/artifacts/planning/plan.md`
- Source SHA-256: `48765e57c20217c7a213364aa22303b9e2f37f8d4d6be8e38c1c073e9b2f929b`

## Summary from “Agent brief”

Use the existing React/Vite graph mode and extend `src/components/FunctionGrapher.jsx` so the expression field, canvas grid and axes, pan/reset behavior, zoom controls, settings access, and arbitrary expression rendering share one implementation. Preserve the existing application shell and no-account flow. Add Playwright coverage for the radius-6 circle and Vitest coverage for expression and view behavior, then retain a visual circle screenshot under this Story's evidence directory. Principal risks are implicit-equation rendering, preserving a valid graph after invalid input, and proving the rendered radius in the active canvas coordinate system.

## Test strategy

Use Vitest and Testing Library for component behavior and the existing Vite browser setup for Playwright-style rendering acceptance. Visual proof will be captured to the Playwright runner output first and copied once to the Story evidence path. No criterion will be treated as passing on file presence alone.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `V1-STORY:AC-001` | `src/components/FunctionGrapher.jsx` | `src/components/FunctionGrapher.test.jsx` | modified | A valid expression renders its curve while the grid and axes remain visible. |
| `V1-STORY:AC-002` | `singularity/work-items/v1-story/evidence/circle-radius-6.png` | `src/components/FunctionGrapher.test.jsx` | evidence | The Playwright visual shows a visible circle at `(0, 0)` with radius 6 in the configured coordinate system. |
| `V1-STORY:CON-001` | - | `src/App.test.jsx` | test-only | The graph mode is usable without sign-in or account controls. |
| `V1-STORY:CON-002` | `src/components/FunctionGrapher.jsx` | `src/components/FunctionGrapher.test.jsx` | modified | Invalid input leaves the last valid plot unchanged and exposes the existing error state. |
| `V1-STORY:REQ-001` | `src/components/FunctionGrapher.jsx` | `src/components/FunctionGrapher.test.jsx` | modified | Entered expressions update the plotted curve on the canvas. |
| `V1-STORY:REQ-002` | `src/components/FunctionGrapher.jsx` | `src/components/FunctionGrapher.test.jsx` | modified | `x^2 + y^2 = 36` renders a centered radius-6 circle. |
| `V1-STORY:REQ-003` | `src/components/FunctionGrapher.jsx` | `src/components/FunctionGrapher.test.jsx` | modified | Grid lines and axes remain visible as expressions change. |
| `V1-STORY:REQ-004` | `src/components/FunctionGrapher.jsx` | `src/App.test.jsx` `src/components/FunctionGrapher.test.jsx` | modified | Pan/reset/zoom controls and plot settings remain accessible in the graph view. |

## Risks and rollback

- **Circle or implicit-equation rendering is incorrect:** detect through canvas geometry assertions and the retained visual screenshot; roll back only the graph rendering changes.
- **A valid plot is lost on invalid input:** detect through component state tests that compare before/after rendering; retain the last valid canvas state and existing error text.
- **Grid/axes or zoom controls regress:** detect through graph-mode component tests and visual inspection; keep reset behavior and existing App mode wiring intact.
- **Screenshot or browser evidence is unavailable:** retain the test failure and do not claim visual acceptance; restore the Playwright runner/evidence path rather than weakening or fabricating evidence.

> Exact source expansion: `sfref:v1:story:v1-story:5f300c08e62dd68c141119969f2ab0ae8462c752a07987bf33607eaf0a059303`. Use `singularity-flow show sfref:v1:story:v1-story:5f300c08e62dd68c141119969f2ab0ae8462c752a07987bf33607eaf0a059303 --section "<heading>"` only when exact wording is needed.

## Approved phase input: implementation

<!-- source=singularity/work-items/v1-story/artifacts/implementation/implementation-summary.md sha256=3c5e9045f7babd19dfdb851a283b3af818e4129ca5be49b9ae809a7588fd445c status=captured projection=approved-summary representation-sha256=sha256:c13b907b4eded763887f665b98a285426d23fe9e36b18f07aed9b7040471d389 brief-sha256=c13b907b4eded763887f665b98a285426d23fe9e36b18f07aed9b7040471d389 expansion=sfref:v1:story:v1-story:3446defffc000054d3cbc0f25e6bc8eb13f54403143f0072132646ca4e977c48 -->

# Approved agent brief — Implementation

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `v1-story`
- Producer: `implementation` generation 3
- Consumer: `verification`
- Source: `singularity/work-items/v1-story/artifacts/implementation/implementation-summary.md`
- Source SHA-256: `fe3ad50faab6590621e8739d8d7abb823e56b54412f69ce9dd397b542446e259`

## Summary from “Agent brief”

Extended the existing React graph mode with arbitrary-expression plotting, circle auto-fit that persists across expression changes, grid/axis retention, pan/reset/zoom controls, and plot settings. A visible equation example explains how to plot the requested origin-centered circle; invalid expressions preserve the last valid canvas state.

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

## Tests and operational notes

Vitest and Testing Library pass with coverage for expression and circle geometry, preserving the fitted scale when selecting `sin(x)`, circle-entry guidance, invalid-input canvas preservation, zoom/reset/settings, and existing graph-mode entry. Playwright passes its browser acceptance test and detects visible circle pixels in `singularity/work-items/v1-story/evidence/circle-radius-6.png` for AC-002. The first Vitest run exposed a test locator issue for text split across inline code; the assertion now targets the equation text directly.

> Exact source expansion: `sfref:v1:story:v1-story:3446defffc000054d3cbc0f25e6bc8eb13f54403143f0072132646ca4e977c48`. Use `singularity-flow show sfref:v1:story:v1-story:3446defffc000054d3cbc0f25e6bc8eb13f54403143f0072132646ca4e977c48 --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->
