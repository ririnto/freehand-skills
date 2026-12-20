---
name: statechart
description: Interpret verified transitions and counterexamples as an accessible state diagram.
disable-model-invocation: true
---

# Statechart

Start from the checked artifact and exact configuration, not a hand-drawn summary. Use the [creator example](../create-formal-verification-skill/references/gate/README.md) as a reference for one schema, never as the target's evidence.

## A successful run

Read the initial condition, named actions, terminal states and fairness assumptions. Request an action-labeled graph from TLC with the same bounds as the check.
Map fingerprints to distinct states before rendering, preserve direction and action labels, and explain any omitted stuttering or projection. Keep a mapping to the full state when abbreviating.
For a large graph, show a focused projection and name the collapsed distinctions. Do not equate the number of labels with the number of reachable states.
Validate Mermaid syntax, render with Pele, then compare the graph to the underlying edges. Confirm the SVG is legible at its intended size. Syntax validity alone is not a semantic check.

## A failure or incomplete run

Preserve the original trace and exit status. Walk from the initial state to the first offending step. For liveness include the cycle and fairness conditions.
Translate each step into an actor, operation and changed value. Replay it against code, separating impossible model moves from actual defects. Do not claim a shortest path without evidence.
Never display an old passing chart as the result of a failed check. For Lean, show assumptions, cases and the conclusion rather than inventing reachable states from a proof.
