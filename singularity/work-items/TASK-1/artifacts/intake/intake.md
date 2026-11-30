<!-- singularity-flow:metadata
{
  "schemaVersion": 1,
  "workId": "TASK-1",
  "workType": "task-change",
  "phase": "intake",
  "generation": 1,
  "status": "awaiting_approval",
  "generatedBy": {
    "name": "Ashok Raj",
    "email": "88361104+ashokraj2011@users.noreply.github.com",
    "login": null,
    "githubLookup": "not-checked"
  },
  "generatedAgent": "product-owner",
  "authorship": {
    "schemaVersion": 1,
    "producer": "governed-agent",
    "channel": "copilot-host",
    "actor": {
      "name": "Ashok Raj",
      "email": "88361104+ashokraj2011@users.noreply.github.com",
      "login": null,
      "githubLookup": "not-checked"
    },
    "governedAgentContext": {
      "agentId": "product-owner"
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
      "filename": "intake.md",
      "mediaType": "text/markdown",
      "sha256": "b01a3877af952974b30978b105798b3618621d382d7cc6203a5ebcb711894009",
      "bytes": 3136
    },
    "generation": 1,
    "publishedAt": "2026-11-30T01:04:12.461Z"
  },
  "sourceCommit": "18accb2d5f00de53a29692a9a1b4d90f342fe8fb",
  "generationCommit": "b0d1416881303d62b35948b5d06fd74a236b6636",
  "publicationCommit": "b0d1416881303d62b35948b5d06fd74a236b6636",
  "configSha256": "6e22ce16089f67b6d0ade8ab90fbcef41502dcf8fe42e5630c2eda8966e48710",
  "sourceSha256": "41b039db321671e857a9b0efe5f9853eadf2b9c64f7629ae7cee2a6bcb4ba42b",
  "template": {
    "path": "singularity/work-items/TASK-1/config/wfa/blobs/sha256/e16cd8b47f472973823a1a53294c77ac6551285c4df75e916c739611c3bc1d23",
    "sha256": "e16cd8b47f472973823a1a53294c77ac6551285c4df75e916c739611c3bc1d23",
    "source": "workflow-snapshot",
    "sourcePath": "singularity/templates/common/intake.md"
  },
  "inputs": null,
  "designSources": {
    "sets": [],
    "approved": null
  },
  "remoteAgent": null,
  "clarification": {
    "generation": 1,
    "path": "singularity/work-items/TASK-1/context/clarifications-intake-gen1.json",
    "sha256": "de04ef602fc85e5a9e05b53c78c8bad8eb237626a38324e4eac31896791db970",
    "promptSha256": "32e44025bda7140081139d811b2bba2c13cf25a15352bc5088359501ce999f80",
    "responses": 2,
    "markers": [],
    "recordedAt": "2026-11-30T01:03:19.071Z",
    "recordedBy": {
      "name": "Ashok Raj",
      "email": "88361104+ashokraj2011@users.noreply.github.com",
      "login": null,
      "githubLookup": "not-checked"
    }
  },
  "telemetry": [
    {
      "generation": 1,
      "path": "singularity/work-items/TASK-1/telemetry/intake-gen1.json",
      "sha256": "f6e4feb0423389aa953b68a5bd57736a701393524a29528658780e4bcf9e51e2",
      "status": "pending",
      "models": [],
      "providerCost": null,
      "prompt": {
        "source": "sflow-composition",
        "bytes": 23019,
        "estimatedTokens": 5755,
        "estimation": "UTF-8 bytes divided by four, rounded up",
        "maximumBytes": 72000,
        "maximumEstimatedTokens": 18000,
        "budgetMode": "observe",
        "originalBytes": 23019,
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
      "startedAt": "2026-11-30T01:04:12.461Z",
      "completedAt": "2026-11-30T01:04:12.461Z",
      "agent": "product-owner",
      "generation": 1
    }
  ],
  "sequenceOverrides": [],
  "approvals": [],
  "selfApproval": false,
  "conformanceTree": null
}
-->

# TASK-1 — Intake

## Request

The user requests that the default color be blue and clarified that the target is the main screen (pinned request in `singularity/work-items/TASK-1/source.json`; clarification `Q-001`). They chose to make the existing full “Clean Light” blue theme the default, rather than only changing the Classic Desk accent (`Q-002`).

[TASK-1:REQ-001] When no theme preference has been saved, the main screen shall use the existing Clean Light (`light`) theme by default. An explicitly saved theme preference remains in effect.

Acceptance criteria:
- [TASK-1:AC-001] With `apex_theme` absent from local storage, rendering the app sets the document theme to `light`, and the theme selector shows Clean Light.
- [TASK-1:AC-002] With an existing `apex_theme` value, rendering the app continues to use that saved theme instead of replacing it with `light`.

Traceability and verification: the pinned blue-default request and `Q-001` identify the main screen; `Q-002` selects the complete existing Clean Light theme. `REQ-001` is verified by `AC-001` and `AC-002`, which exercise the unset and saved-preference cases.

## Scope and urgency

Scope: change only the initial theme fallback in `src/App.jsx`. Reuse the existing Clean Light palette in `src/index.css`; do not change its colors or alter other themes, the selector, or user-saved theme preferences. No data/schema or public interface change. Stakeholder: the requesting user. Urgency: no deadline was provided. Dependencies: none.

Constitution articles: None: this Story pinned no constitution.

Analysis: `src/App.jsx` initializes the theme from `localStorage` and currently falls back to `classic`; the `light` theme already defines the blue palette in `src/index.css`. The focused regression cases belong in `src/App.test.jsx`. Risk is low: changing the fallback affects first-time users and users without a saved theme; the existing saved-theme path must remain unchanged.

| Clause | Expected paths | Planned tests |
|---|---|---|
| `TASK-1:REQ-001` | `src/App.jsx` | `src/App.test.jsx` |
| `TASK-1:AC-001` | `src/App.jsx` | `src/App.test.jsx` |
| `TASK-1:AC-002` | `src/App.jsx` | `src/App.test.jsx` |

Planned test coverage: `src/App.test.jsx` clears local storage and verifies that the document theme and selector default to `light` for `AC-001`; it also seeds a saved theme and verifies that it remains selected for `AC-002`. Run with `npm test -- --run src/App.test.jsx`.

Size: small change — the implementation and focused test are limited to two files in one area, with no data/schema or public interface change.

## Initial evidence

Pinned request: `singularity/work-items/TASK-1/source.json`. Recorded answers: `singularity/work-items/TASK-1/context/clarifications-intake-gen1.json` (`Q-001`, `Q-002`). Repository evidence: `src/App.jsx` initializes `theme` from `apex_theme` with a `classic` fallback; `src/index.css` defines the blue Clean Light tokens under `[data-theme='light']`; `src/components/Header.jsx` exposes Clean Light in the existing theme selector. The test command is declared in `package.json` (`test`: `vitest run`).
