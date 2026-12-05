<!-- singularity-flow:record-document sha256:8c971e0f271789c5160ab277510f313a58782b176a8f568cc0bfab90a2de098e -->
# Release conformance — achan-2

> Written by SFlow from its records. Leave it as it is: SFlow writes it again from those records when this step is published.

## Requirement trace

| Clause | Evidence | Verdict |
|---|---|---|
| `ACHAN-2:REQ-001` | planned test `src/App.test.jsx` (run `TA-4dbf8f8846b854ba690e`: passed); source `src/components/StandardKeypad.jsx` | matched |
| `ACHAN-2:REQ-002` | planned test `src/App.test.jsx` (run `TA-4dbf8f8846b854ba690e`: passed); source `src/App.jsx` | matched |
| `ACHAN-2:AC-001` | 'Binary conversion › converts displayed 2 to 10 and clears the previous expression' in src/App.test.jsx, run `TA-4dbf8f8846b854ba690e`: passed; visual sign-off `WIT-001` (`docs/stories/achan-2/evidence/binary-conversion-2.png`), confirmed by a person; source `docs/stories/achan-2/evidence/binary-conversion-2.png` | matched |

## Constitution conformance

No constitution article requires evidence in this Story.

## Exceptions

None recorded.

## Deviations

- GF-074572a87f76: , accepted by ashokraj2011: ok hjhjk jkhj jggj gjhg jgjhgjhg ghjg
- GF-5ee4d1b64ce8: , accepted by ashokraj2011: ok hjhjk jkhj jggj gjhg jgjhgjhg ghjg

## Self-approval disclosures

Recorded from the retained approvals. Keep every line.

- `planning`: self-approved by ashokraj2011; not an independent review.
- `implementation`: self-approved by ashokraj2011; not an independent review.
- `convergence`: self-approved by ashokraj2011; not an independent review.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: convergence

<!-- source=docs/stories/achan-2/convergence/convergence.md sha256=931fd29c88d9417068f4bd9e283651bac257a6d6e2d0bbc858cd86836f4f2633 status=captured projection=full representation-sha256=sha256:11dadbef7c8f6d641b168fc5acd0669476fad0dbbe9ede970d3123963f3418f9 expansion=sfref:v1:story:achan-2:0ad584565c49613d465d0af958ff2bdefa8cb12f45f5206df12eb6670e3644a9 -->

# Convergence — achan-2

> Deterministically rendered from the kernel-owned convergence projection. No model authored this artifact.

## Iteration

- Iteration: **1**
- Projection SHA-256: `cfeac3a66191397eb9a556c7fdaf4c9c49641b991c3d6e47837e5ca486948814`
- Reconciliation SHA-256: `19e5f634fc622b036211031eaa531e3ec6c6ac1c3388db48bb06e6f38fe9db7e`
- Source target: `e0bbc9924b0e7b613c254e42517d95bb966a5be8`

## Deterministic facts

- **CF-922548b6c893** · unclaimed-changed-path: src/index.css changed and no observed claim cites it; this is missing trace evidence, not a finding that the change was unplanned
- **CF-fcfa04dc67b1** · unclaimed-changed-path: .nvmrc changed and no observed claim cites it; this is missing trace evidence, not a finding that the change was unplanned

## Assisted candidates

- No assisted candidates are bound to this iteration.

## Findings and dispositions

| Finding | Item | Clauses | Disposition | Reason |
|---|---|---|---|---|
| GF-074572a87f76 | CF-922548b6c893 | — | accepted-deviation | ok hjhjk jkhj jggj gjhg jgjhgjhg ghjg |
| GF-5ee4d1b64ce8 | CF-fcfa04dc67b1 | — | accepted-deviation | ok hjhjk jkhj jggj gjhg jgjhgjhg ghjg |

## Unresolved blockers

- None.

## Allowed next actions

- `advance-to-verification`

> Exact source expansion: `sfref:v1:story:achan-2:0ad584565c49613d465d0af958ff2bdefa8cb12f45f5206df12eb6670e3644a9`. Use `singularity-flow show sfref:v1:story:achan-2:0ad584565c49613d465d0af958ff2bdefa8cb12f45f5206df12eb6670e3644a9 --section "<heading>"` only when exact wording is needed.

## Approved phase input: verification

<!-- source=docs/stories/achan-2/verification/test-evidence.md sha256=cecfac01168f8b47e4d801cab3bfc67c56fd79d0f0fa595f2801423718ec0780 status=captured projection=approved-summary representation-sha256=sha256:7dcd87536a0bc0a5349edebea3c7702ce615cf3418871a166cb5fa4be0c18158 brief-sha256=7dcd87536a0bc0a5349edebea3c7702ce615cf3418871a166cb5fa4be0c18158 expansion=sfref:v1:story:achan-2:7cbcf522af6f2b6569a356f77d86d29973262bbc71898c4530053add5bf38dcb -->

# Approved agent brief — Verification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `achan-2`
- Producer: `verification` generation 1
- Consumer: `release`
- Source: `docs/stories/achan-2/verification/test-evidence.md`
- Source SHA-256: `cecfac01168f8b47e4d801cab3bfc67c56fd79d0f0fa595f2801423718ec0780`

## Summary from “Agent brief”

3 of 3 requirements verified; 1 of 1 test run passed. Recommendation: release: every requirement is verified by a passing run.

## Acceptance and specification results

| Clause | Test evidence | Source | Result |
|---|---|---|---|
| `ACHAN-2:REQ-001` | planned test `src/App.test.jsx` (run `TA-4dbf8f8846b854ba690e`: passed) | `src/components/StandardKeypad.jsx` | verified |
| `ACHAN-2:REQ-002` | planned test `src/App.test.jsx` (run `TA-4dbf8f8846b854ba690e`: passed) | `src/App.jsx` | verified |
| `ACHAN-2:AC-001` | 'Binary conversion › converts displayed 2 to 10 and clears the previous expression' in src/App.test.jsx, run `TA-4dbf8f8846b854ba690e`: passed; visual sign-off `WIT-001` (`docs/stories/achan-2/evidence/binary-conversion-2.png`), confirmed by a person | `docs/stories/achan-2/evidence/binary-conversion-2.png` | verified |

A source tag binds a requirement to its code; only a test result or a person's recorded sign-off above verifies it.

## Negative, regression, security, and non-functional checks

- Scanners: 3 existing finding(s) on lines this Story did not change count for nothing.
- Tests: every tagged test asserts what it checks.
- Failed runs: none.
- Residual risk: none the records show.

> Exact source expansion: `sfref:v1:story:achan-2:7cbcf522af6f2b6569a356f77d86d29973262bbc71898c4530053add5bf38dcb`. Use `singularity-flow show sfref:v1:story:achan-2:7cbcf522af6f2b6569a356f77d86d29973262bbc71898c4530053add5bf38dcb --section "<heading>"` only when exact wording is needed.

## Approved phase input: implementation

<!-- source=docs/stories/achan-2/implementation/implementation-summary.md sha256=5a84f830e76951895b7edb7824f45e952b2fc71cd9bcc2433a6fbbfded9309db status=captured projection=full representation-sha256=sha256:07d0bbbe647c5c7992fa756c24a30997c70c316ca0665cb361e97495a1ff0165 expansion=sfref:v1:story:achan-2:9b019d0eddf1a0b4d45e9c9ea3fb7b8ce9c82347254a45f2b7ce890340c9f956 -->

# achan-2 — Implementation Summary

## Agent brief

Added a binary conversion action to the shared keypad and connected it to the calculator's displayed result. It converts supported finite numeric displays to base two, resets the previous expression, and is available in both standard and scientific modes. A browser screenshot records the required 2→10 result.

## Changed components and decisions

- `src/App.jsx` — Added the conversion handler and passed it to both calculator keypad modes. The handler parses the formatted displayed result, converts finite numeric values to binary, and clears stale expression state (`ACHAN-2:REQ-002`).
- `src/components/StandardKeypad.jsx` — Added the labeled BIN action in the shared keypad, making it available in standard and scientific modes (`ACHAN-2:REQ-001`).
- `src/App.test.jsx` — Added focused tests for the required 2→10 result, another value, and availability across both modes; the acceptance test is tagged `@ac:achan-2:AC-001`.

## Changes outside the plan

- `src/index.css` — Changed the memory strip to five columns so the additional BIN control remains aligned with the existing four memory controls.

## Tests and operational notes

`PATH=/opt/homebrew/opt/node@22/bin:$PATH npm test -- --run src/App.test.jsx` passed: 20 tests. The first run exposed a whitespace-normalization issue in a test assertion; after correcting the assertion, the focused suite passed. Browser verification used the repository's Vite dev server at `http://127.0.0.1:4173/`; entered 2, evaluated it, activated BIN, observed 10, and saved `docs/stories/achan-2/evidence/binary-conversion-2.png`. SFlow's publication runner remains responsible for the required fresh full test run.

> Exact source expansion: `sfref:v1:story:achan-2:9b019d0eddf1a0b4d45e9c9ea3fb7b8ce9c82347254a45f2b7ce890340c9f956`. Use `singularity-flow show sfref:v1:story:achan-2:9b019d0eddf1a0b4d45e9c9ea3fb7b8ce9c82347254a45f2b7ce890340c9f956 --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->

## Verdict summary

<!-- singularity-flow:verdict-summary:start -->
Engine-written from the clause table; keep it. The table is the only place a verdict is stated.

- No clause in the table is partial, missing, deviated or unplanned.
<!-- singularity-flow:verdict-summary:end -->
