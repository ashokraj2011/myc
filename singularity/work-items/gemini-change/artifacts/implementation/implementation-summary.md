<!-- singularity-flow:metadata
{
  "schemaVersion": 1,
  "workId": "gemini-change",
  "workType": "spec-driven-standard",
  "phase": "implementation",
  "generation": 1,
  "status": "approved",
  "generatedBy": {
    "name": "Ashok Raj",
    "email": "88361104+ashokraj2011@users.noreply.github.com",
    "login": "ashokraj2011",
    "githubLookup": "resolved"
  },
  "generatedAgent": "developer",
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
      "agentId": "developer"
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
      "filename": "implementation-summary.md",
      "mediaType": "text/markdown",
      "sha256": "c11f4173dc809b064b100ac4e38abf68959c3dc1a18d642abc937f33eff6a21a",
      "bytes": 3445
    },
    "generation": 1,
    "publishedAt": "2026-12-01T04:26:45.318Z"
  },
  "sourceCommit": "610014d16c75dab32f2e6558663457e14f69f54d",
  "generationCommit": "9fcc65233f85e6b3385ccd68176d60d5f774641b",
  "publicationCommit": "9fcc65233f85e6b3385ccd68176d60d5f774641b",
  "configSha256": "225caea811f22f0ad8f56799a69db66d09e0cf85e8d5ddc1b4804f672e98cf60",
  "sourceSha256": "688e27fc2d8118d704a8bda37dd04ee8d216d5d48d8d64bf5055d8f1056a88a3",
  "template": {
    "path": "singularity/work-items/gemini-change/config/wfa/blobs/sha256/12d8c2341664993c704ab15a282884171afc0694f7b2f2ffb772ca27dcd26e5a",
    "sha256": "12d8c2341664993c704ab15a282884171afc0694f7b2f2ffb772ca27dcd26e5a",
    "source": "workflow-snapshot",
    "sourcePath": "singularity/templates/common/implementation.md"
  },
  "inputs": {
    "generation": 1,
    "path": "singularity/work-items/gemini-change/context/inputs-implementation-gen1.json",
    "sha256": "a88f5f2e9575ecdb17f20fa550717b0f60b98a6211414ed4e84d599d857d3278",
    "renderedSha256": "11006ff8dfab426762de15e8457af86f72e3f011f686219d93cdfcf0b0ea72e4",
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
      "path": "singularity/work-items/gemini-change/telemetry/implementation-gen1.json",
      "sha256": "a1575e7f0c9bb309da41882900fa647b1bb6cbe74ecce1e64cbb181d708c30cb",
      "status": "pending",
      "models": [],
      "providerCost": null,
      "prompt": {
        "source": "sflow-composition",
        "bytes": 37251,
        "estimatedTokens": 9313,
        "estimation": "UTF-8 bytes divided by four, rounded up",
        "maximumBytes": 72000,
        "maximumEstimatedTokens": 18000,
        "budgetMode": "observe",
        "originalBytes": 37251,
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
      "startedAt": "2026-12-01T04:26:45.318Z",
      "completedAt": "2026-12-01T04:26:45.318Z",
      "agent": "developer",
      "generation": 1
    }
  ],
  "sequenceOverrides": [],
  "approvals": [
    {
      "decision": "approved",
      "phase": "implementation",
      "at": "2026-12-01T04:32:07.475Z",
      "actor": {
        "name": "Ashok Raj",
        "email": "88361104+ashokraj2011@users.noreply.github.com",
        "login": "ashokraj2011",
        "githubLookup": "resolved"
      },
      "agent": "developer",
      "authorityGroup": "engineering-reviewers",
      "identityAssurance": "configured-local",
      "channel": "copilot-selection-receipt",
      "confirmedBy": "approval-page",
      "generation": 1,
      "artifactSha256": [
        {
          "path": ".nvmrc",
          "sha256": "f14b4987904bcb5814e4459a057ed4d20f58a633152288a761214dcd28780b56"
        },
        {
          "path": "e2e/grapher-circle.spec.js",
          "sha256": "fe7f8b43c2d86c04cb53982d07c57e57e8823136dfa2eed4a526ad0c7c5f8504"
        },
        {
          "path": "package-lock.json",
          "sha256": "89f271a59e1be831ed464e77506638e20755520a8509c825941be4cfc961d4f6"
        },
        {
          "path": "package.json",
          "sha256": "b56bad091f17168f950a71dee2ef55745f3249f56bc69f1e355565d6edda9cfe"
        },
        {
          "path": "playwright.config.js",
          "sha256": "a9b5a3547292e980ba39857bd302a713c596bd21337a0adbea286dc5b3e29ab8"
        },
        {
          "path": "singularity/work-items/gemini-change/artifacts/implementation/implementation-summary.md",
          "sha256": "c8bcfc75be85597697b13bb808e2c6d8bad302535613e6b768f9cb6181bd1930"
        },
        {
          "path": "src/components/FunctionGrapher.jsx",
          "sha256": "ac4b472b321b7fe0e5c347ca63a1024631662b944eac79f97b891b7ee3c158e8"
        },
        {
          "path": "src/components/FunctionGrapher.test.jsx",
          "sha256": "b19cf66306be202c3b00fe082ec05ca9a40ca77ae00f6d40272db41c34474811"
        },
        {
          "path": "src/utils/graphPlotter.js",
          "sha256": "e6d8ff03bf7c7050f6f4eba5b7065ce7ef6494d39d62edf4a62baf9335382be1"
        },
        {
          "path": "vite.config.js",
          "sha256": "c76a028386a812aa9ff18ed961f540e5bfd61d519f31e5deb72c45c6d75b6df2"
        }
      ],
      "reviewPacketSha256": "3e3eda441cf66702b3d4327b24a41c1b4ea45578349fb8c9bdbd2163b165f8d2",
      "evidenceCommit": "a96326875a2f1e1a73fe593631832733264ac4d8",
      "artifactSetSha256": "1c79f59508e01daedb57da9886cb246fa18769e0a9f41570953c7fe80fee1076",
      "architectureIntent": null,
      "architectureDecision": null,
      "reviewEvidenceCommit": "a96326875a2f1e1a73fe593631832733264ac4d8",
      "implementationBindings": {
        "bindingsSha256": "sha256:ed6cb268b65dc42f4eddcba89766490a96b674b2a92b0802b683d3fd68beb19c",
        "decisions": [
          {
            "clauseId": "GEMINI-CHANGE:REQ-001",
            "decision": "accepted"
          },
          {
            "clauseId": "GEMINI-CHANGE:REQ-002",
            "decision": "accepted"
          },
          {
            "clauseId": "GEMINI-CHANGE:REQ-003",
            "decision": "accepted"
          }
        ]
      },
      "witnessMappings": [
        {
          "mappingSha256": "sha256:33154804e606d45e2d4a0a8f33d2753b86b39f9fba0c35d65dd2a007ec171d72",
          "clauseId": "GEMINI-CHANGE:AC-001",
          "clauseBodySha256": "sha256:3aa56003e0e30a5b8b4b096a757dbab45cde10fcf4decba759e67de847ead4fa",
          "logicalTestId": "sha256:3c1bf5b6e0c1b0f2bea3c77aa3024b2661eeed3d70d491b57e83da12560cc7cc",
          "sourcePath": "e2e/grapher-circle.spec.js",
          "sourceDeclarationSha256": "sha256:d155578bb3caac6acf68c403550892e2538ce54eb222b58373e9c2978e2c3e03",
          "slot": "circle-e2e",
          "decision": "satisfied",
          "reason": null,
          "expiresAt": null,
          "adequacy": {
            "setup": "adequate",
            "action": "adequate",
            "assertions": "adequate",
            "boundaries": "adequate",
            "implementation": "adequate"
          },
          "source": "explicit"
        },
        {
          "mappingSha256": "sha256:cd819993c26a98eb27f6a5801c82f6ea2e35debb270a54045baa0ac775ade54f",
          "clauseId": "GEMINI-CHANGE:AC-002",
          "clauseBodySha256": "sha256:ced26979f584fc9c9f78f42a4e565d86e7c4cd488a6376f428f5e194a23561d4",
          "logicalTestId": "sha256:3c1bf5b6e0c1b0f2bea3c77aa3024b2661eeed3d70d491b57e83da12560cc7cc",
          "sourcePath": "e2e/grapher-circle.spec.js",
          "sourceDeclarationSha256": "sha256:d155578bb3caac6acf68c403550892e2538ce54eb222b58373e9c2978e2c3e03",
          "slot": "playwright-circle",
          "decision": "satisfied",
          "reason": null,
          "expiresAt": null,
          "adequacy": {
            "setup": "adequate",
            "action": "adequate",
            "assertions": "adequate",
            "boundaries": "adequate",
            "implementation": "adequate"
          },
          "source": "explicit"
        }
      ],
      "witnessMappingsSha256": "sha256:e54b31dc7bf9c4ad076dffbe44a3a227421d531b535ed8740126336afcb86c59",
      "actionContext": {
        "phase": "implementation",
        "label": "Implementation",
        "generation": 1,
        "submittedAt": "2026-12-01T04:31:00.170Z",
        "artifacts": [
          {
            "path": ".nvmrc",
            "sha256": "f14b4987904bcb5814e4459a057ed4d20f58a633152288a761214dcd28780b56"
          },
          {
            "path": "e2e/grapher-circle.spec.js",
            "sha256": "fe7f8b43c2d86c04cb53982d07c57e57e8823136dfa2eed4a526ad0c7c5f8504"
          },
          {
            "path": "package-lock.json",
            "sha256": "89f271a59e1be831ed464e77506638e20755520a8509c825941be4cfc961d4f6"
          },
          {
            "path": "package.json",
            "sha256": "b56bad091f17168f950a71dee2ef55745f3249f56bc69f1e355565d6edda9cfe"
          },
          {
            "path": "playwright.config.js",
            "sha256": "a9b5a3547292e980ba39857bd302a713c596bd21337a0adbea286dc5b3e29ab8"
          },
          {
            "path": "singularity/work-items/gemini-change/artifacts/implementation/implementation-summary.md",
            "sha256": "c8bcfc75be85597697b13bb808e2c6d8bad302535613e6b768f9cb6181bd1930"
          },
          {
            "path": "src/components/FunctionGrapher.jsx",
            "sha256": "ac4b472b321b7fe0e5c347ca63a1024631662b944eac79f97b891b7ee3c158e8"
          },
          {
            "path": "src/components/FunctionGrapher.test.jsx",
            "sha256": "b19cf66306be202c3b00fe082ec05ca9a40ca77ae00f6d40272db41c34474811"
          },
          {
            "path": "src/utils/graphPlotter.js",
            "sha256": "e6d8ff03bf7c7050f6f4eba5b7065ce7ef6494d39d62edf4a62baf9335382be1"
          },
          {
            "path": "vite.config.js",
            "sha256": "c76a028386a812aa9ff18ed961f540e5bfd61d519f31e5deb72c45c6d75b6df2"
          }
        ],
        "agentBriefs": [
          {
            "consumerPhase": "convergence",
            "status": "ready",
            "path": "singularity/work-items/gemini-change/context/briefs/implementation-gen1-for-convergence.json",
            "renderedPath": "singularity/work-items/gemini-change/context/briefs/implementation-gen1-for-convergence.md",
            "renderedSha256": "4e0f4a7e66c94bd41894c87fb74dd7082f1801edb3a5c07239368f5c562e1cb4",
            "integritySha256": "d09fd827c9c84151a72b3c417c0a9fd91a16987679d710954a0bda582f747449",
            "documentId": "agent-brief-implementation-gen1-convergence",
            "documentPath": "singularity/work-items/gemini-change/context/briefs/implementation-gen1-for-convergence.md",
            "documentSha256": "4e0f4a7e66c94bd41894c87fb74dd7082f1801edb3a5c07239368f5c562e1cb4"
          },
          {
            "consumerPhase": "verification",
            "status": "ready",
            "path": "singularity/work-items/gemini-change/context/briefs/implementation-gen1-for-verification.json",
            "renderedPath": "singularity/work-items/gemini-change/context/briefs/implementation-gen1-for-verification.md",
            "renderedSha256": "1d1a20dc4e454c01be5ca33be15c1584ff7945a770addbe89703fb9eea25580c",
            "integritySha256": "9044b24798c3450b0914080420a7eb995841fed3ee772a1130044d6a7699f6bf",
            "documentId": "agent-brief-implementation-gen1-verification",
            "documentPath": "singularity/work-items/gemini-change/context/briefs/implementation-gen1-for-verification.md",
            "documentSha256": "1d1a20dc4e454c01be5ca33be15c1584ff7945a770addbe89703fb9eea25580c"
          }
        ],
        "reviewPacketSha256": "3e3eda441cf66702b3d4327b24a41c1b4ea45578349fb8c9bdbd2163b165f8d2",
        "submittedSourceCommit": "9fcc65233f85e6b3385ccd68176d60d5f774641b",
        "planId": "de6bf707b871da3c05813e62"
      },
      "signOffs": [
        {
          "record": "WIT-001",
          "clauseId": "GEMINI-CHANGE:AC-001",
          "slot": "circle-plot",
          "method": "visual",
          "file": "singularity/work-items/gemini-change/evidence/circle-radius-6.png",
          "sha256": "sha256:7fc227dfd26868ac78c2e36b9175b50d028c68973ee19dd28f2ac79e95d2c163"
        },
        {
          "record": "WIT-002",
          "clauseId": "GEMINI-CHANGE:AC-003",
          "slot": "public-entry",
          "method": "inspection",
          "file": "src/App.jsx",
          "sha256": "sha256:c6a05de6c0432abb830171e7374b9cfd2be237f3329b5430e9da8bc64380b2be"
        }
      ],
      "upstream": {
        "sha256": "sha256:7ec98f17f3d3b8c336a7d2eec5b2455b1ef6998b5797376a58a6e783b96a6275",
        "refs": [
          {
            "kind": "input",
            "ref": "planning",
            "sha256": "sha256:2bf67e37fc46a75545848ba3a2fcfcdd5727b108a4bce2be81c145e28aa6abb9",
            "authoredSha256": "sha256:709be937ac2970cf723b843436f502f787079007b05242bc66525c17d7333997"
          },
          {
            "kind": "input",
            "ref": "specification",
            "sha256": "sha256:c22f7f3de29e7d8b8f3e2ba7706ddfa48e72698183dc4f69e4132a90a727baf9",
            "authoredSha256": "sha256:9a6201451b501faf168fc510cff386756686c8524927d09735683e56ff80dd1c"
          },
          {
            "kind": "candidate",
            "ref": "HEAD",
            "sha256": "sha256:9dafbc16838c5f21377e4b794dfc22c922ce8b6f97e2138b27c1918ae6b98783"
          },
          {
            "kind": "specification",
            "ref": "records",
            "sha256": "sha256:1ee0cef91ffeb5ed261218828f7dbca8280c88ea688bb09f1b7232d3aa9a086a"
          },
          {
            "kind": "documents",
            "ref": "implementation",
            "sha256": "sha256:d1095b937ca1477de941a1dc65a4c975615089254a17b49020944430ed41ca94"
          },
          {
            "kind": "decisions",
            "ref": "story",
            "sha256": "sha256:44a726cde5ac2a75b8a910df985378f0c869467f72ac030fb5f88f19044d432f"
          }
        ]
      },
      "selfApproval": true
    }
  ],
  "selfApproval": true,
  "conformanceTree": null
}
-->

# gemini-change — Implementation Summary

## Agent brief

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

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=singularity/work-items/gemini-change/artifacts/specification/spec.md sha256=b4588f7c0cbd73ecac5f97ed2fcc82fb3c137807bbe8657ec8927ad0aaf84802 status=captured projection=approved-summary representation-sha256=sha256:a5951fc08fe2c3dcce40778a2a2ee68e83173fdf69b51cf4314059d70e51e38d brief-sha256=a5951fc08fe2c3dcce40778a2a2ee68e83173fdf69b51cf4314059d70e51e38d expansion=sfref:v1:story:gemini-change:8734ebdfdd5a616ea066f5460ab6a8e772faaca9e8750ee0092d7e2d3973185a -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `gemini-change`
- Producer: `specification` generation 1
- Consumer: `implementation`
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

<!-- source=singularity/work-items/gemini-change/artifacts/planning/plan.md sha256=df4a6dce0e96655765d085d649cb779369a033c7ab226a4181c3fddb13d2e441 status=captured projection=approved-summary representation-sha256=sha256:8a048dd44af8e7e74273953d7feb1e62ad73d53f7476cbe69fc83b3a2d3bf6b4 brief-sha256=8a048dd44af8e7e74273953d7feb1e62ad73d53f7476cbe69fc83b3a2d3bf6b4 expansion=sfref:v1:story:gemini-change:b720f892d7c13a7c77e065ab36de893b1023bd43c418fb45059452bab413fc5a -->

# Approved agent brief — Planning

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `gemini-change`
- Producer: `planning` generation 1
- Consumer: `implementation`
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

<!-- singularity-flow:inputs:end -->
