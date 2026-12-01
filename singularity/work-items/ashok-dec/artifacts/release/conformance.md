<!-- singularity-flow:metadata
{
  "schemaVersion": 1,
  "workId": "ashok-dec",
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
      "sha256": "665c871c3e7694c771a28be2952746074d3b43c54c1929d98ac241e02c7b514f",
      "bytes": 2662
    },
    "generation": 1,
    "publishedAt": "2026-12-01T14:18:28.454Z"
  },
  "sourceCommit": "7ce5db046cb160a34c994ac2d4906d1e35f0b8c7",
  "generationCommit": "8c216100646799f701917f49b3ed4bd015edd547",
  "publicationCommit": "8c216100646799f701917f49b3ed4bd015edd547",
  "configSha256": "225caea811f22f0ad8f56799a69db66d09e0cf85e8d5ddc1b4804f672e98cf60",
  "sourceSha256": "598d9be1dd83bfe588bf723859659ad5319c466ffba2e840217539dcdfd51be3",
  "template": {
    "path": "singularity/work-items/ashok-dec/config/wfa/blobs/sha256/8f7c0be1d576e781de1724a50bc906ad8f511807e665328e753bf40fd4e881a6",
    "sha256": "8f7c0be1d576e781de1724a50bc906ad8f511807e665328e753bf40fd4e881a6",
    "source": "workflow-snapshot",
    "sourcePath": "singularity/templates/spec-driven/release.md"
  },
  "inputs": {
    "generation": 1,
    "path": "singularity/work-items/ashok-dec/context/inputs-release-gen1.json",
    "sha256": "7ecefc68655711bfda995347306d5a87f85645494dcd77009180526712e1cdc4",
    "renderedSha256": "663e02bfbf1aac9e87320840ad2ffbab88038ec0013df217d4dca25ef54ee26f",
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
      "path": "singularity/work-items/ashok-dec/telemetry/release-gen1.json",
      "sha256": "6bfec0f1e13492b55a475747cf3282e5b91e292979dad0c0df691b747a9935a0",
      "status": "pending",
      "models": [],
      "providerCost": null,
      "prompt": {
        "source": "sflow-composition",
        "bytes": 39039,
        "estimatedTokens": 9760,
        "estimation": "UTF-8 bytes divided by four, rounded up",
        "maximumBytes": 72000,
        "maximumEstimatedTokens": 18000,
        "budgetMode": "observe",
        "originalBytes": 39039,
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
      "startedAt": "2026-12-01T14:18:28.453Z",
      "completedAt": "2026-12-01T14:18:28.453Z",
      "agent": "qa",
      "generation": 1
    }
  ],
  "sequenceOverrides": [],
  "approvals": [],
  "selfApproval": false,
  "conformanceTree": "sha256:863a1964b93d7008766d807ecaa87cdb4f43fe5c60899d153b1d8c528a9321c5"
}
-->

<!-- singularity-flow:record-document sha256:581d9f9ee14a29c997b3cb495fdb25df3034dd80a0e2ea4825d66d484c76846d -->
# Release conformance — ashok-dec

> Written by SFlow from its records. Leave it as it is: SFlow writes it again from those records when this step is published.

## Requirement trace

| Clause | Evidence | Verdict |
|---|---|---|
| `ASHOK-DEC:REQ-001` | through `ASHOK-DEC:AC-001`; source `src/App.jsx`, `src/components/Display.jsx` | matched |
| `ASHOK-DEC:REQ-002` | through `ASHOK-DEC:AC-002`; source `src/App.jsx` | matched |
| `ASHOK-DEC:REQ-003` | through `ASHOK-DEC:AC-003`; source `src/App.jsx`, `src/components/Display.jsx` | matched |
| `ASHOK-DEC:REQ-004` | through `ASHOK-DEC:AC-001`; source `singularity/work-items/ashok-dec/evidence/binary-2-10.png` | matched |
| `ASHOK-DEC:AC-001` | 'App functional regression (all modes/features unchanged) › converts valid decimal results to binary and disables invalid conversion' in src/App.test.jsx, run `TA-b023465e40fbc7b519f1`: passed; visual sign-off `WIT-001` (`singularity/work-items/ashok-dec/evidence/binary-2-10.png`), confirmed by a person; source `singularity/work-items/ashok-dec/evidence/binary-2-10.png` | matched |
| `ASHOK-DEC:AC-002` | 'App functional regression (all modes/features unchanged) › converts valid decimal results to binary and disables invalid conversion' in src/App.test.jsx, run `TA-b023465e40fbc7b519f1`: passed; signed off by ashokraj2011 without a screenshot (`WIT-002`): "Accepted without a screenshot with the approval of Implementation v2: the plan names no screenshot for it, and none of this version was taken here."; source `src/App.jsx`, `src/components/Display.jsx` | matched |
| `ASHOK-DEC:AC-003` | 'App functional regression (all modes/features unchanged) › converts valid decimal results to binary and disables invalid conversion' in src/App.test.jsx, run `TA-b023465e40fbc7b519f1`: passed; source `src/App.jsx`, `src/components/Display.jsx` | matched |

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

<!-- source=singularity/work-items/ashok-dec/artifacts/convergence/convergence.md sha256=ea31f4b6e69ad6e1a351678906b1662a50313ce5e44b1243fca508038e2cd909 status=captured projection=full representation-sha256=sha256:33ed042bd1f280eda2ed5dc272d0613735e18936717e9a8cccdbf3cec2c76480 expansion=sfref:v1:story:ashok-dec:028509817256a25abd96f822e0315cdb18dc60897c29681edb7aa9e570825711 -->

# Convergence — ashok-dec

> Deterministically rendered from the kernel-owned convergence projection. No model authored this artifact.

## Iteration

- Iteration: **2**
- Projection SHA-256: `c96a7829b92614c81b43ccded942532941775a3c45262d802791a4cc1c4b62b3`
- Reconciliation SHA-256: `232a0fa8a7880515d58e463a1a28b4f05375fc47fc1c0104081d9b0129f04b78`
- Source target: `7b4ce5969f99fa31b351c94cd5d4f784fc969849`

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

> Exact source expansion: `sfref:v1:story:ashok-dec:028509817256a25abd96f822e0315cdb18dc60897c29681edb7aa9e570825711`. Use `singularity-flow show sfref:v1:story:ashok-dec:028509817256a25abd96f822e0315cdb18dc60897c29681edb7aa9e570825711 --section "<heading>"` only when exact wording is needed.

## Approved phase input: verification

<!-- source=singularity/work-items/ashok-dec/artifacts/verification/test-evidence.md sha256=6b3a00abf8e70261859b294d406ddf4b707e6c41da5d9f8eaf130c5c95864554 status=captured projection=approved-summary representation-sha256=sha256:d29ddab1ff490f165d3c6cf18e32d92c82a4aedf256a4d62ff1648ac2e1487c6 brief-sha256=d29ddab1ff490f165d3c6cf18e32d92c82a4aedf256a4d62ff1648ac2e1487c6 expansion=sfref:v1:story:ashok-dec:f1ba28eafdf1c45ceafc68008dfd365960f3e083c60ce4f9fd788d83e4cc4d79 -->

# Approved agent brief — Verification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `ashok-dec`
- Producer: `verification` generation 1
- Consumer: `release`
- Source: `singularity/work-items/ashok-dec/artifacts/verification/test-evidence.md`
- Source SHA-256: `27e1866d8469bcd1ad4d025b5b6faa8b96d0b2c561c61f2d7604984d21611213`

## Summary from “Agent brief”

7 of 7 requirements verified; 1 of 1 test run passed. Recommendation: release: every requirement is verified by a passing run.

## Acceptance and specification results

| Clause | Test evidence | Source | Result |
|---|---|---|---|
| `ASHOK-DEC:REQ-001` | through `ASHOK-DEC:AC-001` | `src/App.jsx`, `src/components/Display.jsx` | verified |
| `ASHOK-DEC:REQ-002` | through `ASHOK-DEC:AC-002` | `src/App.jsx` | verified |
| `ASHOK-DEC:REQ-003` | through `ASHOK-DEC:AC-003` | `src/App.jsx`, `src/components/Display.jsx` | verified |
| `ASHOK-DEC:REQ-004` | through `ASHOK-DEC:AC-001` | `singularity/work-items/ashok-dec/evidence/binary-2-10.png` | verified |
| `ASHOK-DEC:AC-001` | 'App functional regression (all modes/features unchanged) › converts valid decimal results to binary and disables invalid conversion' in src/App.test.jsx, run `TA-b023465e40fbc7b519f1`: passed; visual sign-off `WIT-001` (`singularity/work-items/ashok-dec/evidence/binary-2-10.png`), confirmed by a person | `singularity/work-items/ashok-dec/evidence/binary-2-10.png` | verified |
| `ASHOK-DEC:AC-002` | 'App functional regression (all modes/features unchanged) › converts valid decimal results to binary and disables invalid conversion' in src/App.test.jsx, run `TA-b023465e40fbc7b519f1`: passed; signed off by ashokraj2011 without a screenshot (`WIT-002`): "Accepted without a screenshot with the approval of Implementation v2: the plan names no screenshot for it, and none of this version was taken here." | `src/App.jsx`, `src/components/Display.jsx` | verified |
| `ASHOK-DEC:AC-003` | 'App functional regression (all modes/features unchanged) › converts valid decimal results to binary and disables invalid conversion' in src/App.test.jsx, run `TA-b023465e40fbc7b519f1`: passed | `src/App.jsx`, `src/components/Display.jsx` | verified |

A source tag binds a requirement to its code; only a test result or a person's recorded sign-off above verifies it.

## Negative, regression, security, and non-functional checks

- Scanners: no scanner findings are recorded for the changed code.
- Tests: every tagged test asserts what it checks.
- Failed runs: none.
- Residual risk: none the records show.

> Exact source expansion: `sfref:v1:story:ashok-dec:f1ba28eafdf1c45ceafc68008dfd365960f3e083c60ce4f9fd788d83e4cc4d79`. Use `singularity-flow show sfref:v1:story:ashok-dec:f1ba28eafdf1c45ceafc68008dfd365960f3e083c60ce4f9fd788d83e4cc4d79 --section "<heading>"` only when exact wording is needed.

## Approved phase input: implementation

<!-- source=singularity/work-items/ashok-dec/artifacts/implementation/implementation-summary.md sha256=092582f2ce5a395f6f3f37482e5d1f8fff79a310772be5c285b3d1d6647061c5 status=captured projection=full representation-sha256=sha256:e5691128a699559e14dff108fb949186938415e07c607db9b9051dcdbcc73f50 expansion=sfref:v1:story:ashok-dec:c32fc5ff6eb4110eddcdea4d3e2a0584da8ce6405dfd1b9c30ea9647c3a5581d -->

# ashok-dec — Implementation Summary

## Agent brief

The shared calculator display now exposes a binary conversion action that converts the current valid integer result and replaces the displayed value. Invalid or non-integer results leave the action disabled. The implementation adds an app-level Vitest scenario for decimal 2, general conversion, and invalid-state disablement.

## Changed components and decisions

- `src/App.jsx` — added safe-integer validation and current-result conversion, binding `ASHOK-DEC:REQ-001`, `ASHOK-DEC:REQ-002`, and `ASHOK-DEC:REQ-003`.
- `src/components/Display.jsx` — added the shared BIN control and disabled state, binding `ASHOK-DEC:REQ-001` and `ASHOK-DEC:REQ-003`.
- `src/App.test.jsx` — added tagged decimal 2, general integer, and invalid-state coverage for `ASHOK-DEC:AC-001`, `ASHOK-DEC:AC-002`, and `ASHOK-DEC:AC-003`.

No changes outside the approved plan were made.

## Tests and operational notes

`src/App.test.jsx` contains a tagged App scenario covering conversion of 2 to `10`, another general integer, and a disabled invalid state. Operator note: conversion supports signed safe integers and the control is unavailable outside that range.

> Exact source expansion: `sfref:v1:story:ashok-dec:c32fc5ff6eb4110eddcdea4d3e2a0584da8ce6405dfd1b9c30ea9647c3a5581d`. Use `singularity-flow show sfref:v1:story:ashok-dec:c32fc5ff6eb4110eddcdea4d3e2a0584da8ce6405dfd1b9c30ea9647c3a5581d --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->

## Verdict summary

<!-- singularity-flow:verdict-summary:start -->
Engine-written from the clause table; keep it. The table is the only place a verdict is stated.

- No clause in the table is partial, missing, deviated or unplanned.
<!-- singularity-flow:verdict-summary:end -->
