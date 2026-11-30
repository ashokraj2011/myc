# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `ash-ashok`
- Producer: `specification` generation 2
- Consumer: `implementation`
- Source: `singularity/work-items/ash-ashok/artifacts/specification/spec.md`
- Source SHA-256: `cc7cff9fe8d671b6c22b97a144bf0071729646106f97f059204ca1bf04aaa098`

## Summary from “Agent brief”

Build a responsive browser-based standalone graph plotter modeled on the supplied GeoGebra-style calculator. Its primary outcome is to show a coordinate grid, accept algebraic expressions, render arbitrary entered curves, and demonstrate the origin-centered radius-6 circle from `x^2 + y^2 = 36`. The principal actor is a person using the calculator; the major constraint is that the initial grid matches the shown ranges. Exclude authentication, cloud accounts, data storage, 3D plotting, and tools not shown in the pinned interface.

## Actors

The calculator user may enter expressions, view plots, and perform the controls available in the graphing interface. No elevated role or permission is required.

## User scenarios

### S1 — Plot the origin-centered radius-6 circle

**Priority:** P1
**Actor:** Calculator user
**Context:** The browser page is open and the coordinate grid is visible.

- **Given** the plotter is loaded
  **When** the user enters `x^2 + y^2 = 36`
  **Then** the plotter renders a circle with radius 6 centered at the origin

- **Given** the radius-6 circle is rendered
  **When** the Playwright test selects the expression input and submits the expression
  **Then** the test observes the circle and verifies its center and radius

### S2 — Enter and plot an arbitrary algebraic expression

**Priority:** P2
**Actor:** Calculator user
**Context:** The browser page is open and no expression is required to already exist.

- **Given** the expression input is available
  **When** the user enters a valid supported algebraic expression
  **Then** the graph canvas updates to show that expression

- **Given** the expression input is available
  **When** the user enters a second valid expression
  **Then** the graph canvas may show both expressions without removing the first

### S3 — Open the plotter before an expression is entered

**Priority:** P2
**Actor:** Calculator user
**Context:** The standalone page has loaded for the first time.

- **Given** no expression has been entered
  **When** the page first opens
  **Then** the coordinate grid is visible with no plotted curve

### S4 — Resize the browser window while using the plotter

**Priority:** P2
**Actor:** Calculator user
**Context:** The browser is showing a plotted expression.

- **Given** the plotter is displayed in a normal desktop browser
  **When** the browser viewport is resized
  **Then** the graph canvas and expression controls remain usable and visible

## Failure and empty states

- **Empty:** No expression has been entered, so the grid is displayed and no curve is plotted.
- **Failure:** This specification does not invent an error dependency or exact error wording; invalid-expression behavior remains dependent on the implementation contract and must be clarified before implementation.
- **Partial:** When two expressions are entered, the successfully rendered expression remains visible while the other expression's result is unspecified without a clarified invalid-expression contract.

## Permissions

Not applicable: the requested graph plotter has no roles or permission-restricted operations.

## Boundary conditions

- The initial horizontal axis range is -10 through 10 and the initial vertical axis range is -5 through 5.
- Zoom limits, pan limits, expression-length limits, and supported-expression syntax beyond `x^2 + y^2 = 36` are not specified.
- The radius-6 circle uses the origin as its center and is plotted in the initial coordinate system.
- A page with no expression is a valid empty state and displays only the coordinate grid.

## Requirements

- The browser interface shall display a coordinate grid modeled on the supplied graphing-calculator image, including the initial -10 to 10 horizontal and -5 to 5 vertical ranges. *(S1, S3)* [ASH-ASHOK:REQ-001]
- The browser interface shall accept valid algebraic expressions and update the graph canvas to render each entered expression. *(S2)* [ASH-ASHOK:REQ-002]
- The browser interface shall render a circle of radius 6 centered at the origin when entered as `x^2 + y^2 = 36`. *(S1)* [ASH-ASHOK:REQ-003] [scope:SRI-15d4e5bd263a]
- The browser interface shall preserve a previously rendered valid expression when a second valid expression is entered. *(S2)* [ASH-ASHOK:REQ-004]
- The browser interface shall remain usable when the normal desktop browser viewport is resized. *(S4)* [ASH-ASHOK:REQ-006]
- The browser interface shall accept standard algebraic expression syntax for arbitrary entered curves, including linear and quadratic expressions, rather than limiting plotting to the radius-6 circle. *(S2)* [ASH-ASHOK:REQ-007]

- A Playwright test shall enter `x^2 + y^2 = 36` and establish that the rendered circle is centered at the origin and has radius 6. *(S1)* [ASH-ASHOK:AC-001] [scope:SRI-15d4e5bd263a]
- Visual inspection shall confirm that the standalone page has a graph canvas, coordinate grid, expression input, and controls presented with the supplied calculator layout. *(S1, S3)* [ASH-ASHOK:AC-002]
- Keyboard inspection and browser testing shall confirm that a user can enter an expression and operate the plotter with the keyboard in a normal modern desktop browser. *(S1, S2)* [ASH-ASHOK:AC-003]
- Visual inspection and browser testing shall confirm that the graph canvas and expression controls remain visible and usable after the normal desktop browser viewport is resized. *(S4)* [ASH-ASHOK:AC-004]
- An automated browser test shall enter `y = x` and `y = x^2` and establish that each standard algebraic expression renders as a distinct curve. *(S2)* [ASH-ASHOK:AC-005]

## Non-functional requirements

- The browser interface shall remain keyboard usable for expression entry and interaction in a normal modern desktop browser. *(S1, S2)* [ASH-ASHOK:REQ-005]
- The Story records no latency, throughput, availability, privacy, retention, or additional accessibility numeric targets at this specification phase.

## Assumptions

- A modern desktop browser is the initial target platform.
- The supplied image is visual evidence of the desired layout and is not a claim that every control in the image must be implemented.
- `x^2 + y^2 = 36` is the canonical expression for the radius-6 circle.

## Out of scope

- Authentication or sign-in.
- Saved graphs, cloud sharing, and account-dependent features.
- 3D plotting.
- Implementing controls that are visible in the reference image but not committed by the pinned request or recorded answers.
- Numeric zoom limits, pan limits, expression-language limits, and latency targets beyond those stated above.
