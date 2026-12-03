<!-- singularity-flow:record-document sha256:ebd86cb4b3f66a8081ee25299237c521f3c509b47c51f784876e77b8cf26d349 -->
# Release verification evidence index — rajappan

> Written by SFlow from its records. Leave it as it is: SFlow writes it again from those records when this step is published.

Verification v1 is approved by ashokraj2011. This release reads its evidence:

| Evidence | Path | SHA-256 |
|---|---|---|
| Verification evidence | `docs/stories/rajappan/verification/test-evidence.md` | `75a95bee2c18db562d361da3101f6ac88d1674e0c1450dfb5c52751524d787e1` |
| Test run TA-06d0ffbc92af5509d26c (implementation) | `context/code-delivery/tests/attempts/implementation/TA-06d0ffbc92af5509d26c.json` | `81a6de351db0791157063231c1ec75b6033753cb1d37071c971841faf1a6cabe` |
| Test run TA-1e9e19781430b2d9f4bb (verification) | `context/code-delivery/tests/attempts/implementation/TA-1e9e19781430b2d9f4bb.json` | `4030a8cca7d4b4e0f8e1521f1cda6c4760498ec6494004c4ac38505d4bfde25a` |

## Observed results

- `.-node-tests` (implementation): passed, 36 passed, 0 failed, 0 skipped.
- `node-tests` (verification): passed, 36 passed, 0 failed, 0 skipped.

## Gaps

- None: every clause reads verified.
