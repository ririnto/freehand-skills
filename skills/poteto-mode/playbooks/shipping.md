# Review, monitor and ship

Start with [delivery authority](../../delivery/SKILL.md). Identify base, head and dependencies. For a stack record the parent revision of each change and integrate in dependency order only when authorized.
Draft the request with a problem statement, before and after evidence, behavioral change, remaining checks, rollback boundary and cleanup plan.

Watch the current head with the forge's completion command. Distinguish failed checks from queued or unavailable ones. Read failing job output before retrying.
For review feedback, reproduce the issue on the current revision. Record fixed, disproved or deferred with evidence. Do not edit solely to appease a bot.
After a new push, re-evaluate approvals, checks and dependencies. A previous green head is not evidence about its replacement.
Verify the actual destination and merged result before retiring a branch. Preserve dependent branches, unique local changes and resources of uncertain ownership.
