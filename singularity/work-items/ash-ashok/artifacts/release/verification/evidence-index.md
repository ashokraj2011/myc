<!-- singularity-flow:record-document sha256:6244f3f2ab1797058b4e176758299841c8cb3a5a3829d5bffdf7fd9a4ac8dcb7 -->
# Release verification evidence index — ash-ashok

> Written by SFlow from its records. Leave it as it is: SFlow writes it again from those records when this step is published.

Verification v1 is approved by SFlow, as its checks were clean. This release reads its evidence:

| Evidence | Path | SHA-256 |
|---|---|---|
| Verification evidence | `singularity/work-items/ash-ashok/artifacts/verification/test-evidence.md` | `c2f2981e87650e43d1525da7095b7e5652af9ae79b3718a468c64be221eda419` |
| Test run TA-d59e2f7e7a8036b9f688 (implementation) | `singularity/work-items/ash-ashok/context/code-delivery/tests/attempts/implementation/TA-d59e2f7e7a8036b9f688.json` | `0b69658d669e6a0b29f6953bd7c5a7583170e3238c2790e53196f73cc48a2d45` |
| Test run TA-61f83b2a5ea67e43f3c1 (implementation) | `singularity/work-items/ash-ashok/context/code-delivery/tests/attempts/implementation/TA-61f83b2a5ea67e43f3c1.json` | `11f342b570387325f310a14f6dd5985c7f7038f735722cdb1500e0e4b000d630` |

## Observed results

- `.-node-tests` (implementation, reused by verification): passed, 35 passed, 0 failed, 0 skipped.
- `playwright-tests` (implementation, reused by verification): passed, 3 passed, 0 failed, 0 skipped.

## Gaps

- None: every clause reads verified.
