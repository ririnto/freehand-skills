# Implement a feature

Trace the user action through the affected subsystem. Identify the data shape, state owner, callers and acceptance examples. For a new boundary read [architect](../../architect/SKILL.md).

## Plan ownership before editing

- Which contracts or fixtures must stabilize before independent work can start?
- Which consumers can change without writing to the same resource?
- Can a shared output be split rather than protected by serialization?
- What is the smallest slice that proves the whole path, including the failure case?

Keep a coupled change with one owner. Use [swarm](../../swarm/SKILL.md) only for genuinely independent units. Compare uncertain alternatives with [arena](../../arena/SKILL.md).
Build the first observable slice. Verify it through the actual UI, CLI or public API. Extend it one behavior at a time. For a shared primitive, replay each consuming path.
Review the integrated change against the original acceptance examples and report what remains unverified.
