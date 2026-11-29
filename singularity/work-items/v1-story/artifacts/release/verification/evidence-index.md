<!-- singularity-flow:record-document sha256:d4635639b19cf3f71ff63ca02e37ab5e50557f664ab4d4235b9d4971c1e66bfb -->
# Release verification evidence index — v1-story

> Written by SFlow from its records. Leave it as it is: SFlow writes it again from those records when this step is published.

Verification v1 is approved by SFlow, as its checks were clean. This release reads its evidence:

| Evidence | Path | SHA-256 |
|---|---|---|
| Verification evidence | `singularity/work-items/v1-story/artifacts/verification/test-evidence.md` | `497e8098c23590bc52e52e17a2203b604c1786493a5e203588e70842638cefce` |
| Test run TA-59df747cc65cfff623a1 (implementation) | `singularity/work-items/v1-story/context/code-delivery/tests/attempts/implementation/TA-59df747cc65cfff623a1.json` | `1b40bbe0e8eefd29e26003608cd4e8d31d176c0d291679252bea2e967a544c46` |
| Test run TA-e002257d0665e4e02a8d (implementation) | `singularity/work-items/v1-story/context/code-delivery/tests/attempts/implementation/TA-e002257d0665e4e02a8d.json` | `0d89f0a8ca51fefb70c00c112632def83979755f271a4e20d3607cf9fbd7c120` |

## Observed results

- `.-node-tests` (implementation, reused by verification): passed, 36 passed, 0 failed, 0 skipped.
- `playwright-tests` (implementation, reused by verification): passed, 1 passed, 0 failed, 0 skipped.

## Gaps

- None: every clause reads verified.
