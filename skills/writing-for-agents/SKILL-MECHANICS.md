# FreeHand skill mechanics

A command lives at `skills/<name>/SKILL.md`. Use a short lowercase name matching its folder, starting with a letter or digit and containing only letters, digits, hyphens and underscores. Limit it to 40 characters.
Start with frontmatter containing `name` and a concrete `description`. FreeHand reads a small key-value subset, not arbitrary YAML.

In this collection only `poteto-mode` is advertised in the model context. Set `disable-model-invocation: true` on each other command.
This keeps it in the person's slash menu. It does not restrict reading a file. Link supporting instructions from the decision that needs them, relative to the referring document.
Keep examples and non-command playbooks below a skill. Do not register a separate command for every sample or model.

Verify discovery in a clean home, confirm that `/name example` points at the installed file and preserves the argument, and compare the session context with the command menu.
Check for user command collisions and project overrides. Verify ordinary tasks do not require loading the entire library.
