---
name: delivery
description: Use before handing off, committing or publishing a completed change.
---

# Delivery

Compare the final diff with the requested outcome and the initial working tree. Exclude unrelated edits and inspect generated files for private data.
Run the narrow reproduction, then repository checks, then exercise the shipped entry point in a clean location.
Record the exact failed or skipped checks and their effect on confidence.

Publish only within granted authority. Confirm repository ownership, destination and branch protections first.
Verify the remote revision after pushing. Report what changed, how to use it and any remaining blocker.
