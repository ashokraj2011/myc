<!-- singularity-flow:record-document sha256:c0110ac7b25e26609ee730ee469d716644b0fc531b85d7b28335a99435bbc460 -->
# Release conformance — rajappan

> Written by SFlow from its records. Leave it as it is: SFlow writes it again from those records when this step is published.

## Requirement trace

| Clause | Evidence | Verdict |
|---|---|---|
| `RAJAPPAN:REQ-001` | through `RAJAPPAN:AC-001`; source `src/components/ScientificKeypad.jsx`, `src/components/StandardKeypad.jsx` | matched |
| `RAJAPPAN:REQ-002` | through `RAJAPPAN:AC-001`; source `src/App.jsx`, `src/components/StandardKeypad.jsx` | matched |
| `RAJAPPAN:REQ-003` | through `RAJAPPAN:AC-002`; source `src/App.jsx`, `src/components/StandardKeypad.jsx` | matched |
| `RAJAPPAN:AC-001` | 'App functional regression (all modes/features unchanged) › converts the current value 2 to binary 10' in src/App.test.jsx, run `TA-06d0ffbc92af5509d26c`: passed; 'App functional regression (all modes/features unchanged) › converts an evaluated zero to binary zero' in src/App.test.jsx, run `TA-06d0ffbc92af5509d26c`: passed; 'App functional regression (all modes/features unchanged) › shows BIN in scientific mode' in src/App.test.jsx, run `TA-06d0ffbc92af5509d26c`: passed; signed off by ashokraj2011 without a screenshot (`WIT-003`): "Accepted without a screenshot with the approval of Implementation v2: the plan names no screenshot for it, and none of this version was taken here."; source `src/App.jsx`, `src/components/StandardKeypad.jsx` | matched |
| `RAJAPPAN:AC-002` | 'App functional regression (all modes/features unchanged) › shows a clear validation state for empty or unsupported binary conversion' in src/App.test.jsx, run `TA-06d0ffbc92af5509d26c`: passed; 'App functional regression (all modes/features unchanged) › shows a clear validation state for a non-empty unsupported value' in src/App.test.jsx, run `TA-06d0ffbc92af5509d26c`: passed; visual sign-off `WIT-004` (`docs/stories/rajappan/evidence/binary-2-result.png`), confirmed by a person; source `docs/stories/rajappan/evidence/binary-2-result.png` | matched |

## Constitution conformance

No constitution article requires evidence in this Story.

## Exceptions

None recorded.

## Deviations

None accepted at convergence.

## Self-approval disclosures

Recorded from the retained approvals. Keep every line.

- `specification`: self-approved by ashokraj2011; not an independent review.
- `planning`: self-approved by ashokraj2011; not an independent review.
- `implementation`: self-approved by ashokraj2011; not an independent review.
- `convergence`: self-approved by ashokraj2011; not an independent review.
- `verification`: self-approved by ashokraj2011; not an independent review.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: convergence

<!-- source=docs/stories/rajappan/convergence/convergence.md sha256=900ddc0e88688bf3beb7341fa0a2155ecdacf8f96b215685108db629bdfe1038 status=captured projection=full representation-sha256=sha256:93f8af021eb43f0663361512ac485157727f8f9ce89d4e15f92c67e2aa78e7c0 expansion=sfref:v1:story:rajappan:081e134c06ea51355403e9245352b164c3c304195e3adaa9813b4d45a0f79a59 -->

# Convergence — rajappan

> Deterministically rendered from the kernel-owned convergence projection. No model authored this artifact.

## Iteration

- Iteration: **2**
- Projection SHA-256: `1e8550adbaef97ef2a8726e6f10b3a9e050ff076ea0de59a62c47fbf55dc00fd`
- Reconciliation SHA-256: `fab08c379935714a04f6fde5a983e15a89425e1896a6db3c2e8a075ad3fc6918`
- Source target: `91f203c82b68b96168e18df80cff279980428115`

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

> Exact source expansion: `sfref:v1:story:rajappan:081e134c06ea51355403e9245352b164c3c304195e3adaa9813b4d45a0f79a59`. Use `singularity-flow show sfref:v1:story:rajappan:081e134c06ea51355403e9245352b164c3c304195e3adaa9813b4d45a0f79a59 --section "<heading>"` only when exact wording is needed.

## Approved phase input: verification

<!-- source=docs/stories/rajappan/verification/test-evidence.md sha256=75a95bee2c18db562d361da3101f6ac88d1674e0c1450dfb5c52751524d787e1 status=captured projection=approved-summary representation-sha256=sha256:ee98b3f3f78b27393565c469c4e35116832c768dbe4f5229fa271ec3854e7fc2 brief-sha256=ee98b3f3f78b27393565c469c4e35116832c768dbe4f5229fa271ec3854e7fc2 expansion=sfref:v1:story:rajappan:69d7db0952f383d087ac805949b47c3bb27d661e996d3253febcccef9a5a3f20 -->

# Approved agent brief — Verification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `rajappan`
- Producer: `verification` generation 1
- Consumer: `release`
- Source: `docs/stories/rajappan/verification/test-evidence.md`
- Source SHA-256: `75a95bee2c18db562d361da3101f6ac88d1674e0c1450dfb5c52751524d787e1`

## Summary from “Agent brief”

5 of 5 requirements verified; 2 of 2 test runs passed. Recommendation: release: every requirement is verified by a passing run.

## Acceptance and specification results

| Clause | Test evidence | Source | Result |
|---|---|---|---|
| `RAJAPPAN:REQ-001` | through `RAJAPPAN:AC-001` | `src/components/ScientificKeypad.jsx`, `src/components/StandardKeypad.jsx` | verified |
| `RAJAPPAN:REQ-002` | through `RAJAPPAN:AC-001` | `src/App.jsx`, `src/components/StandardKeypad.jsx` | verified |
| `RAJAPPAN:REQ-003` | through `RAJAPPAN:AC-002` | `src/App.jsx`, `src/components/StandardKeypad.jsx` | verified |
| `RAJAPPAN:AC-001` | 'App functional regression (all modes/features unchanged) › converts the current value 2 to binary 10' in src/App.test.jsx, run `TA-06d0ffbc92af5509d26c`: passed; 'App functional regression (all modes/features unchanged) › converts an evaluated zero to binary zero' in src/App.test.jsx, run `TA-06d0ffbc92af5509d26c`: passed; 'App functional regression (all modes/features unchanged) › shows BIN in scientific mode' in src/App.test.jsx, run `TA-06d0ffbc92af5509d26c`: passed; signed off by ashokraj2011 without a screenshot (`WIT-003`): "Accepted without a screenshot with the approval of Implementation v2: the plan names no screenshot for it, and none of this version was taken here." | `src/App.jsx`, `src/components/StandardKeypad.jsx` | verified |
| `RAJAPPAN:AC-002` | 'App functional regression (all modes/features unchanged) › shows a clear validation state for empty or unsupported binary conversion' in src/App.test.jsx, run `TA-06d0ffbc92af5509d26c`: passed; 'App functional regression (all modes/features unchanged) › shows a clear validation state for a non-empty unsupported value' in src/App.test.jsx, run `TA-06d0ffbc92af5509d26c`: passed; visual sign-off `WIT-004` (`docs/stories/rajappan/evidence/binary-2-result.png`), confirmed by a person | `docs/stories/rajappan/evidence/binary-2-result.png` | verified |

A source tag binds a requirement to its code; only a test result or a person's recorded sign-off above verifies it.

## Negative, regression, security, and non-functional checks

- Scanners: 3 existing finding(s) on lines this Story did not change count for nothing.
- Tests: every tagged test asserts what it checks.
- Failed runs: none.
- Residual risk: none the records show.

> Exact source expansion: `sfref:v1:story:rajappan:69d7db0952f383d087ac805949b47c3bb27d661e996d3253febcccef9a5a3f20`. Use `singularity-flow show sfref:v1:story:rajappan:69d7db0952f383d087ac805949b47c3bb27d661e996d3253febcccef9a5a3f20 --section "<heading>"` only when exact wording is needed.

## Approved phase input: implementation

<!-- source=docs/stories/rajappan/implementation/implementation-summary.md sha256=7d7d4da464d24d7a078ec8275641b9b3a3535e19481c09889b15d0f6a244263c status=captured projection=full representation-sha256=sha256:8d5b61bf11d6d46f29d81bb54d6d59f5e8993d77ab34a0026c4c3d579d33369d expansion=sfref:v1:story:rajappan:0efe9ec585a9bc36e4afc77a7f9d7b70a91103831597e8d1a822e6b0df181128 -->

# rajappan - Implementation Summary

## Agent brief

Version 2 corrects the review findings while preserving the approved `BIN` behavior: converting the current displayed decimal value replaces the result with binary, including zero, while empty or unsupported input shows a validation message. The source expression remains visible as conversion context, and subsequent operators continue from the converted result.

## Changed components and decisions

- `src/App.jsx` — Handles conversion of the current value, including evaluated zero, keeps the source expression visible, and uses the converted result for subsequent operations. Tagged for `RAJAPPAN:REQ-002` and `RAJAPPAN:REQ-003`.
- `src/components/StandardKeypad.jsx` — Provides the shared `BIN` button for standard and scientific modes. Tagged with `RAJAPPAN:REQ-001`.
- `src/components/ScientificKeypad.jsx` — Explicitly forwards `onBinary` to `StandardKeypad` so the shared control is available in scientific mode.
- `src/App.test.jsx` — Covers 2-to-10, scientific-mode button availability, evaluated zero, continued arithmetic from the converted result, and empty and non-empty unsupported input. Tests are tagged `@ac:RAJAPPAN:AC-001` and `@ac:RAJAPPAN:AC-002`.
- Evidence: `docs/stories/rajappan/evidence/binary-2-result.png` shows the source expression `2`, resulting value `10`, and visible `BIN` button.

### Changes outside the plan

- `.nvmrc` — Created by the governed implementation-generation lifecycle to pin Node 22 for its test run; it is not a product-code change.

## Tests and operational notes

- `src/App.test.jsx` includes `@ac:RAJAPPAN:AC-001` and `@ac:RAJAPPAN:AC-002` cases.
- The retained npm test command is `npm test -- --reporter=json --outputFile=.sflow/results/node-tests.json`.
- `npm test -- src/App.test.jsx` passed all 22 tests when rerun with Node 26's `--localstorage-file` option; the first attempt failed before assertions because the host Node runtime did not expose `localStorage` by default.
- A loopback app run entered `2`, evaluated it, pressed `BIN`, and captured the updated evidence image. The governed publication run still needs to provide this generation's required test result.

> Exact source expansion: `sfref:v1:story:rajappan:0efe9ec585a9bc36e4afc77a7f9d7b70a91103831597e8d1a822e6b0df181128`. Use `singularity-flow show sfref:v1:story:rajappan:0efe9ec585a9bc36e4afc77a7f9d7b70a91103831597e8d1a822e6b0df181128 --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->

## Verdict summary

<!-- singularity-flow:verdict-summary:start -->
Engine-written from the clause table; keep it. The table is the only place a verdict is stated.

- No clause in the table is partial, missing, deviated or unplanned.
<!-- singularity-flow:verdict-summary:end -->
