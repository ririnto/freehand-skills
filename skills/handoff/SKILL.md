---
name: handoff
description: Prepare or resume a checkpoint without redoing verified work.
disable-model-invocation: true
---

# Prepare a resumable checkpoint

Stop at a coherent boundary. Finish the current atomic operation or leave a precise record of partial effects. Preserve unrelated changes.
Write a compact note in the agreed location, or return it directly when persistence was not requested.

- Intent, acceptance conditions and later corrections.
- Checkout, revision, owner of uncommitted files and retained processes.
- Decisions already settled, evidence locations and results tied to the tested revision.
- Pending work, blockers, operations not authorized and the first safe command to run next.

Read the note as a new operator. Can they distinguish completed work from proposed work and find every referenced artifact without session history?
On resume compare the current state to the note before acting. Repeat only stale or incomplete checks.
