---
name: principle-guard-the-context-window
description: Reduce bulk artifacts to relevant evidence.
disable-model-invocation: true
---

# Guard the Context Window

**Why:** Context overflow degrades reasoning quality, creates compression artifacts, and halts progress.

**Pattern:**

- **Size phases and cap scope.** Limit files per phase, set turn budgets, account for mechanism costs.
- Query artifacts locally for counts and representative failures. Return source locations, not the entire trace.
- Keep a short list of verified facts, open hypotheses and invalidated evidence. Reopen only what a new decision requires.
