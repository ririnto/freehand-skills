# FreeHand skills

Browse the [skill index](SKILLS.md) for the available FreeHand slash commands.

## Install

Use macOS or Linux with the Node.js and pnpm versions in [package.json](package.json).

1. Clone the repository and install its dependencies.

   ```sh
   git clone https://github.com/ririnto/freehand-skills.git
   cd freehand-skills
   pnpm install --frozen-lockfile
   ```

2. Choose the installation scope.

   | Scope | Command | Destination |
   | --- | --- | --- |
   | Current user | `./install.sh` | `$FREEHAND_HOME/skills` or `~/.freehand/skills` |
   | Trusted project | `./install.sh /path/to/project/.agents/skills` | The directory you supply |

3. Run `freehand skills` outside this checkout to check the installation.

> [!IMPORTANT]
>
> Keep the clone in place because the installer creates absolute symbolic links.
> Do not commit those links to another repository.

The installer replaces same-name links but stops before changing any links if a regular file or directory is in the way.
Only the default installation removes dangling links in the destination.
This checkout uses a relative `.agents/skills` link to `skills/`.

### Update or uninstall

To update the installation:

1. Run `git pull --ff-only` in this checkout.
2. Run `pnpm install --frozen-lockfile`.
3. Rerun the installer with the same destination.

To uninstall, remove only the links to this clone.
Keep the project's own `formal-verification` skill in either case.

## Choose a workflow

| Command | Example request |
| --- | --- |
| `/poteto-mode` | Fix a regression in retry handling and verify the CLI. |
| `/diagnosing-bugs` | Isolate the intermittent failure without editing the code. |
| `/code-review` | Compare this change with main and the approved spec. |
| `/create-formal-verification-skill` | Check whether a retry can publish twice. |
| `/maintain-formal-verification-skill` | Recheck the model after the queue refactor. |

`disable-model-invocation: true` keeps a description out of automatic context without hiding the slash command.
This includes `/poteto-mode`.
Project skills can shadow user skills, and user commands or reserved commands can take precedence over a skill.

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

Keep the original instructions and supporting files together unless FreeHand needs an adaptation.

| Situation | Distribution choice |
| --- | --- |
| A step delegates work | Remove the delegation and keep the work itself. |
| `no-comments` needs Comment Sicko | Include the [original instructions](skills/no-comments/references/comment-sicko.md) as a reference. |
| A principle name exceeds FreeHand's 40-character limit | Shorten the command name. |
| Two sources supply `tdd` | Use Matt Pocock's version. |
| Two sources supply `teach` | Use pstack's version. |

The following are not bundled:

- Multi-agent skills
  - `arena`
  - `interrogate`
  - `swarm`
- Host-specific setup and external bots
- Standalone toolchains such as the statechart renderer

See [the root license file](LICENSE) for the distribution notices.

## Verify changes

| Command | What it checks |
| --- | --- |
| `pnpm check` | Run all `check:*` tasks below. |
| `pnpm check:test` | Skill metadata, links, source sync and installer preflight |
| `pnpm check:docs` | Markdown formatting outside the upstream skill trees |
| `pnpm check:discovery` | Install the bundled skills and discover them with the FreeHand CLI in a temporary home |
| `pnpm check:lint` | Source formatting and lint rules |
| `pnpm check:typecheck` | TypeScript types |
| `pnpm check:formal` | Publication gate example |
| `node sync-skills.ts --check "$root"` | File contents and executable bits against the four fetched default branches |
| `python -m unittest discover -s tests` | Installation, slash commands and context in a Python environment containing [FreeHand](https://github.com/microsoft/FreeHand) |
| `pnpm --dir examples/publication-gate generate` | Regenerate the chart only when you intentionally change the model. |

Install [uv](https://docs.astral.sh/uv/getting-started/installation/) to run the discovery check.
It runs the pinned FreeHand CLI with Python 3.12 and may download both on its first run.

The [installer test](tests/installer.test.ts) runs `install.sh` with two skills and an explicit destination.
It tries all 25 pairs of missing entries, links to existing directories, dangling links, regular files and empty directories.
[TLC](tests/installer/Installer.tla) checks that every pair was observed.
A file or directory must block installation and leave both entries unchanged.
Otherwise both links must point to the corresponding skills.
This covers the observed exit codes and final entries for that bound.
It excludes concurrent edits, default-destination cleanup and other filesystem failures.

The [publication gate](examples/publication-gate/references/gate/README.md) demonstrates a verification workflow outside the installed skills.
It does not prove properties of the target application.
Lean requires `sandbox-exec` on macOS or Bubblewrap on Linux.
Allow first-run runtime downloads and unset `LEAN_PLUGIN_PROJECT` for this check.
