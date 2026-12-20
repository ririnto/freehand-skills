---
name: principle-migrate-callers
description: Move all callers and retire the old interface in one change.
disable-model-invocation: true
---

# Migrate Callers Then Delete Legacy APIs

Trace imports, dynamic names, configuration, fixtures and documentation. Move callers and remove the old entry point in the same integrated change.
Search for old identifiers and exercise each public consumer before claiming completion.

- Update tests to assert the new contract, and delete tests that only protect pre-refactor implementation details

**When this applies:**

- No external users depend on backward compatibility
- The project can absorb coordinated breaking changes
- The new API is part of a simplification or refactor initiative
