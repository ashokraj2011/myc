<!-- singularity-flow:record-document sha256:373511f9b05eef70c50d45575ead6ef38243af2c35e4b1b835412402300eb96c -->
# Release verification evidence index — bast5

> Written by SFlow from its records. Leave it as it is: SFlow writes it again from those records when this step is published.

No approved verification step precedes this release; the evidence below is the code step's.

| Evidence | Path | SHA-256 |
|---|---|---|
| Test run TA-5c8961fc132052346913 (implementation) | `context/code-delivery/tests/attempts/implementation/TA-5c8961fc132052346913.json` | `69e25d01ea2f73826dba1aefd37a2ec247de88e594fde22133692ce7ff1edaf0` |

## Observed results

- `.-node-tests` (implementation): passed, 37 passed, 0 failed, 0 skipped.
- Independent check from the approved Specification: failed for BAST5:REQ-001, BAST5:REQ-002, BAST5:AC-001 · New interface (BAST5:REQ-001, BAST5:REQ-002, BAST5:AC-001).

## Gaps

- Independent check failed for BAST5:REQ-001, BAST5:REQ-002, BAST5:AC-001; went on: Result breaks the approved rule.
- Edge cases and assertions ran in part: 2 changed edge cases have no matching test (nullability-guard in App at src/App.jsx:156; branch-divergence in App at src/App.jsx:159).
- Bug stress test ran in part: Build & review completed only part of the check after 1 repair (Mutation proof is partial for implementation).
- Property checks not run: Build & review still gave it no input it can run after 1 repair (1 planned correctness property has no passing non-hollow property test yet: P1 (BAST5:REQ-002: example-only — The returned representation equals the input value's base-5 representation and preserves the complete digit sequence.)).
- Independent check not run: Specification still gave it no input it can run after 1 repair (No rule a check can compute was found, so the independent check will not run).
