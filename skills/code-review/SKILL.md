---
name: code-review
description: Use to review a change for concrete behavioral regressions and missing coverage.
---

# Code Review

Resolve the comparison base and read the complete change. Follow changed contracts to callers outside the diff.
Exercise an existing client, a failing input and a retry where applicable. Check whether tests would detect the old failure.

Report each reproducible finding in severity order with file, location, triggering condition, impact and a minimal correction.
Separate unverified concerns from findings. If none are found, state which paths remain untested. Do not edit during a review-only request.
