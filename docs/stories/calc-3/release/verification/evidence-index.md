<!-- singularity-flow:record-document sha256:2678f97018f10d4744e41d987ed9dd5ea472c2c38af009ec2daba28a66e051bb -->
# Release verification evidence index — calc-3

> Written by SFlow from its records. Leave it as it is: SFlow writes it again from those records when this step is published.

Verification v1 is approved by SFlow, as its checks were clean. This release reads its evidence:

| Evidence | Path | SHA-256 |
|---|---|---|
| Verification evidence | `docs/stories/calc-3/verification/test-evidence.md` | `9f0360d92c378915dea90e7d2c48918147998b0f6b8bcd0ec96767ee9c83d161` |
| Test run TA-4446bc8f0181b05553b2 (implementation) | `context/code-delivery/tests/attempts/implementation/TA-4446bc8f0181b05553b2.json` | `b0fef14f1bfbf0d1275512a248959e2b1c2d52a243f19d5041b85e3543358899` |

## Observed results

- `.-node-tests` (implementation, reused by verification): passed, 39 passed, 0 failed, 0 skipped.

## Gaps

- `CALC-3:REQ-003` reads missing.
- `CALC-3:AC-001` reads missing.
