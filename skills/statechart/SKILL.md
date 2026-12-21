---
name: statechart
description: Interpret verified transitions and counterexamples as an accessible state diagram.
disable-model-invocation: true
---

# Statechart

Start from the checked artifact and exact configuration, not a hand-drawn summary.
Resolve this `SKILL.md` to its canonical file in the bundle checkout before opening the [gate example](../create-formal-verification-skill/references/gate/README.md).
That bundled example is a reference for one schema, never the target's evidence.

## A successful run

Read the initial condition, named actions, terminal states and fairness assumptions. Request an action-labeled graph from TLC with the same bounds as the check.
Map fingerprints to distinct states before rendering, preserve direction and action labels, and explain any omitted stuttering or projection. Keep a mapping to the full state when abbreviating.
For a large graph, show a focused projection and name the collapsed distinctions. Do not equate the number of labels with the number of reachable states.
Validate Mermaid syntax, render with Pele, then compare the graph to the underlying edges. Confirm the SVG is legible at its intended size. Syntax validity alone is not a semantic check.

## A failure or incomplete run

Preserve the original trace and exit status. Walk from the initial state to the first offending step. For liveness include the cycle and fairness conditions.
Translate each step into an actor, operation and changed value. Replay it against code, separating impossible model moves from actual defects. Do not claim a shortest path without evidence.
Never display an old passing chart as the result of a failed check. For Lean, show assumptions, cases and the conclusion rather than inventing reachable states from a proof.

## Lean proof audit

Use the [upstream pstack statechart runner](https://github.com/cursor/plugins/tree/main/pstack/skills/statechart) from a trusted checkout for theorem-specific extraction.
This bundle's publication gate does not implement that extractor, and an ordinary Lean success is not a substitute.
Use the runner's documented toolchain pin and a new or empty scratch output directory.
For a Lake package, copy the package into scratch first because elaboration can write project artifacts.
Only elaborate trusted project code, and use the project's standalone verification gate independently of the chart.

```sh
/path/to/pstack/skills/statechart/scripts/statechart FILE.lean THEOREM --out NEW_DIR
```

Use an exact declaration name or unique dotted suffix.
Use optional `--view FILE` for plain-English titles, lemma labels, groups, branches and edge labels.
Keep raw tactics out of chart boxes by default; use `--tactics` for an explicit diagnostic drill-down.

- Read `lemmas.mmd` as the target's dependency graph. Edges mean “uses,” not chronological steps. Distinguish edges through definitions from direct dependencies. Keep the shortest paths to unproven dependencies and disclose truncation.
- If produced, use `proof.mmd` for the tactic proof tree. Show claims, new hypotheses, dependencies and branch outcomes. Distinguish proven branches, `sorry`, failing steps, open goals and dependencies on a gap.
- Use `report.md` and `facts.json` to corroborate the verdict, full axiom list, hypotheses, tactics and target-scoped diagnostics. Report custom axioms and unchecked native computation such as `native_decide` separately from logical gaps.
- Never hide the target, custom axioms, native computation or nodes with or depending on findings. A view can hide clean supporting lemmas only. Preserve their transitive edges and report what was hidden.

For Lean, upstream exit 0 covers a closed proof with at most `propext`, `Classical.choice` and `Quot.sound`.
Exit 1 reports an audit finding. Exit 2 means the run or inputs are invalid; 130 and 143 indicate interruption.
Check the report before claiming that a proof was extracted.

## Hand off

For TLA+, use operator-facing state and transition names. Capture phases and conditions with a view when supported, disclose hidden steps and exploration bounds, and include any rule's numbered shortest counterexample from the checker.
Show the chart and regeneration command, and match reported bugs against the actual code rather than treating the model as product evidence.

For Lean, show the plain-English lemma graph first and offer the proof tree as a drill-down.
Name any unproven paths, custom axioms or unchecked native computation, the audit verdict, hidden supporting lemmas and the exact regeneration command.
If the extractor was unavailable, report the specific evidence missing rather than inventing a graph.
