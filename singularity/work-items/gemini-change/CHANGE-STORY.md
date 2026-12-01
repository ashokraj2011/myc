<!-- singularity-flow:change-story {"summary":"7 files and 11 functions changed, 6 tests; SFlow's run: 37 passed.","steps":["implementation@1"]} -->
# What this change does: gemini-change, "gemin"

> Written by SFlow from its records, with the code step's own plain-English notes where they passed its checks. SFlow writes it again when the code or its tests change.

## 1. What we had to do

Create graph plotter like the one given in the link

Requirements:

- `GEMINI-CHANGE:REQ-001` The plotter must plot valid 2D Cartesian expressions entered by a public visitor. *(S1)*
- `GEMINI-CHANGE:REQ-002` The plotter must plot `x^2 + y^2 = 36` with center `(0, 0)` and radius 6 units. [scope:SRI-15d4e5bd263a] *(S1, S2)*
- `GEMINI-CHANGE:REQ-003` The plotter must accept no more than 10 expressions and no expression longer than 500 characters; the eleventh expression and over-length expressions must leave the existing graph unchanged. *(S1)*
- `GEMINI-CHANGE:REQ-004` The plotter must be available to public visitors without a sign-in requirement. *(S1)*

Acceptance criteria:

- `GEMINI-CHANGE:AC-001` When a public visitor enters `x^2 + y^2 = 36`, the rendered browser graph is visually verified to show an origin-centered circle with radius 6 units. *(S2)*
- `GEMINI-CHANGE:AC-002` A Playwright test enters `x^2 + y^2 = 36` and verifies that the rendered circle is centered at `(0, 0)` and has radius 6 units. [scope:SRI-15d4e5bd263a] *(S2)*
- `GEMINI-CHANGE:AC-003` Inspection of the public plotter entry point confirms that no sign-in step is required. *(S1)*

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

**Edited** `src/components/FunctionGrapher.jsx` (serves `GEMINI-CHANGE:REQ-001`, `GEMINI-CHANGE:REQ-002`, `GEMINI-CHANGE:REQ-003`, `GEMINI-CHANGE:REQ-004`)

- **Edited** `FunctionGrapher`: not described yet.
- **New** `FunctionGrapher.addExpression`: not described yet.
- **New** `FunctionGrapher.handleSubmit`: not described yet.
- **New** `FunctionGrapher.handleRemove`: not described yet.

**New** `src/utils/graphPlotter.js` (serves `GEMINI-CHANGE:REQ-001`, `GEMINI-CHANGE:REQ-002`, `GEMINI-CHANGE:REQ-003`)

- **New** `testEvaluate`: not described yet.
- **New** `validateAndCompileExpression`: not described yet.
- **New** `validateAndCompileExpression.fn`: not described yet.
- **New** `validateAndCompileExpression.fnXY`: not described yet.
- **New** `validateAndCompileExpression.fn`: not described yet.
- **New** `interpolateZero`: not described yet.
- **New** `extractImplicitSegments`: not described yet.

**Edited** `vite.config.js`

- No function was added, changed or removed; other lines changed.

Removed: nothing.

## 5. How it was tested

**New** `e2e/grapher-circle.spec.js` (covers `GEMINI-CHANGE:AC-001`, `GEMINI-CHANGE:AC-002`)

- New test "public visitor plots x^2 + y^2 = 36 as an origin-centered radius-6 circle", covers `GEMINI-CHANGE:AC-001`, `GEMINI-CHANGE:AC-002`

**New** `src/components/FunctionGrapher.test.jsx` (covers `GEMINI-CHANGE:REQ-001`, `GEMINI-CHANGE:REQ-002`, `GEMINI-CHANGE:REQ-003`)

- New test "starts empty with no plotted expressions and plots a valid 2D Cartesian expression", covers `GEMINI-CHANGE:REQ-002`, `GEMINI-CHANGE:REQ-003`
- New test "plots x^2 + y^2 = 36 as an origin-centered circle of radius 6 units"
- New test "accepts at most 10 expressions and leaves existing expressions unchanged on the 11th"
- New test "accepts a 500-character expression and rejects a 501-character expression without changing existing graph"
- New test "rejects invalid expressions without modifying existing plotted expressions"

SFlow ran them on the delivered code (Implementation version 1): 37 passed.
