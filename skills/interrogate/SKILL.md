---
name: interrogate
description: Try to disprove a design claim without editing the candidate.
disable-model-invocation: true
---

# Challenge a proposed design

Review only. Freeze the proposal, baseline and intended guarantees. State what evidence would make the proposal wrong.
Trace the public contract, data ownership and failure recovery separately. Consider an empty input, repeated request, interruption between effects, stale result and concurrent update where relevant.
For each candidate problem, predict a symptom, build the smallest local example and compare the baseline with the proposal under identical conditions.

A finding needs the triggering input, exact location, expected and observed effects, and a reproducible observation. Try to disprove it first.
Report confirmed findings in severity order. Keep untested assumptions in a separate section. If none survive, state the coverage boundary. Do not change the candidate.
