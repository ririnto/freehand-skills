---
name: improve-codebase-architecture
description: Identify shallow modules and propose deepening candidates before refactoring.
disable-model-invocation: true
---

# Improve Codebase Architecture

Read [codebase design](../codebase-design/SKILL.md) and the domain glossary. Trace a representative change from caller to effect. Identify facts a caller must learn from several modules, tests that need internal wiring and boundaries crossed together on routine changes.

For each candidate name the pain, current call path, dependency category, proposed public seam and behavior that could be tested there. Show the smallest before and after call. Check if removing a wrapper does more than adding an interface.
Rank by repeated cost, migration scope and reversibility. Keep one recommendation with a concrete counterargument. Do not implement a proposal in a review-only task. Use [alternative interfaces](../codebase-design/DESIGN-IT-TWICE.md) when the choice remains open.
