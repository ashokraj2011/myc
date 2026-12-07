# Specification — cx-syoty

## Agent brief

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

## Scenario coverage

| Clause | Scenario | Outcome |
|---|---|---|
| `CX-SYOTY:REQ-001` | S1 | success |
| `CX-SYOTY:REQ-002` | S1 | success |
| `CX-SYOTY:REQ-003` | S2 | success |
| `CX-SYOTY:REQ-004` | S3 | success |
| `CX-SYOTY:AC-001` | S1 | success |
| `CX-SYOTY:AC-002` | S2 | success |
| `CX-SYOTY:AC-003` | S3 | success |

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

## Verification intent

| Clause | Methods | Criterion |
|---|---|---|
| `CX-SYOTY:REQ-001` | visual, inspection | `CX-SYOTY:AC-001` |
| `CX-SYOTY:REQ-002` | visual, inspection | `CX-SYOTY:AC-001` |
| `CX-SYOTY:REQ-003` | test, visual | `CX-SYOTY:AC-002` |
| `CX-SYOTY:REQ-004` | visual | `CX-SYOTY:AC-003` |
| `CX-SYOTY:AC-001` | test, visual, inspection | `CX-SYOTY:AC-001` |
| `CX-SYOTY:AC-002` | test, visual | `CX-SYOTY:AC-002` |
| `CX-SYOTY:AC-003` | visual | `CX-SYOTY:AC-003` |

## Non-functional requirements

None for this change beyond the stated responsive-layout requirement.

## Constitution articles

None: this Story pinned no constitution.

## Assumptions

The pinned screenshot is sufficient evidence for layout and visual fidelity. The term "calculator" is implemented as a screen-matching responsive web interface rather than a complete reproduction of every BA II Plus financial function, based on the recorded clarification. BA II Plus mode conventions apply only to numeric controls that are implemented. No API, persistence, account, or external dependency is assumed.

## Out of scope

Full implementation of BA II Plus financial, scientific, memory, and advanced mode behavior; mobile or desktop native packaging; backend services; authentication; and calculator calculations not exposed through the implemented screen-matching scope.

## Sources

- DOC-001 — Screenshot 2026 12 06 at 9.53.21 AM
- Pinned Story source: `.sflow-state/source.json` (SHA-256 `55c2c5959ecfc278db294c5d9593be56ed368133143ada19141b3860af48a686`)
