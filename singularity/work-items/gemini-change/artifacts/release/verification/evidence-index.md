<!-- singularity-flow:record-document sha256:b1e603aca48829c5b8ca5ff638a1166d7f7472d3c6fefb89f183e3cee077d44b -->
# Release verification evidence index — gemini-change

> Written by SFlow from its records. Leave it as it is: SFlow writes it again from those records when this step is published.

Verification v1 is approved by SFlow, as its checks were clean. This release reads its evidence:

| Evidence | Path | SHA-256 |
|---|---|---|
| Verification evidence | `singularity/work-items/gemini-change/artifacts/verification/test-evidence.md` | `d5c89224b73dfeaf20a98787f872366ff9e40b96a7c8cb051e1cd20d26b67e3e` |
| Test run TA-f2690d16cfa63ecc948b (implementation) | `singularity/work-items/gemini-change/context/code-delivery/tests/attempts/implementation/TA-f2690d16cfa63ecc948b.json` | `033d72fe3af95b62c1c471d5117a070f7287e4871472e283820a6dd0a6ade14d` |
| Test run TA-30f088e9f8d14212984b (implementation) | `singularity/work-items/gemini-change/context/code-delivery/tests/attempts/implementation/TA-30f088e9f8d14212984b.json` | `e25d16cb0991853317cdb8fd5d1d5e234c1082d798412fb984b1362465a74013` |

## Observed results

- `.-node-tests` (implementation, reused by verification): passed, 36 passed, 0 failed, 0 skipped.
- `playwright-tests` (implementation, reused by verification): passed, 1 passed, 0 failed, 0 skipped.

## Gaps

- None: every clause reads verified.
