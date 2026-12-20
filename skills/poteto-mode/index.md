# Task and principle index

Open only the matching file. Links resolve from this index. The same names work as explicit FreeHand slash commands.

## Scope and planning

- [research](../research/SKILL.md): Resolve a factual question using versioned primary evidence.
- [why](../why/SKILL.md): Recover the reason for a decision from history and distinguish inference.
- [reframe](../reframe/SKILL.md): Translate an ambiguous problem into the field's terminology.
- [sharpen](../sharpen/SKILL.md): Deepen a prompt without widening its scope.
- [wayfinder](../wayfinder/SKILL.md): Map a large uncertain goal into decisions and prerequisites.
- [grilling](../grilling/SKILL.md): Interview interactively when product choices depend on one another.
- [to-questionnaire](../to-questionnaire/SKILL.md): Collect missing decisions from an unavailable stakeholder.
- [domain-modeling](../domain-modeling/SKILL.md): Reconcile conflicting terms and record domain decisions.
- [to-spec](../to-spec/SKILL.md): Turn settled requirements into a testable spec, not a new interview.
- [to-tickets](../to-tickets/SKILL.md): Split agreed scope into demonstrable slices with blocking edges.

## Architecture and implementation

- [architect](../architect/SKILL.md): Compare two ways to organize types, state owners and callers.
- [codebase-design](../codebase-design/SKILL.md): Choose a small public interface hiding substantial behavior.
- [prototype](../prototype/SKILL.md): Test an uncertain interaction or logic decision with a throwaway demo.
- [implement](../implement/SKILL.md): Execute a specification or an unblocked ticket end to end.
- [development](../development/SKILL.md): Choose a development playbook, language conventions and runtime checks.
- [typescript-best-practices](../typescript-best-practices/SKILL.md): Design TypeScript variants, boundary types and narrowing.
- [diagnosing-bugs](../diagnosing-bugs/SKILL.md): Reproduce an intermittent or unexplained failure and isolate its cause.
- [tdd](../tdd/SKILL.md): Drive one observable behavior through a failing test and minimal fix.

## Evidence and delivery

- [benchmark-checklist](../benchmark-checklist/SKILL.md): Vet proposed performance numbers, workload and noise.
- [create-formal-verification-skill](../create-formal-verification-skill/SKILL.md): Generate and prove a project-local verification skill tied to actual code.
- [maintain-formal-verification-skill](../maintain-formal-verification-skill/SKILL.md): Check for model drift after changes to guarded code.
- [blast-radius](../blast-radius/SKILL.md): Trace effects outside the changed files before shipping.
- [interrogate](../interrogate/SKILL.md): Try to disprove a design claim without editing the candidate.
- [code-review](../code-review/SKILL.md): Review a fixed diff against the spec and repository standards separately.
- [delivery](../delivery/SKILL.md): Verify the candidate, publication authority, integration and cleanup.

## Coordination

- [main-agent-contract](../main-agent-contract/SKILL.md): Coordinate ownership, scope and evidence across work items.
- [subagent-context](../subagent-context/SKILL.md): Prepare or follow a bounded assignment and return reproducible evidence.
- [swarm](../swarm/SKILL.md): Partition independent work and check the integrated result.
- [arena](../arena/SKILL.md): Compare competing implementations against a fixed set of checks.
- [figure-it-out](../figure-it-out/SKILL.md): Design a verifiable workflow when no existing playbook fits.
- [show-me-your-work](../show-me-your-work/SKILL.md): Record decisions and evidence for a long or unattended task.
- [handoff](../handoff/SKILL.md): Prepare or resume a checkpoint without redoing verified work.
- [memory-maintenance](../memory-maintenance/SKILL.md): Reconcile authorized memory changes with existing records.

## Communication and process

- [clear-writing](../clear-writing/SKILL.md): Draft or revise prose for the reader and requested format.
- [technical-writing](../technical-writing/SKILL.md): Choose a documentation type and write actionable technical guidance.
- [unslop](../unslop/SKILL.md): Remove formulaic phrasing without losing facts or tone.
- [writing-for-agents](../writing-for-agents/SKILL.md): Design agent instructions, conditional references and skill triggers.
- [correct](../correct/SKILL.md): Turn recurring corrections into checks or structural fixes.

## Design principles

- [principle-foundational-thinking](../principle-foundational-thinking/SKILL.md): Start from data shapes, access patterns and shared state.
- [principle-redesign-from-first-principles](../principle-redesign-from-first-principles/SKILL.md): Reconsider a design when a new requirement changes its premise.
- [principle-exhaust-the-design-space](../principle-exhaust-the-design-space/SKILL.md): Compare alternatives when there is no precedent.
- [principle-experience-first](../principle-experience-first/SKILL.md): Resolve product tradeoffs from the user's experience.
- [principle-laziness-protocol](../principle-laziness-protocol/SKILL.md): Keep a small diff and one source of decisions.
- [principle-subtract-before-you-add](../principle-subtract-before-you-add/SKILL.md): Remove obsolete work before adding structure.
- [principle-minimize-reader-load](../principle-minimize-reader-load/SKILL.md): Reduce layers, hidden dependencies and mutable context.
- [principle-model-the-domain](../principle-model-the-domain/SKILL.md): Replace scattered conditionals with an explicit state model.
- [principle-boundary-discipline](../principle-boundary-discipline/SKILL.md): Validate data at entry points instead of throughout the core.
- [principle-type-system-discipline](../principle-type-system-discipline/SKILL.md): Make invalid states and missing cases visible to the compiler.
- [principle-isolate-shared-state](../principle-isolate-shared-state/SKILL.md): Separate writers before adding coordination.
- [principle-make-operations-idempotent](../principle-make-operations-idempotent/SKILL.md): Design for retry and interruption between effects.
- [principle-migrate-callers](../principle-migrate-callers/SKILL.md): Move all callers and retire the old interface in one change.

## Execution principles

- [principle-attack-the-premise](../principle-attack-the-premise/SKILL.md): Test the assumption shared by two failed fixes.
- [principle-fix-root-causes](../principle-fix-root-causes/SKILL.md): Fix the first broken contract rather than the observed symptom.
- [principle-test-behavior](../principle-test-behavior/SKILL.md): Check public effects, not private call order.
- [principle-prove-it-works](../principle-prove-it-works/SKILL.md): Verify the real output rather than a proxy.
- [principle-explain-the-number](../principle-explain-the-number/SKILL.md): Identify what limits a metric before acting on it.
- [principle-sequence-verifiable-units](../principle-sequence-verifiable-units/SKILL.md): Order a migration or sweep around independent checks.
- [principle-outcome-oriented-execution](../principle-outcome-oriented-execution/SKILL.md): Work toward the final design rather than temporary compatibility.
- [principle-build-the-lever](../principle-build-the-lever/SKILL.md): Build a repeatable tool to perform or prove a change.
- [principle-guard-the-context-window](../principle-guard-the-context-window/SKILL.md): Reduce bulk artifacts to relevant evidence.
- [principle-never-block-on-the-human](../principle-never-block-on-the-human/SKILL.md): Resolve reversible decisions within the granted scope.
- [principle-encode-lessons-in-structure](../principle-encode-lessons-in-structure/SKILL.md): Enforce a recurring lesson at the earliest reliable boundary.

## Additional workflows

- [create-verification-skill](../create-verification-skill/SKILL.md): Build a project-local driver and evidence map for a real application.
- [maintain-verification-skill](../maintain-verification-skill/SKILL.md): Replay a feature map and reconcile it with the current implementation.
- [statechart](../statechart/SKILL.md): Interpret verified transitions and counterexamples as an accessible state diagram.
- [implement-spec](../implement-spec/SKILL.md): Integrate a complete ticket graph against one acceptance contract.
- [improve-codebase-architecture](../improve-codebase-architecture/SKILL.md): Identify shallow modules and propose deepening candidates before refactoring.
- [pr](../pr/SKILL.md): Draft an evidence-backed pull request and assess reversibility.
- [triage](../triage/SKILL.md): Classify issues and requests before deciding what to investigate or implement.
- [retro](../retro/SKILL.md): Review a completed run and choose the smallest durable process improvement.
- [grill-with-docs](../grill-with-docs/SKILL.md): Resolve open design questions and capture the resulting vocabulary and decisions.
- [wizard](../wizard/SKILL.md): Turn a repeated manual procedure into a resumable guided setup.
- [how](../how/SKILL.md): Explain a current implementation through one traceable example.
- [teach](../teach/SKILL.md): Explain a concept at the learner’s pace and check transfer to a new case.
- [bro](../bro/SKILL.md): Restate the last answer plainly and briefly.
- [in-your-own-words](../in-your-own-words/SKILL.md): Restate the underlying goal to check shared understanding.
- [recall](../recall/SKILL.md): Reconstruct the current task from permitted records before resuming.
- [ketchup](../ketchup/SKILL.md): Summarize what changed since the last agreed checkpoint.
- [reflect](../reflect/SKILL.md): Identify durable lessons and propose targeted updates to existing guidance.
- [no-comments](../no-comments/SKILL.md): Review comments for redundant narration while preserving contracts and directives.
- [no-prose](../no-prose/SKILL.md): Reduce always-loaded instructions without losing conditional knowledge.
- [automate-me](../automate-me/SKILL.md): Capture recurring work conventions as a tested, reusable skill.
- [poteto-help](../poteto-help/SKILL.md): Find a suitable FreeHand workflow or explain a skill without starting it.
