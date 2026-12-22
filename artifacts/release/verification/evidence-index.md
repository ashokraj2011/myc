<!-- singularity-flow:record-document sha256:893bc5fc0965d75960fa6dfc77b0d8798c656179d5e12c1bf096feebc6baa96a -->
# Release verification evidence index — base-6

> Written by SFlow from its records. Leave it as it is: SFlow writes it again from those records when this step is published.

No approved verification step precedes this release; the evidence below is the code step's.

| Evidence | Path | SHA-256 |
|---|---|---|
| Test run TA-a7ab5a34c99ac0c68072 (implementation) | `context/code-delivery/tests/attempts/implementation/TA-a7ab5a34c99ac0c68072.json` | `1670fde1b692e184ce262f7351803f01793d7d553b2782ba626c2d695e9e1910` |

## Observed results

- `.-node-tests` (implementation): passed, 42 passed, 0 failed, 0 skipped.
- Independent check from the approved Specification: not run: The independent check did not run: the approved Specification has no rule SFlow can compute (its approval records it).

## Gaps

- Property checks failed for BASE-6:AC-001; went on: 0/1 planned properties verified. Not proven: P1 (no test SFlow counts as a property test covers it ('uses decimal in Scientific mode and retains Base 5 for Standard mode' checks fixed examples); SFlow counts fast-check tests and seeded loops passing 20 or more inputs to the function).
- Bug stress test ran in part: it did not finish every planted bug.
- Independent check not run: The independent check did not run: the approved Specification has no rule SFlow can compute (its approval records it).
- Edge cases and assertions ran in part: 9 changed edge cases have no matching test (branch-divergence in App at src/App.jsx:143; branch-divergence in App at src/App.jsx:160; branch-divergence in App at src/App.jsx:162; and 6 more).
