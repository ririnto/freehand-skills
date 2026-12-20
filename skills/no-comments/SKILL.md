---
name: no-comments
description: Review comments for redundant narration while preserving contracts and directives.
disable-model-invocation: true
---

# No Comments

Inspect only the requested scope. Read [comment boundaries](../development/references/code-comments.md). Classify each comment as an enforceable invariant, rationale, directive, public contract or repetition.
Prefer a clearer name or type when it removes repeated explanation. Keep legal notices, tool directives, public documentation and decisions whose reason is not recoverable from code.
In edit mode make small removals and verify generated documentation, tooling and runtime behavior. Restore anything whose removal alters the contract. In review mode return locations and reasons only.
