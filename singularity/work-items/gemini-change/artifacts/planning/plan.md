<!-- singularity-flow:metadata
{
  "schemaVersion": 1,
  "workId": "gemini-change",
  "workType": "spec-driven-standard",
  "phase": "planning",
  "generation": 1,
  "status": "approved",
  "generatedBy": {
    "name": "Ashok Raj",
    "email": "88361104+ashokraj2011@users.noreply.github.com",
    "login": "ashokraj2011",
    "githubLookup": "resolved"
  },
  "generatedAgent": "architect",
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
      "agentId": "architect"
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
      "filename": "plan.md",
      "mediaType": "text/markdown",
      "sha256": "cc7ac20a477ce98b2886163f0de8bda9cb4ad2f8177e2dbc26aa5c88fb0cb0d4",
      "bytes": 9253
    },
    "generation": 1,
    "publishedAt": "2026-12-01T04:15:03.297Z"
  },
  "sourceCommit": "ec2e1b02fe7b27ad53f25bef74cec1264c2e38c5",
  "generationCommit": "65b04017df57f8bf5abb9252c36568914a050951",
  "publicationCommit": "65b04017df57f8bf5abb9252c36568914a050951",
  "configSha256": "225caea811f22f0ad8f56799a69db66d09e0cf85e8d5ddc1b4804f672e98cf60",
  "sourceSha256": "688e27fc2d8118d704a8bda37dd04ee8d216d5d48d8d64bf5055d8f1056a88a3",
  "template": {
    "path": "singularity/work-items/gemini-change/config/wfa/blobs/sha256/8ac870c047c0155d5ca4ca7391a11acb7310b52aae746d66f40e1d77ecdb14ec",
    "sha256": "8ac870c047c0155d5ca4ca7391a11acb7310b52aae746d66f40e1d77ecdb14ec",
    "source": "workflow-snapshot",
    "sourcePath": "singularity/templates/spec-driven/plan.md"
  },
  "inputs": {
    "generation": 1,
    "path": "singularity/work-items/gemini-change/context/inputs-planning-gen1.json",
    "sha256": "5366162b1631316d421970f02cdcf23b6c28612cd0de06ec35df87230993cf40",
    "renderedSha256": "b1708bd1a2fb215e2426800338df93a4247311a0c0b69376ede032631bd5e082",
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
      "path": "singularity/work-items/gemini-change/telemetry/planning-gen1.json",
      "sha256": "78270c12c4506f3ea11e79dc90366167e8f809cf9c6a193f5edbd5c5f076e9c1",
      "status": "pending",
      "models": [],
      "providerCost": null,
      "prompt": {
        "source": "sflow-composition",
        "bytes": 36677,
        "estimatedTokens": 9170,
        "estimation": "UTF-8 bytes divided by four, rounded up",
        "maximumBytes": 72000,
        "maximumEstimatedTokens": 18000,
        "budgetMode": "observe",
        "originalBytes": 36677,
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
      "startedAt": "2026-12-01T04:15:03.297Z",
      "completedAt": "2026-12-01T04:15:03.297Z",
      "agent": "architect",
      "generation": 1
    }
  ],
  "sequenceOverrides": [],
  "approvals": [
    {
      "decision": "approved",
      "phase": "planning",
      "at": "2026-12-01T04:20:42.213Z",
      "actor": {
        "name": "Ashok Raj",
        "email": "88361104+ashokraj2011@users.noreply.github.com",
        "login": "ashokraj2011",
        "githubLookup": "resolved"
      },
      "agent": "architect",
      "authorityGroup": "architecture-reviewers",
      "identityAssurance": "configured-local",
      "channel": "copilot-selection-receipt",
      "confirmedBy": "approval-page",
      "generation": 1,
      "artifactSha256": [
        {
          "path": "singularity/work-items/gemini-change/artifacts/planning/plan.md",
          "sha256": "5500b2d5c6e7576150c6637f5534f08e834d703d8b0582fab03feed2196f436a"
        }
      ],
      "artifactSet": "spec-driven-planning",
      "bundleSha256": "9200a1859568bd658a10bc1241631fcf1e7a5c168d64aa1f5888a78552d8c7c9",
      "reviewPacketSha256": "9b9f347aa0cd64e65ddc88fb7dad6fdcd6032af105d99f0859f9ec2c268f9aa4",
      "evidenceCommit": "1c61d6781e351d5620d79319cf652b5045b2db36",
      "artifactSetSha256": "fab27e06b1de776c5179ed39c134fa9e74b96c2fee79483943d055231877a62a",
      "architectureIntent": null,
      "architectureDecision": null,
      "actionContext": {
        "phase": "planning",
        "label": "Planning",
        "generation": 1,
        "submittedAt": "2026-12-01T04:18:40.974Z",
        "artifacts": [
          {
            "path": "singularity/work-items/gemini-change/artifacts/planning/plan.md",
            "sha256": "5500b2d5c6e7576150c6637f5534f08e834d703d8b0582fab03feed2196f436a"
          }
        ],
        "agentBriefs": [
          {
            "consumerPhase": "convergence",
            "status": "ready",
            "path": "singularity/work-items/gemini-change/context/briefs/planning-gen1-for-convergence.json",
            "renderedPath": "singularity/work-items/gemini-change/context/briefs/planning-gen1-for-convergence.md",
            "renderedSha256": "8d3e3e8f203f84f7cfaa43177fac5ad762c1549cd6532ee6fa64d6943c0982f4",
            "integritySha256": "44d0ae33c4c7bdaea3669c96508ce4635feca78ce21b8c547ac4c24e62f2de4c",
            "documentId": "agent-brief-planning-gen1-convergence",
            "documentPath": "singularity/work-items/gemini-change/context/briefs/planning-gen1-for-convergence.md",
            "documentSha256": "8d3e3e8f203f84f7cfaa43177fac5ad762c1549cd6532ee6fa64d6943c0982f4"
          },
          {
            "consumerPhase": "implementation",
            "status": "ready",
            "path": "singularity/work-items/gemini-change/context/briefs/planning-gen1-for-implementation.json",
            "renderedPath": "singularity/work-items/gemini-change/context/briefs/planning-gen1-for-implementation.md",
            "renderedSha256": "8a048dd44af8e7e74273953d7feb1e62ad73d53f7476cbe69fc83b3a2d3bf6b4",
            "integritySha256": "f5b3f1c95a7f81c0740d650ed005cc4442b671a98acc8b4ea339671a5ed51b38",
            "documentId": "agent-brief-planning-gen1-implementation",
            "documentPath": "singularity/work-items/gemini-change/context/briefs/planning-gen1-for-implementation.md",
            "documentSha256": "8a048dd44af8e7e74273953d7feb1e62ad73d53f7476cbe69fc83b3a2d3bf6b4"
          },
          {
            "consumerPhase": "verification",
            "status": "ready",
            "path": "singularity/work-items/gemini-change/context/briefs/planning-gen1-for-verification.json",
            "renderedPath": "singularity/work-items/gemini-change/context/briefs/planning-gen1-for-verification.md",
            "renderedSha256": "b6e44417e858dd40b4614da6aecb71c0e10b8465d65770469d2d282f4a461702",
            "integritySha256": "419e4a0aaf9bec4c6df28c56997d5bc283abb4cc68b0a40a00c0aace77629166",
            "documentId": "agent-brief-planning-gen1-verification",
            "documentPath": "singularity/work-items/gemini-change/context/briefs/planning-gen1-for-verification.md",
            "documentSha256": "b6e44417e858dd40b4614da6aecb71c0e10b8465d65770469d2d282f4a461702"
          }
        ],
        "reviewPacketSha256": "9b9f347aa0cd64e65ddc88fb7dad6fdcd6032af105d99f0859f9ec2c268f9aa4",
        "submittedSourceCommit": "65b04017df57f8bf5abb9252c36568914a050951",
        "planId": "22274bd10e120ed0c0fb13e7"
      },
      "upstream": {
        "sha256": "sha256:1fa95b64c8699e77c18abece787d2b71811ae3cdd3db13e7ff6f2632e456ffac",
        "refs": [
          {
            "kind": "input",
            "ref": "specification",
            "sha256": "sha256:c22f7f3de29e7d8b8f3e2ba7706ddfa48e72698183dc4f69e4132a90a727baf9",
            "authoredSha256": "sha256:9a6201451b501faf168fc510cff386756686c8524927d09735683e56ff80dd1c"
          },
          {
            "kind": "documents",
            "ref": "planning",
            "sha256": "sha256:d1095b937ca1477de941a1dc65a4c975615089254a17b49020944430ed41ca94"
          },
          {
            "kind": "decisions",
            "ref": "story",
            "sha256": "sha256:44a726cde5ac2a75b8a910df985378f0c869467f72ac030fb5f88f19044d432f"
          }
        ]
      },
      "covers": [
        {
          "phase": "specification",
          "generation": 1,
          "reviewPacketSha256": "bc4ff5fa08f43859112a3ac10aba84666a2f1951833e1b28229b52a647ce4834"
        }
      ],
      "selfApproval": true
    }
  ],
  "selfApproval": true,
  "conformanceTree": null
}
-->

# Implementation plan — gemini-change

## Agent brief

Extend the existing `FunctionGrapher` component in `src/components/FunctionGrapher.jsx` with a dedicated 2D Cartesian expression parser and implicit/explicit plotter helper in `src/utils/graphPlotter.js`. The plotter will start empty for public visitors (no sign-in required), accept up to 10 expressions of at most 500 characters each (leaving the existing graph unchanged when an 11th, over-length, or invalid expression is submitted), and render both explicit (`y = f(x)` / `f(x)`) and implicit (`LHS = RHS`, including `x^2 + y^2 = 36`) Cartesian equations on the HTML5 canvas. Proof combines Vitest unit/component tests in `src/components/FunctionGrapher.test.jsx`, a Playwright end-to-end test in `e2e/grapher-circle.spec.js` verifying the origin-centered radius-6 circle (`x^2 + y^2 = 36`), a retained visual screenshot at `singularity/work-items/gemini-change/evidence/circle-radius-6.png`, and source inspection of `src/App.jsx` confirming public access. Principal risks are implicit-equation contour accuracy on canvas and adding Playwright to a Vite/Vitest project without interfering with `npm test`.

## Approach

1. **Cartesian expression parsing and evaluation (`src/utils/graphPlotter.js`):**
   - Validate expression length (`<= 500` characters) and list capacity (`<= 10` expressions) before mutating plotted state (`GEMINI-CHANGE:REQ-003`).
   - Parse each expression with `mathjs`:
     - If the expression contains `=` (e.g. `x^2 + y^2 = 36` or `y = 2*x + 1`), split into `LHS` and `RHS` and compile `F(x, y) = (LHS) - (RHS)`.
     - Otherwise treat it as an explicit function `f(x)` (`y - f(x) = 0`) (`GEMINI-CHANGE:REQ-001`, `GEMINI-CHANGE:REQ-002`).
   - Reject invalid syntax or unsupported/unbounded expressions during validation so invalid input never alters the existing plotted list or canvas (`GEMINI-CHANGE:REQ-003`).
2. **Canvas rendering (`src/components/FunctionGrapher.jsx`):**
   - Start with an empty expression list and empty graph state (axes/grid only, no plotted curves) rather than a pre-populated `sin(x)` curve, matching the empty-state specification (`GEMINI-CHANGE:REQ-001`).
   - Render explicit functions via adaptive sampling and implicit equations (such as `x^2 + y^2 = 36`) via marching-squares zero-crossing contour segments across the visible `(x, y)` grid, using distinct colors per expression (`GEMINI-CHANGE:REQ-001`, `GEMINI-CHANGE:REQ-002`).
   - Provide clear expression-list management (add input, expression list with remove button, validation error feedback, and 10-expression / 500-character enforcement) while keeping the public `grapher` mode accessible without sign-in (`GEMINI-CHANGE:REQ-003`, `GEMINI-CHANGE:REQ-004`).
3. **Browser & visual verification (`e2e/grapher-circle.spec.js`):**
   - Configure Playwright to launch the Vite dev/preview server, switch to `grapher` mode without any login step, enter `x^2 + y^2 = 36`, verify the rendered canvas pixels form an origin-centered circle of radius 6 units (checking plotted pixels at `(±6, 0)` and `(0, ±6)` and absence at `(0, 0)`), and capture a screenshot under `test-results/` for copying to `singularity/work-items/gemini-change/evidence/circle-radius-6.png` (`GEMINI-CHANGE:AC-001`, `GEMINI-CHANGE:AC-002`).

## Affected surfaces

| Surface | Change | Serves |
|---|---|---|
| `src/utils/graphPlotter.js` | New pure helper for expression validation (<= 500 chars, <= 10 items), explicit/implicit `mathjs` compilation, and marching-squares contour extraction | `GEMINI-CHANGE:REQ-001`, `GEMINI-CHANGE:REQ-002`, `GEMINI-CHANGE:REQ-003` |
| `src/components/FunctionGrapher.jsx` | Multi-expression state (max 10, empty initial state), input validation, and 2D Cartesian + implicit canvas rendering | `GEMINI-CHANGE:REQ-001`, `GEMINI-CHANGE:REQ-002`, `GEMINI-CHANGE:REQ-003`, `GEMINI-CHANGE:REQ-004` |
| `src/App.jsx` | Inspected entry point confirming `grapher` mode is publicly accessible without authentication | `GEMINI-CHANGE:REQ-004`, `GEMINI-CHANGE:AC-003` |
| `src/components/FunctionGrapher.test.jsx` | Vitest + Testing Library tests for expression plotting, `x^2 + y^2 = 36`, 10-expression cap, and 500-char limit | `GEMINI-CHANGE:REQ-001`, `GEMINI-CHANGE:REQ-002`, `GEMINI-CHANGE:REQ-003` |
| `e2e/grapher-circle.spec.js` | Playwright E2E test entering `x^2 + y^2 = 36`, verifying origin-centered radius-6 circle, and saving screenshot to `test-results/` | `GEMINI-CHANGE:AC-001`, `GEMINI-CHANGE:AC-002` |
| `singularity/work-items/gemini-change/evidence/circle-radius-6.png` | Retained visual screenshot of the rendered `x^2 + y^2 = 36` circle | `GEMINI-CHANGE:AC-001` |

## Sequencing

1. Create `src/utils/graphPlotter.js` with expression validation, explicit/implicit compilation, and marching-squares segment generation (unblocks unit testing and `FunctionGrapher.jsx` integration).
2. Update `src/components/FunctionGrapher.jsx` to use `graphPlotter.js` for empty initial state, 10-expression / 500-character enforcement, and 2D Cartesian + implicit circle rendering (unblocks component tests and E2E browser verification).
3. Add `src/components/FunctionGrapher.test.jsx` and run `npm test` to verify unit/component behavior.
4. Configure Playwright (`package.json`, `playwright.config.js`, `vite.config.js` exclusion for `e2e/`), add `e2e/grapher-circle.spec.js`, run the Playwright suite, and copy the resulting screenshot from `test-results/` to `singularity/work-items/gemini-change/evidence/circle-radius-6.png`.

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

## Verification contracts

| Criterion | Slot | Method | Witness | Role | Required assurance |
|---|---|---|---|---|---|
| `GEMINI-CHANGE:AC-001` | circle-plot | visual | `Rendered 2D Cartesian graph showing x^2 + y^2 = 36 centered at (0, 0) with radius 6` | primary | source-bound |
| `GEMINI-CHANGE:AC-001` | circle-e2e | test | `e2e/grapher-circle.spec.js` | primary | exact-local-observed |
| `GEMINI-CHANGE:AC-002` | playwright-circle | test | `e2e/grapher-circle.spec.js` | primary | exact-local-observed |
| `GEMINI-CHANGE:AC-003` | public-entry | inspection | `src/App.jsx` | primary | source-bound |

## Supporting files

- `package.json` — adds `@playwright/test` devDependency and `test:e2e` script for running Playwright tests
- `package-lock.json` — locks `@playwright/test` dependency tree
- `playwright.config.js` — configures Playwright webServer (Vite) and output directory (`test-results/`)
- `vite.config.js` — excludes `e2e/**` from Vitest discovery so `npm test` runs only unit/component tests

## Constitution articles

None: this Story pinned no constitution.

## Risks and rollback

- **Implicit equation rendering accuracy:** Coarse grid sampling could miss or distort `x^2 + y^2 = 36`. Mitigated by marching-squares linear interpolation on a fine pixel grid and automated pixel-coordinate assertions in `e2e/grapher-circle.spec.js`.
- **Test runner interference:** Vitest picking up Playwright `.spec.js` files would fail `npm test`. Mitigated by excluding `e2e/**` in `vite.config.js` and keeping Playwright tests in `e2e/`.
- **Rollback:** Revert changes to `src/components/FunctionGrapher.jsx`, remove `src/utils/graphPlotter.js`, `src/components/FunctionGrapher.test.jsx`, `e2e/grapher-circle.spec.js`, and Playwright configuration/evidence files to restore the prior single-equation grapher.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=singularity/work-items/gemini-change/artifacts/specification/spec.md sha256=b4588f7c0cbd73ecac5f97ed2fcc82fb3c137807bbe8657ec8927ad0aaf84802 status=captured projection=approved-summary representation-sha256=sha256:b2648796d87dfb1cc20b6cf6c73ca7c4eb3f93160b5962e929a814fefe887189 brief-sha256=b2648796d87dfb1cc20b6cf6c73ca7c4eb3f93160b5962e929a814fefe887189 expansion=sfref:v1:story:gemini-change:8734ebdfdd5a616ea066f5460ab6a8e772faaca9e8750ee0092d7e2d3973185a -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `gemini-change`
- Producer: `specification` generation 1
- Consumer: `planning`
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

<!-- singularity-flow:inputs:end -->
