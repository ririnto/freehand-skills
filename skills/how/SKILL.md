---
name: how
description: Explain a current implementation through one traceable example.
disable-model-invocation: true
---

# How

Pick one concrete input and state its visible result. Find the public entry, owning state, transformations, persistence and final output. Verify surprising branches with a small observation when possible.
Explain the path in order, citing the files and symbols an unfamiliar reader can open. Show one failure case or exception that changes the mental model. Mark uncertain behavior and version limits.
For intent, read [why](../why/SKILL.md) instead of guessing from the implementation. Answer without editing.
