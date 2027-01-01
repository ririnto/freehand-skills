# Task and principle index

## Scope and planning

- [ask-matt](skills/ask-matt/SKILL.md): Choose an engineering workflow and when to start a new session.
- [poteto-mode](skills/poteto-mode/SKILL.md): Choose a playbook for an end-to-end task.
- [research](skills/research/SKILL.md): Resolve a factual question using versioned primary evidence.
- [why](skills/why/SKILL.md): Recover the reason for a decision from history and distinguish inference.
- [reframe](skills/reframe/SKILL.md): Translate an ambiguous problem into the field's terminology.
- [sharpen](skills/sharpen/SKILL.md): Deepen a prompt without widening its scope.
- [wayfinder](skills/wayfinder/SKILL.md): Map a large uncertain goal into decisions and prerequisites.
- [grill-me](skills/grill-me/SKILL.md): Challenge a plan without maintaining project records.
- [grilling](skills/grilling/SKILL.md): Interview interactively when product choices depend on one another.
- [to-questionnaire](skills/to-questionnaire/SKILL.md): Collect missing decisions from an unavailable stakeholder.
- [domain-modeling](skills/domain-modeling/SKILL.md): Reconcile conflicting terms and record domain decisions.
- [to-spec](skills/to-spec/SKILL.md): Turn settled requirements into a testable spec, not a new interview.
- [to-tickets](skills/to-tickets/SKILL.md): Split agreed scope into demonstrable slices with blocking edges.

## Architecture and implementation

- [architect](skills/architect/SKILL.md): Compare two ways to organize types, state owners and callers.
- [codebase-design](skills/codebase-design/SKILL.md): Choose a small public interface hiding substantial behavior.
- [prototype](skills/prototype/SKILL.md): Test an uncertain interaction or logic decision with a throwaway demo.
- [implement](skills/implement/SKILL.md): Execute a specification or an unblocked ticket end to end.
- [development](skills/development/SKILL.md): Choose a development playbook, language conventions and runtime checks.
- [typescript-best-practices](skills/typescript-best-practices/SKILL.md): Design TypeScript variants, boundary types and narrowing.
- [diagnosing-bugs](skills/diagnosing-bugs/SKILL.md): Reproduce an intermittent or unexplained failure and isolate its cause.
- [pstack-tdd](skills/pstack-tdd/SKILL.md): Reproduce a bug test-first when a cheap local check exists.
- [tdd](skills/tdd/SKILL.md): Drive one observable behavior through a failing test and minimal fix.

## Evidence and delivery

- [benchmark-checklist](skills/benchmark-checklist/SKILL.md): Vet proposed performance numbers, workload and noise.
- [create-formal-verification-skill](skills/create-formal-verification-skill/SKILL.md): Generate and prove a project-local verification skill tied to actual code.
- [maintain-formal-verification-skill](skills/maintain-formal-verification-skill/SKILL.md): Check for model drift after changes to guarded code.
- [blast-radius](skills/blast-radius/SKILL.md): Trace effects outside the changed files before shipping.
- [code-review](skills/code-review/SKILL.md): Review a fixed diff against the spec and repository standards separately.

## Coordination

- [arena](skills/arena/SKILL.md): Compare isolated candidates and graft the strongest parts into one verified artifact.
- [interrogate](skills/interrogate/SKILL.md): Challenge a change and report only failures reproduced against its intent.
- [swarm](skills/swarm/SKILL.md): Check separate slices or attempts and report evidence and gaps together.
- [figure-it-out](skills/figure-it-out/SKILL.md): Design a verifiable workflow when no existing playbook fits.
- [show-me-your-work](skills/show-me-your-work/SKILL.md): Record decisions and evidence for a long or unattended task.
- [handoff](skills/handoff/SKILL.md): Prepare or resume a checkpoint without redoing verified work.
- [memory-maintenance](skills/memory-maintenance/SKILL.md): Reconcile authorized memory changes with existing records.

## Communication and process

- [clear-writing](skills/clear-writing/SKILL.md): Draft or revise prose for the reader and requested format.
- [technical-writing](skills/technical-writing/SKILL.md): Choose a documentation type and write actionable technical guidance.
- [unslop](skills/unslop/SKILL.md): Remove formulaic phrasing without losing facts or tone.
- [writing-for-agents](skills/writing-for-agents/SKILL.md): Design agent instructions, conditional references and skill triggers.
- [correct](skills/correct/SKILL.md): Turn recurring corrections into checks or structural fixes.

## Design principles

- [principle-foundational-thinking](skills/principle-foundational-thinking/SKILL.md): Start from data shapes, access patterns and shared state.
- [principle-redesign-from-first-principles](skills/principle-redesign-from-first-principles/SKILL.md): Reconsider a design when a new requirement changes its premise.
- [principle-exhaust-the-design-space](skills/principle-exhaust-the-design-space/SKILL.md): Compare alternatives when there is no precedent.
- [principle-experience-first](skills/principle-experience-first/SKILL.md): Resolve product tradeoffs from the user's experience.
- [principle-laziness-protocol](skills/principle-laziness-protocol/SKILL.md): Keep a small diff and one source of decisions.
- [principle-subtract-before-you-add](skills/principle-subtract-before-you-add/SKILL.md): Remove obsolete work before adding structure.
- [principle-minimize-reader-load](skills/principle-minimize-reader-load/SKILL.md): Reduce layers, hidden dependencies and mutable context.
- [principle-model-the-domain](skills/principle-model-the-domain/SKILL.md): Replace scattered conditionals with an explicit state model.
- [principle-boundary-discipline](skills/principle-boundary-discipline/SKILL.md): Validate data at entry points instead of throughout the core.
- [principle-type-system-discipline](skills/principle-type-system-discipline/SKILL.md): Make invalid states and missing cases visible to the compiler.
- [principle-isolate-shared-state](skills/principle-isolate-shared-state/SKILL.md): Separate writers before adding coordination.
- [principle-make-operations-idempotent](skills/principle-make-operations-idempotent/SKILL.md): Design for retry and interruption between effects.
- [principle-migrate-callers](skills/principle-migrate-callers/SKILL.md): Move all callers and retire the old interface in one change.

## Execution principles

- [principle-attack-the-premise](skills/principle-attack-the-premise/SKILL.md): Test the assumption shared by two failed fixes.
- [principle-fix-root-causes](skills/principle-fix-root-causes/SKILL.md): Fix the first broken contract rather than the observed symptom.
- [principle-test-behavior](skills/principle-test-behavior/SKILL.md): Check public effects, not private call order.
- [principle-prove-it-works](skills/principle-prove-it-works/SKILL.md): Verify the real output rather than a proxy.
- [principle-explain-the-number](skills/principle-explain-the-number/SKILL.md): Identify what limits a metric before acting on it.
- [principle-sequence-verifiable-units](skills/principle-sequence-verifiable-units/SKILL.md): Order a migration or sweep around independent checks.
- [principle-outcome-oriented-execution](skills/principle-outcome-oriented-execution/SKILL.md): Work toward the final design rather than temporary compatibility.
- [principle-build-the-lever](skills/principle-build-the-lever/SKILL.md): Build a repeatable tool to perform or prove a change.
- [principle-guard-the-context-window](skills/principle-guard-the-context-window/SKILL.md): Reduce bulk artifacts to relevant evidence.
- [principle-never-block-on-the-human](skills/principle-never-block-on-the-human/SKILL.md): Resolve reversible decisions within the granted scope.
- [principle-encode-lessons-in-structure](skills/principle-encode-lessons-in-structure/SKILL.md): Enforce a recurring lesson at the earliest reliable boundary.

## Additional workflows

- [create-verification-skill](skills/create-verification-skill/SKILL.md): Build a project-local driver and evidence map for a real application.
- [maintain-verification-skill](skills/maintain-verification-skill/SKILL.md): Replay a feature map and reconcile it with the current implementation.
- [statechart](skills/statechart/SKILL.md): Interpret verified transitions and counterexamples as an accessible state diagram.
- [implement-spec](skills/implement-spec/SKILL.md): Integrate a complete ticket graph against one acceptance contract.
- [improve-codebase-architecture](skills/improve-codebase-architecture/SKILL.md): Identify shallow modules and propose deepening candidates before refactoring.
- [pr](skills/pr/SKILL.md): Draft an evidence-backed pull request and assess reversibility.
- [setup-matt-pocock-skills](skills/setup-matt-pocock-skills/SKILL.md): Set up the project issue tracker, triage labels and domain docs.
- [triage](skills/triage/SKILL.md): Classify issues and requests before deciding what to investigate or implement.
- [retro](skills/retro/SKILL.md): Review a completed run and choose the smallest durable process improvement.
- [grill-with-docs](skills/grill-with-docs/SKILL.md): Resolve open design questions and capture the resulting vocabulary and decisions.
- [wizard](skills/wizard/SKILL.md): Turn a repeated manual procedure into a resumable guided setup.
- [how](skills/how/SKILL.md): Explain a current implementation through one traceable example.
- [teach](skills/teach/SKILL.md): Explain how a change or subsystem works and why.
- [matt-teach](skills/matt-teach/SKILL.md): Build a teaching workspace with lessons and learning records across sessions.
- [wait-what](skills/wait-what/SKILL.md): Rephrase a confusing answer using project vocabulary.
- [bro](skills/bro/SKILL.md): Restate the last answer plainly and briefly.
- [in-your-own-words](skills/in-your-own-words/SKILL.md): Restate the underlying goal to check shared understanding.
- [recall](skills/recall/SKILL.md): Reconstruct the current task from permitted records before resuming.
- [ketchup-video](skills/ketchup-video/SKILL.md): Render a subtitled catch-up from existing evidence and list pending decisions.
- [ketchup](skills/ketchup/SKILL.md): Summarize what changed since the last agreed checkpoint.
- [reflect](skills/reflect/SKILL.md): Identify durable lessons and propose targeted updates to existing guidance.
- [no-comments](skills/no-comments/SKILL.md): Review comments for redundant narration while preserving contracts and directives.
- [no-prose](skills/no-prose/SKILL.md): Reduce always-loaded instructions without losing conditional knowledge.
- [automate-me](skills/automate-me/SKILL.md): Capture recurring work conventions as a tested, reusable skill.
- [poteto-help](skills/poteto-help/SKILL.md): Find a suitable FreeHand workflow or explain a skill without starting it.
