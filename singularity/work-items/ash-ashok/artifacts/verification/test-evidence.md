<!-- singularity-flow:metadata
{
  "schemaVersion": 1,
  "workId": "ash-ashok",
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
      "sha256": "acd579a03aa59ccc95a812ed7ec762f6435229f7dfec17eac722b34fe19d0536",
      "bytes": 3887
    },
    "generation": 1,
    "publishedAt": "2026-11-30T09:42:09.058Z"
  },
  "sourceCommit": "eeba2d246b6f8898b3ef74360c8aac758cbdc4ae",
  "generationCommit": "01a344461eb79ab5e5f289487483ecfc20480792",
  "publicationCommit": "01a344461eb79ab5e5f289487483ecfc20480792",
  "configSha256": "77dab191fa78ebdbe6f777cf68da8827f2447b711edc65a73b81e12b1b5fb8d2",
  "sourceSha256": "d7517e90918b014cc399d68ced64f62197dd6989b716f58167b2d471a14f54b3",
  "template": {
    "path": "singularity/work-items/ash-ashok/config/wfa/blobs/sha256/4f559684330b34b509cd27e959615ef48fdbda1bf0c44e05456bf70cb7754532",
    "sha256": "4f559684330b34b509cd27e959615ef48fdbda1bf0c44e05456bf70cb7754532",
    "source": "workflow-snapshot",
    "sourcePath": "singularity/templates/common/verification.md"
  },
  "inputs": {
    "generation": 1,
    "path": "singularity/work-items/ash-ashok/context/inputs-verification-gen1.json",
    "sha256": "18ef3802962fe479afa0ef6efae2b2ba98d6fa869dedcf7d013658cf84c4bcf1",
    "renderedSha256": "c1e8abc7ace32d69c39cadffcad8e3a5297eabf25c7a234885f5482964ec922f",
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
      "path": "singularity/work-items/ash-ashok/telemetry/verification-gen1.json",
      "sha256": "9758ffe21a23e205cf3e11a2b7095ebedc50cb17fa3db558242879e013666338",
      "status": "pending",
      "models": [],
      "providerCost": null,
      "prompt": {
        "source": "sflow-composition",
        "bytes": 50755,
        "estimatedTokens": 12689,
        "estimation": "UTF-8 bytes divided by four, rounded up",
        "maximumBytes": 72000,
        "maximumEstimatedTokens": 18000,
        "budgetMode": "observe",
        "originalBytes": 50755,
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
      "startedAt": "2026-11-30T09:42:09.058Z",
      "completedAt": "2026-11-30T09:42:09.058Z",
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

<!-- singularity-flow:record-document sha256:ddec5bcb0ff66fb3fad5e25fc05cfad54bb8f5a0c3c64d0b61d4c500a2afe394 -->
# ash-ashok — Verification Evidence

> Written by SFlow from its records. Leave it as it is: SFlow writes it again from those records when this step is published.

## Agent brief

12 of 12 requirements verified; 2 of 2 test runs passed. Recommendation: release: every requirement is verified by a passing run.

## Commands and environment

| Command | Step | Run | Result | Tests | Environment |
|---|---|---|---|---|---|
| `.-node-tests` | implementation, reused by verification on unchanged code | `TA-d59e2f7e7a8036b9f688` | passed | 35 passed, 0 failed, 0 skipped | node 26.12.0, darwin, arm64 |
| `playwright-tests` | implementation, reused by verification on unchanged code | `TA-61f83b2a5ea67e43f3c1` | passed | 3 passed, 0 failed, 0 skipped | node 26.12.0, darwin, arm64 |

Verification ran the repository's tests itself, or reused a run on unchanged code, when it was published.

## Acceptance and specification results

| Clause | Test evidence | Source | Result |
|---|---|---|---|
| `ASH-ASHOK:REQ-001` | through `ASH-ASHOK:AC-002` | `src/components/FunctionGrapher.jsx` | verified |
| `ASH-ASHOK:REQ-002` | through `ASH-ASHOK:AC-005` | `src/components/FunctionGrapher.jsx` | verified |
| `ASH-ASHOK:REQ-003` | through `ASH-ASHOK:AC-001` | `src/components/FunctionGrapher.jsx` | verified |
| `ASH-ASHOK:REQ-004` | no criterion to test; checked as implemented in its source | `src/components/FunctionGrapher.jsx` | verified |
| `ASH-ASHOK:REQ-006` | through `ASH-ASHOK:AC-004` | `src/App.css`, `src/components/FunctionGrapher.jsx`, `src/index.css` | verified |
| `ASH-ASHOK:REQ-007` | through `ASH-ASHOK:AC-005` | `src/components/FunctionGrapher.jsx` | verified |
| `ASH-ASHOK:AC-001` | 'plots a radius-6 circle and retains visual evidence' in tests/graph.spec.js, run `TA-61f83b2a5ea67e43f3c1`: passed; visual sign-off `WIT-006` (`singularity/work-items/ash-ashok/evidence/circle-render.png`), confirmed by a person | `singularity/work-items/ash-ashok/evidence/circle-render.png` | verified |
| `ASH-ASHOK:AC-002` | inspection sign-off `WIT-007` (`tests/graph.spec.js`), confirmed by a person; visual sign-off `WIT-008` (`singularity/work-items/ash-ashok/evidence/graph-layout.png`), confirmed by a person | `singularity/work-items/ash-ashok/evidence/graph-layout.png` | verified |
| `ASH-ASHOK:AC-003` | 'Graph plotter › renders the graph canvas and keeps expression entry usable' in src/App.test.jsx, run `TA-d59e2f7e7a8036b9f688`: passed; visual sign-off `WIT-009` (`singularity/work-items/ash-ashok/evidence/keyboard-usability.png`), confirmed by a person | `singularity/work-items/ash-ashok/evidence/keyboard-usability.png` | verified |
| `ASH-ASHOK:AC-004` | 'Graph plotter › keeps grapher controls available after a viewport resize' in src/App.test.jsx, run `TA-d59e2f7e7a8036b9f688`: passed; visual sign-off `WIT-010` (`singularity/work-items/ash-ashok/evidence/responsive-layout.png`), confirmed by a person | `singularity/work-items/ash-ashok/evidence/responsive-layout.png` | verified |
| `ASH-ASHOK:AC-005` | 'plots linear and quadratic expressions and retains viewport evidence' in tests/graph.spec.js, run `TA-61f83b2a5ea67e43f3c1`: passed | no source path | verified |
| `ASH-ASHOK:REQ-005` | through `ASH-ASHOK:AC-003` | `src/App.jsx`, `src/components/FunctionGrapher.jsx` | verified |

Statements of the Story's sources that its scope decisions keep out of its clauses:

- `DOC-001`, informative: graphsc is attached (kept on one machine)

A source tag binds a requirement to its code; only a test result or a person's recorded sign-off above verifies it.

## Negative, regression, security, and non-functional checks

- Scanners: no scanner findings are recorded for the changed code.
- Tests: every tagged test asserts what it checks.
- Failed runs: none.
- Residual risk: none the records show.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=singularity/work-items/ash-ashok/artifacts/specification/spec.md sha256=72a109fdb16e2995aef0db64e711c685c3875cf2b79c47082e24caa10f6823b3 status=captured projection=approved-summary representation-sha256=sha256:234d9afd506dacd0f7302790d86083c8e93353be3e7a6cb35f523cb94233e056 brief-sha256=234d9afd506dacd0f7302790d86083c8e93353be3e7a6cb35f523cb94233e056 expansion=sfref:v1:story:ash-ashok:ed4dc92bf100da7095a1ee56b12c32e24a226233ed6062c42341847b3f3fcb6b -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `ash-ashok`
- Producer: `specification` generation 2
- Consumer: `verification`
- Source: `singularity/work-items/ash-ashok/artifacts/specification/spec.md`
- Source SHA-256: `cc7cff9fe8d671b6c22b97a144bf0071729646106f97f059204ca1bf04aaa098`

## Summary from “Agent brief”

Build a responsive browser-based standalone graph plotter modeled on the supplied GeoGebra-style calculator. Its primary outcome is to show a coordinate grid, accept algebraic expressions, render arbitrary entered curves, and demonstrate the origin-centered radius-6 circle from `x^2 + y^2 = 36`. The principal actor is a person using the calculator; the major constraint is that the initial grid matches the shown ranges. Exclude authentication, cloud accounts, data storage, 3D plotting, and tools not shown in the pinned interface.

## Actors

The calculator user may enter expressions, view plots, and perform the controls available in the graphing interface. No elevated role or permission is required.

## User scenarios

### S1 — Plot the origin-centered radius-6 circle

**Priority:** P1
**Actor:** Calculator user
**Context:** The browser page is open and the coordinate grid is visible.

- **Given** the plotter is loaded
  **When** the user enters `x^2 + y^2 = 36`
  **Then** the plotter renders a circle with radius 6 centered at the origin

- **Given** the radius-6 circle is rendered
  **When** the Playwright test selects the expression input and submits the expression
  **Then** the test observes the circle and verifies its center and radius

### S2 — Enter and plot an arbitrary algebraic expression

**Priority:** P2
**Actor:** Calculator user
**Context:** The browser page is open and no expression is required to already exist.

- **Given** the expression input is available
  **When** the user enters a valid supported algebraic expression
  **Then** the graph canvas updates to show that expression

- **Given** the expression input is available
  **When** the user enters a second valid expression
  **Then** the graph canvas may show both expressions without removing the first

### S3 — Open the plotter before an expression is entered

**Priority:** P2
**Actor:** Calculator user
**Context:** The standalone page has loaded for the first time.

- **Given** no expression has been entered
  **When** the page first opens
  **Then** the coordinate grid is visible with no plotted curve

### S4 — Resize the browser window while using the plotter

**Priority:** P2
**Actor:** Calculator user
**Context:** The browser is showing a plotted expression.

- **Given** the plotter is displayed in a normal desktop browser
  **When** the browser viewport is resized
  **Then** the graph canvas and expression controls remain usable and visible

## Failure and empty states

- **Empty:** No expression has been entered, so the grid is displayed and no curve is plotted.
- **Failure:** This specification does not invent an error dependency or exact error wording; invalid-expression behavior remains dependent on the implementation contract and must be clarified before implementation.
- **Partial:** When two expressions are entered, the successfully rendered expression remains visible while the other expression's result is unspecified without a clarified invalid-expression contract.

## Permissions

Not applicable: the requested graph plotter has no roles or permission-restricted operations.

## Boundary conditions

- The initial horizontal axis range is -10 through 10 and the initial vertical axis range is -5 through 5.
- Zoom limits, pan limits, expression-length limits, and supported-expression syntax beyond `x^2 + y^2 = 36` are not specified.
- The radius-6 circle uses the origin as its center and is plotted in the initial coordinate system.
- A page with no expression is a valid empty state and displays only the coordinate grid.

## Requirements

- The browser interface shall display a coordinate grid modeled on the supplied graphing-calculator image, including the initial -10 to 10 horizontal and -5 to 5 vertical ranges. *(S1, S3)* [ASH-ASHOK:REQ-001]
- The browser interface shall accept valid algebraic expressions and update the graph canvas to render each entered expression. *(S2)* [ASH-ASHOK:REQ-002]
- The browser interface shall render a circle of radius 6 centered at the origin when entered as `x^2 + y^2 = 36`. *(S1)* [ASH-ASHOK:REQ-003] [scope:SRI-15d4e5bd263a]
- The browser interface shall preserve a previously rendered valid expression when a second valid expression is entered. *(S2)* [ASH-ASHOK:REQ-004]
- The browser interface shall remain usable when the normal desktop browser viewport is resized. *(S4)* [ASH-ASHOK:REQ-006]
- The browser interface shall accept standard algebraic expression syntax for arbitrary entered curves, including linear and quadratic expressions, rather than limiting plotting to the radius-6 circle. *(S2)* [ASH-ASHOK:REQ-007]

- A Playwright test shall enter `x^2 + y^2 = 36` and establish that the rendered circle is centered at the origin and has radius 6. *(S1)* [ASH-ASHOK:AC-001] [scope:SRI-15d4e5bd263a]
- Visual inspection shall confirm that the standalone page has a graph canvas, coordinate grid, expression input, and controls presented with the supplied calculator layout. *(S1, S3)* [ASH-ASHOK:AC-002]
- Keyboard inspection and browser testing shall confirm that a user can enter an expression and operate the plotter with the keyboard in a normal modern desktop browser. *(S1, S2)* [ASH-ASHOK:AC-003]
- Visual inspection and browser testing shall confirm that the graph canvas and expression controls remain visible and usable after the normal desktop browser viewport is resized. *(S4)* [ASH-ASHOK:AC-004]
- An automated browser test shall enter `y = x` and `y = x^2` and establish that each standard algebraic expression renders as a distinct curve. *(S2)* [ASH-ASHOK:AC-005]

## Non-functional requirements

- The browser interface shall remain keyboard usable for expression entry and interaction in a normal modern desktop browser. *(S1, S2)* [ASH-ASHOK:REQ-005]
- The Story records no latency, throughput, availability, privacy, retention, or additional accessibility numeric targets at this specification phase.

## Assumptions

- A modern desktop browser is the initial target platform.
- The supplied image is visual evidence of the desired layout and is not a claim that every control in the image must be implemented.
- `x^2 + y^2 = 36` is the canonical expression for the radius-6 circle.

## Out of scope

- Authentication or sign-in.
- Saved graphs, cloud sharing, and account-dependent features.
- 3D plotting.
- Implementing controls that are visible in the reference image but not committed by the pinned request or recorded answers.
- Numeric zoom limits, pan limits, expression-language limits, and latency targets beyond those stated above.

> Exact source expansion: `sfref:v1:story:ash-ashok:ed4dc92bf100da7095a1ee56b12c32e24a226233ed6062c42341847b3f3fcb6b`. Use `singularity-flow show sfref:v1:story:ash-ashok:ed4dc92bf100da7095a1ee56b12c32e24a226233ed6062c42341847b3f3fcb6b --section "<heading>"` only when exact wording is needed.

## Approved phase input: planning

<!-- source=singularity/work-items/ash-ashok/artifacts/planning/plan.md sha256=5a1cb3a03b3c1444f202df3a25243ae2ae9bc3cb125e58ed370741a7ee379be8 status=captured projection=approved-summary representation-sha256=sha256:7baef21040d105c384777dfbee22c7fe6116b8a1ff56e3df1b112e76c31cbde4 brief-sha256=7baef21040d105c384777dfbee22c7fe6116b8a1ff56e3df1b112e76c31cbde4 expansion=sfref:v1:story:ash-ashok:fd7488252f2e055af85b1f6df53e51c717829c83e2a8896123e1560964ebe4e8 -->

# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `ash-ashok`
- Producer: `planning` generation 1
- Consumer: `verification`
- Source: `singularity/work-items/ash-ashok/artifacts/planning/plan.md`
- Source SHA-256: `20fb4fdbe569fc8aab242c737e4cec1ecfe893021e9f8726cc4901c69f7e27eb`

## Summary from “Agent brief”

Implement the graph plotter by extending the existing React grapher mode in `src/components/FunctionGrapher.jsx`, with app-mode integration retained in `src/App.jsx` and shared styling in `src/index.css` or `src/App.css`. Keep expression parsing and plotting behavior isolated in the grapher component and its existing test surface. Prove the behavior with Vitest module tests, Playwright browser tests, and retained visual evidence for the Graph plotter screen. Principal risks are canvas sizing, implicit-circle rendering, expression parsing, and responsive layout regressions.

## Test strategy

Each authoritative clause is proved through the repository implementation and the exact test or witness named below.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `ASH-ASHOK:AC-001` | `singularity/work-items/ash-ashok/evidence/circle-render.png` | `tests/graph.spec.js` | evidence | A Playwright run enters `x^2 + y^2 = 36` and the retained screen proves a radius-6 circle at the origin. |
| `ASH-ASHOK:AC-002` | `singularity/work-items/ash-ashok/evidence/graph-layout.png` | `src/components/FunctionGrapher.jsx` | evidence | The graph mode shows the canvas, coordinate grid, expression input, and calculator-style controls. |
| `ASH-ASHOK:AC-003` | `singularity/work-items/ash-ashok/evidence/keyboard-usability.png` | `src/App.test.jsx` | evidence | Keyboard focus and expression entry remain usable in the graph mode. |
| `ASH-ASHOK:AC-004` | `singularity/work-items/ash-ashok/evidence/responsive-layout.png` | `src/App.test.jsx` | evidence | The graph canvas and expression controls remain visible after viewport resizing. |
| `ASH-ASHOK:AC-005` | - | `tests/graph.spec.js` | test-only | Playwright enters linear and quadratic expressions and observes two distinct curves. |
| `ASH-ASHOK:REQ-001` | `src/components/FunctionGrapher.jsx` | `src/App.test.jsx`, `tests/graph.spec.js` | modified | The grapher opens with the requested initial coordinate ranges and grid. |
| `ASH-ASHOK:REQ-002` | `src/components/FunctionGrapher.jsx` | `src/App.test.jsx`, `tests/graph.spec.js` | modified | Entering a valid expression updates the plotted canvas. |
| `ASH-ASHOK:REQ-003` | `src/components/FunctionGrapher.jsx` | `tests/graph.spec.js` | modified | Entering `x^2 + y^2 = 36` produces an origin-centered radius-6 circle. |
| `ASH-ASHOK:REQ-004` | `src/components/FunctionGrapher.jsx` | `src/App.test.jsx`, `tests/graph.spec.js` | modified | A second valid expression does not remove the prior rendered curve. |
| `ASH-ASHOK:REQ-005` | `src/App.jsx`, `src/components/FunctionGrapher.jsx` | `src/App.test.jsx` | modified | Users can enter expressions and operate graph controls by keyboard in a desktop browser. |
| `ASH-ASHOK:REQ-006` | `src/components/FunctionGrapher.jsx`, `src/index.css`, `src/App.css` | `src/App.test.jsx`, `tests/graph.spec.js` | modified | Resizing the normal desktop viewport preserves a usable canvas and controls. |
| `ASH-ASHOK:REQ-007` | `src/components/FunctionGrapher.jsx` | `tests/graph.spec.js` | modified | Linear and quadratic standard algebraic expressions render rather than being restricted to the circle. |

## Risks and rollback

- Canvas dimensions can be unavailable in a test or viewport; detect this through Playwright and Vitest canvas assertions, and retain the existing fallback if no canvas context is present.
- Implicit circle parsing may conflict with the existing function-only evaluator; isolate equation parsing in `src/components/FunctionGrapher.jsx` and verify linear, quadratic, and circle expressions separately.
- Responsive changes can disturb existing calculator modes; run the existing `src/App.test.jsx` suite and roll back only the grapher/style changes if unrelated modes regress.
- Adding browser tooling can alter dependencies or scripts; record package and lock changes in the supporting files and keep the code step from changing unrelated configuration.

> Exact source expansion: `sfref:v1:story:ash-ashok:fd7488252f2e055af85b1f6df53e51c717829c83e2a8896123e1560964ebe4e8`. Use `singularity-flow show sfref:v1:story:ash-ashok:fd7488252f2e055af85b1f6df53e51c717829c83e2a8896123e1560964ebe4e8 --section "<heading>"` only when exact wording is needed.

## Approved phase input: implementation

<!-- source=singularity/work-items/ash-ashok/artifacts/implementation/implementation-summary.md sha256=8312eda2485d75b182eb35c040d0cb92b72644f1252eff5db27b727f240516f4 status=captured projection=approved-summary representation-sha256=sha256:988346a3a28f3488bc1af285d571844ae68bf0750046b713cf77cc38fdf704c5 brief-sha256=988346a3a28f3488bc1af285d571844ae68bf0750046b713cf77cc38fdf704c5 expansion=sfref:v1:story:ash-ashok:6b455bf6d65f9afc198c6f722367c77b808d138b4f8a75ea8d7b0426d491efab -->

# Approved agent brief — Implementation

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `ash-ashok`
- Producer: `implementation` generation 11
- Consumer: `verification`
- Source: `singularity/work-items/ash-ashok/artifacts/implementation/implementation-summary.md`
- Source SHA-256: `da1a444386d633c9a2bf2f6333da443287feb5c99f39b0d25b858e0512b2a8a3`

## Summary from “Agent brief”

Generation 11 retains the existing grapher implementation and strengthens resize verification in response to the version-10 review. The Vitest regression now checks canvas backing dimensions, redraw, and visible controls after resize; the Playwright flow checks the responsive canvas, graph controls, and rendered grid after a real viewport change.

## Changed components and decisions

- `src/components/FunctionGrapher.jsx` — retains the existing resize listener and redraw effect; no production-code change was needed for the review findings. Existing behavior remains bound to `@clause:ASH-ASHOK:REQ-001`, `@clause:ASH-ASHOK:REQ-002`, `@clause:ASH-ASHOK:REQ-003`, `@clause:ASH-ASHOK:REQ-004`, `@clause:ASH-ASHOK:REQ-006`, and `@clause:ASH-ASHOK:REQ-007`.
- `src/App.test.jsx` — strengthens the planned `@ac:ASH-ASHOK:AC-004` resize regression to check the resized canvas backing dimensions, redraw call, and visibility of the graph input and controls.
- `tests/graph.spec.js` — retains the grid-pixel check for `@ac:ASH-ASHOK:AC-002`, circle rendering for `@ac:ASH-ASHOK:AC-001`, and distinct standard curves for `@ac:ASH-ASHOK:AC-005`; the existing browser flow now also checks canvas sizing, grid redraw, and controls after narrowing the viewport, covering planned `@clause:ASH-ASHOK:REQ-006`.
- `package.json` and `package-lock.json` — add and lock Playwright tooling for browser verification.
- `playwright.config.js` — configure the local Playwright server and browser test scope.
- `vite.config.js` — keep Vitest discovery separate from Playwright tests.
- `src/test/setup.js` — complete the jsdom canvas and text API stub needed for grapher component tests.
- Retained evidence: `singularity/work-items/ash-ashok/evidence/circle-render.png`, `singularity/work-items/ash-ashok/evidence/graph-layout.png`, `singularity/work-items/ash-ashok/evidence/keyboard-usability.png`, and `singularity/work-items/ash-ashok/evidence/responsive-layout.png`.

### Changes outside the plan

- `.nvmrc` — pins Node 22 for the repository test runtime and prevents Node 26 from breaking jsdom localStorage behavior.
- `test-results/` — Playwright's runner output from the acceptance run; the retained evidence is copied to the Story evidence directory.

## Tests and operational notes

The targeted `src/App.test.jsx` run passed 21/21 tests under Node 26.12.0 with `--localstorage-file` enabled, and the targeted Playwright resize flow passed 1/1. `.nvmrc` specifies Node 22; the publication gate still runs the configured full suites against the current source.
Operator: use `npm run test:e2e` for browser acceptance and `npm test` for the component/unit suite.

> Exact source expansion: `sfref:v1:story:ash-ashok:6b455bf6d65f9afc198c6f722367c77b808d138b4f8a75ea8d7b0426d491efab`. Use `singularity-flow show sfref:v1:story:ash-ashok:6b455bf6d65f9afc198c6f722367c77b808d138b4f8a75ea8d7b0426d491efab --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->
