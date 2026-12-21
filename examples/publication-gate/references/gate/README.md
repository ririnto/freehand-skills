# Publication gate

The model starts in Draft and requires Approved immediately before any transition to Live.
It describes one item without identity or concurrency.
Stuttering is allowed, and the model makes no fairness or eventual publication claim.

![Reachable gate transitions](Gate.svg)

## Checks

| Artifact | Purpose |
| --- | --- |
| [Gate.tla](Gate.tla) | Define the states and transitions. |
| [Gate.cfg](Gate.cfg) | Check the predecessor rule with TLC. |
| [Gate.mmd](Gate.mmd) | Show explicit actions without implicit stuttering. |
| [Gate.lean](../../assets/gate/Gate.lean) | Prove the predecessor rule for every explicit `Step` into `live` by case analysis. |

The generator reads TLC action labels and phase values, validates the Mermaid syntax and renders the chart with Pele.
The decoder expects three single-variable states and three named edges.

## Check a model change

1. Compare the TLA+ and Lean definitions after every change because the two are maintained independently.
2. In a scratch copy, add a direct Draft to Live action to `Next` and a corresponding constructor to `Step`.
3. Confirm that both checks reject the change.
