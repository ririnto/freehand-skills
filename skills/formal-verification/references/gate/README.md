# Publication gate

[Gate.tla](Gate.tla) starts in Draft. [Gate.cfg](Gate.cfg) checks that entering Live requires Approved as the previous phase.
Stuttering is allowed. No fairness or eventual publication is claimed. This model has one item and no identity or concurrency.

![Reachable gate transitions](Gate.svg)

The generator reads TLC action labels and phase values, validates [Mermaid](Gate.mmd) syntax and renders it with Pele.
The graph shows explicit actions, not implicit stuttering. The decoder expects three single-variable states and three named edges.

[Gate.lean](../../assets/gate/Gate.lean) proves the predecessor rule for every explicit `Step` into `live` by case analysis.
The two definitions are maintained independently. Compare them after every change.
For a negative control, add a direct Draft to Live action to `Next` and the corresponding constructor to `Step` in a scratch copy.
