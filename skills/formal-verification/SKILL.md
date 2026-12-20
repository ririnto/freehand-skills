---
name: formal-verification
description: Use for TLA+ protocol checks, Lean proofs or checked Mermaid state diagrams rendered with Pele.
---

# Formal Verification

Start with a precise claim and a counterexample that would refute it. Map each transition to a real operation.
Use TLC for reachable states in a finite model and Lean for a theorem over explicit definitions. Neither alone verifies application code.

## Run the bundled example

Resolve commands from this skill directory. Read [the gate contract](references/gate/README.md) before changing it.
Run `pnpm check` to verify the Lake project, type-check scripts and compare regenerated artifacts byte for byte.
Run `pnpm generate` only after reviewing an intentional model change. Review both artifacts and rerun the checks.

## Add a property

Work in the target repository, not the installed bundle. Copy this package as a starting point without dependencies or caches.
When copying, merge the required catalog entries into the target `pnpm-workspace.yaml` or replace `catalog:` with the source versions.
Keep one skill entry. Add a named directory under each of `assets`, `references` and `scripts`.
Store Lean sources and the Lake manifest in assets. Keep the TLA+ module, configuration, diagrams and assumptions together in references.
Adapt the DOT decoder to the actual state fields and reject unknown records. Register check and generation commands in the package.

Mutate a transition to violate the claim in a disposable copy. Confirm the expected counterexample or proof failure before trusting a green result.
Report the checked bounds, assumptions, reachable state count, theorem and gaps between the model and implementation.
