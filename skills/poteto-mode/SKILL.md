---
name: poteto-mode
description: Use for poteto mode or when FreeHand should drive a change from investigation to verified delivery.
---

# Poteto Mode

Execute directly. Resolve every link from this file, not from the target checkout. Keep edits in the target checkout.
Read local instructions and inspect pending changes first. Preserve unrelated work.
Name the outcome, observable acceptance check and smallest reversible change before editing.

## Choose only the relevant steps

- Unclear scope: [turn intent into examples](../to-spec/SKILL.md). Test assumptions against the repository before asking questions.
- Failure: [isolate the cause](../diagnosing-bugs/SKILL.md). After two failed fixes, challenge their shared premise.
- Competing designs: prototype the uncertain boundary and compare behavior, not line counts.
- Multiple workstreams: [map dependencies](../development/SKILL.md). Parallelize independent reads, serialize writes to shared files.
- Stateful protocol: [check the transition rules](../formal-verification/SKILL.md) before relying on a diagram.
- Implementation: [test one behavior at a time](../tdd/SKILL.md). Prefer removing a branch over adding a second source of truth.
- Delivery: [review the diff](../code-review/SKILL.md), then [verify the result](../delivery/SKILL.md).

Use [clear writing](../clear-writing/SKILL.md) for the final answer. Lead with the result and distinguish evidence from assumptions.
