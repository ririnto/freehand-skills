---
name: show-me-your-work
description: "Keep a reviewable decision trail for long-running or unattended work: a TSV log with one row per decision (what, why, evidence, result). Local by default; commit it when a reviewer needs the trail to trust the result. Use for /show-me-your-work, autonomous or multi-phase runs, or work a human reviews after stepping away."
disable-model-invocation: true
---

# Decision evidence

Use one private, task-scoped log for long runs. Reuse the project record if one exists. Do not publish logs without permission.
Capture decisions and observations, not private deliberation, transcript dumps or credentials. Use a stable ID per experiment.

```text
id | revision | claim | command or artifact | observation | verdict | next check
```

Write a row when an observation changes the plan, rejects an alternative, invalidates a previous pass or establishes completion.
For a measurement, include units, sample count and workload. For a failure, retain the smallest sanitized reproduction and mark superseded evidence explicitly.
At handoff, audit each success claim against a readable artifact and current revision. Summarize verified outcomes, open gaps and where to resume.
