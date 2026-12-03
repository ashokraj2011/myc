# Approved agent brief — Implementation

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `rajappan`
- Producer: `implementation` generation 2
- Consumer: `verification`
- Source: `docs/stories/rajappan/implementation/implementation-summary.md`
- Source SHA-256: `7d7d4da464d24d7a078ec8275641b9b3a3535e19481c09889b15d0f6a244263c`

## Summary from “Agent brief”

Version 2 corrects the review findings while preserving the approved `BIN` behavior: converting the current displayed decimal value replaces the result with binary, including zero, while empty or unsupported input shows a validation message. The source expression remains visible as conversion context, and subsequent operators continue from the converted result.

## Changed components and decisions

- `src/App.jsx` — Handles conversion of the current value, including evaluated zero, keeps the source expression visible, and uses the converted result for subsequent operations. Tagged for `RAJAPPAN:REQ-002` and `RAJAPPAN:REQ-003`.
- `src/components/StandardKeypad.jsx` — Provides the shared `BIN` button for standard and scientific modes. Tagged with `RAJAPPAN:REQ-001`.
- `src/components/ScientificKeypad.jsx` — Explicitly forwards `onBinary` to `StandardKeypad` so the shared control is available in scientific mode.
- `src/App.test.jsx` — Covers 2-to-10, scientific-mode button availability, evaluated zero, continued arithmetic from the converted result, and empty and non-empty unsupported input. Tests are tagged `@ac:RAJAPPAN:AC-001` and `@ac:RAJAPPAN:AC-002`.
- Evidence: `docs/stories/rajappan/evidence/binary-2-result.png` shows the source expression `2`, resulting value `10`, and visible `BIN` button.

### Changes outside the plan

- `.nvmrc` — Created by the governed implementation-generation lifecycle to pin Node 22 for its test run; it is not a product-code change.

## Tests and operational notes

- `src/App.test.jsx` includes `@ac:RAJAPPAN:AC-001` and `@ac:RAJAPPAN:AC-002` cases.
- The retained npm test command is `npm test -- --reporter=json --outputFile=.sflow/results/node-tests.json`.
- `npm test -- src/App.test.jsx` passed all 22 tests when rerun with Node 26's `--localstorage-file` option; the first attempt failed before assertions because the host Node runtime did not expose `localStorage` by default.
- A loopback app run entered `2`, evaluated it, pressed `BIN`, and captured the updated evidence image. The governed publication run still needs to provide this generation's required test result.
