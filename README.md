# FreeHand skills

Use [poteto-mode](skills/poteto-mode/SKILL.md) for an end-to-end task or choose a command from the [task and principle index](skills/poteto-mode/index.md).
The installer exposes each distributed command to the person. FreeHand advertises `poteto-mode` and skills whose upstream metadata permits automatic invocation.

## Install

Use macOS or Linux, Node.js 24 and pnpm 12.30.1. The checkout pins Node 24.24.0 and TypeScript 7.1.2.

```sh
git clone https://github.com/ririnto/freehand-skills.git
cd freehand-skills
pnpm install --frozen-lockfile
./install.sh
cd ..
freehand skills
```

Keep the clone in place.
The installer creates and enters `$FREEHAND_HOME/skills` or `~/.freehand/skills`, then links each distributed skill with `ln -snf "$src" .` using its absolute path.
It replaces same-name symbolic links and refuses to overwrite ordinary files or directories before changing any link.
For a trusted project only, run `./install.sh /path/to/project/.agents/skills` instead. Do not commit those machine-specific links.
The checkout itself uses `.agents/skills` as a relative link to `skills/`.
Only the creator ships here.
Its output, `formal-verification`, belongs in the target repository.

Update with `git pull --ff-only`, repeat the frozen install and rerun the installer. It removes retired links for `formal-verification`, `main-agent-contract` and `subagent-context` only if they point to this clone.
To uninstall, remove only the links to this clone. Never remove a project's own verification skill.

## Choose a workflow

```text
/poteto-mode Fix a regression in retry handling and verify the CLI.
/diagnosing-bugs Isolate the intermittent failure without editing the code.
/code-review Compare this change with main and the approved spec.
/create-formal-verification-skill Check whether a retry can publish twice.
/maintain-formal-verification-skill Recheck the model after the queue refactor.
```

A slash command tells FreeHand to read the named file first and passes through the remaining request.
`disable-model-invocation: true` keeps those descriptions out of automatic context, not out of `freehand skills` or the slash menu.
This is not a file access restriction. The router reads only relevant links relative to its installed location. The user need not request every supporting reference.
Project skills can shadow user skills. User commands and reserved commands can take precedence over a skill.

## Verification

[The creator](skills/create-formal-verification-skill/SKILL.md) guides the agent to build a project-local check from the target's actual contracts.
The [bundled gate](skills/create-formal-verification-skill/references/gate/README.md) is a worked example, not a proof of the user's application.
TLC checks transitions, Mermaid validates syntax, Pele renders SVG and Lean checks a separate theorem.
The example is not registered as a skill.
Lean needs `sandbox-exec` on macOS or Bubblewrap on Linux. Allow first-run runtime downloads and unset `LEAN_PLUGIN_PROJECT` when verifying the example.

```sh
pnpm check
pnpm --dir skills/create-formal-verification-skill generate
```

The first command checks command metadata, local links, Markdown, Ultracite, types, both formal checks and diagram drift.
Run the second only for intentional chart updates. Review the generated files and check again.
To test the real slash menu, installation and context, run `python -m unittest discover -s tests` in a Python environment containing [FreeHand](https://github.com/microsoft/FreeHand).

## Regenerate distributed skills

[The source manifest](skill-sources/manifest.ts) pins a revision and original path for each generated file.
It distinguishes sourced material from the bundled examples and other local support files.
The checked-in patches adapt command routing, host-specific behavior and references to files outside the bundle.
Original descriptions are preserved except for the automatic FreeHand router.
Markdown style exceptions are scoped to specific imported files so upstream templates and formatting do not require prose patches.
The generator reads Git blobs at the pinned revisions, not the current checkout contents.
It applies all patches in a temporary directory before writing anything to this repository.

Place local clones below one directory as `cursor/plugins`, `mattpocock/skills`, `ririnto/workgraph` and `ririnto/clear-writing`.
The clones must contain the [pinned revisions](skill-sources/manifest.ts).
This command does not fetch or run any upstream code.

```sh
node sync-skills.ts --check /absolute/path/to/upstream-clones
node sync-skills.ts /absolute/path/to/upstream-clones
```

Use the first command to detect drift without writing files.
When porting an upstream change, update the pin and the affected patches, regenerate, then review the generated diff and run `pnpm check`.

## Sources and adaptations

- [pstack](https://github.com/cursor/plugins/tree/main/pstack): decision principles, playbooks, review, verification and measurement. Three long principle names are shortened to fit FreeHand's 40-character limit.
- [Workgraph](https://github.com/ririnto/workgraph): work ownership, language references, delivery and memory boundaries.
- [Matt Pocock's skills](https://github.com/mattpocock/skills): planning, domain modeling, test design, debugging, review and teaching.
- [Clear Writing](https://github.com/ririnto/clear-writing): reader-focused writing and formatting examples.

Overlapping workflows share a single command. Host-specific setup, external bots, experimental publishing pipelines and unrelated course tooling are not bundled. See `licenses/` for notices.
