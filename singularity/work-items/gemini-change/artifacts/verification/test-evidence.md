<!-- singularity-flow:metadata
{
  "schemaVersion": 1,
  "workId": "gemini-change",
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
      "sha256": "31c02d8c447840bc09352094c3ae6560b850a77f24ffd9da2005aef777601396",
      "bytes": 2952
    },
    "generation": 1,
    "publishedAt": "2026-12-01T04:36:30.275Z"
  },
  "sourceCommit": "56d985fa2d456b8c92b67ee840a264cc5c905cf4",
  "generationCommit": "6769a879786d009eed3060a1e4c389e7ecaca2eb",
  "publicationCommit": "6769a879786d009eed3060a1e4c389e7ecaca2eb",
  "configSha256": "225caea811f22f0ad8f56799a69db66d09e0cf85e8d5ddc1b4804f672e98cf60",
  "sourceSha256": "688e27fc2d8118d704a8bda37dd04ee8d216d5d48d8d64bf5055d8f1056a88a3",
  "template": {
    "path": "singularity/work-items/gemini-change/config/wfa/blobs/sha256/4f559684330b34b509cd27e959615ef48fdbda1bf0c44e05456bf70cb7754532",
    "sha256": "4f559684330b34b509cd27e959615ef48fdbda1bf0c44e05456bf70cb7754532",
    "source": "workflow-snapshot",
    "sourcePath": "singularity/templates/common/verification.md"
  },
  "inputs": {
    "generation": 1,
    "path": "singularity/work-items/gemini-change/context/inputs-verification-gen1.json",
    "sha256": "bc7b478c5afef7f1475125da2a2bf7e92bf388818df259e1acbb9b36b535f88b",
    "renderedSha256": "fc25dfeae5ab5cbf1af25d41852e10a085d3cbd53f8d3aa39ec91d1699ada7d8",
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
      "path": "singularity/work-items/gemini-change/telemetry/verification-gen1.json",
      "sha256": "e900efd449f12cac61bfa38b46b1670320858b70a50d594a0a9e343c81b7aeba",
      "status": "pending",
      "models": [],
      "providerCost": null,
      "prompt": {
        "source": "sflow-composition",
        "bytes": 44074,
        "estimatedTokens": 11019,
        "estimation": "UTF-8 bytes divided by four, rounded up",
        "maximumBytes": 72000,
        "maximumEstimatedTokens": 18000,
        "budgetMode": "observe",
        "originalBytes": 44074,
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
      "startedAt": "2026-12-01T04:36:30.275Z",
      "completedAt": "2026-12-01T04:36:30.275Z",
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

<!-- singularity-flow:record-document sha256:1068ee71b5283a52fe2bb74ff96ca3ba457a7a2563e26c93ae8756e00c0dd8a7 -->
# gemini-change — Verification Evidence

> Written by SFlow from its records. Leave it as it is: SFlow writes it again from those records when this step is published.

## Agent brief

7 of 7 requirements verified; 2 of 2 test runs passed. Recommendation: release: every requirement is verified by a passing run.

## Commands and environment

| Command | Step | Run | Result | Tests | Environment |
|---|---|---|---|---|---|
| `.-node-tests` | implementation, reused by verification on unchanged code | `TA-f2690d16cfa63ecc948b` | passed | 36 passed, 0 failed, 0 skipped | node 26.12.0, darwin, arm64 |
| `playwright-tests` | implementation, reused by verification on unchanged code | `TA-30f088e9f8d14212984b` | passed | 1 passed, 0 failed, 0 skipped | node 26.12.0, darwin, arm64 |

Verification ran the repository's tests itself, or reused a run on unchanged code, when it was published.

## Acceptance and specification results

| Clause | Test evidence | Source | Result |
|---|---|---|---|
| `GEMINI-CHANGE:REQ-001` | through `GEMINI-CHANGE:AC-001` | `src/components/FunctionGrapher.jsx`, `src/utils/graphPlotter.js` | verified |
| `GEMINI-CHANGE:REQ-002` | through `GEMINI-CHANGE:AC-001` | `src/components/FunctionGrapher.jsx`, `src/utils/graphPlotter.js` | verified |
| `GEMINI-CHANGE:REQ-003` | no criterion to test; checked as implemented in its source | `src/components/FunctionGrapher.jsx`, `src/utils/graphPlotter.js` | verified |
| `GEMINI-CHANGE:REQ-004` | through `GEMINI-CHANGE:AC-003` | `src/App.jsx`, `src/components/FunctionGrapher.jsx` | verified |
| `GEMINI-CHANGE:AC-001` | 'public visitor plots x^2 + y^2 = 36 as an origin-centered radius-6 circle' in e2e/grapher-circle.spec.js, run `TA-30f088e9f8d14212984b`: passed; visual sign-off `WIT-001` (`singularity/work-items/gemini-change/evidence/circle-radius-6.png`), confirmed by a person | `singularity/work-items/gemini-change/evidence/circle-radius-6.png` | verified |
| `GEMINI-CHANGE:AC-002` | 'public visitor plots x^2 + y^2 = 36 as an origin-centered radius-6 circle' in e2e/grapher-circle.spec.js, run `TA-30f088e9f8d14212984b`: passed | no source path | verified |
| `GEMINI-CHANGE:AC-003` | inspection sign-off `WIT-002` (`src/App.jsx`), confirmed by a person | `src/App.jsx`, `src/components/FunctionGrapher.jsx` | verified |

Statements of the Story's sources that its scope decisions keep out of its clauses:

- `SRI-15d4e5bd263a`, informative: - Palyright tests on cirlce of 6 unit radius in origin
- `DOC-001`, informative: plot is attached (a link)

A source tag binds a requirement to its code; only a test result or a person's recorded sign-off above verifies it.

## Negative, regression, security, and non-functional checks

- Scanners: no scanner findings are recorded for the changed code.
- Tests: every tagged test asserts what it checks.
- Failed runs: none.
- Residual risk: none the records show.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=singularity/work-items/gemini-change/artifacts/specification/spec.md sha256=b4588f7c0cbd73ecac5f97ed2fcc82fb3c137807bbe8657ec8927ad0aaf84802 status=captured projection=approved-summary representation-sha256=sha256:e644c908f37ae49d0896416fd4b28efed76e8f83e4937c445387e09a072cf1ba brief-sha256=e644c908f37ae49d0896416fd4b28efed76e8f83e4937c445387e09a072cf1ba expansion=sfref:v1:story:gemini-change:8734ebdfdd5a616ea066f5460ab6a8e772faaca9e8750ee0092d7e2d3973185a -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `gemini-change`
- Producer: `specification` generation 1
- Consumer: `verification`
- Source: `singularity/work-items/gemini-change/artifacts/specification/spec.md`
- Source SHA-256: `10dcf3ef40ae40271b8ef80f27799194a38a2d6ff08c380c8f888b465b3f1d12`

## Summary from “Agent brief”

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

## Non-functional requirements

No additional non-functional requirements are established by the pinned request or recorded clarification.

## Assumptions

- The external Desmos reference demonstrates the style of graph plotter requested, but the implementation details and live page behavior are not assumed because no supporting export was attached.
- “Palyright” in the pinned acceptance text is interpreted as Playwright and requires automated browser verification for the radius-6 circle.

## Out of scope

- Authentication or account roles
- Polar and parametric graphing
- Export or download of plotted graphs
- Administrative controls
- Limits or features beyond the recorded 10-expression and 500-character boundaries

> Exact source expansion: `sfref:v1:story:gemini-change:8734ebdfdd5a616ea066f5460ab6a8e772faaca9e8750ee0092d7e2d3973185a`. Use `singularity-flow show sfref:v1:story:gemini-change:8734ebdfdd5a616ea066f5460ab6a8e772faaca9e8750ee0092d7e2d3973185a --section "<heading>"` only when exact wording is needed.

## Approved phase input: planning

<!-- source=singularity/work-items/gemini-change/artifacts/planning/plan.md sha256=df4a6dce0e96655765d085d649cb779369a033c7ab226a4181c3fddb13d2e441 status=captured projection=approved-summary representation-sha256=sha256:b6e44417e858dd40b4614da6aecb71c0e10b8465d65770469d2d282f4a461702 brief-sha256=b6e44417e858dd40b4614da6aecb71c0e10b8465d65770469d2d282f4a461702 expansion=sfref:v1:story:gemini-change:b720f892d7c13a7c77e065ab36de893b1023bd43c418fb45059452bab413fc5a -->

# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `gemini-change`
- Producer: `planning` generation 1
- Consumer: `verification`
- Source: `singularity/work-items/gemini-change/artifacts/planning/plan.md`
- Source SHA-256: `b3345812244e426ae78cd0f662443998563e4968873517a001de9b6ba9ceda07`

## Summary from “Agent brief”

Extend the existing `FunctionGrapher` component in `src/components/FunctionGrapher.jsx` with a dedicated 2D Cartesian expression parser and implicit/explicit plotter helper in `src/utils/graphPlotter.js`. The plotter will start empty for public visitors (no sign-in required), accept up to 10 expressions of at most 500 characters each (leaving the existing graph unchanged when an 11th, over-length, or invalid expression is submitted), and render both explicit (`y = f(x)` / `f(x)`) and implicit (`LHS = RHS`, including `x^2 + y^2 = 36`) Cartesian equations on the HTML5 canvas. Proof combines Vitest unit/component tests in `src/components/FunctionGrapher.test.jsx`, a Playwright end-to-end test in `e2e/grapher-circle.spec.js` verifying the origin-centered radius-6 circle (`x^2 + y^2 = 36`), a retained visual screenshot at `singularity/work-items/gemini-change/evidence/circle-radius-6.png`, and source inspection of `src/App.jsx` confirming public access. Principal risks are implicit-equation contour accuracy on canvas and adding Playwright to a Vite/Vitest project without interfering with `npm test`.

## Test strategy

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `GEMINI-CHANGE:AC-001` | `singularity/work-items/gemini-change/evidence/circle-radius-6.png` | `e2e/grapher-circle.spec.js` | evidence | Retained screenshot shows the rendered 2D Cartesian graph for `x^2 + y^2 = 36` centered at `(0, 0)` with radius 6 units |
| `GEMINI-CHANGE:AC-002` | - | `e2e/grapher-circle.spec.js` | test-only | Playwright test loads the plotter, enters `x^2 + y^2 = 36`, and asserts plotted circle geometry centered at `(0, 0)` with radius 6 units |
| `GEMINI-CHANGE:AC-003` | `src/App.jsx` `src/components/FunctionGrapher.jsx` | verification: GEMINI-CHANGE:AC-003 | existing | Inspection of `src/App.jsx` and `src/components/FunctionGrapher.jsx` confirms public visitors reach the plotter with no sign-in step |
| `GEMINI-CHANGE:REQ-001` | `src/components/FunctionGrapher.jsx` `src/utils/graphPlotter.js` | `src/components/FunctionGrapher.test.jsx` `e2e/grapher-circle.spec.js` | modified | Public visitor enters a valid 2D Cartesian expression and sees it plotted on the graph |
| `GEMINI-CHANGE:REQ-002` | `src/components/FunctionGrapher.jsx` `src/utils/graphPlotter.js` | `src/components/FunctionGrapher.test.jsx` `e2e/grapher-circle.spec.js` | modified | Entering `x^2 + y^2 = 36` renders a circle centered at `(0, 0)` with radius 6 units |
| `GEMINI-CHANGE:REQ-003` | `src/components/FunctionGrapher.jsx` `src/utils/graphPlotter.js` | `src/components/FunctionGrapher.test.jsx` | modified | Plotter accepts up to 10 expressions of up to 500 characters and leaves existing expressions and graph unchanged when an 11th or >500-character expression is entered |
| `GEMINI-CHANGE:REQ-004` | `src/App.jsx` `src/components/FunctionGrapher.jsx` | verification: GEMINI-CHANGE:AC-003 | existing | Public visitor opens the plotter directly without authentication |

## Risks and rollback

- **Implicit equation rendering accuracy:** Coarse grid sampling could miss or distort `x^2 + y^2 = 36`. Mitigated by marching-squares linear interpolation on a fine pixel grid and automated pixel-coordinate assertions in `e2e/grapher-circle.spec.js`.
- **Test runner interference:** Vitest picking up Playwright `.spec.js` files would fail `npm test`. Mitigated by excluding `e2e/**` in `vite.config.js` and keeping Playwright tests in `e2e/`.
- **Rollback:** Revert changes to `src/components/FunctionGrapher.jsx`, remove `src/utils/graphPlotter.js`, `src/components/FunctionGrapher.test.jsx`, `e2e/grapher-circle.spec.js`, and Playwright configuration/evidence files to restore the prior single-equation grapher.

> Exact source expansion: `sfref:v1:story:gemini-change:b720f892d7c13a7c77e065ab36de893b1023bd43c418fb45059452bab413fc5a`. Use `singularity-flow show sfref:v1:story:gemini-change:b720f892d7c13a7c77e065ab36de893b1023bd43c418fb45059452bab413fc5a --section "<heading>"` only when exact wording is needed.

## Approved phase input: implementation

<!-- source=singularity/work-items/gemini-change/artifacts/implementation/implementation-summary.md sha256=d7967f4d34c81c2eee23adfec23e3c22e02ae8dcc23d6a4b07191f05f80a26b4 status=captured projection=approved-summary representation-sha256=sha256:1d1a20dc4e454c01be5ca33be15c1584ff7945a770addbe89703fb9eea25580c brief-sha256=1d1a20dc4e454c01be5ca33be15c1584ff7945a770addbe89703fb9eea25580c expansion=sfref:v1:story:gemini-change:e633c43b44ee8eb0ba09ed607a81744594e93a5e4879692f0df8a4e6eb0ac0f0 -->

# Approved agent brief — Implementation

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `gemini-change`
- Producer: `implementation` generation 1
- Consumer: `verification`
- Source: `singularity/work-items/gemini-change/artifacts/implementation/implementation-summary.md`
- Source SHA-256: `ec7ad1c1d5f184aab601dbb66d574e140d77c390bca193edaf7c3d248906faa1`

## Summary from “Agent brief”

Implemented a multi-expression 2D Cartesian graph plotter in `src/components/FunctionGrapher.jsx` backed by `src/utils/graphPlotter.js`, supporting both explicit (`f(x)` / `y = f(x)`) and implicit (`LHS = RHS`, including `x^2 + y^2 = 36`) equations on an HTML5 canvas without requiring sign-in. The plotter starts empty, enforces at most 10 expressions and at most 500 characters per expression (leaving existing expressions and the graph unchanged when violated), and renders an unclipped origin-centered radius-6 circle at default scale (`25` px/unit on a `420px` canvas). Automated Vitest component tests, a Playwright pixel-geometry E2E test, and a retained visual screenshot verify the implementation.

## Changed components and decisions

- `src/utils/graphPlotter.js` (`@clause:GEMINI-CHANGE:REQ-001`, `@clause:GEMINI-CHANGE:REQ-002`, `@clause:GEMINI-CHANGE:REQ-003`): Added `validateAndCompileExpression` (enforcing non-empty input, `MAX_EXPRESSION_LENGTH = 500`, `MAX_EXPRESSIONS = 10`, syntax/symbol checks, and explicit vs. implicit `mathjs` compilation) and `extractImplicitSegments` (marching-squares zero-crossing contour extraction for implicit 2D equations such as `x^2 + y^2 = 36`).
- `src/components/FunctionGrapher.jsx` (`@clause:GEMINI-CHANGE:REQ-001`, `@clause:GEMINI-CHANGE:REQ-002`, `@clause:GEMINI-CHANGE:REQ-003`, `@clause:GEMINI-CHANGE:REQ-004`): Replaced the single-equation `sin(x)` initial state with an empty `expressions` list, expression add/remove controls, validation error alerts that preserve existing plotted expressions on failure, and unified explicit + implicit canvas rendering at `scale = 25` px/unit and `420px` canvas height so `x^2 + y^2 = 36` renders unclipped.
- `src/App.jsx` (existing, `GEMINI-CHANGE:REQ-004`, `GEMINI-CHANGE:AC-003`): Inspected public entry point; `App` renders `Header` and `FunctionGrapher` directly with no authentication or sign-in step.
- Supporting tooling (`package.json`, `package-lock.json`, `playwright.config.js`, `vite.config.js` — `Not applicable: configuration`): Added `@playwright/test` (`test:e2e` script), configured Playwright against the Vite dev server on `127.0.0.1:4173`, and excluded `e2e/**` from Vitest in `vite.config.js`.

## Tests and operational notes

- `src/components/FunctionGrapher.test.jsx` (`@clause:GEMINI-CHANGE:REQ-001`, `@clause:GEMINI-CHANGE:REQ-002`, `@clause:GEMINI-CHANGE:REQ-003`): Added 5 Vitest + Testing Library tests covering empty initial state, plotting explicit 2D expressions, plotting `x^2 + y^2 = 36` as an origin-centered radius-6 circle, rejecting an 11th expression without altering the 10 existing expressions, and rejecting a 501-character or invalid expression without altering the existing graph.
- `e2e/grapher-circle.spec.js` (`@ac:GEMINI-CHANGE:AC-001`, `@ac:GEMINI-CHANGE:AC-002`): Added a Playwright test that opens the app as a public visitor without sign-in, switches to Grapher mode, enters `x^2 + y^2 = 36`, verifies rendered canvas pixels at cardinal and diagonal radius-6 coordinates around `(0, 0)` (with `(0, 0)` unplotted and full circle unclipped), and captures `test-results/circle-radius-6.png` (copied to `singularity/work-items/gemini-change/evidence/circle-radius-6.png`).
- Operational notes: Vitest requires Node 22 (pinned in `.nvmrc` for this work item) because Node 26 lacks `--localstorage-file` for `localStorage` in jsdom.

> Exact source expansion: `sfref:v1:story:gemini-change:e633c43b44ee8eb0ba09ed607a81744594e93a5e4879692f0df8a4e6eb0ac0f0`. Use `singularity-flow show sfref:v1:story:gemini-change:e633c43b44ee8eb0ba09ed607a81744594e93a5e4879692f0df8a4e6eb0ac0f0 --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->
