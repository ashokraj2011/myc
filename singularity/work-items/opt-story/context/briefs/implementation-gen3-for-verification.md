# Approved agent brief — Implementation

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `opt-story`
- Producer: `implementation` generation 3
- Consumer: `verification`
- Source: `singularity/work-items/opt-story/artifacts/implementation/implementation-summary.md`
- Source SHA-256: `84a8d308d58ef3f4b975383d15308253355e97c39426bf00b897dd2f414910c9`

## Summary from “Agent brief”

The shared standard/scientific keypad exposes a Binary action. It converts the current entry, evaluated result, or recalled history result using exact decimal digits and enters the normal post-result state. Unsupported values use the calculator's existing `Error` display; values exceeding the resource limit show a distinct size error.

## Changed components and decisions

- `src/App.jsx` converts the current entry, evaluated result, or recalled result to binary using integer arithmetic, rejecting negative, fractional, and invalid values. The source binds `@clause:OPT-STORY:REQ-001`, `@clause:OPT-STORY:REQ-002`, and all four acceptance clauses.
- `src/components/StandardKeypad.jsx` adds the shared Binary button using existing sound and style conventions, bound to `@clause:OPT-STORY:REQ-001`.
- `src/App.test.jsx` verifies the supported examples, invalid values, precision, subsequent entry, and shared scientific-mode behavior.
- `e2e/binary.pw.js` exercises entering and evaluating 2, activating Binary, and observing 10 in the display; it binds `OPT-STORY:REQ-001` and `OPT-STORY:AC-001`.
- `.nvmrc` selects Node 22 for verification because the newer local Node runtime does not provide the expected test `localStorage` behavior. PAM-002 added it to the plan as a supporting build-configuration change; it is not product code.
- For an unfinished entry the expression is converted; after evaluation or history recall the result is converted. Grouping separators and scientific notation in evaluated results are interpreted as decimal values.
- Conversion uses exact integer arithmetic without a 4096-significant-digit maximum. An implementation allocation guard rejects values that would expand beyond one million resulting decimal digits; zero remains valid regardless of exponent.

### Changes outside the plan

- `package.json`: adds the Playwright dependency and `test:e2e` script. Inspection confirms the script invokes the configured Playwright runner. Not applicable: test tooling is not product code.
- `package-lock.json`: records the Playwright dependency tree. Inspection confirms it matches the manifest. Not applicable: dependency lock data is not product code.
- `playwright.config.js`: configures the E2E test location and a loopback Vite server. Inspection confirms the test URL and server command match. Not applicable: test configuration is not product code.

## Tests and operational notes

`src/App.test.jsx` covers zero, five, rejected inputs, large and formatted values, history recall, the resource limit, subsequent entry, and scientific mode. `e2e/binary.pw.js` verifies 2 converts to 10 through the real browser interface. The Playwright configuration starts Vite on loopback at `127.0.0.1:4177`; no external service or rollout change is required.
