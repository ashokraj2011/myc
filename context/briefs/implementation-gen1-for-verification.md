# Approved agent brief — Implementation

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `calc-3`
- Producer: `implementation` generation 1
- Consumer: `verification`
- Source: `docs/stories/calc-3/implementation/implementation-summary.md`
- Source SHA-256: `4913030d0e856e6c0b9bd5b8d043a2699d72f51d6ebebe258bd4bccc9b5fbd1e`

## Summary from “Agent brief”

The calculator keeps its existing multi-mode React structure while making standard-mode
entry and error behavior match the approved calculator contract. Digit entry now enforces
the ten-digit operand limit, invalid math results are explicit and recoverable, and the
standard clear control exposes the RESET name used by the acceptance behavior. Visual
evidence was captured from the running Vite application at the authorized Story path.

## Changed components and decisions

- `src/utils/evaluator.js`: added the pure `appendDisplayInput` guard for
  `@clause:CALC-3:REQ-003`, and normalized complex/non-real math results to an explicit
  error for `@clause:CALC-3:REQ-004`. This keeps the display rule testable without coupling
  it to React and prevents `sqrt(-1)` from becoming a misleading numeric-looking result.
- `src/App.jsx`: applies the display guard and clears the stale expression after an invalid
  evaluation for `@clause:CALC-3:REQ-003`, `@clause:CALC-3:REQ-004`, and
  `@clause:CALC-3:REQ-005`; operators cannot append to an error state.
- `src/components/StandardKeypad.jsx`: labels the existing AC action as RESET for
  `@clause:CALC-3:REQ-005` while retaining the existing visible AC label and callback.
- `docs/stories/calc-3/evidence/calculator-layout.png`: captured at 900x1100 from the
  local Vite application; it verifies the compact frame, display, memory strip, and
  four-column primary keypad structure for `@clause:CALC-3:REQ-001`,
  `@clause:CALC-3:REQ-007`, and `@clause:CALC-3:AC-002`.

### Changes outside the plan

None.

## Tests and operational notes

`src/App.test.jsx` adds `@ac:CALC-3:AC-001` coverage for invalid-operation recovery,
RESET, the eleventh-digit rejection, and deterministic action sequences. The action
sequence runs 67 samples, including zero, signed values, and boundary-sized values.
`src/utils/evaluator.test.js` adds `@ac:CALC-3:AC-001` coverage for divide-by-zero,
negative square roots, incomplete expressions, and 200 deterministic display-limit
iterations covering empty, Unicode, negative, zero, and large inputs.

Diagnostic command run from the verified checkout:

`PATH=/opt/homebrew/opt/node@22/bin:$PATH npm test -- --run src/App.test.jsx src/utils/evaluator.test.js`

Result: 2 test files passed and 38 tests passed. The full repository lint command was
also run; it remains red on pre-existing unused imports and hook-rule violations in
unrelated files, plus the repository's existing evaluator escape warning. Publication
must run the governed fresh test command on the pinned Node 22 runtime.
