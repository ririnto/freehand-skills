---
name: implement-spec
description: "Implement the result of /to-spec and /to-tickets in code."
disable-model-invocation: true
---

You have been provided a spec. This spec should have tickets associated with it, describing how to implement the spec.

The issue tracker should have been provided to you. If not, tell the user to run `/setup-matt-pocock-skills`.

The goal is the entire spec implemented on a single **integration branch**, with every ticket resolved the way the issue tracker closes work.

The tickets are not a list of steps. They are a **task graph** with blocking relationships between them. This means there is always a **frontier** of tickets which are ready to be grabbed.

## Steps

1. Read the spec and tickets to understand the task graph.

2. (optional) Conduct any exploration required by the tickets - relevant codebase files or external documentation.

3. Create the integration branch. If the issue tracker closes work through PRs, or the user asks for one, open a draft PR after the first merge in step 5 (a branch with no commits ahead of main can't open one), marked as closing the spec and tickets.

4. Work on each ticket in its own worktree on its own branch:
   - confirm the worktree is based on the integration branch before starting, and reset onto it if not;
   - call the Skill tool with `tdd` to build the ticket;
   - merge the integration branch tip into the ticket branch before reporting done

5. Once a ticket is complete, merge its work to the integration branch.

6. If this changes the **frontier** of available tickets, work on the newly available tickets.

7. Once all tickets are complete, call the Skill tool with `code-review` on the integration branch. Fix all issues raised by the code review.

8. If a draft PR exists, rewrite its body (keeping the closing references), comment the code review's reports on it and mark it ready for review. Otherwise, resolve each ticket the way the issue tracker closes work, and report the integration branch.

9. Clean up all ticket worktrees.
