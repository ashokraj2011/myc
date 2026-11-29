# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `v1-story`
- Producer: `specification` generation 2
- Consumer: `implementation`
- Source: `singularity/work-items/v1-story/artifacts/specification/spec.md`
- Source SHA-256: `28a47ed082553a5212a397690c319c334ce48d30b1940c5ed90e98396a4c7047`

## Summary from “Agent brief”

Build a graph plotter whose visual baseline is the supplied screenshot: a coordinate grid and axes, an expression-entry panel, and controls for pan and zoom. It accepts arbitrary plotted expressions and explicitly renders the circle of radius 6 centered at the origin. The principal actor is a visitor using the graph plotter. Save, login, signup, and help behavior are not required by this Story.

## Actors

- **Visitor:** May enter expressions, view the graph, pan or zoom the coordinate view, and open plot settings. The Story does not grant or require account-specific authority.

## User scenarios

### S1 — Plot an expression in the graph plotter

**Priority:** P1
**Actor:** Visitor
**Context:** The plotter is open and the coordinate grid and expression-entry area are visible.

- **Given** the expression entry is empty
  **When** the visitor enters a valid expression
  **Then** the expression is represented as a plotted curve on the coordinate grid

- **Given** a valid expression is already plotted
  **When** the visitor changes the expression
  **Then** the displayed plot updates to represent the new expression

### S2 — Verify a circle of radius 6 at the origin

**Priority:** P2
**Actor:** Visitor
**Context:** The coordinate plot shows the grid and axes from the visual baseline.

- **Given** the plotter is ready to accept an expression
  **When** the visitor enters the circle equation for a radius of 6 centered at the origin
  **Then** the visible curve has a centered origin and an observed radius of 6 coordinate units

- **Given** the Playwright acceptance test runs against the implementation
  **When** it inspects the rendered circle and the origin-centered geometry
  **Then** the test passes because the circle is visible and has radius 6 in the configured coordinate system

## Failure and empty states

- **Empty:** With no entered expression, no expression curve is plotted and the coordinate grid remains visible.
- **Failure:** An invalid or unparsable expression does not produce a curve or change an already rendered plot to that invalid expression.
- **Partial:** Multiple valid expressions may be displayed together; changing or removing one expression leaves the remaining expressions visible.

## Permissions

All visitors may plot expressions and use the graph view controls. There are no account-only actions required by this Story.

## Boundary conditions

- The initial view uses a coordinate grid and visibly labeled axes like the screenshot; no fixed numeric zoom range or expression count was supplied.
- An empty expression has no plotted curve.
- A valid circle at the origin is represented as `x^2 + y^2 = 36`, so both axes pass through the origin and the radius remains 6 coordinate units.
- Invalid or unparsable expressions do not create a new curve.

## Requirements

- The plotter shall provide an expression-entry interface and plot a valid entered expression on the coordinate grid. *(S1)* [V1-STORY:REQ-001]
- The plotter shall support the circle equation `x^2 + y^2 = 36` and render the circle with center `(0, 0)` and radius 6 coordinate units. *(S2)* [scope:SRI-15d4e5bd263a] [V1-STORY:REQ-002]
- The graph view shall retain visible grid lines and axes while expressions are entered or changed. *(S1)* [V1-STORY:REQ-003]
- The visitor shall be able to pan and zoom the graph view, and shall have access to plot settings. *(S1)* [V1-STORY:REQ-004]
- The plotter shall treat invalid or unparsable input as a failed plot attempt that leaves the existing valid graph state unchanged. This boundary implements the arbitrary-expression scope confirmed by `specification-v1-Q-001`. *(S1)* [V1-STORY:CON-002]
- The plotter shall not require sign-in or account operations for expression plotting or graph viewing. *(S1)* [V1-STORY:CON-001]

- Entering a valid expression produces the corresponding curve in the coordinate grid without removing the grid or axes. *(S1)* [V1-STORY:AC-001]
- A Playwright test verifies that the radius-6 circle is visible, centered at the origin, and geometrically correct in the rendered coordinate system. *(S2)* [scope:SRI-15d4e5bd263a] [V1-STORY:AC-002]

## Non-functional requirements

- None: the pinned request and clarification define visual behavior and acceptance, but state no measurable latency, throughput, availability, accessibility, privacy, or retention target.

## Assumptions

- The attached screenshot establishes the visual style and core graphing controls, while the Story text establishes the radius-6 circle acceptance obligation.
- No fixed coordinate range, expression parser, or implementation technology is specified; these are implementation decisions resolved in later phases.

## Out of scope

- Save or stored graph accounts.
- Login, signup, and help workflows.
- Account-specific permissions or collaboration.
- A mobile layout was not specified and is outside the pinned requirements.
