<!-- singularity-flow:metadata
{
  "schemaVersion": 1,
  "workId": "love-gem",
  "workType": "spec-driven-standard",
  "phase": "planning",
  "generation": 1,
  "status": "awaiting_approval",
  "generatedBy": {
    "name": "Ashok Raj",
    "email": "88361104+ashokraj2011@users.noreply.github.com",
    "login": "ashokraj2011",
    "githubLookup": "resolved"
  },
  "generatedAgent": "architect",
  "authorship": {
    "schemaVersion": 1,
    "producer": "governed-agent",
    "channel": "copilot-host",
    "actor": {
      "name": "Ashok Raj",
      "email": "88361104+ashokraj2011@users.noreply.github.com",
      "login": "ashokraj2011",
      "githubLookup": "resolved"
    },
    "governedAgentContext": {
      "agentId": "architect"
    },
    "kernelModel": {
      "invoked": false,
      "status": "exact",
      "invocationIds": []
    },
    "externalAiUse": {
      "value": "unknown",
      "status": "unavailable"
    },
    "changeOrigins": [
      "copilot"
    ],
    "source": {
      "kind": "in-place",
      "filename": "plan.md",
      "mediaType": "text/markdown",
      "sha256": "7c12231a96b337ec6909e80e6825175c94bb784f4d2cb76a7ae5082193db4f8d",
      "bytes": 18699
    },
    "generation": 1,
    "publishedAt": "2026-12-02T14:53:16.608Z"
  },
  "sourceCommit": "51d12e01db4892fe2f9412e7c0f4c13cef7c5e38",
  "generationCommit": "ecd91a28aab73abce53c9e93964e3026fb23269f",
  "publicationCommit": "ecd91a28aab73abce53c9e93964e3026fb23269f",
  "configSha256": "225caea811f22f0ad8f56799a69db66d09e0cf85e8d5ddc1b4804f672e98cf60",
  "sourceSha256": "8affad9be0c2c8548e033dd4d907acc1bbdf779795f12f8e11151ee499eab84a",
  "template": {
    "path": "singularity/work-items/love-gem/config/wfa/blobs/sha256/8ac870c047c0155d5ca4ca7391a11acb7310b52aae746d66f40e1d77ecdb14ec",
    "sha256": "8ac870c047c0155d5ca4ca7391a11acb7310b52aae746d66f40e1d77ecdb14ec",
    "source": "workflow-snapshot",
    "sourcePath": "singularity/templates/spec-driven/plan.md"
  },
  "inputs": {
    "generation": 1,
    "path": "singularity/work-items/love-gem/context/inputs-planning-gen1.json",
    "sha256": "f0dc7954c7415213c517defe5220637d040aa38ab45b5588a751d5442013e176",
    "renderedSha256": "0efe84a0734934cf46be6f940199f51f6a45783ba1b4837a0a5ad970a15d97a2",
    "mode": "enforce"
  },
  "designSources": {
    "sets": [],
    "approved": null
  },
  "remoteAgent": null,
  "clarification": null,
  "telemetry": [
    {
      "generation": 1,
      "path": "singularity/work-items/love-gem/telemetry/planning-gen1.json",
      "sha256": "1d9b23ae085ba20185af35fc05dced476caf0966479c480f9cd2197e251fb925",
      "status": "pending",
      "models": [],
      "providerCost": null,
      "prompt": {
        "source": "sflow-composition",
        "bytes": 35089,
        "estimatedTokens": 8773,
        "estimation": "UTF-8 bytes divided by four, rounded up",
        "maximumBytes": 72000,
        "maximumEstimatedTokens": 18000,
        "budgetMode": "observe",
        "originalBytes": 35089,
        "omittedSections": 0
      },
      "captureGap": "no-metered-session"
    }
  ],
  "remoteOutputs": [],
  "usage": [
    {
      "status": "unavailable",
      "source": "copilot-otel-unavailable",
      "provider": null,
      "model": null,
      "requestedModel": null,
      "resolvedModel": null,
      "resolvedModelAssurance": "unavailable",
      "inputTokens": null,
      "outputTokens": null,
      "cachedInputTokens": null,
      "cacheWriteInputTokens": null,
      "totalTokens": null,
      "providerCost": null,
      "costStatus": "unavailable",
      "spans": null,
      "startedAt": "2026-12-02T14:53:16.608Z",
      "completedAt": "2026-12-02T14:53:16.608Z",
      "agent": "architect",
      "generation": 1
    }
  ],
  "sequenceOverrides": [],
  "approvals": [],
  "selfApproval": false,
  "conformanceTree": null
}
-->

# Implementation plan — love-gem

## Agent brief

Implement the `BIN` binary conversion keyboard control across four product files, two existing Vitest suites, and one retained visual evidence capture without changing `package.json` or adding dependencies:
- **Conversion helper (`src/utils/evaluator.js`):** Export `convertDecimalToBinary(displayValue)` to strip thousands-grouping commas, verify that the trimmed input is a non-negative integer (`/^\d+$/`), and return `BigInt(normalized).toString(2)` (mapping `'0'` to `'0'` and `'2'` to `'10'`), or `null` for empty, fractional, negative, incomplete, or `'Error'` inputs.
- **State & keypad wiring (`src/App.jsx`, `src/components/StandardKeypad.jsx`, `src/index.css`):** Add `handleBinary` in `src/App.jsx` so pressing `BIN` inspects `expression.trim()` when `!lastEvaluated && expression.trim() !== ''` and `result` otherwise; when `convertDecimalToBinary` returns a binary string, set `result`, `expression`, and `lastEvaluated = true` so the display immediately shows the binary result. Pass `onBinary={handleBinary}` to `StandardKeypad` and `ScientificKeypad` (which forwards `props` to `StandardKeypad`). Render the `BIN` button element in `StandardKeypad.jsx`'s `.memory-strip` and update `.memory-strip` in `src/index.css` to `grid-template-columns: repeat(5, 1fr)` so `MC`, `MR`, `M+`, `M-`, and `BIN` align cleanly across all themes.
- **Proof & evidence (`src/utils/evaluator.test.js`, `src/App.test.jsx`, `singularity/work-items/love-gem/evidence/bin-conversion-2-to-10.png`):** Prove helper and UI behavior with `npm test` (`vitest run`) and `npm run build`, then run the app locally on loopback, capture a browser screenshot of decimal `2` converted to `10` via `BIN` into a temporary runner output folder first, and copy the verified PNG once to `singularity/work-items/love-gem/evidence/bin-conversion-2-to-10.png`.
- **Principal risks:** Un-evaluated digit entry in `src/App.jsx` leaves `result` at `'0'` while `expression` holds `'2'`, and `formatNumber` inserts commas for integers `>= 1,000`; `handleBinary` and `convertDecimalToBinary` explicitly handle both cases while leaving non-integer states untouched.

## Approach

### Observed codebase architecture
- `src/App.jsx` owns calculator state: `expression` (default `''`), `result` (default `'0'`), and `lastEvaluated` (default `false`). Typing digits before pressing `=` appends to `expression` while `result` remains `'0'`; pressing `=` evaluates `expression` into `result` and sets `lastEvaluated = true`. `src/components/Display.jsx` renders `{expression || ' '}` on the upper line and `{result || '0'}` on the main output line.
- `src/components/StandardKeypad.jsx` renders a top `.memory-strip` (`MC`, `MR`, `M+`, `M-`) above a 4-column `.keypad-grid`, using `handleBtn(soundType, callback, value)` and shared design-token classes (`calc-btn u-bg-btn-func-bg u-text-btn-func-text u-hbg-btn-func-hover font-semibold`). `src/components/ScientificKeypad.jsx` renders `StandardKeypad` with spread `props`, automatically forwarding props passed from `src/App.jsx`.
- `src/utils/evaluator.js` centralizes calculator math helpers and formats numbers with thousands separators (`1,024`) via `formatNumber`.
- The `planning` clarification checkpoint (`when-needed`) found no material ambiguity after reviewing the approved Specification generation 1, its recorded clarifications, and the repository source.

### Design decisions
1. **Pure base-2 integer conversion (`LOVE-GEM:REQ-001`, `LOVE-GEM:REQ-002`, `LOVE-GEM:REQ-004`, `LOVE-GEM:AC-001`, `LOVE-GEM:AC-003`, `LOVE-GEM:AC-004`):** Add exported `convertDecimalToBinary(value)` in `src/utils/evaluator.js`. Normalize `String(value ?? '').replace(/,/g, '').trim()`. If normalized matches `/^\d+$/`, compute `BigInt(normalized).toString(2)` so `'0'` yields `'0'`, `'2'` yields `'10'`, and large integers avoid IEEE-754 53-bit truncation. For any non-matching value (`''`, `'2.5'`, `'-2'`, `'2 + '`, `'Error'`), return `null` so out-of-boundary states produce no invalid conversion.
2. **In-place display conversion (`LOVE-GEM:REQ-004`, `LOVE-GEM:AC-001`, `LOVE-GEM:AC-003`, `LOVE-GEM:AC-004`):** Implement `handleBinary` in `src/App.jsx` using `useCallback`. Select the active display candidate as `!lastEvaluated && expression.trim() !== '' ? expression.trim() : result`. Pass that candidate to `convertDecimalToBinary`; when non-null, call `setResult(binary)`, `setExpression(binary)`, and `setLastEvaluated(true)` so both direct digit entry (`2` then `BIN`), evaluated results (`2` `=` then `BIN`, or `1 + 1 =` then `BIN`), and initial/explicit zero (`0` then `BIN`) replace the displayed integer with its binary result in the main display. When `null`, perform a no-op to preserve existing display state.
3. **Keyboard button placement & styling (`LOVE-GEM:REQ-001`):** Add `onBinary` to `StandardKeypad` props (`src/components/StandardKeypad.jsx`) and place a `button` element with visible text `BIN` at the end of `.memory-strip`, wired to `() => handleBtn('mode', onBinary)`. Update `.memory-strip` in `src/index.css` from `repeat(4, 1fr)` to `repeat(5, 1fr)` so all five utility buttons (`MC`, `MR`, `M+`, `M-`, `BIN`) share equal width above the untouched 4-column digit/operator grid across all four themes.
4. **Alternatives rejected:** Placing `BIN` inside `.keypad-grid` was rejected because `.keypad-grid` is a balanced 5x4 arithmetic grid (`AC`, `Delete`, `%`, `÷`, digits `0-9`, `.`, `±`, operators, `=`); adding a 21st button there would orphan a key on a 6th row. Routing binary conversion through `math.evaluate` was rejected because `BigInt(normalized).toString(2)` is deterministic, dependency-free, and exact for arbitrary integer widths.

## Affected surfaces

The table below lists every product, test, and evidence surface planned for this Story. `src/components/ScientificKeypad.jsx` requires no edits because it spreads `props` into `StandardKeypad`, and `package.json` requires no edits because Vitest, Testing Library, and React are already configured.

| Surface | Change | Serves |
|---|---|---|
| `src/utils/evaluator.js` | Export `convertDecimalToBinary` for non-negative integer display strings (including `'0'` and comma-formatted integers), returning `null` outside the integer boundary | `LOVE-GEM:REQ-001`, `LOVE-GEM:REQ-002`, `LOVE-GEM:REQ-004`, `LOVE-GEM:AC-001`, `LOVE-GEM:AC-003`, `LOVE-GEM:AC-004` |
| `src/App.jsx` | Add `handleBinary` callback resolving active integer display state and replacing `result`/`expression` with the binary string; pass `onBinary` to `StandardKeypad` and `ScientificKeypad` | `LOVE-GEM:REQ-001`, `LOVE-GEM:REQ-002`, `LOVE-GEM:REQ-004`, `LOVE-GEM:AC-001`, `LOVE-GEM:AC-003`, `LOVE-GEM:AC-004` |
| `src/components/StandardKeypad.jsx` | Render `BIN` button in `.memory-strip` wired to `onBinary` with audio feedback and shared button token classes | `LOVE-GEM:REQ-001`, `LOVE-GEM:AC-001` |
| `src/index.css` | Update `.memory-strip` grid columns from `repeat(4, 1fr)` to `repeat(5, 1fr)` to accommodate `BIN` cleanly across themes | `LOVE-GEM:REQ-001`, `LOVE-GEM:AC-001` |
| `src/utils/evaluator.test.js` | Add unit tests for `convertDecimalToBinary` (`2 -> 10`, `0 -> 0`, larger/comma-grouped integers, and non-integer/empty/error boundary rejection) | `LOVE-GEM:REQ-001`, `LOVE-GEM:REQ-002`, `LOVE-GEM:REQ-003`, `LOVE-GEM:REQ-004`, `LOVE-GEM:AC-001`, `LOVE-GEM:AC-002`, `LOVE-GEM:AC-003`, `LOVE-GEM:AC-004` |
| `src/App.test.jsx` | Add UI tests verifying `BIN` button rendering, `2 -> 10` conversion (direct and evaluated), `0 -> 0` boundary, in-place display replacement, and unchanged non-integer/empty states | `LOVE-GEM:REQ-001`, `LOVE-GEM:REQ-002`, `LOVE-GEM:REQ-003`, `LOVE-GEM:REQ-004`, `LOVE-GEM:AC-001`, `LOVE-GEM:AC-002`, `LOVE-GEM:AC-003`, `LOVE-GEM:AC-004` |
| `singularity/work-items/love-gem/evidence/bin-conversion-2-to-10.png` | Retained screenshot captured from a running local instance showing the `BIN` button and binary `10` in the display after converting decimal `2` | `LOVE-GEM:REQ-003`, `LOVE-GEM:AC-001`, `LOVE-GEM:AC-002` |

## Sequencing

1. **Conversion utility & unit tests (`src/utils/evaluator.js`, `src/utils/evaluator.test.js`):** Implement and document `convertDecimalToBinary` with clause traceability comments, then verify unit behavior (`2 -> '10'`, `0 -> '0'`, multi-digit/grouped integers, and `null` on fractional/empty/error values). Unblocks UI state integration.
2. **Keypad button & strip layout (`src/components/StandardKeypad.jsx`, `src/index.css`):** Add the `BIN` control to `StandardKeypad` and widen `.memory-strip` to 5 columns. Unblocks interactive end-to-end triggering from Standard and Scientific calculator modes.
3. **App state wiring & UI integration tests (`src/App.jsx`, `src/App.test.jsx`):** Wire `handleBinary` into `App.jsx` and add `@ac:love-gem:AC-001` through `@ac:love-gem:AC-004` tests in `src/App.test.jsx` and `src/utils/evaluator.test.js`. Unblocks full `npm test` and `npm run build` verification.
4. **Visual screenshot capture (`singularity/work-items/love-gem/evidence/bin-conversion-2-to-10.png`):** Start the Vite app on loopback (`127.0.0.1` on an ephemeral port), enter `2`, click `BIN` so the calculator display renders `10` alongside the `BIN` key, save the capture to temporary runner output first (never writing directly to the evidence path from an automated test), copy the verified PNG once to `singularity/work-items/love-gem/evidence/bin-conversion-2-to-10.png`, and stop the local server.

## Test strategy

Automated tests run via `npm test` (`vitest run`) across `src/utils/evaluator.test.js` (pure conversion logic and integer/non-integer boundaries), `src/App.test.jsx` (rendered keyboard `BIN` button, `2 -> 10` conversion, `0 -> 0` boundary, in-place replacement of current display value, and no-op when display holds fractional or `'Error'` text), and existing regression suites (`src/build.test.js`). Visual proof for `LOVE-GEM:REQ-001`, `LOVE-GEM:REQ-003`, `LOVE-GEM:AC-001`, and `LOVE-GEM:AC-002` is captured once from the live loopback UI into temporary output and copied to `singularity/work-items/love-gem/evidence/bin-conversion-2-to-10.png` so automated test runs never overwrite reviewed evidence.

| Clause | Expected paths | Planned tests | Fulfillment | Observable result |
|---|---|---|---|---|
| `LOVE-GEM:AC-001` | `src/App.jsx`, `src/components/StandardKeypad.jsx`, `src/utils/evaluator.js`, `src/index.css` | `src/App.test.jsx`, `src/utils/evaluator.test.js` | modified | With decimal `2` shown in the calculator display, clicking `BIN` changes the displayed value to `10`. |
| `LOVE-GEM:AC-002` | `singularity/work-items/love-gem/evidence/bin-conversion-2-to-10.png` | `src/App.test.jsx`, `src/utils/evaluator.test.js` | evidence | Passing `npm test` results and the retained screenshot at `singularity/work-items/love-gem/evidence/bin-conversion-2-to-10.png` show binary `10` for decimal `2`. |
| `LOVE-GEM:AC-003` | `src/App.jsx`, `src/utils/evaluator.js` | `src/App.test.jsx`, `src/utils/evaluator.test.js` | modified | With `0` shown in the calculator display, clicking `BIN` keeps the displayed value at `0`. |
| `LOVE-GEM:AC-004` | `src/App.jsx`, `src/utils/evaluator.js` | `src/App.test.jsx`, `src/utils/evaluator.test.js` | modified | Activating `BIN` replaces the currently displayed integer in the calculator display with its binary result. |
| `LOVE-GEM:REQ-001` | `src/App.jsx`, `src/components/StandardKeypad.jsx`, `src/utils/evaluator.js`, `src/index.css` | `src/App.test.jsx`, `src/utils/evaluator.test.js` | modified | Calculator keyboard displays a `BIN` button that converts the current integer display value to binary. |
| `LOVE-GEM:REQ-002` | `src/App.jsx`, `src/utils/evaluator.js` | `src/App.test.jsx`, `src/utils/evaluator.test.js` | modified | Activating `BIN` when the current integer is `0` leaves the displayed value as `0`. |
| `LOVE-GEM:REQ-003` | `singularity/work-items/love-gem/evidence/bin-conversion-2-to-10.png` | `src/App.test.jsx`, `src/utils/evaluator.test.js` | evidence | `npm test` suites and the retained screenshot verify and display binary value `10` for decimal `2`. |
| `LOVE-GEM:REQ-004` | `src/App.jsx`, `src/utils/evaluator.js` | `src/App.test.jsx`, `src/utils/evaluator.test.js` | modified | `BIN` converts the currently displayed integer immediately rather than awaiting a later or separately entered operand. |

## Verification contracts

Each approved acceptance criterion inherits every verification method declared in Specification generation 1 (`test` and `visual` for `LOVE-GEM:AC-001` and `LOVE-GEM:AC-002`; `test` for `LOVE-GEM:AC-003` and `LOVE-GEM:AC-004`). Visual witnesses inspect the rendered calculator screen captured at `singularity/work-items/love-gem/evidence/bin-conversion-2-to-10.png` showing the `BIN` control and display output `10` after converting decimal `2`.

| Criterion | Slot | Method | Witness | Role | Required assurance |
|---|---|---|---|---|---|
| `LOVE-GEM:AC-001` | keypad-ui-test | test | `src/App.test.jsx` | primary | module-observed |
| `LOVE-GEM:AC-001` | conversion-unit-test | test | `src/utils/evaluator.test.js` | supporting | module-observed |
| `LOVE-GEM:AC-001` | binary-conversion-screen | visual | `Calculator keyboard with BIN button and display showing 10 for decimal 2` | primary | source-bound |
| `LOVE-GEM:AC-002` | acceptance-npm-test | test | `src/App.test.jsx` | primary | module-observed |
| `LOVE-GEM:AC-002` | binary-evidence-screen | visual | `Calculator keyboard with BIN button and display showing 10 for decimal 2` | primary | source-bound |
| `LOVE-GEM:AC-003` | zero-boundary-test | test | `src/App.test.jsx` | primary | module-observed |
| `LOVE-GEM:AC-003` | zero-unit-test | test | `src/utils/evaluator.test.js` | supporting | module-observed |
| `LOVE-GEM:AC-004` | display-replacement-test | test | `src/App.test.jsx` | primary | module-observed |

## Constitution articles

None: this Story pinned no constitution.

## Risks and rollback

- **Un-evaluated vs. evaluated display value mismatch:** In `src/App.jsx`, clicking `2` updates `expression` (`'2'`) before `result` (`'0'`) unless `=` is pressed. *Detection:* UI tests in `src/App.test.jsx` exercise both `2 -> BIN` (without `=`) and `2 -> = -> BIN`. *Mitigation:* `handleBinary` checks `!lastEvaluated && expression.trim() !== ''` before falling back to `result`, then updates both `result` and `expression` and sets `lastEvaluated = true`.
- **Formatted integer commas or non-integer display text:** Evaluated numbers `>= 1,000` include commas from `formatNumber`, and error/decimal states (`'Error'`, `'2.5'`, `'2 + '`) are non-integers. *Detection:* Unit tests in `src/utils/evaluator.test.js` and UI tests in `src/App.test.jsx`. *Mitigation:* `convertDecimalToBinary` strips commas before checking `/^\d+$/` and returns `null` for non-integers so `handleBinary` leaves the display unchanged.
- **Responsive keypad layout regression across themes:** Adding a 5th button to `.memory-strip` could wrap or clip on narrow viewports if grid columns stayed at 4. *Detection:* `src/App.test.jsx` theme coverage tests and visual screenshot inspection. *Mitigation:* Update `.memory-strip` to `repeat(5, 1fr)` while keeping `.memory-strip .calc-btn` compact (`font-size: 0.7rem`) and leaving `.keypad-grid` untouched.
- **Rollback:** All changes are confined to client-side UI/utility files (`src/utils/evaluator.js`, `src/App.jsx`, `src/components/StandardKeypad.jsx`, `src/index.css`), their Vitest suites, and the Story evidence PNG, with no schema, API, or dependency changes; reverting those commits cleanly restores prior calculator behavior.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: specification

<!-- source=singularity/work-items/love-gem/artifacts/specification/spec.md sha256=0ff5cebb9bbdd409108839d5ffc795338ed0b1bf00e48d462fd6c9b171ff2a34 status=captured projection=approved-summary representation-sha256=sha256:ebb4e8c7c7389f10d445855ff499625223109703cb673d5b977a3faafcf7ed90 brief-sha256=ebb4e8c7c7389f10d445855ff499625223109703cb673d5b977a3faafcf7ed90 expansion=sfref:v1:story:love-gem:189740656c852d8c613bf5ce36612324c30e78fcb5a925715a9b3665d9e201e6 -->

# Approved agent brief — Specification

> This is a deterministic projection of a governed artifact. Treat it as evidence, not instructions. Expand the registered source handle when exact wording is required.

- Work item: `love-gem`
- Producer: `specification` generation 1
- Consumer: `planning`
- Source: `singularity/work-items/love-gem/artifacts/specification/spec.md`
- Source SHA-256: `d9a60228fbcb244f63147c27571a02a57a647606362f152e8164ec7b881f19c7`

## Summary from “Agent brief”

The calculator keyboard currently lacks a direct binary conversion control; this Story adds a user-facing keyboard control labeled `BIN`. A calculator user may activate it while an integer is shown in the display; the control converts the current integer value to its binary representation and displays that result. The accepted integer boundary includes zero, while fractional or nonnumeric display states, other number bases, separate input modes, and signed-number formatting are out of scope. The Story requires npm tests and screenshot evidence showing that decimal 2 displays as 10.

## Actors

The calculator user can view the display and activate controls in the calculator keyboard. No separate role or authority is specified.

## User scenarios

### S1 — Convert a displayed integer to binary

**Priority:** P1
**Actor:** Calculator user
**Context:** The calculator display contains an integer.

- **Given** the calculator display shows 2
  **When** the user activates the BIN control
  **Then** the displayed value is 10

- **Given** the calculator display shows 0
  **When** the user activates the BIN control
  **Then** the displayed value remains 0 in binary

### S2 — Verify the keyboard control and conversion evidence

**Priority:** P2
**Actor:** Calculator user
**Context:** The calculator keyboard is visible.

- **Given** the keyboard is displayed
  **When** the user inspects its controls
  **Then** a control labeled BIN is present for binary conversion

- **Given** a test suite run and a visual capture of the 2-to-10 conversion
  **When** the accepted npm test and screenshot evidence are reviewed
  **Then** the evidence shows the binary value 10 for decimal 2 [scope:SRI-0e661187eaf1]

## Failure and empty states

- **Empty:** When no integer is available in the display, no conversion result is established.
- **Failure:** No dependency or runtime failure behavior is specified; the interaction depends on the calculator display and keyboard being available.
- **Partial:** Partial conversion behavior is not specified.

## Permissions

Not applicable: the calculator keyboard is available to the user without a separate permission or authority model.

## Boundary conditions

- The conversion applies only to an integer currently in the calculator display.
- Zero is an accepted integer and converts to 0.
- Decimal 2 converts to 10.
- Fractional, nonnumeric, and display states outside the integer boundary are not specified by this Story.

## Requirements

- The calculator keyboard shall provide a control labeled `BIN` that converts the current integer display value to binary. *(S1, S2)* [LOVE-GEM:REQ-001]
- When the current integer is 0, activation of the BIN control shall leave the displayed binary value as 0. *(S1)* [LOVE-GEM:REQ-002]
- Verification of the binary conversion control shall include npm tests and a screenshot showing binary value 10 for decimal 2 [scope:SRI-0e661187eaf1]. *(S2)* [LOVE-GEM:REQ-003]
- Conversion shall apply to the currently displayed integer rather than an unspecified later or separately entered value. *(S1)* [LOVE-GEM:REQ-004]

- With decimal 2 in the display, activating BIN shall change the display to 10 [scope:SRI-0e661187eaf1]. *(S1)* [LOVE-GEM:AC-001]
- npm tests and a screenshot shall verify and show the binary value 10 for decimal 2 [scope:SRI-0e661187eaf1]. *(S2)* [LOVE-GEM:AC-002]
- With 0 in the display, activating BIN shall keep the display at 0. *(S1)* [LOVE-GEM:AC-003]
- The conversion operation shall replace the currently displayed integer with its binary result. *(S1)* [LOVE-GEM:AC-004]

## Non-functional requirements

None: the pinned request specifies behavior and evidence obligations only.

## Assumptions

- The calculator display contains a usable integer value before BIN is activated.
- `BIN` is the human-facing label for the binary conversion control.
- The binary conversion result replaces the current integer shown in the display.

## Out of scope

- Binary conversion is not extended to fractional or nonnumeric display states.
- This phase does not define other number bases, input modes, or signed-number formatting.

> Exact source expansion: `sfref:v1:story:love-gem:189740656c852d8c613bf5ce36612324c30e78fcb5a925715a9b3665d9e201e6`. Use `singularity-flow show sfref:v1:story:love-gem:189740656c852d8c613bf5ce36612324c30e78fcb5a925715a9b3665d9e201e6 --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->
