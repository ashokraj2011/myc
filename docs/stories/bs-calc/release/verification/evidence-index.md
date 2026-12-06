<!-- singularity-flow:record-document sha256:cc3c7bca61f314aa89ef9e44595d1e65934e9dd617243cf3da678f40811c09b5 -->
# Release verification evidence index — bs-calc

> Written by SFlow from its records. Leave it as it is: SFlow writes it again from those records when this step is published.

Verification v1 is approved by SFlow, as its checks were clean. This release reads its evidence:

| Evidence | Path | SHA-256 |
|---|---|---|
| Verification evidence | `docs/stories/bs-calc/verification/test-evidence.md` | `1acedd69b95b5524b780b0bc2e6e7f5bdd89841dc935d6a98867318a297545fe` |
| Test run TA-e46fd65904f50c0f80a2 (implementation) | `context/code-delivery/tests/attempts/implementation/TA-e46fd65904f50c0f80a2.json` | `ba83719fc250a369a59c2050daee2aeb40d9e7ccd37dee1a3929c87c878b4cf2` |

## Observed results

- `.-node-tests` (implementation, reused by verification): passed, 45 passed, 0 failed, 0 skipped.

## Gaps

- `BS-CALC:AC-002` reads missing.
