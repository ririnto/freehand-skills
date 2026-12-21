---
name: swarm
description: "Fan out N parallel workers, drain them, and return one report. Use for /swarm, 'swarm this', or parallel coverage, races, gauntlets, and exploration."
disable-model-invocation: true
---

# Partition independent work

Define the result, current revision and merge rule before starting. Choose by dependency shape:

- For a survey, partition by subsystem. Require each report to state the files inspected, positive evidence, negative coverage and gaps.
- For a migration, freeze shared contracts and fixtures first. Divide by disjoint consumers. Keep the final removal and integration check with one owner.
- For competing solutions use [arena](../arena/SKILL.md), not competing writes to a common checkout.

Give each worker the exact revision, allowed paths, acceptance checks and stop conditions. Require the changed artifacts, verification results and unresolved gaps in return. Otherwise run the independent checks directly and keep separate notes.
Isolate outputs, ports, caches and temporary workspaces. If those cannot be isolated, sequence just the conflicting operations.
Aggregate by evidence location, merge duplicate findings, and reproduce disagreements at the same revision. Compare coverage against the original partition, including missing returns.
Recheck the combined behavior after shared state changes. Report gaps rather than treating absent reports as clean.
