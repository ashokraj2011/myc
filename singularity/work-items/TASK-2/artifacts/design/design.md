<!-- singularity-flow:metadata
{
  "schemaVersion": 1,
  "workId": "TASK-2",
  "workType": "task-investigate",
  "phase": "design",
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
      "filename": "design.md",
      "mediaType": "text/markdown",
      "sha256": "f5eec7a3378743e4bdef924fcb0dc9c58d8b33937578812bd5a107d4d17098ef",
      "bytes": 9738
    },
    "generation": 1,
    "publishedAt": "2026-11-30T14:16:03.953Z"
  },
  "sourceCommit": "43da6d1186b6484a220ea67df959b0bdd4355ef7",
  "generationCommit": "10e1e493ae868c84d1514eac4269b165c0a69952",
  "publicationCommit": "10e1e493ae868c84d1514eac4269b165c0a69952",
  "configSha256": "6e22ce16089f67b6d0ade8ab90fbcef41502dcf8fe42e5630c2eda8966e48710",
  "sourceSha256": "7293d6f4b75b901f290c799cbd0a33ab8671a0d72740850c20e2b04ccce2b376",
  "template": {
    "path": "singularity/work-items/TASK-2/config/wfa/blobs/sha256/8b7455f464a7025efa92942c272a04e3c0a3ab2a4d3eb438703cc14e230bc856",
    "sha256": "8b7455f464a7025efa92942c272a04e3c0a3ab2a4d3eb438703cc14e230bc856",
    "source": "workflow-snapshot",
    "sourcePath": "singularity/templates/feature/design.md"
  },
  "inputs": {
    "generation": 1,
    "path": "singularity/work-items/TASK-2/context/inputs-design-gen1.json",
    "sha256": "16581d3e6013c827e64cfd18ac9af729617f318e6b4b13249b173b56712e8e59",
    "renderedSha256": "cc3dda434b205f526d312398cbcc49da1f49dc618c947403e1145ef6d7887fd1",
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
      "path": "singularity/work-items/TASK-2/telemetry/design-gen1.json",
      "sha256": "4eb258e26f41867f297b46e627b5b3baaaa57dfa1f44398adb3bb88f5b4d91e6",
      "status": "pending",
      "models": [],
      "providerCost": null,
      "prompt": {
        "source": "sflow-composition",
        "bytes": 27069,
        "estimatedTokens": 6768,
        "estimation": "UTF-8 bytes divided by four, rounded up",
        "maximumBytes": 72000,
        "maximumEstimatedTokens": 18000,
        "budgetMode": "observe",
        "originalBytes": 27069,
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
      "startedAt": "2026-11-30T14:16:03.953Z",
      "completedAt": "2026-11-30T14:16:03.953Z",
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

# TASK-2 — Architecture and Design

## Context and constraints

This is an impact analysis, not implementation authorization. It is governed by `TASK-2:REQ-001`, `TASK-2:REQ-002`, and acceptance criteria `TASK-2:AC-001` through `TASK-2:AC-003` in the approved [intake requirement](../intake/intake.md). The clarification selects exam-style financial-calculator functions as the intended direction, while explicitly not establishing exam certification or compliance. No exact function set, device model, interaction contract, or persistence requirement has been approved; these remain findings, not design decisions.

Observed baseline:
- [Header.jsx](../../../../../src/components/Header.jsx#L17) lists a Financial top-level mode. [App.jsx](../../../../../src/App.jsx#L15) owns the active mode and renders [FinancialCalculator.jsx](../../../../../src/components/FinancialCalculator.jsx#L1) when that mode is selected ([App.jsx](../../../../../src/App.jsx#L297)).
- [FinancialCalculator.jsx](../../../../../src/components/FinancialCalculator.jsx#L7) owns local sub-tab and input state. It currently presents Loan EMI, Compound Interest, and Tip Splitter and calls the corresponding helpers ([FinancialCalculator.jsx](../../../../../src/components/FinancialCalculator.jsx#L24), [FinancialCalculator.jsx](../../../../../src/components/FinancialCalculator.jsx#L44), [FinancialCalculator.jsx](../../../../../src/components/FinancialCalculator.jsx#L58), [FinancialCalculator.jsx](../../../../../src/components/FinancialCalculator.jsx#L72)). Inputs are ordinary number fields; results are rendered in the same component.
- The financial helpers are in the shared [evaluator.js](../../../../../src/utils/evaluator.js#L161), also imported by the app's expression evaluator and unit converter. EMI and compound-interest outputs are rounded to whole numbers, while tip outputs retain two decimal places ([evaluator.js](../../../../../src/utils/evaluator.js#L170), [evaluator.js](../../../../../src/utils/evaluator.js#L181), [evaluator.js](../../../../../src/utils/evaluator.js#L200)). The current component does not expose the compound-frequency parameter.
- Existing mode navigation has a desktop rail and mobile selector ([Header.jsx](../../../../../src/components/Header.jsx#L73), [Header.jsx](../../../../../src/components/Header.jsx#L105)). The global keyboard handler ignores input and select fields ([App.jsx](../../../../../src/App.jsx#L157)). Financial inputs and sub-tab state are component-local; the app's persisted history is for general expression evaluations ([App.jsx](../../../../../src/App.jsx#L28), [App.jsx](../../../../../src/App.jsx#L128)).
- Current tests exercise mode switching and shared theme rendering ([App.test.jsx](../../../../../src/App.test.jsx#L104), [App.test.jsx](../../../../../src/App.test.jsx#L161)); [evaluator.test.js](../../../../../src/utils/evaluator.test.js#L1) imports only expression evaluation and number formatting. These tests do not establish financial-helper or exam-style calculation coverage. The declared test runner is Vitest ([package.json](../../../../../package.json#L11)); no tests were run for this documentation-only analysis.

No material clarification is needed to complete the analysis: the approved intake directs unspecified functions and implementation choices to be recorded as findings or open questions. This Story pinned no constitution: none existed when it started, so there are no articles to read or cite.

## Proposed design

Candidate direction, not an approved implementation decision: extend the existing Financial mode with a distinct exam-style sub-tab, leaving the current EMI, compound-interest, and tip tools intact. This is the smallest change consistent with the present navigation and component structure and avoids turning the unspecified function set into an assumed global app mode (`TASK-2:REQ-001`, `TASK-2:AC-001`, `TASK-2:AC-002`).

If that direction is accepted after scope is defined:
- Keep mode selection in `Header` and `App`; let `FinancialCalculator` continue to own financial sub-navigation and controls. A focused financial-calculation module should own the new pure calculation routines if the function set grows beyond the current helpers in the shared evaluator. The UI should pass validated input values to those routines and render their results; it should not duplicate financial formulas or route them through the general expression evaluator.
- Define the contract for each selected operation before implementation: required inputs, units and conventions, rounding/precision, invalid-input behavior, and observable result. The current helpers have different validation and rounding behavior, so silently reusing them would not establish suitability for exam-style use. Keep the actual operation list open until a product decision supplies it.
- Keep calculation state local and ephemeral unless persistence is explicitly required. No financial input/result persistence or service/API contract is evidenced in the current flow. If switching away from Financial is expected to preserve an in-progress calculation, specify that behavior before choosing where state lives.
- Keep the candidate sub-tab within existing responsive navigation and shared theme styles. Preserve the existing `financial` mode identifier and current sub-tabs. Add focused helper tests for each approved operation and component tests for its input/result behavior, invalid and boundary cases, mode switching, and regressions in the existing financial tools (`TASK-2:AC-001`, `TASK-2:AC-002`).

Data flow candidate: financial sub-tab input → operation-specific validation → pure calculation function → result/error state → formatted result view. No external API or event/message integration is indicated by the observed app. This boundary is a proposal; exact signatures and error presentation depend on the approved operation contract.

## Security, observability, migration, and rollback

Security and correctness: the current financial tools calculate in the browser and accept user-entered numeric values. New routines should validate finite values and operation-specific domain constraints before calculation; they should return an explicit invalid/error result rather than reuse the existing helpers' zero-shaped invalid-input results without review. Keep calculations deterministic and local; no new network access, storage, or telemetry is justified by the request. Avoid logging entered financial values.

Observability and verification: no financial-specific telemetry or server diagnostics are evidenced. Use unit tests for the approved mathematical contracts and UI tests for observable input/result/error behavior. Add regression tests ensuring the existing three financial sub-tabs and other calculator modes still work; a passing build or generic mode-switch test alone would not demonstrate calculation correctness (`TASK-2:AC-001`, `TASK-2:AC-002`).

Compatibility and migration: retain the existing mode route, tabs, calculations, and shared theme behavior. A sub-tab uses the current client-side architecture and requires no server or database migration. Do not persist new financial state or alter the existing history format unless a separate requirement calls for it. If future persistence is approved, its data shape, retention, and migration become separate design work.

Rollback: if the new capability causes regressions, remove its sub-tab and operation-specific routines/tests while preserving the existing Financial mode and its current tools. No data migration rollback is needed for the proposed non-persistent design. A separate top-level mode would require coordinated changes to `Header`'s desktop/mobile mode list and `App`'s routing; that increases rollback surface.

## Alternatives and decisions

1. **Add a sub-tab to Financial (candidate recommendation).** Reuses the existing financial entry point and local sub-tab pattern; preserves current calculators and needs no additional top-level navigation. Its suitability depends on the still-unresolved operation list and input/precision contract.
2. **Add a new top-level mode.** Makes the capability more prominent, but duplicates navigation/routing work across desktop and mobile and increases regression and rollback scope. There is no approved requirement for a separate app-level mode.
3. **Replace the current Financial content.** Reuses the entry point but risks removing existing EMI, compound-interest, and tip behavior. This is not recommended because the approved requirement asks to add capability and the current behavior is tested for continued mode availability.

Decision status: no option is approved for implementation. The sub-tab is a low-impact proposal only. The operation catalog, calculation conventions, and any state-retention needs remain unresolved and must be settled before a testable implementation scope is accepted (`TASK-2:REQ-001`, `TASK-2:AC-002`).

## Follow-ups

1. **Define the exam-style operation and calculation contract**  
   Decide which operations are in scope and specify their input conventions, precision/rounding, and invalid or boundary behavior. The request and approved clarification establish the exam-style direction but do not identify a calculator model or function inventory; without that decision, the implementation cannot have complete observable acceptance criteria.
2. **Implement the approved exam-style financial calculator**  
   After the operation contract is decided, implement the selected capability in the Financial mode, preserve the current financial tools, and add operation-level and UI regression tests. This is separate product work; this analysis phase does not change application code.

<!-- singularity-flow:inputs:start -->

# Approved phase inputs

## Approved phase input: intake

<!-- source=singularity/work-items/TASK-2/artifacts/intake/intake.md sha256=684227365f4f673efaff6788044c091d401c117e008e0f5884b232f377c17c63 status=captured projection=full representation-sha256=sha256:f443a4382e98c07515669f5f80bc8ac7e72a108cca1e4f7cc1c8ba40957ddcef expansion=sfref:v1:story:TASK-2:3891cf95fd3a8b869173205c344fa2839ab46e58aef18c46f18276fec29e2d23 -->

# TASK-2 — Intake

## Request

The pinned request is to analyze the impact of adding a “CFA like” calculator and to end the resulting report with a `## Follow-ups` section containing one numbered item per finding that could be its own Story; each item must start with its title and then give details ([pinned source](../../source.json), description). The clarification selected exam-style financial-calculator functions as the intended direction, without implying exam certification or compliance; response Q-001 is in `../../context/clarifications-intake-gen1.json`.

[TASK-2:REQ-001] Produce an evidence-based impact analysis of adding exam-style financial-calculator functions to this application, comparing the needed capability with the existing financial mode and identifying affected product and technical areas. Keep unspecified calculator functions and implementation choices as findings or open questions rather than treating them as decided.

[TASK-2:REQ-002] The analysis report ends with `## Follow-ups`; include one numbered item for each finding that merits its own Story, with the Story title first and its details after it.

Acceptance criteria:
- [TASK-2:AC-001] The report describes the current financial-mode baseline and cites the repository evidence used; it distinguishes observed behavior from proposed or unverified exam-style capabilities.
- [TASK-2:AC-002] The report assesses relevant functional, interface, integration, and verification impacts and records material assumptions, risks, and unresolved scope without claiming CFA endorsement, certification, or compliance.
- [TASK-2:AC-003] The report's final section is `## Follow-ups` and its numbered items follow the pinned title-then-details format; if no finding merits a separate Story, it states that there are no follow-ups.

## Scope and urgency

Scope: analysis only; no application code or configuration changes are requested in this task. The current application routes its `financial` mode to `FinancialCalculator` ([App.jsx](../../../../../src/App.jsx#L297)); that component currently offers Loan EMI, Compound Interest, and Tip Splitter calculations ([FinancialCalculator.jsx](../../../../../src/components/FinancialCalculator.jsx#L7), [FinancialCalculator.jsx](../../../../../src/components/FinancialCalculator.jsx#L24)). The analysis should focus on the impact of adding exam-style financial-calculation capabilities to or alongside that mode.

Constraints and exclusions: the requested calculator's precise functions, interaction model, target platform, schedule, and implementation approach are not specified. The clarification resolves the meaning to exam-style financial-calculator functions, not a broader study tool; it does not select a specific device model or establish exam eligibility, certification, or compliance. Do not invent these decisions. No urgency, named stakeholder, budget, or external dependency is stated.

Success is the report meeting `REQ-001`/`REQ-002` and `AC-001`–`AC-003` above. The report can recommend follow-up Stories for distinct implementation or decision work; those are not authorized implementation scope here.

## Initial evidence

The pinned request and report-format instruction are in [source.json](../../source.json). The exam-style interpretation is recorded in [clarifications-intake-gen1.json](../../context/clarifications-intake-gen1.json).

Repository baseline:
- [App.jsx](../../../../../src/App.jsx#L7) imports `FinancialCalculator`, and [App.jsx](../../../../../src/App.jsx#L297) renders it for the `financial` mode.
- [FinancialCalculator.jsx](../../../../../src/components/FinancialCalculator.jsx#L7) selects among the existing sub-tabs; [FinancialCalculator.jsx](../../../../../src/components/FinancialCalculator.jsx#L24)–[FinancialCalculator.jsx](../../../../../src/components/FinancialCalculator.jsx#L26) calls the EMI, compound-interest, and tip calculation helpers. The helper implementations are in [evaluator.js](../../../../../src/utils/evaluator.js#L161), [evaluator.js](../../../../../src/utils/evaluator.js#L181), and [evaluator.js](../../../../../src/utils/evaluator.js#L200).
- [App.test.jsx](../../../../../src/App.test.jsx#L104) covers switching to the financial mode, and [App.test.jsx](../../../../../src/App.test.jsx#L161) covers shared theme rendering across modes. These checks do not establish exam-style calculation coverage.

This Story pinned no constitution: none existed when it started, so there are no articles to read or cite.

> Exact source expansion: `sfref:v1:story:TASK-2:3891cf95fd3a8b869173205c344fa2839ab46e58aef18c46f18276fec29e2d23`. Use `singularity-flow show sfref:v1:story:TASK-2:3891cf95fd3a8b869173205c344fa2839ab46e58aef18c46f18276fec29e2d23 --section "<heading>"` only when exact wording is needed.

<!-- singularity-flow:inputs:end -->
