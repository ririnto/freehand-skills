### Worktree and simulator cleanup

1. Snapshot and audit. Record `df -h /`, then run `scripts/worktree-audit.sh [-b <pr-base-ref>] [repo-path]` from the skill directory with an explicit repository path (principle-build-the-lever). Without `-b` it checks `MERGED` against `origin/HEAD`, so pass `-b origin/<branch>` when PRs target another branch. It reads paths from `git worktree list`, classifies each by size, age, merge state, uncommitted work and PR state, then suggests a bucket. It cannot establish session ownership.
2. The bucket is advice, not permission. Get the active and retained worktrees from the operator and cross-check every candidate. If usage or ownership is uncertain, hold it.
3. Verify usage before deleting. Check `freehand sessions` only within the authorized directories. Filter `freehand sessions export <id>` for references to each candidate, including sibling experiment and repro trees (principle-guard-the-context-window). A missing reference does not prove a tree is unused.
4. Pause on irreversible loss. Show tracked edits (`wip:N`), untracked files (`scratch:N`) and ignored artifacts before any removal. Hold in-use and unmerged work. Get explicit approval for loss. Only clean, merged, unused worktrees in the authorized set can proceed without another decision.
5. Prune the confirmed set. Recheck the path and state and use `git worktree remove <path>` per confirmed path. Stop on refusal or unexpected residue. Branch refs survive. Confirm with `df -h /` and re-list.
6. Simulators and other reclaimers. On macOS inspect `xcrun simctl runtime list`, XCTestDevices clones, Xcode `DerivedData` and `iOS DeviceSupport`. Check package caches (pnpm, uv, brew, yarn). Clear only explicitly approved targets and never clean FreeHand storage by hand.

This is the one playbook that deletes user state with no code review to catch a slip, so the gates above are the review.

**Reply:** `df -h /` before and after with space reclaimed, the worktrees pruned, and a one-line reason for each held back (in-use by which chat, or uncommitted work).
