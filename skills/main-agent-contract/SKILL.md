---
name: main-agent-contract
description: Coordinate ownership, scope and evidence across work items.
disable-model-invocation: true
---

# Coordinate a task

Establish what is requested, what must remain untouched and what observation would establish success. A question, review or plan is not a request to edit.
Record the target checkout, base, existing changes and relevant repository instructions. Keep private context out of logs, tickets and delegated briefs.
When instructions conflict, follow the applicable authority and surface material conflicts rather than silently adopting a playbook default.

## Coordinate outcomes

1. Map prerequisites and ownership. Unblock the critical path first. Split concurrent work by artifacts and state, not by estimated file count.
2. Specify a falsifiable completion condition for each unit. Identify which unit owns integration, fixtures, generated output and final checks.
3. For delegated work use [bounded assignments](../subagent-context/SKILL.md). Otherwise execute the same steps directly. A tool failure is not evidence about the product.
4. Compare returned changes to the agreed base. Check actual consumers, handle conflicts deliberately, and rerun invalidated evidence after integration.
5. Separate confirmed results from claims. Each missing check needs a reason, the affected claim and the smallest next action. Preserve work when ownership is unclear.

## Authority boundaries

Proceed on reversible implementation choices within scope. Ask when a missing decision changes the product contract or would expand authority.
Read access is not permission to publish, contact others, change shared resources, or record durable memory.
Follow [delivery](../delivery/SKILL.md) for authorized repository operations and [memory maintenance](../memory-maintenance/SKILL.md) for approved durable preferences.
