<!-- singularity-flow:record-document sha256:8240a474548f71628d83ae5910bdc6068adddc1561012decd1f71b701c543f5e -->
# Release verification evidence index — opt-story

> Written by SFlow from its records. Leave it as it is: SFlow writes it again from those records when this step is published.

Verification v2 is approved by SFlow, as its checks were clean. This release reads its evidence:

| Evidence | Path | SHA-256 |
|---|---|---|
| Verification evidence | `singularity/work-items/opt-story/artifacts/verification/test-evidence.md` | `8d28a76bafe5cf2cb446060249b05a96de49492a1d0608d8738a391e8c4d0b7c` |
| Test run TA-155ea300e4d0ea55c997 (implementation) | `singularity/work-items/opt-story/context/code-delivery/tests/attempts/implementation/TA-155ea300e4d0ea55c997.json` | `2bb317f3f4766aa31b7fb14c55b4167ecd714ca70d55175ae2b42c1feeb43c0d` |
| Test run TA-75438d6ced20524bfc8c (implementation) | `singularity/work-items/opt-story/context/code-delivery/tests/attempts/implementation/TA-75438d6ced20524bfc8c.json` | `01898b8ebeb93974478eae834c0a76127321b14b2fd4e584b3fa989f3941bcc2` |

## Observed results

- `.-node-tests` (implementation, reused by verification): passed, 40 passed, 0 failed, 0 skipped.
- `playwright-tests` (implementation, reused by verification): passed, 1 passed, 0 failed, 0 skipped.

## Gaps

- None: every clause reads verified.
