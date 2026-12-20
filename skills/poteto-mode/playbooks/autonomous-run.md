# Run within a defined scope

Write the end condition, permitted actions, resource limits and stop conditions. A request to continue does not expand access or grant approval to publish.
Use [the evidence log](../../show-me-your-work/SKILL.md) for nontrivial changes. Work on ready items while a dependency runs.
Use the host wait facility or a bounded event-based command for checks. Do not invent timers or promise future work without an available mechanism.
After a repeated failure, change the experiment rather than rerunning the same input. Stop when the goal is verified, access is missing or the budget is exhausted.
Use [handoff](../../handoff/SKILL.md) for a clean stop or restart.
