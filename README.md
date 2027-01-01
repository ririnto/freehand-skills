# FreeHand skills

Browse the [skill index](SKILLS.md) for slash commands tested with [FreeHand v0.2.2 Preview](https://github.com/microsoft/FreeHand/releases/tag/v0.2.2).

## Install

The link installer supports macOS and Linux.
For native Windows, copy the skill directories from `skills/` into an unused skills directory and verify discovery before relying on them.
Git Bash can copy instead of linking, so the link update and uninstall commands do not apply to copies.

1. Clone the repository.

   ```sh
   git clone https://github.com/ririnto/freehand-skills.git
   cd freehand-skills
   ```

2. Choose the installation scope.

   | Scope | Command | Destination |
   | --- | --- | --- |
   | Current user | `./install.sh` | `$FREEHAND_HOME/skills` or `~/.freehand/skills` |
   | Trusted project | `./install.sh /path/to/project/.agents/skills` | The directory you supply |

3. Run `freehand skills` in the target workspace outside this checkout and confirm the paths point to the intended installation.

> [!IMPORTANT]
>
> Keep the clone in place because the installer creates absolute symbolic links.
> Do not commit those links to another repository.

The installer replaces same-name links but stops before changing any links if a regular file or directory is in the way.
On update, only stale links for matching names from this clone are removed.
This checkout uses a relative `.agents/skills` link to `skills/`.

### Update or uninstall

To update the installation:

1. Run `git pull --ff-only` in this checkout.
2. Rerun the installer with the same destination.

To uninstall, run `./install.sh --uninstall` with the same environment, or `./install.sh --uninstall /path/to/project/.agents/skills` for an explicit destination.
It removes only links matching the absolute targets this clone installs, not other installations or the project’s own verification skills.
Uninstall before moving or deleting the clone.

## Choose a workflow

| Command | Example request |
| --- | --- |
| `/poteto-mode` | Fix a regression in retry handling and verify the CLI. |
| `/diagnosing-bugs` | Isolate the intermittent failure without editing the code. |
| `/code-review` | Compare this change with main and the approved spec. |
| `/create-formal-verification-skill` | Check whether a retry can publish twice. |
| `/maintain-formal-verification-skill` | Recheck the model after the queue refactor. |

FreeHand expands a leading or inline skill command to a request to read its `SKILL.md`.
It skips inline commands inside code spans and fences.
`disable-model-invocation: true` keeps a skill such as `/poteto-mode` out of automatic context without hiding its slash command.
A workflow can still read a referenced file directly.

If a command is missing or loads the wrong file:

1. Check `freehand skills` in the working directory, using the same `FREEHAND_HOME` as the installer.
   A custom home other than `~/.freehand` isolates the profile from `~/.agents/skills`.
2. Check trust in the interactive client before relying on project skills.
   In a trusted project, skills in the current directory override repository-root skills, which override user skills.
   At the same level, `.freehand/skills` takes precedence over `.agents/skills`.
3. Check for a reserved command or a same-name Markdown command in the profile or trusted project.
   These take precedence over skill commands even when the skill appears in `freehand skills`.
4. Start a new session for a fresh automatic catalog after an update.

## Update the distribution

### Sources

Keep the local clones under a common directory such as `$HOME/Projects/github.com`.
The [manifest](skill-sources/manifest.ts) selects the directories below and records exceptions.

| Clone | Source directories | Contents |
| --- | --- | --- |
| [cursor/plugins](https://github.com/cursor/plugins/tree/HEAD/pstack) | `pstack/skills` | Playbooks, principles and verification tools |
| [mattpocock/skills](https://github.com/mattpocock/skills) | `skills/engineering` | Software development |
| | `skills/productivity` | Planning and communication |
| [ririnto/workgraph](https://github.com/ririnto/workgraph) | `skills` | Development and memory maintenance |
| [ririnto/clear-writing](https://github.com/ririnto/clear-writing) | `skills` | Writing guidance and examples |

### Regenerate

1. Refresh each clone's remote default branch without switching its checked-out branch.

   ```sh
   root="$HOME/Projects/github.com"
   for repo in cursor/plugins mattpocock/skills ririnto/workgraph ririnto/clear-writing; do
     git -C "$root/$repo" fetch origin
     git -C "$root/$repo" remote set-head origin --auto
   done
   ```

2. Run `node sync-skills.ts --check "$root"` to compare the distribution with the fetched `origin/HEAD` of each clone.
3. Review any upstream deletions before removing retired files from `skills/`.
4. Run `node sync-skills.ts "$root"` and review the diff, including untracked files.
5. Update [the index](SKILLS.md) for new or retired commands.
6. Rerun `--check` and the checks below.

The generator reads Git objects, not working files or a pinned revision.
It does not fetch or run upstream code.
It stages the selected files and applies patches in a temporary directory before writing the distribution.
Before writing to `skills/`, it checks that each existing parent is a directory and each existing output is a regular file.
It rejects symbolic links in either position.

### Distribution differences

The generator preserves upstream files and executable bits except for the reviewed [Pstack](skill-sources/pstack.patch) and [Matt Pocock](skill-sources/matt.patch) patches.
It rejects changes to the invocation policy.
The [Agent Skills specification](https://agentskills.io/specification) permits longer names than [FreeHand slash commands](https://github.com/microsoft/FreeHand/blob/v0.2.2/src/freehand/usercommands.py).
Three principles therefore have shorter names for the 40-character command limit.
The manifest also disambiguates Pstack’s `/pstack-tdd` from Matt’s `/tdd` and Matt’s `/matt-teach` from Pstack’s `/teach`.

FreeHand reads files through Bash rather than a Skill tool.
The patches point to installed instructions and replace delegated work with separate passes over the same evidence, isolated artifacts and real checks.
A second pass does not count as an independent reviewer or another model.
Where a verdict requires that independence, report the gap rather than granting approval.

- Comment Sicko ships as a scoped reference for `/no-comments` rather than an agent.
- The Cursor worker prompt and model setup, Grok Bot webhook setup, Codex cleanup and `agents/openai.yaml` descriptors require other hosts.
- The standalone [statechart compiler](https://github.com/cursor/plugins/tree/HEAD/pstack/skills/statechart) and [PR watcher](https://github.com/cursor/plugins/tree/HEAD/pstack/skills/poteto-mode/scripts) run from a trusted upstream checkout with their own toolchains, not from the installed links.

See [LICENSE](LICENSE) for component notices.
[Clear Writing](https://github.com/ririnto/clear-writing) does not declare a separate license in its source tree.

## Verify changes

Use the Node.js and pnpm versions in [package.json](package.json) and install [uv](https://docs.astral.sh/uv/getting-started/installation/).
Lean requires `sandbox-exec` on macOS or Bubblewrap on Linux.
Allow first-run runtime downloads and unset `LEAN_PLUGIN_PROJECT`.

```sh
pnpm install --frozen-lockfile
pnpm check
node sync-skills.ts --check "$root"
```

`pnpm check:discovery` runs the Python installation suite with the released CLI in disposable homes.
A loopback provider captures what FreeHand sends for slash commands and resumed sessions without using personal settings or credentials.
It tests routing, not a model’s judgment.

The [installer replay](tests/installer.test.ts) runs `install.sh` and checks observed installation and removal against [TLC invariants](tests/installer/Installer.tla).
The [checkout-only verification skill](.freehand/skills/formal-verification/SKILL.md) describes the coverage, Lean proofs and assumptions.
It is not installed into other projects.

The [publication gate](examples/publication-gate/references/gate/README.md) demonstrates a verification workflow outside the installed skills.
It does not prove properties of the target application.
