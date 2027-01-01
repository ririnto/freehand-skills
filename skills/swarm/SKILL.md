---
name: swarm
description: "Run N scoped checks, collect their evidence, and return one report. Use for /swarm, 'swarm this', or parallel coverage, races, gauntlets, and exploration."
disable-model-invocation: true
---

# Swarm

## Start

Start a checklist with one entry per phase before launching anything.

1. Frame
2. Fan out
3. Aggregate
4. Report

## Phase A: Frame

1. State the done predicate and the artifact or report the swarm must return.
2. Choose the shape. Partition into slices, race N attempts on identical briefs, or mix both. For a race or mixed shape, declare `first pass`, `rank all`, or `best-of` before starting.
3. Name each arm and method up front. Work through the briefs separately. Run independent commands concurrently only when isolation and the measurement method permit it. Sequential runs cannot establish a timing race, and repeating one model cannot establish a model comparison. Report missing arms as gaps.
4. Give each pass its own writable output when it writes. When passes verify or measure commits, each brief names the exact SHAs. A measurement brief also names the method (sample count, what one sample is, order). The pass records both in its result.

## Phase B: Fan out

Start each pass at its specified revision in a separate worktree or scratch directory. Verify the starting revision and isolate mutable state.

Every brief stands alone. Include the goal, scope, exact slice or race arm, how to verify, and what to report. Reports use `PASS`, `ISSUES`, or `BLOCKED` with evidence. A pass that can prove a defect reports `ISSUES` and lists every issue it can prove, not only the first.

If a pass drops out, proceed with N-1 and note it.

## Phase C: Aggregate

Read the terminal results. Drop a result that does not record the SHAs and method its brief names, and repeat that pass once from the original brief. After a second miss, record a gap. A gap does not count as a pass. For coverage, every required slice needs a result. For a race, apply the selection rule declared up front. Use first pass, rank all, or best-of. Do not paste raw pass dumps.

## Phase D: Report

Return one consolidated in-chat report with a result table, issue one-liners, gaps or dropouts, and the race rule when used.
