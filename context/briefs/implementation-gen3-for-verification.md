# Approved agent brief — Implementation

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `cx-syoty`
- Producer: `implementation` generation 3
- Consumer: `verification`
- Source: `docs/stories/cx-syoty/implementation/implementation-summary.md`
- Source SHA-256: `ffdf1afb83e72cb253e9a36ea3d826e41cc65c742ba56bd24ecc5b675282dcb7`

## Summary from “Agent brief”

Replaced the prior calculator shell with a responsive BA II Plus-style screen matching DOC-001. Added visible keypad activation and retained the React/Vite entry and Vitest setup; full proprietary financial and scientific behavior remains outside this Story.

Version 3 constrains the display grid column so growing display text does not resize the calculator after keypad activation.

## Changed components and decisions

                                                          
- `src/App.jsx` — renders the BA II Plus case, branding, display, and keyed control arrangement.
- `src/App.css` — provides the desktop and narrow-responsive visual layout derived from DOC-001.
- `src/App.css` — constrains the display's grid column and minimum width so long values cannot expand the layout.
- `src/index.css` — provides the page-level reset and viewport sizing.

                                                         
- `src/App.jsx` — keypad activation changes visible state and digit display within the approved screen-matching scope.

### Changes outside the plan

- `src/App.test.jsx` — replaced unrelated prior calculator tests with Story-bound BA II Plus screen tests.

## Tests and operational notes

`src/App.test.jsx` covers screen structure, visible keypad activation, responsive structure, and keypad-label uniqueness:
- `@ac:CX-SYOTY:AC-001` — branded screen and complete keypad structure.
- `@ac:CX-SYOTY:AC-002` — visible activation and digit display update.
- `@ac:CX-SYOTY:AC-003` — complete 13-row narrow-layout structure.
- `@ac:CX-SYOTY:REQ-002` — 200 deterministic input-state checks across boundary and unicode/empty input classes; these do not establish the planned keypad-group invariance.
- A second 200-iteration DOM test checks that labels and row membership remain unchanged across generated key interactions and simulated viewport widths. It does not establish that the initial labels match DOC-001 or verify browser layout.

Browser diagnostic: at 1280×1000 and 390×844, the case, display and keypad dimensions were unchanged after 50 clicks on 7. Restoring the previous CSS in the browser expanded the narrow display from 310.16 px to 960.56 px. The desktop, activated-key and responsive screenshots were recaptured; no screenshot comparison against DOC-001 has been established.

The version 2 retained test run reported 21 passing tests, while the approval check reported an AC-002 committed witness mismatch. The prior evidence remains preserved; a fresh version 3 submission must establish its own evidence.

K-cfbeded63007: Does not apply because version 3 does not change `src/App.jsx`.
