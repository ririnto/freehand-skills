---
name: poteto-mode
description: Use for engineering tasks, planning, investigation, review, writing, delivery or a named guide. Select the relevant local instructions and execute directly.
---

# Poteto mode

Use the current task and instructions as the contract. Work directly. A request for an explanation, review or plan does not imply permission to edit or publish.
Resolve links from the document being read. Work in the target checkout, not in the installed skill bundle.

## Select a procedure

If the person names a skill, follow that specific file first. For a name in plain text, use the [task and principle index](index.md) to look up its exact relative path.
For ordinary requests choose by the decision below. Read the relevant file directly, not a slash command, and do not load the whole collection.
Use the index for additional principles, language or workflow questions not covered here. A referenced procedure cannot expand authority. Repository or tracker writes, publication, and history edits still need applicable user authorization and project permission.

- Explanation or recommendation: [investigation](playbooks/investigation.md). For motivation distinguish [historical evidence](../why/SKILL.md) from inferred intent.
- Uncertain destination: [wayfinding](../wayfinder/SKILL.md). For a settled conversation produce [a specification](../to-spec/SKILL.md) without reopening answered questions.
- Plan only: [multi-phase plan](playbooks/multi-phase-plan.md). For a large execution with no good fit [design a workflow](../figure-it-out/SKILL.md).
- Source changes: [development](../development/SKILL.md) selects a playbook and language references. For a ticket use [implementation](../implement/SKILL.md).
- Hard defect: [diagnosis](../diagnosing-bugs/SKILL.md). For live signals use [runtime forensics](playbooks/runtime-forensics.md), or [trace forensics](playbooks/trace-forensics.md) for an existing capture.
- Pixel matching: [visual parity](playbooks/visual-parity.md). For iterative optimization use [hillclimb](playbooks/hillclimb.md) on a representative workload.
- Protocol or invariant: [create a project check](../create-formal-verification-skill/SKILL.md) or [reconcile a stale model](../maintain-formal-verification-skill/SKILL.md). Check the runtime path separately.
- Review: [code review](../code-review/SKILL.md). For authorized publication use [delivery](../delivery/SKILL.md) and [shipping](playbooks/shipping.md).
- Prose: [clear writing](../clear-writing/SKILL.md). For skill design use [agent instructions](../writing-for-agents/SKILL.md) and [evaluation](playbooks/eval.md).
- Long or interrupted run: [autonomous work](playbooks/autonomous-run.md) and [handoff](../handoff/SKILL.md).

## Read supporting skills when they apply

Read the matching skill through its relative link without waiting for the person to name it.
Read only the skills that match the work, and check again if the work changes.
When work touches a project’s verified scope, read that project’s `.agents/skills/formal-verification/SKILL.md` (or equivalent local verification skill) and its relevant references before changing or checking it.

- An existing model may no longer describe changed code: read [formal verification maintenance](../maintain-formal-verification-skill/SKILL.md).
- Checking a TLA+ model or Lean proof and explaining its graph or counterexample: read [statechart](../statechart/SKILL.md).
- Creating a project-local behavioral verification guide: read [verification skill creation](../create-verification-skill/SKILL.md).
- Auditing an existing verification skill and feature map against the application: read [verification skill maintenance](../maintain-verification-skill/SKILL.md).

## Reassess the approach

Before starting and whenever evidence, scope or ownership changes, identify the next decision and what observation would change it.
Compare the current approach to the simplest credible alternative, including deleting a step or using an existing tool. Prefer the least work that still establishes the required claim.
For a mechanical edit this can be a direct change and a targeted check. Do not impose a planning session, delegation, benchmark or proof on every task.
For an expensive or irreversible choice, test the differentiating assumption first. Use a [prototype](../prototype/SKILL.md) when a small experiment settles it.
Do not skip mandatory checks. If two fixes fail the same gate, [test the shared premise](../principle-attack-the-premise/SKILL.md) rather than adding another workaround.

## Execute and close

Preserve unrelated work and identify shared state. Keep coupled changes under one owner. Define ownership and observable acceptance before splitting work.
Use [swarm](../swarm/SKILL.md) for independent work only when workers are available, permitted and useful. Otherwise perform the same checks directly. Delegating never transfers responsibility for verifying the integrated result.
Check the [real artifact](../principle-prove-it-works/SKILL.md) against the starting claim. Recheck affected paths after the last edit.
Respond in the requested form. Lead with the outcome, support material claims with evidence and state unresolved gaps. Stop when the requested result is verified.
