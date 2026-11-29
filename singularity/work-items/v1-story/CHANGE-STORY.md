<!-- singularity-flow:change-story {"summary":"8 files and 1 function changed, 6 tests; SFlow's run: 37 passed.","steps":["implementation@3"]} -->
# What this change does: v1-story, "ashok graph"

> Written by SFlow from its records, with the code step's own plain-English notes where they passed its checks. SFlow writes it again when the code or its tests change.

## 1. What we had to do

Create graph plotter like the one attached

Requirements:

- `V1-STORY:REQ-001` The plotter shall provide an expression-entry interface and plot a valid entered expression on the coordinate grid. *(S1)*
- `V1-STORY:REQ-002` The plotter shall support the circle equation `x^2 + y^2 = 36` and render the circle with center `(0, 0)` and radius 6 coordinate units. *(S2)* [scope:SRI-15d4e5bd263a]
- `V1-STORY:REQ-003` The graph view shall retain visible grid lines and axes while expressions are entered or changed. *(S1)*
- `V1-STORY:REQ-004` The visitor shall be able to pan and zoom the graph view, and shall have access to plot settings. *(S1)*
- `V1-STORY:CON-002` The plotter shall treat invalid or unparsable input as a failed plot attempt that leaves the existing valid graph state unchanged. This boundary implements the arbitrary-expression scope confirmed by `specification-v1-Q-001`. *(S1)*
- `V1-STORY:CON-001` The plotter shall not require sign-in or account operations for expression plotting or graph viewing. *(S1)*

Acceptance criteria:

- `V1-STORY:AC-001` Entering a valid expression produces the corresponding curve in the coordinate grid without removing the grid or axes. *(S1)*
- `V1-STORY:AC-002` A Playwright test verifies that the radius-6 circle is visible, centered at the origin, and geometrically correct in the rendered coordinate system. *(S2)* [scope:SRI-15d4e5bd263a]

## 2. How it works

Not described yet: the code step wrote no explanation SFlow could show.

## 3. Why we did it this way

- No reason is recorded: the approved plan and design list no decisions, and the code step gave none.

## 4. What we changed

**New** `.nvmrc`

- Functions not listed for this kind of file; see the file itself.

**Edited** `package-lock.json`

- Functions not listed for JSON files; see the file itself.

**Edited** `package.json`

- Functions not listed for JSON files; see the file itself.

**New** `playwright.config.js`

- No function was added, changed or removed; other lines changed.

**Edited** `src/components/FunctionGrapher.jsx` (serves `V1-STORY:AC-001`, `V1-STORY:CON-002`, `V1-STORY:REQ-001`, `V1-STORY:REQ-002`, `V1-STORY:REQ-003`, `V1-STORY:REQ-004`)

- **Edited** `FunctionGrapher`: not described yet.

**New** `test-results/.last-run.json`

- Functions not listed for JSON files; see the file itself.

**New** `test-results/circle-radius-6.png`

- Functions not listed for .png files; see the file itself.

**Edited** `vite.config.js`

- No function was added, changed or removed; other lines changed.

Removed: nothing.

## 5. How it was tested

**Edited** `src/App.test.jsx`

- SFlow found no test case it can name in this file.

**New** `src/components/FunctionGrapher.test.jsx` (covers `V1-STORY:AC-001`, `V1-STORY:AC-002`)

- New test "plots valid expressions while retaining grid and axes", covers `V1-STORY:AC-001`
- New test "draws a radius-6 circle at the origin", covers `V1-STORY:AC-002`
- New test "keeps the fitted view scale when switching from a circle to a preset"
- New test "keeps the existing canvas after invalid input"
- New test "supports zoom, reset, pan controls, and plot settings"

**Edited** `src/test/setup.js`

- SFlow found no test case it can name in this file.

**New** `tests/graph.spec.js` (covers `V1-STORY:AC-002`)

- New test "renders a radius-6 circle at the origin", covers `V1-STORY:AC-002`

SFlow ran them on the delivered code (Implementation version 3): 37 passed.

## 6. Outside the plan

- `vite.config.js`: by Copilot, through a terminal command: limited Vitest discovery to `src` unit tests so Playwright specs are not executed by the wrong runner.

## Decided by a person, not checked by SFlow

- Implementation version 1: ashokraj2011 said SFlow's check code.delivery.acceptance-tag-unattached on src/components/FunctionGrapher.test.jsx (V1-STORY:AC-001) is wrong here: "this is fine we are good here". Recorded as overridden, not passed.
- Implementation version 1: ashokraj2011 said SFlow's check code.delivery.acceptance-tag-unattached on src/components/FunctionGrapher.test.jsx (V1-STORY:AC-002) is wrong here: "this is fine we are good to go dont worry". Recorded as overridden, not passed.
