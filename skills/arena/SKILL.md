---
name: arena
description: "Produce N distinct candidates for the same task, pick a base, graft the strongest parts of the losers into it. Use for /arena, 'arena this', 'throw it in the arena', or when one attempt at a non-trivial artifact would lock in the wrong shape."
disable-model-invocation: true
---

# Arena

Start a checklist with one entry per phase (Frame, Fan out, Cross-judge, Pick, Graft, Verify) before starting.

## Phase A: Frame

Every candidate gets the same prompt, so the prompt is the contract.

1. State the artifact each candidate is producing.
2. Derive the rubric, 3-6 concrete gradeable criteria for what success looks like on *this* task. It is the picker's tool in Phase D. Keep the rubric out of the generation brief.
3. Plan three different approaches to the same brief (at least two). Vary the organizing assumption or constraint rather than polishing one solution. These are single-agent alternatives, not independent models.
4. Give each candidate its own output location (a git worktree where possible, otherwise separate subdirectories of a fresh temporary directory), per the **principle-isolate-shared-state** principle skill.

## Phase B: Fan out

Work through the candidates separately from the same starting state. Use only the task, shared grounding and assigned output path for each attempt. Save the artifact and a short rationale naming the alternatives considered and rejected. Finish all attempts before comparing them.

If a candidate produces no output, proceed with N-1 and note the dropout. Replace missing attempts if fewer than two remain, or report the comparison blocked.

## Phase C: Cross-judge

After Phase B, freeze the artifacts. In a read-only pass, test each candidate against the rubric and record scores by path label with evidence and a recommended base. If an authorized independent verdict is available, compare it in Phase D. Otherwise report the cross-vendor judge as skipped. A second pass is not a second reviewer.

## Phase D: Pick a base

Read every candidate end to end before picking. Score each afresh against the rubric criterion by criterion in reverse order, not on holistic feel. Compare with Phase C and any independent verdict. Agreement on the base confirms the pick. Disagreement means the scoring was biased or the rubric was ambiguous. Read both rationales before deciding.

Pick the base a future maintainer can extend most easily without breaking invariants. When two feel tied, prefer the cleaner boundary or smaller API, per the Laziness Protocol.

## Phase E: Graft

Walk each losing candidate once more for what is worth porting into the base, usually one or two things per candidate, not most of it. Fold each graft in by hand, per the **redesign-from-first-principles** principle skill, so the result stays coherent under one mental model. Don't paste mechanically.

If the candidates converge on one shape, that is strong agreement. Note it and ship the consensus shape. No graft is needed. If they wildly diverge, Phase A was under-specified. Reframe and re-run rather than averaging the divergence.

## Phase F: Verify

Verify the synthesized artifact like any other output, per the **prove-it-works** principle skill. If verification finds a problem the arena missed, either Phase A was wrong (re-frame and re-run) or a candidate caught it and you missed the graft (go back to Phase E). Don't paper over it.

## Outputs

One synthesized artifact, with a short synthesis note alongside naming the base and why, the cross-judge's verdict or that Phase C skipped the judge, each graft with its source candidate, what was rejected and why, any convergence or dropouts, and the verification result.
