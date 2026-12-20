---
name: diagnosing-bugs
description: Use to reproduce and isolate regressions or intermittent failures.
---

# Diagnosing Bugs

Capture the exact invocation, versions, initial state, expected result and observation. Reduce to one failing public operation and one passing control.
Trace the first differing boundary rather than the final exception. Rank hypotheses by which observation would distinguish them.
Change one variable per experiment and record what it rules out.

Turn the reproduction into a regression test. Fix the earliest broken contract and replay both cases without temporary instrumentation.
For intermittent failures, report trial counts and conditions rather than claiming certainty from one pass.
