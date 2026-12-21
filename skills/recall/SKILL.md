---
name: recall
description: Reconstruct recent work from permitted chats, live state, and the shared record before starting or resuming work.
disable-model-invocation: true
---

# Recall

Rebuild the working context and return a short brief of where things stand and what to do next.

1. Classify the request. This is cross-thread context recovery, not replaying one named session, encoding a habit, or writing a progress report. If the user supplied a complete capsule, use it instead of mining chats.
2. Lock the scope before looking. Name the topic, workspace (the active one by default), and window (the last seven days by default when asked for recent work). Do not silently narrow “all” to a recent sample. Never read other projects' transcripts unless asked.
3. Search authorized FreeHand history if available. Order candidates by actual activity time, not ID. Search the topic first, then read only matching regions. Skip the active session and obvious worker, test, or evaluation noise. For a large set use independent workers if available. Ask each for a session ID and the goal, decisions, unresolved issues, corrections, and artifacts. Keep raw transcripts out of the brief. If a claim depends on exactly what happened, inspect the relevant original event and result rather than trusting its summary.
4. For a named feature, file, system, area, or bug, also check the shared record even if the user says “my work”: source control, PRs and issues, relevant chat and docs, and error tracking the user has made accessible. Look for current state, failed or reverted fixes, and continuing reports. Run both searches in parallel when available. Say which relevant sources were checked and empty or unavailable. Skip the shared sweep only for pure activity recall with no named target.
5. Check surfaced revisions, branches, PRs, and tickets against current state where permitted. Distinguish intent, attempts, and effects confirmed by actual artifacts. Reconcile conflicts using current artifacts and the latest explicit direction. If asked only to recall, do not resume the work.

## Output contract

- **Capsule.** At most five bullets on the goal and current state.
- **Threads.** One line per thread tagged `[merged #N]`, `[open PR #N]`, `[in flight <branch>]`, `[verified, uncommitted]`, `[reverted #N]`, or `[planned, not started]`.
- **Problems.** At most five recurring symptoms or failed fixes.
- **Next move.** The single most useful concrete action.

Cite chats by session ID and shared findings by PR, ticket, permalink, or error-tracker issue. Keep adjacent work out unless it blocks the named topic. Apply [unslop](../unslop/SKILL.md) and remove private context before sharing.
