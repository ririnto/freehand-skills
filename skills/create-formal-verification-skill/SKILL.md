---
name: create-formal-verification-skill
description: Generate and prove a project-local verification skill tied to actual code.
disable-model-invocation: true
---

# Create a formal verification skill

A test checks the cases that someone thought to write. Formal verification checks every case in a stated scope: every order of steps in a model, every input up to a bound, or every input. This skill finds the part of the repo where that matters most, verifies one property of it, and leaves a project-local skill that lets the next agent check a change against that property. Write that skill for an agent who reads it cold, mid-change, and has never seen your work. The user must be able to trust the result and act on it without learning the verification language.

## Choose the target from the code

Answer from the codebase, and ask the user only what you cannot observe. If the user named an area or a bug, start there.

A good target is a promise the code makes, where a break harms users and tests rarely reach the case that breaks it. Choose the strongest such target in the repo, not the one that is easiest to verify.

## Let the question choose the tool

For a TLA+ transition graph or a Lean proof graph, read [statechart](../statechart/SKILL.md) before interpreting or drawing it.

Pick the tool that answers the question at the lowest cost: a model checker, a proof assistant, an SMT-backed verifier, or another tool. Whether events can happen in a bad order usually suits a model checker over a small model of the design, and TLA+ is the default for that in any language. Whether the code itself behaves for every input, as with memory safety, overflow, or a data-structure invariant, usually suits a verifier that runs on the code. If no verifier runs on this language, say so, and test the real code with generated inputs, not a hand model of the function. A property that must hold at every size, where a bound is not enough, can need a proof. Prefer a tool that the repo's developers can install and run, and tell the user why you chose it.

## What makes it good

- **True to the code.** Every part of the model or proof points to code that a reviewer can open. What the verification treats as one indivisible step is one indivisible step in the code. Names come from this repo.
- **Able to fail.** A check that you have never seen fail proves nothing. Show each property failing on a broken variant of the code it guards, such as a removed check or a reordered step.
- **Findings stay findings.** When the current code breaks the property, report it with the counterexample in the code's terms. Do not weaken the property or the model until it passes, and do not change product code unless the user asks.
- **Honest about scope.** Say what is verified, under which bounds and assumptions, and what is left out. A pass covers the model or the bound, not the whole system.
- **Readable without the tool.** State the property and the harm in one plain sentence each. Tell a counterexample as a short sequence of steps in the code's words.
- **Cheap to rerun.** One command, a reproducible tool version, and a run short enough that the next agent will use it on every relevant change.
- **Kept in step with the code.** Record which files and functions each check covers, and the commit at which you last confirmed that the verification describes them. When the covered code changes after that commit, the next agent can see that the verification needs another look.

## Generate the verify skill

Write a project-local skill with frontmatter that names the area and says when to use it. Without frontmatter, the skill never registers. From the skill alone, the next agent must be able to tell whether a change touches the verified code, run the check, tell a real bug from a modeling error, and update the verification when a change is intended. Put the coverage record and the sync commit in the skill, and tell the next agent to move the sync commit forward only after it confirms that the verification describes the code at the new commit. Use this repo's real commands, paths, and nouns, and leave no placeholders.

Write `.agents/skills/formal-verification/SKILL.md` in the target project unless an equivalent local entry already exists.
This distributed creator keeps its own name, `create-formal-verification-skill`.
Do not install a second copy of this creator there. For additional properties extend the existing local entry and its relative references.
Give the generated skill a short name, a trigger naming the covered subsystem and explicit invocation policy. Link it from the project's change procedures.

## Use the bundled example as a starting point

Resolve this `SKILL.md` to its canonical path before following the [gate example](../formal-verification/references/gate/README.md) link.
When FreeHand opens the installed symlink, use the file in the bundle checkout as the base for relative links, not the installed path in `~/.freehand/skills`.
The project-local `formal-verification` directory is intentionally not installed there.
From the bundle checkout run `pnpm --dir skills/formal-verification check` to check the example only.
These files illustrate a publication protocol, not evidence about the target project. Copy only the necessary scripts, configuration and assets, never dependencies, caches or the creator instructions.
Use the project's package manager. Resolve catalog references against its workspace or use the pinned source versions when standalone. Include Node 24 and the selected verification CLI in the setup.

- Keep each proof and its Lake manifest in `assets/<area>/`. Run `lean-verify --project` with the absolute project path. Check that the returned project is the intended one, not an environment override.
- For protocols put the module and configuration in `references/<area>/`. Use `tlaplus check` with an explicit config. Preserve failure status and the original trace. Do not render a stale graph on failure.
- Place adapters in `scripts/<area>/` and share rendering code. The example decoder expects three single-field states and word labels. Replace those assumptions with the target schema and test unknown records.
- Bundle the actual target commands and artifact locations so reruns need no other installed skill.
- In each coverage README pair the promise and harm with code locations, atomic steps, bounds, assumptions, excluded behavior, tested revision, reproduction and negative control.

## Prove it before you hand off

Follow the generated skill once, as the next agent would, on a scratch change that breaks the property in the real code. It must catch the break. Then drop the scratch change and confirm that the check is back where it started: passing, or failing only on the findings you will report. A verify skill that was never run is a draft. If the skill misses the break or a step does not run, fix the skill or the verification, not the scratch change.

## Hand off

Tell the user what you verified, which tool you used and why, the bounds, what the check found in plain words, how to run it, and what it does not cover. Suggest a second target only if you found a close one. Point the user at [maintenance](../maintain-formal-verification-skill/SKILL.md) for bringing the verification back in line after changes that did not recheck it.
