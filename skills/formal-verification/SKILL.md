---
name: formal-verification
description: Verify the formal-check fixtures and generated diagrams shipped by this checkout.
disable-model-invocation: true
---

# Verify this repository's formal-check fixtures

Read this skill when changing the bundled models, their runners, or the diagram generator.
This is FreeHand Skills' project-local verification entry.
The distributed [creator](../create-formal-verification-skill/SKILL.md) is a separate command that prepares a verification skill for another project.

From the repository root, run:

```sh
pnpm check:formal
```

The [publication gate](../create-formal-verification-skill/references/gate/README.md) names the property, model bounds, proof, and negative control.
TLC checks that the example cannot reach Live without going through Approved.
Lean separately checks the same predecessor property for explicit steps.
The check also verifies that the checked-in Mermaid and SVG are generated from the TLC result.

When the model or proof changes, run the documented negative control in a scratch copy and confirm it fails before rerunning the unchanged check.
When changing the install or command-discovery behavior, run the repository installation tests from a Python environment containing FreeHand.
Those are runtime checks, not consequences of the gate model.
The model says nothing about an external project or whether publication will eventually occur.
