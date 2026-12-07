# Implementation plan — cx-syoty

## Agent brief

Replace the existing multi-mode calculator presentation with a responsive BA II Plus-inspired screen matching DOC-001. Keep the React/Vite entry in `src/App.jsx`, layout in `src/App.css` and `src/index.css`, and proof in Vitest files `src/App.test.jsx` and `src/build.test.js`. The principal proof is visual comparison plus npm test execution. Delivery is screen-matching only, not a complete proprietary financial/scientific model.

## Approach

Use the existing React application and Vite build as the delivery base. Rework the root shell in `src/App.jsx` and its CSS to present the BA II Plus case, display, branding, and keypad arrangement from DOC-001. Keep the change confined to existing UI and test surfaces; do not introduce a backend or new dependencies. Implement only visibly responsive keypad behavior within the approved screen-matching scope.

## Affected surfaces

| Surface | Change | Serves |
|---|---|---|
| `src/App.jsx` | Replace the active calculator shell and keypad interaction wiring with the screenshot-matching layout and visible available-control responses. | [CX-SYOTY:REQ-001], [CX-SYOTY:REQ-003], [CX-SYOTY:AC-002] |
| `src/App.css` | Define the calculator case, display, button grouping, branding, and responsive sizing derived from DOC-001. | [CX-SYOTY:REQ-001], [CX-SYOTY:REQ-002], [CX-SYOTY:REQ-004], [CX-SYOTY:AC-003] |
| `src/index.css` | Preserve the page-level reset and viewport background needed for the responsive calculator shell. | [CX-SYOTY:REQ-004], [CX-SYOTY:AC-003] |
| `src/App.test.jsx` | Add or update behavior and layout assertions for visible keypad response and npm test coverage. | [CX-SYOTY:AC-001], [CX-SYOTY:AC-002] |

## Sequencing

1. Establish the screenshot-matching DOM structure and keyed control labels in `src/App.jsx`.
2. Implement the visual hierarchy and responsive sizing in `src/App.css` and `src/index.css`.
3. Add visible activation behavior for controls retained in scope.
4. Update Vitest coverage and capture the visual witness for review.
5. Run the existing npm test and build checks, then retain the approved evidence copy.

## Test strategy

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `CX-SYOTY:AC-001` | `docs/stories/cx-syoty/evidence/ba2plus-desktop.png` | `src/App.test.jsx`, `src/build.test.js` | evidence | The npm test suite passes and the visual comparison witness matches the pinned screenshot. |
| `CX-SYOTY:AC-002` | `docs/stories/cx-syoty/evidence/ba2plus-keypad-state.png` | `src/App.test.jsx` | evidence | Activating an in-scope keypad control changes the visible interface state. |
| `CX-SYOTY:AC-003` | `docs/stories/cx-syoty/evidence/ba2plus-responsive.png` | verification: CX-SYOTY:AC-003 | evidence | The responsive calculator sections remain visible without clipping or overlap at supported widths. |
| `CX-SYOTY:REQ-001` | `docs/stories/cx-syoty/evidence/ba2plus-desktop.png` | verification: CX-SYOTY:AC-001 | evidence | The outer calculator, display, branding, and keypad arrangement match the screenshot. |
| `CX-SYOTY:REQ-002` | `docs/stories/cx-syoty/evidence/ba2plus-desktop.png` | verification: CX-SYOTY:AC-001 | evidence | Pictured keypad labels and groups remain present and correctly positioned. |
| `CX-SYOTY:REQ-003` | `src/App.jsx` | `src/App.test.jsx` | modified | Available in-scope controls provide a visible state response. |
| `CX-SYOTY:REQ-004` | `docs/stories/cx-syoty/evidence/ba2plus-responsive.png` | verification: CX-SYOTY:AC-003 | evidence | The calculator remains recognizable and unclipped on desktop and narrow viewports. |

## Verification contracts

| Criterion | Slot | Method | Witness | Role | Required assurance |
|---|---|---|---|---|---|
| `CX-SYOTY:AC-001` | suite | test | `src/App.test.jsx` | primary | module-observed |
| `CX-SYOTY:AC-001` | screen | visual | `docs/stories/cx-syoty/evidence/ba2plus-desktop.png` | primary | source-bound |
| `CX-SYOTY:AC-001` | screenshot | inspection | `DOC-001 — Screenshot 2026 12 06 at 9.53.21 AM` | primary | source-bound |
| `CX-SYOTY:AC-002` | keypad-test | test | `src/App.test.jsx` | primary | module-observed |
| `CX-SYOTY:AC-002` | keypad-state | visual | `docs/stories/cx-syoty/evidence/ba2plus-keypad-state.png` | primary | source-bound |
| `CX-SYOTY:AC-003` | responsive | visual | `docs/stories/cx-syoty/evidence/ba2plus-responsive.png` | primary | source-bound |

## Supporting files

## Constitution articles

None: this Story pinned no constitution.

## Risks and rollback

Responsive CSS or DOM changes could reduce visual fidelity or cause clipping. Detect through screenshot comparison at desktop and narrow widths and Vitest assertions for layout and visible state. Roll back the UI-only changes in `src/App.jsx`, `src/App.css`, and `src/index.css`, and restore test code or evidence only if it is locally changed by this work.


## Correctness properties

<!-- SFlow prepared one starter row per universal requirement. Fill the input domain and plain helper function, or change Kind to `example: <reason>` / `not-applicable: <reason>`. Shapes: round-trip, invariant, reference-oracle, metamorphic, invalid-input-rejection, action-sequence. -->
| Property | Validates | Kind | Input domain | Invariant |
| --- | --- | --- | --- | --- |
| P1 | `CX-SYOTY:REQ-002` | invariant | Keypad controls and their displayed labels across the DOM under desktop and narrow supported viewports. | Every pictured label remains present once, in its assigned control group, and no control name or group relationship changes across responsive renders. |

## Prior lessons addressed

- `K-29095c1206d3`: the verification plan records the npm/Vite runtime and build outcome through package scripts and `src/build.test.js`.
- `K-8744752e0e28`: the verification contracts bind tests and visual witnesses to the exact AC Criterion instead of relying on suite counts alone.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=docs/stories/cx-syoty/specification/spec.md sha256=35d62833243606e5202aca6a22943a212877858524c52fc7a004d54c8670a8ed status=captured projection=approved-summary representation-sha256=sha256:ff058c6329a547d7a9cd4688521183afb07a4ff69f0e9cdd9b9cc1271368c243 brief-sha256=ff058c6329a547d7a9cd4688521183afb07a4ff69f0e9cdd9b9cc1271368c243 expansion=sfref:v1:story:cx-syoty:d33d64005f078b24e1d08debd4457a43e978afdf1644f31a0453cba7ad3aec2b -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `cx-syoty`
- Producer: `specification` generation 1
- Consumer: `planning`
- Source: `docs/stories/cx-syoty/specification/spec.md`
- Source SHA-256: `35d62833243606e5202aca6a22943a212877858524c52fc7a004d54c8670a8ed`

## Summary from “Agent brief”

Build a responsive web calculator whose layout, key grouping, display, and branding visually match the pinned Texas Instruments BA II Plus business analyst screenshot. The principal actor is a person using the calculator. The product must present a calculator interface that is usable at desktop and mobile widths and must visually agree with the screenshot. The npm test suite must pass, including visual screenshot-comparison coverage. The Story is limited to screen matching; it does not require implementation of the full BA II Plus financial or scientific calculation model. Numeric presentation should follow BA II Plus mode conventions where they are implemented.

## Actors

| Actor | Authority |
|---|---|
| Calculator user | May view the calculator and activate available keypad controls. |
| Test runner | May execute the npm test suite and visual comparison; it holds no product authority. |

## User scenarios

### S1 — View the calculator like the screenshot

**Priority:** P1
**Actor:** Calculator user
**Context:** The user opens the responsive web application at a supported viewport.

- **Given** the application is loaded
  **When** the page renders
  **Then** the display shows the pictured calculator arrangement, including the BA II Plus branding, business-analyst label, display area, and keypad.

### S2 — Reuse the calculator controls

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator is visible and available controls are enabled.

- **Given** the calculator is in its initial state
  **When** the user activates keypad controls
  **Then** the interface responds according to controls that are within the implemented screen-matching scope.

### S3 — Preserve visual fidelity on smaller screens

**Priority:** P2
**Actor:** Calculator user
**Context:** The application is displayed on a viewport narrower than the desktop screenshot.

- **Given** the page is loaded at a narrow viewport
  **When** the calculator layout scales
  **Then** the complete calculator remains recognizable and usable without clipping or overlap.

## Failure and empty states

- **Empty:** Before any interaction, the display presents the same initial displayed value and not an application-error placeholder.
- **Failure:** If visual assets or npm test dependencies cannot be resolved, the application or test runner reports the failure through the existing project mechanism; the specification does not define new error text.
- **Partial:** Not applicable: no partial data or multi-service operation is requested.

## Permissions

All users may view and operate the calculator UI. No authenticated role or privileged administration behavior is requested.

## Boundary conditions

The application must scale the pictured calculator to available viewport widths without horizontal clipping; it must not introduce a smaller or alternate calculator layout. The BA II Plus display and keypad remain grouped as shown in DOC-001. Numeric precision follows BA II Plus mode conventions only where an implemented control exposes a calculation mode.

## Requirements

- The responsive web interface must reproduce the pictured BA II Plus calculator's outer case, display housing, branding, display, and keypad arrangement. *(S1)* [CX-SYOTY:REQ-001]
- The keypad must preserve the pictured labels and grouped control positions, with no omitted or renamed controls in the implemented screenshot view. *(S1)* [CX-SYOTY:REQ-002]
- Available keypad controls must respond visibly when activated; the full proprietary financial and scientific function model is not required by this Story. *(S2)* [CX-SYOTY:REQ-003]
- The full calculator view must remain recognizable and usable across desktop and narrow responsive viewports without clipping or overlap. *(S3)* [CX-SYOTY:REQ-004]
- The interface must pass the existing npm test suite and visual screenshot-comparison checks derived from DOC-001. *(S1)* [CX-SYOTY:AC-001] [scope:SRI-672815fca85c]
- Keypad activation must produce a visible state change for controls implemented within the screen-matching scope. *(S2)* [CX-SYOTY:AC-002]
- At supported narrow and wide viewport widths, no calculator section may be clipped or overlap another section. *(S3)* [CX-SYOTY:AC-003]

## Non-functional requirements

None for this change beyond the stated responsive-layout requirement.

## Assumptions

The pinned screenshot is sufficient evidence for layout and visual fidelity. The term "calculator" is implemented as a screen-matching responsive web interface rather than a complete reproduction of every BA II Plus financial function, based on the recorded clarification. BA II Plus mode conventions apply only to numeric controls that are implemented. No API, persistence, account, or external dependency is assumed.

## Out of scope

Full implementation of BA II Plus financial, scientific, memory, and advanced mode behavior; mobile or desktop native packaging; backend services; authentication; and calculator calculations not exposed through the implemented screen-matching scope.

> Exact source expansion: `sfref:v1:story:cx-syoty:d33d64005f078b24e1d08debd4457a43e978afdf1644f31a0453cba7ad3aec2b`. Use `singularity-flow show sfref:v1:story:cx-syoty:d33d64005f078b24e1d08debd4457a43e978afdf1644f31a0453cba7ad3aec2b --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->
