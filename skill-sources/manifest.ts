export default {
  sources: {
    pstack: {
      repository: "cursor/plugins",
      revision: "6e5454d3122958dd6a90e7299668a37cf2440ec3",
      version: "0.15.51"
    },
    matt: {
      repository: "mattpocock/skills",
      revision: "6634aff3416b6cd9cc6ac825ab68349096ff35eb",
      version: "1.3.2"
    },
    workgraph: {
      repository: "ririnto/workgraph",
      revision: "25e5f2ae1975bc81c1a83f06fa141257c5eb7581",
      version: "2026.12.20-1"
    },
    "clear-writing": {
      repository: "ririnto/clear-writing",
      revision: "3047ab42ade66bd3f9b344579158c55ba696f2d5",
      version: "2026.12.15-2"
    }
  },
  files: {
    "skills/architect/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/architect/SKILL.md"
    },
    "skills/arena/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/arena/SKILL.md"
    },
    "skills/automate-me/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/automate-me/SKILL.md"
    },
    "skills/benchmark-checklist/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/benchmark-checklist/SKILL.md"
    },
    "skills/blast-radius/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/blast-radius/SKILL.md"
    },
    "skills/bro/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/bro/SKILL.md"
    },
    "skills/clear-writing/SKILL.md": {
      source: "clear-writing",
      path: "skills/clear-writing/SKILL.md"
    },
    "skills/clear-writing/references/agent-instructions.md": {
      source: "clear-writing",
      path: "skills/clear-writing/references/agent-instructions.md"
    },
    "skills/clear-writing/references/formatting-details.md": {
      source: "clear-writing",
      path: "skills/clear-writing/references/formatting-details.md"
    },
    "skills/clear-writing/references/response-patterns.md": {
      source: "clear-writing",
      path: "skills/clear-writing/references/response-patterns.md"
    },
    "skills/code-review/SKILL.md": {
      source: "matt",
      path: "skills/engineering/code-review/SKILL.md"
    },
    "skills/codebase-design/DEEPENING.md": {
      source: "matt",
      path: "skills/engineering/codebase-design/DEEPENING.md"
    },
    "skills/codebase-design/DESIGN-IT-TWICE.md": {
      source: "matt",
      path: "skills/engineering/codebase-design/DESIGN-IT-TWICE.md"
    },
    "skills/codebase-design/SKILL.md": {
      source: "matt",
      path: "skills/engineering/codebase-design/SKILL.md"
    },
    "skills/correct/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/correct/SKILL.md"
    },
    "skills/create-formal-verification-skill/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/create-formal-verification-skill/SKILL.md"
    },
    "skills/create-verification-skill/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/create-verification-skill/SKILL.md"
    },
    "skills/create-verification-skill/references/feature-map-example/README.md":
      {
        source: "pstack",
        path: "pstack/skills/create-verification-skill/references/feature-map-example/README.md"
      },
    "skills/create-verification-skill/references/feature-map-example/create-note.md":
      {
        source: "pstack",
        path: "pstack/skills/create-verification-skill/references/feature-map-example/create-note.md"
      },
    "skills/create-verification-skill/references/feature-map-example/search.md":
      {
        source: "pstack",
        path: "pstack/skills/create-verification-skill/references/feature-map-example/search.md"
      },
    "skills/delivery/SKILL.md": {
      source: "workgraph",
      path: "skills/delivery/SKILL.md"
    },
    "skills/delivery/references/fix-queues.md": {
      source: "workgraph",
      path: "skills/delivery/references/fix-queues.md"
    },
    "skills/development/SKILL.md": {
      source: "workgraph",
      path: "skills/development/SKILL.md"
    },
    "skills/development/playbooks/bug-fix.md": {
      source: "workgraph",
      path: "skills/development/playbooks/bug-fix.md"
    },
    "skills/development/playbooks/performance.md": {
      source: "workgraph",
      path: "skills/development/playbooks/performance.md"
    },
    "skills/development/playbooks/refactoring.md": {
      source: "workgraph",
      path: "skills/development/playbooks/refactoring.md"
    },
    "skills/development/references/code-comments.md": {
      source: "workgraph",
      path: "skills/development/references/code-comments.md"
    },
    "skills/development/references/control-flow.md": {
      source: "workgraph",
      path: "skills/development/references/control-flow.md"
    },
    "skills/development/references/go.md": {
      source: "workgraph",
      path: "skills/development/references/go.md"
    },
    "skills/development/references/instruction-design.md": {
      source: "workgraph",
      path: "skills/development/references/instruction-design.md"
    },
    "skills/development/references/java.md": {
      source: "workgraph",
      path: "skills/development/references/java.md"
    },
    "skills/development/references/javascript.md": {
      source: "workgraph",
      path: "skills/development/references/javascript.md"
    },
    "skills/development/references/kotlin.md": {
      source: "workgraph",
      path: "skills/development/references/kotlin.md"
    },
    "skills/development/references/markdown.md": {
      source: "workgraph",
      path: "skills/development/references/markdown.md"
    },
    "skills/development/references/nodejs.md": {
      source: "workgraph",
      path: "skills/development/references/nodejs.md"
    },
    "skills/development/references/python.md": {
      source: "workgraph",
      path: "skills/development/references/python.md"
    },
    "skills/development/references/react-electron.md": {
      source: "workgraph",
      path: "skills/development/references/react-electron.md"
    },
    "skills/development/references/runtime-formal-evidence.md": {
      source: "workgraph",
      path: "skills/development/references/runtime-formal-evidence.md"
    },
    "skills/development/references/rust.md": {
      source: "workgraph",
      path: "skills/development/references/rust.md"
    },
    "skills/development/references/shell.md": {
      source: "workgraph",
      path: "skills/development/references/shell.md"
    },
    "skills/development/references/typescript.md": {
      source: "workgraph",
      path: "skills/development/references/typescript.md"
    },
    "skills/diagnosing-bugs/SKILL.md": {
      source: "matt",
      path: "skills/engineering/diagnosing-bugs/SKILL.md"
    },
    "skills/domain-modeling/ADR-FORMAT.md": {
      source: "matt",
      path: "skills/engineering/domain-modeling/ADR-FORMAT.md"
    },
    "skills/domain-modeling/GLOSSARY-FORMAT.md": {
      source: "matt",
      path: "skills/engineering/domain-modeling/GLOSSARY-FORMAT.md"
    },
    "skills/domain-modeling/SKILL.md": {
      source: "matt",
      path: "skills/engineering/domain-modeling/SKILL.md"
    },
    "skills/figure-it-out/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/figure-it-out/SKILL.md"
    },
    "skills/grill-with-docs/SKILL.md": {
      source: "matt",
      path: "skills/engineering/grill-with-docs/SKILL.md"
    },
    "skills/grilling/SKILL.md": {
      source: "matt",
      path: "skills/productivity/grilling/SKILL.md"
    },
    "skills/handoff/SKILL.md": {
      source: "matt",
      path: "skills/productivity/handoff/SKILL.md"
    },
    "skills/how/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/how/SKILL.md"
    },
    "skills/implement-spec/SKILL.md": {
      source: "matt",
      path: "skills/engineering/implement-spec/SKILL.md"
    },
    "skills/implement/SKILL.md": {
      source: "matt",
      path: "skills/engineering/implement/SKILL.md"
    },
    "skills/improve-codebase-architecture/SKILL.md": {
      source: "matt",
      path: "skills/engineering/improve-codebase-architecture/SKILL.md"
    },
    "skills/in-your-own-words/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/in-your-own-words/SKILL.md"
    },
    "skills/interrogate/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/interrogate/SKILL.md"
    },
    "skills/ketchup/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/ketchup/SKILL.md"
    },
    "skills/maintain-formal-verification-skill/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/maintain-formal-verification-skill/SKILL.md"
    },
    "skills/maintain-verification-skill/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/maintain-verification-skill/SKILL.md"
    },
    "skills/memory-maintenance/SKILL.md": {
      source: "workgraph",
      path: "skills/memory-maintenance/SKILL.md"
    },
    "skills/no-comments/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/no-comments/SKILL.md"
    },
    "skills/no-prose/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/no-prose/SKILL.md"
    },
    "skills/poteto-help/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/poteto-help/SKILL.md"
    },
    "skills/poteto-mode/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/poteto-mode/SKILL.md"
    },
    "skills/poteto-mode/playbooks/autonomous-run.md": {
      source: "pstack",
      path: "pstack/skills/poteto-mode/playbooks/autonomous-run.md"
    },
    "skills/poteto-mode/playbooks/eval.md": {
      source: "pstack",
      path: "pstack/skills/poteto-mode/playbooks/eval.md"
    },
    "skills/poteto-mode/playbooks/feature.md": {
      source: "pstack",
      path: "pstack/skills/poteto-mode/playbooks/feature.md"
    },
    "skills/poteto-mode/playbooks/hillclimb.md": {
      source: "pstack",
      path: "pstack/skills/poteto-mode/playbooks/hillclimb.md"
    },
    "skills/poteto-mode/playbooks/investigation.md": {
      source: "pstack",
      path: "pstack/skills/poteto-mode/playbooks/investigation.md"
    },
    "skills/poteto-mode/playbooks/multi-phase-plan.md": {
      source: "pstack",
      path: "pstack/skills/poteto-mode/playbooks/multi-phase-plan.md"
    },
    "skills/poteto-mode/playbooks/perf-issue.md": {
      source: "pstack",
      path: "pstack/skills/poteto-mode/playbooks/perf-issue.md"
    },
    "skills/poteto-mode/playbooks/refactoring.md": {
      source: "pstack",
      path: "pstack/skills/poteto-mode/playbooks/refactoring.md"
    },
    "skills/poteto-mode/playbooks/runtime-forensics.md": {
      source: "pstack",
      path: "pstack/skills/poteto-mode/playbooks/runtime-forensics.md"
    },
    "skills/poteto-mode/playbooks/shipping.md": {
      source: "pstack",
      path: "pstack/skills/poteto-mode/playbooks/shipping.md"
    },
    "skills/poteto-mode/playbooks/trace-forensics.md": {
      source: "pstack",
      path: "pstack/skills/poteto-mode/playbooks/trace-forensics.md"
    },
    "skills/poteto-mode/playbooks/visual-parity.md": {
      source: "pstack",
      path: "pstack/skills/poteto-mode/playbooks/visual-parity.md"
    },
    "skills/pr/SKILL.md": {
      source: "matt",
      path: "skills/engineering/pr/SKILL.md"
    },
    "skills/principle-attack-the-premise/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/principle-attack-the-premise/SKILL.md"
    },
    "skills/principle-boundary-discipline/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/principle-boundary-discipline/SKILL.md"
    },
    "skills/principle-build-the-lever/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/principle-build-the-lever/SKILL.md"
    },
    "skills/principle-encode-lessons-in-structure/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/principle-encode-lessons-in-structure/SKILL.md"
    },
    "skills/principle-exhaust-the-design-space/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/principle-exhaust-the-design-space/SKILL.md"
    },
    "skills/principle-experience-first/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/principle-experience-first/SKILL.md"
    },
    "skills/principle-explain-the-number/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/principle-explain-the-number/SKILL.md"
    },
    "skills/principle-fix-root-causes/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/principle-fix-root-causes/SKILL.md"
    },
    "skills/principle-foundational-thinking/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/principle-foundational-thinking/SKILL.md"
    },
    "skills/principle-guard-the-context-window/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/principle-guard-the-context-window/SKILL.md"
    },
    "skills/principle-isolate-shared-state/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/principle-separate-before-serializing-shared-state/SKILL.md"
    },
    "skills/principle-laziness-protocol/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/principle-laziness-protocol/SKILL.md"
    },
    "skills/principle-make-operations-idempotent/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/principle-make-operations-idempotent/SKILL.md"
    },
    "skills/principle-migrate-callers/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md"
    },
    "skills/principle-minimize-reader-load/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/principle-minimize-reader-load/SKILL.md"
    },
    "skills/principle-model-the-domain/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/principle-model-the-domain/SKILL.md"
    },
    "skills/principle-never-block-on-the-human/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/principle-never-block-on-the-human/SKILL.md"
    },
    "skills/principle-outcome-oriented-execution/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/principle-outcome-oriented-execution/SKILL.md"
    },
    "skills/principle-prove-it-works/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/principle-prove-it-works/SKILL.md"
    },
    "skills/principle-redesign-from-first-principles/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/principle-redesign-from-first-principles/SKILL.md"
    },
    "skills/principle-sequence-verifiable-units/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/principle-sequence-verifiable-units/SKILL.md"
    },
    "skills/principle-subtract-before-you-add/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/principle-subtract-before-you-add/SKILL.md"
    },
    "skills/principle-test-behavior/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/principle-test-behavior-not-implementation/SKILL.md"
    },
    "skills/principle-type-system-discipline/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/principle-type-system-discipline/SKILL.md"
    },
    "skills/prototype/LOGIC.md": {
      source: "matt",
      path: "skills/engineering/prototype/LOGIC.md"
    },
    "skills/prototype/SKILL.md": {
      source: "matt",
      path: "skills/engineering/prototype/SKILL.md"
    },
    "skills/prototype/UI.md": {
      source: "matt",
      path: "skills/engineering/prototype/UI.md"
    },
    "skills/recall/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/recall/SKILL.md"
    },
    "skills/reflect/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/reflect/SKILL.md"
    },
    "skills/reframe/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/reframe/SKILL.md"
    },
    "skills/research/SKILL.md": {
      source: "matt",
      path: "skills/engineering/research/SKILL.md"
    },
    "skills/retro/SKILL.md": {
      source: "matt",
      path: "skills/engineering/retro/SKILL.md"
    },
    "skills/sharpen/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/sharpen/SKILL.md"
    },
    "skills/show-me-your-work/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/show-me-your-work/SKILL.md"
    },
    "skills/statechart/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/statechart/SKILL.md"
    },
    "skills/swarm/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/swarm/SKILL.md"
    },
    "skills/tdd/SKILL.md": {
      source: "matt",
      path: "skills/engineering/tdd/SKILL.md"
    },
    "skills/tdd/mocking.md": {
      source: "matt",
      path: "skills/engineering/tdd/mocking.md"
    },
    "skills/tdd/tests.md": {
      source: "matt",
      path: "skills/engineering/tdd/tests.md"
    },
    "skills/teach/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/teach/SKILL.md"
    },
    "skills/technical-writing/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/technical-writing/SKILL.md"
    },
    "skills/to-questionnaire/SKILL.md": {
      source: "matt",
      path: "skills/productivity/to-questionnaire/SKILL.md"
    },
    "skills/to-spec/SKILL.md": {
      source: "matt",
      path: "skills/engineering/to-spec/SKILL.md"
    },
    "skills/to-tickets/SKILL.md": {
      source: "matt",
      path: "skills/engineering/to-tickets/SKILL.md"
    },
    "skills/triage/SKILL.md": {
      source: "matt",
      path: "skills/engineering/triage/SKILL.md"
    },
    "skills/typescript-best-practices/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/typescript-best-practices/SKILL.md"
    },
    "skills/unslop/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/unslop/SKILL.md"
    },
    "skills/wayfinder/SKILL.md": {
      source: "matt",
      path: "skills/engineering/wayfinder/SKILL.md"
    },
    "skills/why/SKILL.md": {
      source: "pstack",
      path: "pstack/skills/why/SKILL.md"
    },
    "skills/wizard/SKILL.md": {
      source: "matt",
      path: "skills/engineering/wizard/SKILL.md"
    },
    "skills/writing-for-agents/SKILL-MECHANICS.md": {
      source: "matt",
      path: "skills/productivity/writing-for-agents/SKILL-MECHANICS.md"
    },
    "skills/writing-for-agents/SKILL.md": {
      source: "matt",
      path: "skills/productivity/writing-for-agents/SKILL.md"
    }
  },
  local: {
    "skills/create-formal-verification-skill/assets/gate/Gate.lean": {
      kind: "freehand-example",
      references: [
        "pstack:pstack/skills/create-formal-verification-skill/SKILL.md"
      ]
    },
    "skills/create-formal-verification-skill/assets/gate/lake-manifest.json": {
      kind: "freehand-example",
      references: [
        "pstack:pstack/skills/create-formal-verification-skill/SKILL.md"
      ]
    },
    "skills/create-formal-verification-skill/assets/gate/lakefile.lean": {
      kind: "freehand-example",
      references: [
        "pstack:pstack/skills/create-formal-verification-skill/SKILL.md"
      ]
    },
    "skills/create-formal-verification-skill/assets/gate/lean-toolchain": {
      kind: "freehand-example",
      references: [
        "pstack:pstack/skills/create-formal-verification-skill/SKILL.md"
      ]
    },
    "skills/create-formal-verification-skill/package.json": {
      kind: "freehand-example",
      references: [
        "pstack:pstack/skills/create-formal-verification-skill/SKILL.md"
      ]
    },
    "skills/create-formal-verification-skill/references/gate/Gate.cfg": {
      kind: "freehand-example",
      references: [
        "pstack:pstack/skills/create-formal-verification-skill/SKILL.md"
      ]
    },
    "skills/create-formal-verification-skill/references/gate/Gate.mmd": {
      kind: "freehand-example",
      references: [
        "pstack:pstack/skills/create-formal-verification-skill/SKILL.md"
      ]
    },
    "skills/create-formal-verification-skill/references/gate/Gate.svg": {
      kind: "freehand-example",
      references: [
        "pstack:pstack/skills/create-formal-verification-skill/SKILL.md"
      ]
    },
    "skills/create-formal-verification-skill/references/gate/Gate.tla": {
      kind: "freehand-example",
      references: [
        "pstack:pstack/skills/create-formal-verification-skill/SKILL.md"
      ]
    },
    "skills/create-formal-verification-skill/references/gate/README.md": {
      kind: "freehand-example",
      references: [
        "pstack:pstack/skills/create-formal-verification-skill/SKILL.md"
      ]
    },
    "skills/create-formal-verification-skill/scripts/chart.ts": {
      kind: "freehand-example",
      references: [
        "pstack:pstack/skills/create-formal-verification-skill/SKILL.md"
      ]
    },
    "skills/create-formal-verification-skill/scripts/gate/gate.ts": {
      kind: "freehand-example",
      references: [
        "pstack:pstack/skills/create-formal-verification-skill/SKILL.md"
      ]
    },
    "skills/create-formal-verification-skill/tsconfig.json": {
      kind: "freehand-example",
      references: [
        "pstack:pstack/skills/create-formal-verification-skill/SKILL.md"
      ]
    },
    "skills/development/playbooks/feature.md": {
      kind: "freehand-support",
      references: ["workgraph:skills/development/SKILL.md"]
    },
    "skills/main-agent-contract/SKILL.md": {
      kind: "freehand-adapter",
      references: [
        "workgraph:skills/delivery/references/project-ownership.md",
        "workgraph:skills/delivery/references/handoff.md"
      ]
    },
    "skills/poteto-mode/index.md": {
      kind: "freehand-support",
      references: ["pstack:pstack/skills/poteto-mode/SKILL.md"]
    },
    "skills/subagent-context/SKILL.md": {
      kind: "freehand-adapter",
      references: [
        "pstack:pstack/skills/poteto-mode/SKILL.md",
        "pstack:pstack/skills/swarm/SKILL.md"
      ]
    },
    "skills/tdd/regression.md": {
      kind: "freehand-support",
      references: ["matt:skills/engineering/tdd/SKILL.md"]
    }
  }
};
