<!-- singularity-flow:record-document sha256:f24e0e97f8fd2bfd1ccafce649428fd69c724e206578f563a43c0db5229e6e3e -->
# Release conformance — codex-story

> Written by SFlow from its records. Leave it as it is: SFlow writes it again from those records when this step is published.

## Requirement trace

| Clause | Evidence | Verdict |
|---|---|---|
| `CODEX-STORY:REQ-001` | through `CODEX-STORY:AC-001`; source `docs/stories/codex-story/evidence/ba-ii-plus-calculator.png` | matched |
| `CODEX-STORY:REQ-002` | planned test `src/components/FinancialCalculator.test.jsx` (run `TA-e9f9ba3f559f7625c218`: passed); source `src/components/FinancialCalculator.jsx` | matched |
| `CODEX-STORY:REQ-003` | planned tests `src/components/FinancialCalculator.test.jsx` (run `TA-e9f9ba3f559f7625c218`: passed), `src/utils/financialCalculations.test.js`; source `src/components/FinancialCalculator.jsx`, `src/utils/financialCalculations.js` | matched |
| `CODEX-STORY:REQ-004` | planned tests `src/components/FinancialCalculator.test.jsx` (run `TA-e9f9ba3f559f7625c218`: passed), `src/utils/financialCalculations.test.js`; source `src/components/FinancialCalculator.jsx`, `src/utils/financialCalculations.js` | matched |
| `CODEX-STORY:REQ-005` | planned tests `src/components/FinancialCalculator.test.jsx` (run `TA-e9f9ba3f559f7625c218`: passed), `src/utils/financialCalculations.test.js`; source `src/components/FinancialCalculator.jsx`, `src/utils/financialCalculations.js` | matched |
| `CODEX-STORY:REQ-006` | planned tests `src/components/FinancialCalculator.test.jsx` (run `TA-e9f9ba3f559f7625c218`: passed), `src/utils/financialCalculations.test.js`; source no source path | deviated (accepted at convergence) |
| `CODEX-STORY:AC-001` | visual sign-off `WIT-001` (`docs/stories/codex-story/evidence/ba-ii-plus-calculator.png`), confirmed by a person; source `docs/stories/codex-story/evidence/ba-ii-plus-calculator.png` | matched |
| `CODEX-STORY:AC-002` | 'BA II Plus arithmetic keypad › preserves the arithmetic oracle across seeded inputs and boundary values' in src/components/FinancialCalculator.test.jsx, run `TA-e9f9ba3f559f7625c218`: passed; source `src/components/FinancialCalculator.jsx` | matched |
| `CODEX-STORY:AC-003` | tag not attached to an individual test at `src/components/FinancialCalculator.test.jsx:72`, `src/utils/financialCalculations.test.js:10` (place @ac:CODEX-STORY:AC-003 directly above a test); source `src/components/FinancialCalculator.jsx`, `src/utils/financialCalculations.js` | missing (no evidence is recorded) |
| `CODEX-STORY:AC-004` | 'cash-flow interface › keeps NPV near zero for seeded convergent IRR inputs' in src/components/FinancialCalculator.test.jsx, run `TA-e9f9ba3f559f7625c218`: passed; source `src/components/FinancialCalculator.jsx`, `src/utils/financialCalculations.js` | matched |
| `CODEX-STORY:AC-005` | tag not attached to an individual test at `src/components/FinancialCalculator.test.jsx:140`, `src/utils/financialCalculations.test.js:90` (place @ac:CODEX-STORY:AC-005 directly above a test); source `src/components/FinancialCalculator.jsx`, `src/utils/financialCalculations.js` | missing (no evidence is recorded) |

## Constitution conformance

No constitution article requires evidence in this Story.

## Exceptions

None recorded.

## Deviations

- GF-074572a87f76 (`src/index.css`), accepted by ashokraj2011: gghjg gy tjyg
- GF-12d590a294c5 (`CODEX-STORY:REQ-006`), accepted by ashokraj2011: hghghg

## Self-approval disclosures

Recorded from the retained approvals. Keep every line.

- `convergence`: self-approved by ashokraj2011; not an independent review.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: convergence

<!-- source=docs/stories/codex-story/convergence/convergence.md sha256=875baf085d495d8e643f852ff85a67873fe1ab7a9eb76fb5c101d481393ca0ff status=captured projection=full representation-sha256=sha256:a28c30cdf64073dcb47ee50274c2d61997c4a7b392d524272bca15ab2887d755 expansion=sfref:v1:story:codex-story:5dd648a766eef608d9d5b8d61c6017c76bdb878bc3e4dc8c315bfa76994000b5 -->

# Convergence — codex-story

> Deterministically rendered from the kernel-owned convergence projection. No model authored this artifact.

## Iteration

- Iteration: **1**
- Projection SHA-256: `825903b87dc993867cf170f126febfe590fb80ffb9cdfa5a91e3a2533638d0dd`
- Reconciliation SHA-256: `f3a4491f7465ca69834979be39ce003bacaf0a48349729cc1bef3e88ec8bb8cd`
- Source target: `688ed37be922bbd8068a138947cf86ec84ad577a`

## Deterministic facts

- **CF-64aa8dd5156e** · absent-observed-claim · CODEX-STORY:REQ-006: the observed claim for CODEX-STORY:REQ-006 records verdict 'partial', so trace evidence is incomplete
- **CF-922548b6c893** · unclaimed-changed-path: src/index.css changed and no observed claim cites it; this is missing trace evidence, not a finding that the change was unplanned

## Settled by the approved plan

These changed paths no claim cites are ones the approved plan already accounts for, so no person is asked about them again.

- **CF-fcfa04dc67b1** · .nvmrc · Settled decision STL-001 · build-configuration: Pinned Node 22 in .nvmrc for Implementation's tests: Node 26.12.0 here breaks tests that use localStorage under Vitest, and Node 22.14.0 is installed.

## Assisted candidates

- No assisted candidates are bound to this iteration.

## Findings and dispositions

| Finding | Item | Clauses | Disposition | Reason |
|---|---|---|---|---|
| GF-074572a87f76 | CF-922548b6c893 | — | accepted-deviation | gghjg gy tjyg |
| GF-12d590a294c5 | CF-64aa8dd5156e | CODEX-STORY:REQ-006 | accepted-deviation | hghghg |

## Unresolved blockers

- None.

## Allowed next actions

- `advance-to-verification`

> Exact source expansion: `sfref:v1:story:codex-story:5dd648a766eef608d9d5b8d61c6017c76bdb878bc3e4dc8c315bfa76994000b5`. Use `singularity-flow show sfref:v1:story:codex-story:5dd648a766eef608d9d5b8d61c6017c76bdb878bc3e4dc8c315bfa76994000b5 --section "<heading>"` only when exact wording is needed.

## Approved phase input: verification

<!-- source=docs/stories/codex-story/verification/test-evidence.md sha256=6487156bc1710a4c02680b9c7a0ee19c08d353640c8bde55682f98e1907d8c6d status=captured projection=approved-summary representation-sha256=sha256:68c29f6613e149a7123aaa2a7978b5950d1c2fac3a504250d3388be73e01cc96 brief-sha256=68c29f6613e149a7123aaa2a7978b5950d1c2fac3a504250d3388be73e01cc96 expansion=sfref:v1:story:codex-story:a3ee12f6bed5bc815ed4668e827238295a59f52ee1a871e147315c847eecf31f -->

# Approved agent brief — Verification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `codex-story`
- Producer: `verification` generation 1
- Consumer: `release`
- Source: `docs/stories/codex-story/verification/test-evidence.md`
- Source SHA-256: `6487156bc1710a4c02680b9c7a0ee19c08d353640c8bde55682f98e1907d8c6d`

## Summary from “Agent brief”

8 of 11 requirements verified; 1 of 1 test run passed; 2 requirements with a weak test. Recommendation: hold the release until 3 requirements are verified or decided.

## Acceptance and specification results

| Clause | Test evidence | Source | Result |
|---|---|---|---|
| `CODEX-STORY:REQ-001` | through `CODEX-STORY:AC-001` | `docs/stories/codex-story/evidence/ba-ii-plus-calculator.png` | verified |
| `CODEX-STORY:REQ-002` | planned test `src/components/FinancialCalculator.test.jsx` (run `TA-e9f9ba3f559f7625c218`: passed) | `src/components/FinancialCalculator.jsx` | verified |
| `CODEX-STORY:REQ-003` | planned tests `src/components/FinancialCalculator.test.jsx` (run `TA-e9f9ba3f559f7625c218`: passed), `src/utils/financialCalculations.test.js` | `src/components/FinancialCalculator.jsx`, `src/utils/financialCalculations.js` | verified |
| `CODEX-STORY:REQ-004` | planned tests `src/components/FinancialCalculator.test.jsx` (run `TA-e9f9ba3f559f7625c218`: passed), `src/utils/financialCalculations.test.js` | `src/components/FinancialCalculator.jsx`, `src/utils/financialCalculations.js` | verified |
| `CODEX-STORY:REQ-005` | planned tests `src/components/FinancialCalculator.test.jsx` (run `TA-e9f9ba3f559f7625c218`: passed), `src/utils/financialCalculations.test.js` | `src/components/FinancialCalculator.jsx`, `src/utils/financialCalculations.js` | verified |
| `CODEX-STORY:REQ-006` | planned tests `src/components/FinancialCalculator.test.jsx` (run `TA-e9f9ba3f559f7625c218`: passed), `src/utils/financialCalculations.test.js` | no source path | missing |
| `CODEX-STORY:AC-001` | visual sign-off `WIT-001` (`docs/stories/codex-story/evidence/ba-ii-plus-calculator.png`), confirmed by a person | `docs/stories/codex-story/evidence/ba-ii-plus-calculator.png` | verified |
| `CODEX-STORY:AC-002` | 'BA II Plus arithmetic keypad › preserves the arithmetic oracle across seeded inputs and boundary values' in src/components/FinancialCalculator.test.jsx, run `TA-e9f9ba3f559f7625c218`: passed | `src/components/FinancialCalculator.jsx` | verified |
| `CODEX-STORY:AC-003` | tag not attached to an individual test at `src/components/FinancialCalculator.test.jsx:72`, `src/utils/financialCalculations.test.js:10` (place @ac:CODEX-STORY:AC-003 directly above a test) | `src/components/FinancialCalculator.jsx`, `src/utils/financialCalculations.js` | missing |
| `CODEX-STORY:AC-004` | 'cash-flow interface › keeps NPV near zero for seeded convergent IRR inputs' in src/components/FinancialCalculator.test.jsx, run `TA-e9f9ba3f559f7625c218`: passed | `src/components/FinancialCalculator.jsx`, `src/utils/financialCalculations.js` | verified |
| `CODEX-STORY:AC-005` | tag not attached to an individual test at `src/components/FinancialCalculator.test.jsx:140`, `src/utils/financialCalculations.test.js:90` (place @ac:CODEX-STORY:AC-005 directly above a test) | `src/components/FinancialCalculator.jsx`, `src/utils/financialCalculations.js` | missing |

A source tag binds a requirement to its code; only a test result or a person's recorded sign-off above verifies it.

## Negative, regression, security, and non-functional checks

- Scanners: no scanner findings are recorded for the changed code.
- Tests: CODEX-STORY:AC-003: no test proves it; CODEX-STORY:AC-005: no test proves it
- Failed runs: none.
- Residual risk: `CODEX-STORY:REQ-006` reads missing; `CODEX-STORY:AC-003` reads missing; `CODEX-STORY:AC-005` reads missing

> Exact source expansion: `sfref:v1:story:codex-story:a3ee12f6bed5bc815ed4668e827238295a59f52ee1a871e147315c847eecf31f`. Use `singularity-flow show sfref:v1:story:codex-story:a3ee12f6bed5bc815ed4668e827238295a59f52ee1a871e147315c847eecf31f --section "<heading>"` only when exact wording is needed.

## Approved phase input: implementation

<!-- source=docs/stories/codex-story/implementation/implementation-summary.md sha256=5a5c91a2792a68ce5bec2ad7a4545a4229a5b705971c9cc2918cf639eb0e13fb status=captured projection=full representation-sha256=sha256:702b055d2990fd2cedf854af26ba4fa64bfeafc308c2376c40861ba04675a71c expansion=sfref:v1:story:codex-story:49d52944c6c143c65b9b358a04ce28b33af7ee3421ef34538625844fb28ae972 -->

# codex-story — Implementation Summary

## Agent brief

Extended Financial mode with a BA II Plus-inspired keypad, TVM solver, cash-flow analysis, and financial-ratio tools while preserving the existing financial utilities. Reusable calculation helpers and tagged Vitest coverage protect the formulas; the retained screenshot shows the Financial view. The IRR solver reports failure when it cannot bracket a root.

## Changed components and decisions

`src/components/FinancialCalculator.jsx` adds the calculator face and arithmetic, TVM, NPV/IRR, and ratio workflows, tagged to `CODEX-STORY:REQ-001` through `CODEX-STORY:REQ-005`; the prior EMI, compound-interest, and tip tools remain available. `src/utils/financialCalculations.js` provides pure TVM, NPV, IRR, and ratio calculations with explicit invalid-input failures, tagged to `CODEX-STORY:REQ-003` through `CODEX-STORY:REQ-005`. The keypad uses the familiar five-column arrangement; the IRR helper uses bracketed bisection and does not report a result if it cannot bracket a root.

### Changes outside the plan

- `src/index.css` — adds scoped styles for the calculator device and its fields; this styling supports the approved visual criterion.
- `.nvmrc` — generated by SFlow to pin Node 22.14.0 for the repository's tests.

## Constitution articles

None: this Story pinned no constitution.

## Tests and operational notes

`src/components/FinancialCalculator.test.jsx` covers arithmetic keypad behavior and the TVM, NPV/IRR, and ratio workflows, including a deterministic 200-input arithmetic property check. `src/utils/financialCalculations.test.js` checks TVM, NPV, IRR, and ratio formulas with seeded property checks and boundary/invalid inputs. Full `npm test` passed (5 files, 51 tests) under Node 22.14.0; the focused financial tests passed (2 files, 17 tests). `npm run build` succeeded; Vite reported a 904.57 kB JavaScript chunk above its 500 kB advisory threshold. Browser capture showed Financial mode with zero page errors and was saved at `docs/stories/codex-story/evidence/ba-ii-plus-calculator.png` (430,410 bytes).

## Learnings to carry forward

None.

> Exact source expansion: `sfref:v1:story:codex-story:49d52944c6c143c65b9b358a04ce28b33af7ee3421ef34538625844fb28ae972`. Use `singularity-flow show sfref:v1:story:codex-story:49d52944c6c143c65b9b358a04ce28b33af7ee3421ef34538625844fb28ae972 --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->

## Verdict summary

<!-- singularity-flow:verdict-summary:start -->
Engine-written from the clause table; keep it. The table is the only place a verdict is stated.

- `CODEX-STORY:REQ-006`: deviated; no issue raised yet; specification owns it.
- `CODEX-STORY:AC-003`: missing; no issue raised yet; implementation owns it.
- `CODEX-STORY:AC-005`: missing; no issue raised yet; implementation owns it.
<!-- singularity-flow:verdict-summary:end -->
