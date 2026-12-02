<!-- singularity-flow:metadata
{
  "schemaVersion": 1,
  "workId": "raghu-fast",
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
      "sha256": "0fda56aa4f028ebeba364be1e86fdfbcd2d0c2bae793970bc6e6babe0ba478e5",
      "bytes": 2642
    },
    "generation": 1,
    "publishedAt": "2026-12-02T09:01:05.232Z"
  },
  "sourceCommit": "3e0b39292777387dac477d64d6c25016095fcd01",
  "generationCommit": "b26329e714f806467f4b44cb23dde7c45ee1ab41",
  "publicationCommit": "b26329e714f806467f4b44cb23dde7c45ee1ab41",
  "configSha256": "225caea811f22f0ad8f56799a69db66d09e0cf85e8d5ddc1b4804f672e98cf60",
  "sourceSha256": "2d19107a539dbacd9e6454698390a9b6179e383cd970a1d09d06fb68606ea449",
  "template": {
    "path": "singularity/work-items/raghu-fast/config/wfa/blobs/sha256/8f7c0be1d576e781de1724a50bc906ad8f511807e665328e753bf40fd4e881a6",
    "sha256": "8f7c0be1d576e781de1724a50bc906ad8f511807e665328e753bf40fd4e881a6",
    "source": "workflow-snapshot",
    "sourcePath": "singularity/templates/spec-driven/release.md"
  },
  "inputs": {
    "generation": 1,
    "path": "singularity/work-items/raghu-fast/context/inputs-release-gen1.json",
    "sha256": "03852b07e09da2875676f7e4343310937c0e22b8afe3b5e6515132969a76b44a",
    "renderedSha256": "ea120e064cba5dc7ffc8b14de1935b79aa9ab1bd4f6669dd2a707e927832610c",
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
      "path": "singularity/work-items/raghu-fast/telemetry/release-gen1.json",
      "sha256": "a25a3158ba716f52aaa81353c7607e173c8d2b6d0be30eb5f5e5af94ef8aca8c",
      "status": "pending",
      "models": [],
      "providerCost": null,
      "prompt": {
        "source": "sflow-composition",
        "bytes": 38142,
        "estimatedTokens": 9536,
        "estimation": "UTF-8 bytes divided by four, rounded up",
        "maximumBytes": 72000,
        "maximumEstimatedTokens": 18000,
        "budgetMode": "observe",
        "originalBytes": 38142,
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
      "startedAt": "2026-12-02T09:01:05.232Z",
      "completedAt": "2026-12-02T09:01:05.232Z",
      "agent": "qa",
      "generation": 1
    }
  ],
  "sequenceOverrides": [],
  "approvals": [],
  "selfApproval": false,
  "conformanceTree": "sha256:6334ef1e6b7ef96acdb4ee47c6ea8a7781238d86a0e5413f2ae6c2d40e6f3142"
}
-->

<!-- singularity-flow:record-document sha256:984d52fa57c7b6949a6a99d89a6d8d3ec17b1d2d51b465137a05a5048c40c0de -->
# Release conformance — raghu-fast

> Written by SFlow from its records. Leave it as it is: SFlow writes it again from those records when this step is published.

## Requirement trace

| Clause | Evidence | Verdict |
|---|---|---|
| `RAGHU-FAST:REQ-001` | through `RAGHU-FAST:AC-001`; source `src/App.jsx`, `src/components/StandardKeypad.jsx` | matched |
| `RAGHU-FAST:REQ-002` | through `RAGHU-FAST:AC-002`; source `src/App.jsx` | matched |
| `RAGHU-FAST:REQ-003` | through `RAGHU-FAST:AC-001`; source `src/App.jsx` | matched |
| `RAGHU-FAST:REQ-004` | through `RAGHU-FAST:AC-003`; source `singularity/work-items/raghu-fast/evidence/binary-conversion-2-to-10.png` | matched |
| `RAGHU-FAST:AC-001` | 'App functional regression (all modes/features unchanged) › uses 10 as the expression base after binary conversion' in src/App.test.jsx, run `TA-b7983a7f6a82eeacb907`: passed; signed off by ashokraj2011 without a screenshot (`WIT-001`): "Accepted without a screenshot with the approval of Implementation v3: the plan names no screenshot for it, and none of this version was taken here."; source `src/App.jsx`, `src/components/StandardKeypad.jsx` | matched |
| `RAGHU-FAST:AC-002` | no tagged test; source `src/App.jsx` | deviated (accepted at convergence) |
| `RAGHU-FAST:AC-003` | visual sign-off `WIT-002` (`singularity/work-items/raghu-fast/evidence/binary-conversion-2-to-10.png`), confirmed by a person; source `singularity/work-items/raghu-fast/evidence/binary-conversion-2-to-10.png` | missing (no evidence is recorded) |

## Constitution conformance

No constitution article requires evidence in this Story.

## Exceptions

None recorded.

## Deviations

- GF-f52e07fd4e1e: `RAGHU-FAST:AC-002`, accepted by ashokraj2011: this is fine go aehad with the change

## Self-approval disclosures

Recorded from the retained approvals. Keep every line.

- `planning`: self-approved by ashokraj2011; not an independent review.
- `implementation`: self-approved by ashokraj2011; not an independent review.
- `convergence`: self-approved by ashokraj2011; not an independent review.
- `verification`: self-approved by ashokraj2011; not an independent review.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: convergence

<!-- source=singularity/work-items/raghu-fast/artifacts/convergence/convergence.md sha256=2c4c9b792b406dc9aaaa5c54f3901fa6f971eca01bee80280755cd678d65dbbc status=captured projection=full representation-sha256=sha256:4a82d8a9138a9f635beffc5d98c330eb76f7e4cce578f5de785d97c7e577a98a expansion=sfref:v1:story:raghu-fast:351716fea8f17915fc7fc46307182ba00b79d29a78f8362bcba42bbdc933a100 -->

# Convergence — raghu-fast

> Deterministically rendered from the kernel-owned convergence projection. No model authored this artifact.

## Iteration

- Iteration: **3**
- Projection SHA-256: `f4bbb99ea3dccd211866ab4b32c3143a8ea01c6184d3c8edb1eb0b71ff3ac9af`
- Reconciliation SHA-256: `db8295e627fc581f2601c9a3a6a32caf2b7e234d95235e0e82194289e6116877`
- Source target: `ce1830e945483c3880c90fb75555db1ddf836211`

## Deterministic facts

- **CF-f4ba5f9e5510** · absent-observed-claim · RAGHU-FAST:AC-002: the observed claim for RAGHU-FAST:AC-002 records verdict 'partial', so trace evidence is incomplete

## Assisted candidates

- No assisted candidates are bound to this iteration.

## Findings and dispositions

| Finding | Item | Clauses | Disposition | Reason |
|---|---|---|---|---|
| GF-f52e07fd4e1e | CF-f4ba5f9e5510 | RAGHU-FAST:AC-002 | accepted-deviation | this is fine go aehad with the change |

## Unresolved blockers

- None.

## Allowed next actions

- `advance-to-verification`

> Exact source expansion: `sfref:v1:story:raghu-fast:351716fea8f17915fc7fc46307182ba00b79d29a78f8362bcba42bbdc933a100`. Use `singularity-flow show sfref:v1:story:raghu-fast:351716fea8f17915fc7fc46307182ba00b79d29a78f8362bcba42bbdc933a100 --section "<heading>"` only when exact wording is needed.

## Approved phase input: verification

<!-- source=singularity/work-items/raghu-fast/artifacts/verification/test-evidence.md sha256=679dc487f4da31a776ffedcacebb28ad142a7264d9a2df1e5d414e0bef30c871 status=captured projection=approved-summary representation-sha256=sha256:ea9f47887e1b6b97e0cd419e1c088d1aa4c28a9db5dc86c7f84885fef39c9d66 brief-sha256=ea9f47887e1b6b97e0cd419e1c088d1aa4c28a9db5dc86c7f84885fef39c9d66 expansion=sfref:v1:story:raghu-fast:7379fb8387fe31174d38da2125eaa97696eac38b79888b54867b770834f818ff -->

# Approved agent brief — Verification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `raghu-fast`
- Producer: `verification` generation 1
- Consumer: `release`
- Source: `singularity/work-items/raghu-fast/artifacts/verification/test-evidence.md`
- Source SHA-256: `3a5faa10ee6cefbae2def1dc881b3e2a536d40370b4409205e3f2115f442d575`

## Summary from “Agent brief”

5 of 7 requirements verified; 1 of 1 test run passed; 2 requirements with a weak test. Recommendation: hold the release until 2 requirements are verified or decided.

## Acceptance and specification results

| Clause | Test evidence | Source | Result |
|---|---|---|---|
| `RAGHU-FAST:REQ-001` | through `RAGHU-FAST:AC-001` | `src/App.jsx`, `src/components/StandardKeypad.jsx` | verified |
| `RAGHU-FAST:REQ-002` | through `RAGHU-FAST:AC-002` | `src/App.jsx` | verified |
| `RAGHU-FAST:REQ-003` | through `RAGHU-FAST:AC-001` | `src/App.jsx` | verified |
| `RAGHU-FAST:REQ-004` | through `RAGHU-FAST:AC-003` | `singularity/work-items/raghu-fast/evidence/binary-conversion-2-to-10.png` | verified |
| `RAGHU-FAST:AC-001` | 'App functional regression (all modes/features unchanged) › uses 10 as the expression base after binary conversion' in src/App.test.jsx, run `TA-b7983a7f6a82eeacb907`: passed; signed off by ashokraj2011 without a screenshot (`WIT-001`): "Accepted without a screenshot with the approval of Implementation v3: the plan names no screenshot for it, and none of this version was taken here." | `src/App.jsx`, `src/components/StandardKeypad.jsx` | verified |
| `RAGHU-FAST:AC-002` | no tagged test | `src/App.jsx` | missing |
| `RAGHU-FAST:AC-003` | visual sign-off `WIT-002` (`singularity/work-items/raghu-fast/evidence/binary-conversion-2-to-10.png`), confirmed by a person | `singularity/work-items/raghu-fast/evidence/binary-conversion-2-to-10.png` | missing |

A source tag binds a requirement to its code; only a test result or a person's recorded sign-off above verifies it.

## Negative, regression, security, and non-functional checks

- Scanners: 3 existing finding(s) on lines this Story did not change count for nothing.
- Tests: RAGHU-FAST:AC-002: no test proves it; RAGHU-FAST:AC-003: no test proves it
- Failed runs: none.
- Residual risk: `RAGHU-FAST:AC-002` reads missing; `RAGHU-FAST:AC-003` reads missing

> Exact source expansion: `sfref:v1:story:raghu-fast:7379fb8387fe31174d38da2125eaa97696eac38b79888b54867b770834f818ff`. Use `singularity-flow show sfref:v1:story:raghu-fast:7379fb8387fe31174d38da2125eaa97696eac38b79888b54867b770834f818ff --section "<heading>"` only when exact wording is needed.

## Approved phase input: implementation

<!-- source=singularity/work-items/raghu-fast/artifacts/implementation/implementation-summary.md sha256=e8f9be43fc67a199cda3caed74e56ee3c9ac40755ac3bfeb37fc95f84825b6c0 status=captured projection=full representation-sha256=sha256:bfb90ccfa0219a2aecd9787edee75f7694cf2ddd10bd640b22a1fcc9dd8a79e1 expansion=sfref:v1:story:raghu-fast:79bcf88eb404e8af887328f335a42e74a12268cb7dd40d3d76854fd00042789a -->

# raghu-fast — Implementation Summary

## Agent brief

The calculator now exposes a shared BIN action in the standard keypad and scientific keypad. The implementation converts the currently displayed non-negative whole-number result to binary and leaves unsupported input unchanged with a clear validation message. Focused app tests cover decimal 2 to binary 10, zero, and unsupported negative input.

## Changed components and decisions

- `src/App.jsx` — added `handleBinary` and passed it to both calculator keypad variants. The handler is bound to `@clause:RAGHU-FAST:REQ-001`, `@clause:RAGHU-FAST:REQ-002`, `@clause:RAGHU-FAST:REQ-003`, `@clause:RAGHU-FAST:AC-001`, and `@clause:RAGHU-FAST:AC-002`. It uses the displayed result for evaluated values and a direct expression only before evaluation.
- `src/components/StandardKeypad.jsx` — added the BIN control to the shared keypad used by standard and scientific modes. Bound to `@clause:RAGHU-FAST:REQ-001` and `@clause:RAGHU-FAST:AC-001`.
- `src/App.test.jsx` — added app-level tests for 2 to 10, zero, and unsupported negative input. Tagged `@ac:RAGHU-FAST:AC-001` and `@ac:RAGHU-FAST:AC-002`.

## Tests and operational notes

The focused app suite passed 20 of 20 tests with Node 22.14.0 and `--environment jsdom`. The retained visual screenshot `singularity/work-items/raghu-fast/evidence/binary-conversion-2-to-10.png` shows the calculator display changing from decimal 2 to binary 10 after activating BIN. The first diagnostic run used Node 26 and failed before app rendering because jsdom/localStorage was unavailable; rerunning the app suite explicitly under jsdom resolved the environment and passed.

> Exact source expansion: `sfref:v1:story:raghu-fast:79bcf88eb404e8af887328f335a42e74a12268cb7dd40d3d76854fd00042789a`. Use `singularity-flow show sfref:v1:story:raghu-fast:79bcf88eb404e8af887328f335a42e74a12268cb7dd40d3d76854fd00042789a --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->

## Verdict summary

<!-- singularity-flow:verdict-summary:start -->
Engine-written from the clause table; keep it. The table is the only place a verdict is stated.

- `RAGHU-FAST:AC-002`: deviated; no issue raised yet; specification owns it.
- `RAGHU-FAST:AC-003`: missing; no issue raised yet; implementation owns it.
<!-- singularity-flow:verdict-summary:end -->
