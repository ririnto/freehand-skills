---
name: implement-spec
description: Integrate a complete ticket graph against one acceptance contract.
disable-model-invocation: true
---

# Implement Spec

Read the specification, blocking relationships and actual status of each ticket. Establish the authorized integration target and build a requirement-to-ticket map. Flag cycles, unowned clauses and missing prerequisites before dispatch.

Select the unblocked frontier. Group overlapping edits under one owner and isolate independent work via [swarm](../swarm/SKILL.md). Read [implementation](../implement/SKILL.md) and apply it to each slice.
After each integration, rerun the affected paths on the combined tree before unblocking consumers. Reconsider dependencies when a slice alters a shared contract.
Finish with [two-axis review](../code-review/SKILL.md) against the complete spec. Report unresolved requirements, not just closed tickets. Only update authorized tracker state after verification.
