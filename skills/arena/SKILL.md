---
name: arena
description: "Spawn N parallel candidates at the same task, pick a base, graft the strongest parts of the losers into it. Use for /arena, 'arena this', 'throw it in the arena', or when one attempt at a non-trivial artifact would lock in the wrong shape."
disable-model-invocation: true
---

# Compare competing approaches

## Frame and build

Write one brief with a fixed baseline, representative inputs, hard acceptance gates and a tie-breaker. Name the decision an experiment could change.
Choose genuinely different constraints, such as caller simplicity versus local change cost. Use independent scratch areas and the same test workload.
Run alternatives directly if delegation is unavailable. Never present serial exploration as independent review.

## Cross-check and decide

1. Remove author labels. Run the same checks on every artifact. Disqualify a candidate that wins by changing the question or skipping required work.
2. For each survivor, try the case its design handles least naturally. Record the observations, not a vote. If all fail, challenge the common premise.
3. Select one base on the declared criteria. Borrow only isolated improvements that address a measured gap. Do not take the union of the implementations.
4. Rerun the identical comparison after integration. Explain the rejected tradeoff and any unresolved uncertainty. Keep prototypes out of the production diff.
