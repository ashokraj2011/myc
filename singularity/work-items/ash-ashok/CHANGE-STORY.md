<!-- singularity-flow:change-story {"summary":"9 files and 6 functions changed, 7 tests; SFlow's run: 38 passed.","steps":["implementation@11"]} -->
# What this change does: ash-ashok, "ashok graph (copy)"

> Written by SFlow from its records, with the code step's own plain-English notes where they passed its checks. SFlow writes it again when the code or its tests change.

## 1. What we had to do

Create graph plotter like the one attached

Requirements:

- `ASH-ASHOK:REQ-001` The browser interface shall display a coordinate grid modeled on the supplied graphing-calculator image, including the initial -10 to 10 horizontal and -5 to 5 vertical ranges. *(S1, S3)*
- `ASH-ASHOK:REQ-002` The browser interface shall accept valid algebraic expressions and update the graph canvas to render each entered expression. *(S2)*
- `ASH-ASHOK:REQ-003` The browser interface shall render a circle of radius 6 centered at the origin when entered as `x^2 + y^2 = 36`. *(S1)* [scope:SRI-15d4e5bd263a]
- `ASH-ASHOK:REQ-004` The browser interface shall preserve a previously rendered valid expression when a second valid expression is entered. *(S2)*
- `ASH-ASHOK:REQ-006` The browser interface shall remain usable when the normal desktop browser viewport is resized. *(S4)*
- `ASH-ASHOK:REQ-007` The browser interface shall accept standard algebraic expression syntax for arbitrary entered curves, including linear and quadratic expressions, rather than limiting plotting to the radius-6 circle. *(S2)*
- `ASH-ASHOK:REQ-005` The browser interface shall remain keyboard usable for expression entry and interaction in a normal modern desktop browser. *(S1, S2)*

Acceptance criteria:

- `ASH-ASHOK:AC-001` A Playwright test shall enter `x^2 + y^2 = 36` and establish that the rendered circle is centered at the origin and has radius 6. *(S1)* [scope:SRI-15d4e5bd263a]
- `ASH-ASHOK:AC-002` Visual inspection shall confirm that the standalone page has a graph canvas, coordinate grid, expression input, and controls presented with the supplied calculator layout. *(S1, S3)*
- `ASH-ASHOK:AC-003` Keyboard inspection and browser testing shall confirm that a user can enter an expression and operate the plotter with the keyboard in a normal modern desktop browser. *(S1, S2)*
- `ASH-ASHOK:AC-004` Visual inspection and browser testing shall confirm that the graph canvas and expression controls remain visible and usable after the normal desktop browser viewport is resized. *(S4)*
- `ASH-ASHOK:AC-005` An automated browser test shall enter `y = x` and `y = x^2` and establish that each standard algebraic expression renders as a distinct curve. *(S2)*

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

**Edited** `src/App.css` (serves `ASH-ASHOK:REQ-006`)

- Functions not listed for CSS files; see the file itself.

**Edited** `src/App.jsx` (serves `ASH-ASHOK:REQ-005`)

- **Edited** `App`: not described yet.
- **Edited** `App.handleKeyDown`: not described yet.

**Edited** `src/components/FunctionGrapher.jsx` (serves `ASH-ASHOK:REQ-001`, `ASH-ASHOK:REQ-002`, `ASH-ASHOK:REQ-003`, `ASH-ASHOK:REQ-004`, `ASH-ASHOK:REQ-005`, `ASH-ASHOK:REQ-006`, `ASH-ASHOK:REQ-007`)

- **New** `getGraphGeometry`: not described yet.
- **Edited** `FunctionGrapher`: not described yet.
- **New** `FunctionGrapher.handleResize`: not described yet.
- **New** `FunctionGrapher.addEquation`: not described yet.

**Edited** `src/index.css` (serves `ASH-ASHOK:REQ-006`)

- Functions not listed for CSS files; see the file itself.

**Edited** `vite.config.js`

- No function was added, changed or removed; other lines changed.

Removed: nothing.

## 5. How it was tested

**Edited** `src/App.test.jsx` (covers `ASH-ASHOK:AC-001`, `ASH-ASHOK:AC-002`, `ASH-ASHOK:AC-003`, `ASH-ASHOK:AC-004`, `ASH-ASHOK:AC-005`)

- New test "uses equal unit scales and exact initial graph ranges", covers `ASH-ASHOK:AC-001`, `ASH-ASHOK:AC-002`
- New test "renders the graph canvas and keeps expression entry usable", covers `ASH-ASHOK:AC-001`, `ASH-ASHOK:AC-002`, `ASH-ASHOK:AC-003`
- New test "preserves multiple valid expressions", covers `ASH-ASHOK:AC-005`
- New test "keeps grapher controls available after a viewport resize", covers `ASH-ASHOK:AC-004`

**Edited** `src/test/setup.js`

- SFlow found no test case it can name in this file.

**New** `tests/graph.spec.js` (covers `ASH-ASHOK:AC-001`, `ASH-ASHOK:AC-002`, `ASH-ASHOK:AC-005`)

- New test "plots a radius-6 circle and retains visual evidence", covers `ASH-ASHOK:AC-001`, `ASH-ASHOK:AC-002`
- New test "renders the graph layout and coordinate grid", covers `ASH-ASHOK:AC-002`
- New test "plots linear and quadratic expressions and retains viewport evidence", covers `ASH-ASHOK:AC-005`

SFlow ran them on the delivered code (Implementation version 11): 38 passed.

## 6. Outside the plan

- `src/test/setup.js`: by Copilot, through a terminal command, as a supporting change
- `vite.config.js`: by Copilot, through a terminal command: no reason written
