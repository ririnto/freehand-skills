---
name: wizard
description: Turn a repeated manual procedure into a resumable guided setup.
disable-model-invocation: true
---

# Wizard

Execute automatable parts directly. Use a wizard only where the operator must choose, authenticate or interact with an external UI. Identify the platform, prerequisites and the state that proves each step is already done.
Show one action and its expected result at a time. Detect completion with a read-only check before advancing. Let the operator cancel without losing progress. Never log private input or store credentials in the script.
Test a clean start, an interrupted step, a second run and a missing prerequisite. Document the launch command, side effects and recovery path. Keep one-off guidance as prose when a script would cost more than it saves.
