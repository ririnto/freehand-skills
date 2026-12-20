---
name: implement
description: Execute a specification or an unblocked ticket end to end.
disable-model-invocation: true
---

# Implement a verified slice

Read the requested issue, relevant discussion, parent specification and acceptance examples. Check the current revision for work already completed.
Do not infer approval to change a tracker from a ticket reference. For a plan-only request stop at the proposed sequence.

1. Build the dependency map. Reject cycles and missing prerequisites. Select the first unblocked slice that can demonstrate user-visible progress.
2. Map each acceptance clause to an existing public interface and an observation.
   Read [development](../development/SKILL.md) before changing code.
   Read [test-first delivery](../tdd/SKILL.md) when driving a behavior through a failing test.
3. Implement one slice, exercise its real consumer and review the diff against the specification. Record what it unlocks. Do not mark a dependency complete on compilation alone.
4. Recalculate the remaining frontier. Retest dependent paths if a contract changes. End with a requirement-to-evidence summary and explicit blockers.

Use [delivery](../delivery/SKILL.md) only for authorized publication. A green slice is not permission to merge.
