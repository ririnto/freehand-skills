import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const [root] = process.argv.slice(2);
if (root === undefined) {
  throw new Error(
    "Usage: node sync-formal-verification-skill.ts <pstack-root>"
  );
}

const file = "skills/create-formal-verification-skill/SKILL.md";
const source = readFileSync(path.join(root, file), "utf-8");
const replacements = [
  [
    "In Claude Code, read [the Claude Code adapter](../../docs/harness/claude-code.md) once per session before you follow this skill. It maps the Cursor names in pstack skills to Claude Code.\n\n",
    ""
  ],
  [
    "the pstack [`/statechart`](../statechart/SKILL.md)",
    "FreeHand's [`/statechart`](../statechart/SKILL.md)"
  ],
  [
    "Point the user at `/maintain-formal-verification-skill`",
    "Point the user at [`/maintain-formal-verification-skill`](../maintain-formal-verification-skill/SKILL.md)"
  ],
  [
    "## Prove it before you hand off",
    `Write the generated skill as \`.agents/skills/formal-verification/SKILL.md\` in the target project.
Extend an existing equivalent skill rather than creating a second one.
Do not copy this creator into the target project.

For Lean and TLA+, pin the CLI as a development dependency in the target project's verification setup.
Use its workspace catalog when present.

- Lean: install \`@lean-plugin/cli\` and run \`lean-verify --project "$PWD/path/to/lake-project"\` from the target repository.
  Use the intended absolute Lake root and inspect the reported project and status.
  An unavailable macOS or Linux sandbox is not a passing proof.
- TLA+: install \`@tlaplus-plugin/cli\` and run \`tlaplus check path/to/Model.tla --config path/to/Model.cfg\`.
  Preserve TLC's exit status and original counterexample.
  Do not render a previous passing graph after a failure.

The [bundled gate](references/gate/README.md) illustrates both tools.
Resolve this \`SKILL.md\` symlink to its canonical file in the bundle checkout before reading the example.
The example is not evidence about the target.

## Prove it before you hand off`
  ]
] as const;

let output = source;
for (const [before, after] of replacements) {
  if (output.split(before).length !== 2) {
    throw new Error(`Expected one upstream anchor: ${before.trim()}`);
  }
  output = output.replace(before, () => after);
}
writeFileSync(new URL(file, import.meta.url), output);
