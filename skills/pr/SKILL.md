---
name: pr
description: Draft an evidence-backed pull request and assess reversibility.
disable-model-invocation: true
---

# Pr

Read the complete outgoing change against the actual target base, not just the last commit. Find the original user problem, the affected interface and the strongest before and after evidence.

## Draft

- Start with the visible outcome and why the old behavior was insufficient. Use a small diagram only when it explains a relationship faster.
- Pair each material claim with reproducible evidence. For UI use matching screenshots. For a defect give the observed failure and the same check after the fix.
- Identify affected callers, persistent data and compatibility changes. Explain whether a revert suffices, what must be migrated and how to detect a failed rollout.
- Name unresolved checks, required reviewers, dependency order and branch cleanup conditions.

Review for private details. A request to draft text is not permission to publish. For authorized publication, use [delivery](../delivery/SKILL.md).
