---
name: tdd
description: Use for test-first implementation and red-green-refactor cycles.
---

# Tdd

Choose one acceptance example and the public interface a real caller uses. State the visible consequence that distinguishes success from failure.
Write one failing test and confirm it fails for that reason, not because setup is broken.
Implement only enough behavior to pass. Run the test, then simplify while green.

Repeat vertically for the next example. Mock only external boundaries that cannot run deterministically.
Check the result rather than private call order. Run neighboring tests after changing a shared abstraction.
