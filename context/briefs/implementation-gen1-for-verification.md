# Approved agent brief — Implementation

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `cx-syoty`
- Producer: `implementation` generation 1
- Consumer: `verification`
- Source: `docs/stories/cx-syoty/implementation/implementation-summary.md`
- Source SHA-256: `97031599b4ba69772c3e657e9f5899f7f30961d4c76e0ee40e63b4776e2424e7`

## Summary from “Agent brief”

Replaced the prior calculator shell with a responsive BA II Plus-style screen matching DOC-001. Added visible keypad activation and retained the React/Vite entry and Vitest setup; full proprietary financial and scientific behavior remains outside this Story.

## Changed components and decisions

                                                          
- `src/App.jsx` — renders the BA II Plus case, branding, display, and keyed control arrangement.
- `src/App.css` — provides the desktop and narrow-responsive visual layout derived from DOC-001.
- `src/index.css` — provides the page-level reset and viewport sizing.

                                                         
- `src/App.jsx` — keypad activation changes visible state and digit display within the approved screen-matching scope.

### Changes outside the plan

- `src/App.test.jsx` — replaced unrelated prior calculator tests with Story-bound BA II Plus screen tests.

## Tests and operational notes

`src/App.test.jsx` covers screen structure, visible keypad activation, responsive structure, and keypad-label uniqueness:
- `@ac:CX-SYOTY:AC-001` — branded screen and complete keypad structure.
- `@ac:CX-SYOTY:AC-002` — visible activation and digit display update.
- `@ac:CX-SYOTY:AC-003` — complete 13-row narrow-layout structure.

Operational note: shell Node is 26.12.0 while `.nvmrc` pins Node 22.14.0; use Node 22.14.0 or publication's resolved runner for governed test execution.
