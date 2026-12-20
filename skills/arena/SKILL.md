---
name: arena
description: Compare competing implementations against a fixed set of checks.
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
