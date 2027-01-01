---
name: formal-verification
description: Check the skill installer's collision preflight, link replacement and removal when install.sh changes.
---

# Check installer preflight

From the repository root, run:

```sh
pnpm check:proofs
pnpm exec node --test tests/installer.test.ts
```

Both commands must exit zero.
The shell replay installs only disposable synthetic skills, never the user's skills.

## Contracts

[InstallerPreflight.lean](assets/installer/InstallerPreflight.lean) models the preflight loop, link operation and uninstall at `4aff134` in [install.sh](../../../install.sh).

- `preflight_iff` accepts exactly managed destination lists without a regular file or directory.
- `collisionPreservesAll` proves rejection preserves every managed slot and its value.
- `acceptsAllSafe` and `targetForEveryAcceptedSlot` prove the accepted result replaces every managed name with its intended link.
- `preservesUnowned`, `removeInstalled` and `removeTwice` check that uninstall preserves other slots, removes installed links and can be repeated.

Lean covers arbitrary finite lists of managed entries.
It assumes no concurrent filesystem changes, successful directory access and a successful link operation.
It does not prove atomicity under operating-system errors or stale-link cleanup during installation.

[Installer.tla](../../../tests/installer/Installer.tla) checks 36 input pairs with six entry kinds through actual shell execution.
Its input coverage assertion rejects missing cases.
It checks observed contents and link targets, not source strings.

## Check a suspected regression

In a disposable copy, allow a regular-file collision, write links before finishing preflight, retain an outdated link, or remove a foreign link.
Make the corresponding changes in the Lean model and confirm the theorem fails.
Confirm the actual installer replay detects each resulting violation.
Restore the source and rerun both commands before integrating.
