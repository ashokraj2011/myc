<!-- singularity-flow:record-document sha256:f994e3c1bccd2e2eff2e9b6bf6132b594c75ad3ad6aebfedc23e5c49387791ce -->
# Release conformance — bs-calc

> Written by SFlow from its records. Leave it as it is: SFlow writes it again from those records when this step is published.

## Requirement trace

| Clause | Evidence | Verdict |
|---|---|---|
| `BS-CALC:REQ-001` | through `BS-CALC:AC-001`; source `src/App.jsx`, `src/components/BAIICalculator.jsx`, `src/index.css` | matched |
| `BS-CALC:REQ-002` | planned tests `src/App.test.jsx`, `src/components/BAIICalculator.test.jsx`, `src/utils/evaluator.test.js`; source `src/App.jsx`, `src/components/BAIICalculator.jsx`, `src/utils/evaluator.js` | matched |
| `BS-CALC:REQ-003` | planned tests `src/components/BAIICalculator.test.jsx`, `src/utils/evaluator.test.js`; source `src/components/BAIICalculator.jsx`, `src/index.css`, `src/utils/evaluator.js` | matched |
| `BS-CALC:REQ-004` | planned tests `src/App.test.jsx`, `src/components/BAIICalculator.test.jsx`, `src/utils/evaluator.test.js`; source `src/App.jsx`, `src/components/BAIICalculator.jsx`, `src/components/FinancialCalculator.jsx`, `src/index.css`, `src/utils/evaluator.js` | matched |
| `BS-CALC:AC-001` | visual sign-off `WIT-001` (`docs/stories/bs-calc/evidence/ba-ii-plus-default.png`), confirmed by a person; source `docs/stories/bs-calc/evidence/ba-ii-plus-default.png` | matched |
| `BS-CALC:AC-002` | no tagged test; source no source path | missing (no evidence is recorded) |

Statements of the Story's sources that its scope decisions keep out of its clauses:

- `DOC-001`, informative: Screenshot 2026 12 06 at 9.53.21 AM is attached (kept on one machine)

## Constitution conformance

No constitution article requires evidence in this Story.

## Exceptions

None recorded.

## Deviations

- GF-5ee4d1b64ce8: , accepted by ashokraj2011: am ok eith

## Self-approval disclosures

Recorded from the retained approvals. Keep every line.

- `convergence`: self-approved by ashokraj2011; not an independent review.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: convergence

<!-- source=docs/stories/bs-calc/convergence/convergence.md sha256=3106bc212e75224897515860d1f89552980386505a01288f81ad2fee821dce0e status=captured projection=full representation-sha256=sha256:0a510100f5ddc8cf04a4109819dd701f0d0abcb83e1094de086038d3b44339a1 expansion=sfref:v1:story:bs-calc:b70d323b794c56c93e253d4a357b0dbfa343313bf568a356affa4f222050ac00 -->

# Convergence — bs-calc

> Deterministically rendered from the kernel-owned convergence projection. No model authored this artifact.

## Iteration

- Iteration: **1**
- Projection SHA-256: `50fa7fce64a9dc0ef7aacf5cb50a1488564189f25503d7c64954f2b0aa098030`
- Reconciliation SHA-256: `6b93209f0aa40ac435b03406827aa9ed6749b1f089f48dd007031c80358d89bd`
- Source target: `58f7aa4bfa2cdb6f5c0761acabfad7fb25f4b553`

## Deterministic facts

- **CF-fcfa04dc67b1** · unclaimed-changed-path: .nvmrc changed and no observed claim cites it; this is missing trace evidence, not a finding that the change was unplanned

## Assisted candidates

- No assisted candidates are bound to this iteration.

## Findings and dispositions

| Finding | Item | Clauses | Disposition | Reason |
|---|---|---|---|---|
| GF-5ee4d1b64ce8 | CF-fcfa04dc67b1 | — | accepted-deviation | am ok eith |

## Unresolved blockers

- None.

## Allowed next actions

- `advance-to-verification`

> Exact source expansion: `sfref:v1:story:bs-calc:b70d323b794c56c93e253d4a357b0dbfa343313bf568a356affa4f222050ac00`. Use `singularity-flow show sfref:v1:story:bs-calc:b70d323b794c56c93e253d4a357b0dbfa343313bf568a356affa4f222050ac00 --section "<heading>"` only when exact wording is needed.

## Approved phase input: verification

<!-- source=docs/stories/bs-calc/verification/test-evidence.md sha256=1acedd69b95b5524b780b0bc2e6e7f5bdd89841dc935d6a98867318a297545fe status=captured projection=approved-summary representation-sha256=sha256:fd10b1859efe53aac1408f7bc9093db77cb75d34098964ba82daa0330a755981 brief-sha256=fd10b1859efe53aac1408f7bc9093db77cb75d34098964ba82daa0330a755981 expansion=sfref:v1:story:bs-calc:b89d0a1f42b0fc7e89b84c2bb7face353097c8d437cd4165436ff7c0980837dc -->

# Approved agent brief — Verification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `bs-calc`
- Producer: `verification` generation 1
- Consumer: `release`
- Source: `docs/stories/bs-calc/verification/test-evidence.md`
- Source SHA-256: `1acedd69b95b5524b780b0bc2e6e7f5bdd89841dc935d6a98867318a297545fe`

## Summary from “Agent brief”

5 of 6 requirements verified; 1 of 1 test run passed; 1 requirement with a weak test. Recommendation: hold the release until 1 requirement is verified or decided.

## Acceptance and specification results

| Clause | Test evidence | Source | Result |
|---|---|---|---|
| `BS-CALC:REQ-001` | through `BS-CALC:AC-001` | `src/App.jsx`, `src/components/BAIICalculator.jsx`, `src/index.css` | verified |
| `BS-CALC:REQ-002` | planned tests `src/App.test.jsx`, `src/components/BAIICalculator.test.jsx`, `src/utils/evaluator.test.js` | `src/App.jsx`, `src/components/BAIICalculator.jsx`, `src/utils/evaluator.js` | verified |
| `BS-CALC:REQ-003` | planned tests `src/components/BAIICalculator.test.jsx`, `src/utils/evaluator.test.js` | `src/components/BAIICalculator.jsx`, `src/index.css`, `src/utils/evaluator.js` | verified |
| `BS-CALC:REQ-004` | planned tests `src/App.test.jsx`, `src/components/BAIICalculator.test.jsx`, `src/utils/evaluator.test.js` | `src/App.jsx`, `src/components/BAIICalculator.jsx`, `src/components/FinancialCalculator.jsx`, `src/index.css`, `src/utils/evaluator.js` | verified |
| `BS-CALC:AC-001` | visual sign-off `WIT-001` (`docs/stories/bs-calc/evidence/ba-ii-plus-default.png`), confirmed by a person | `docs/stories/bs-calc/evidence/ba-ii-plus-default.png` | verified |
| `BS-CALC:AC-002` | no tagged test | no source path | missing |

Statements of the Story's sources that its scope decisions keep out of its clauses:

- `DOC-001`, informative: Screenshot 2026 12 06 at 9.53.21 AM is attached (kept on one machine)

A source tag binds a requirement to its code; only a test result or a person's recorded sign-off above verifies it.

## Negative, regression, security, and non-functional checks

- Scanners: 3 existing finding(s) on lines this Story did not change count for nothing.
- Tests: BS-CALC:AC-002: no test proves it
- Failed runs: none.
- Residual risk: `BS-CALC:AC-002` reads missing

> Exact source expansion: `sfref:v1:story:bs-calc:b89d0a1f42b0fc7e89b84c2bb7face353097c8d437cd4165436ff7c0980837dc`. Use `singularity-flow show sfref:v1:story:bs-calc:b89d0a1f42b0fc7e89b84c2bb7face353097c8d437cd4165436ff7c0980837dc --section "<heading>"` only when exact wording is needed.

## Approved phase input: implementation

<!-- source=docs/stories/bs-calc/implementation/implementation-summary.md sha256=c4310e7f4246a8c0e93fa5822830cba9fd96e1d55cbd089efb3f7ae465b4a005 status=captured projection=full representation-sha256=sha256:63935a6eb5717bc2b09eed3466f666a9381ef768c59c0806d1dc680cf127fc1b expansion=sfref:v1:story:bs-calc:e92833fdd2e019462204bebd60c6882e7da4a80a12a8de3d0294f395316a29f6 -->

# bs-calc — Implementation Summary

## Agent brief

Integrated a BA II Plus-style calculator into the existing app and implemented the visible scientific and financial workflows while retaining the other modes. Added UI and deterministic calculation tests plus a reviewed default-screen screenshot. The local test environment uses Node 22.14.0 via `.nvmrc`; the repository-wide lint command still reports errors in untouched files.

## Changed components and decisions

- `src/App.jsx` — makes the BA II Plus surface the default and routes its input and financial controls while preserving other app modes (`@clause:BS-CALC:REQ-001`, `REQ-002`, `REQ-004`).
- `src/components/BAIICalculator.jsx` and `src/index.css` — add the calculator display, primary/shifted keypad, keyboard support, and reference-inspired styling (`@clause:BS-CALC:REQ-001`, `REQ-002`, `REQ-003`, `REQ-004`).
- `src/utils/evaluator.js` and `src/components/FinancialCalculator.jsx` — add scientific-expression traceability, TVM solving/settings, cash-flow NPV/IRR, and the labeled finance/data workflows (`@clause:BS-CALC:REQ-003`, `REQ-004`). TVM solves one missing variable; NPV treats the first cash flow as period zero and IRR returns an annual percentage.
- `src/App.test.jsx`, `src/components/BAIICalculator.test.jsx`, and `src/utils/evaluator.test.js` — cover calculator UI and display, fresh entry after scientific operations, clear-sound branching, the nCr factorial boundary, financial helpers, and seeded scientific/TVM round-trip properties with boundary classes (`@ac:BS-CALC:AC-001`, `AC-002`, `REQ-002`, `REQ-003`, `REQ-004`).
- `docs/stories/bs-calc/evidence/ba-ii-plus-default.png` — captured the default screen with Playwright/Chrome and inspected it against DOC-001. Not applicable: binary visual evidence has no source-code tag.

### Changes outside the plan

- `.nvmrc` — SFlow pinned Node 22.14.0 because the default Node 26.12.0 breaks Vitest localStorage behavior in this environment; retained as generated, with no silent removal.

## Tests and operational notes

- `PATH=/opt/homebrew/opt/node@22/bin:$PATH npm test -- --run` — passed: 45 tests across 4 files.
- Targeted calculator tests (`src/utils/evaluator.test.js`, `src/components/BAIICalculator.test.jsx`) — passed: 26 tests across 2 files.
- `PATH=/opt/homebrew/opt/node@22/bin:$PATH npm run build` — passed; Vite reports the existing-sized bundle exceeds its 500 kB advisory threshold.
- Targeted ESLint on the changed calculator test files passed. CSS is not covered by the ESLint configuration. `npm run lint` remains blocked by 15 errors in untouched existing components/utilities; these were not broadened into this Story.
- Node 22.14.0 is required for local Vitest runs in this environment. The required screenshot is retained at the evidence path above; visual acceptance remains a reviewer decision.

## Learnings to carry forward

None.

## Constitution articles

None: this Story pinned no constitution.

> Exact source expansion: `sfref:v1:story:bs-calc:e92833fdd2e019462204bebd60c6882e7da4a80a12a8de3d0294f395316a29f6`. Use `singularity-flow show sfref:v1:story:bs-calc:e92833fdd2e019462204bebd60c6882e7da4a80a12a8de3d0294f395316a29f6 --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->

## Verdict summary

<!-- singularity-flow:verdict-summary:start -->
Engine-written from the clause table; keep it. The table is the only place a verdict is stated.

- `BS-CALC:AC-002`: missing; no issue raised yet; implementation owns it.
<!-- singularity-flow:verdict-summary:end -->
