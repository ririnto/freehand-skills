# FreeHand skills

Nine skills for [FreeHand](https://github.com/microsoft/FreeHand). Start with `poteto-mode` for end-to-end work or invoke a focused skill directly.

## Install

Use macOS or Linux, Node.js 24.24 and pnpm 12.30.1. Lean verification requires `sandbox-exec` on macOS or Bubblewrap on Linux.
Allow network access on the first run for the CLI runtimes. Unset `LEAN_PLUGIN_PROJECT` so verification targets the supplied example.

```sh
git clone https://github.com/ririnto/freehand-skills.git
cd freehand-skills
pnpm install --frozen-lockfile
./install.sh
cd ..
freehand skills
```

Keep the clone in place. The installer links each skill into `~/.freehand/skills` and refuses conflicting names.
FreeHand ignores project skills in untrusted folders. For project-only discovery, pass the project's `.agents/skills` directory instead. Do not commit those machine-specific links.
Remove the installed symlinks to uninstall. Update with `git pull --ff-only`, repeat dependency installation and rerun the installer.
The checkout itself exposes `skills/` through a relative `.agents/skills` link.

## Workflows and sources

- [pstack](https://github.com/cursor/plugins/tree/main/pstack): `poteto-mode` routes directly to sibling skills without a host plugin.
- [Workgraph](https://github.com/ririnto/workgraph): `development` and `delivery` cover dependencies and evidence.
- [Matt Pocock's skills](https://github.com/mattpocock/skills): `to-spec`, `diagnosing-bugs`, `tdd` and `code-review` focus on observable behavior.
- [Clear Writing](https://github.com/ririnto/clear-writing): `clear-writing` includes its writing references.
- [Formal verification](skills/formal-verification/SKILL.md): TLC explores the gate, Mermaid validates syntax, Pele renders SVG and Lean checks a separate theorem.

These are selected workflows, not full plugin mirrors. See `licenses/` for upstream notices.

## Verify

Run `pnpm check` for Markdown rules, Ultracite, TypeScript, TLC, chart drift and Lean.
Run `pnpm --dir skills/formal-verification generate` to refresh the checked diagrams after changing the model.
