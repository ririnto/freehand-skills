# JavaScript

## Code style

Use `const` for bindings that do not change and `let` only when reassignment is required.
Use braces for control-flow bodies, including multi-statement branches.
Keep JSX expressions small and move non-trivial decisions into named functions or values.
Use semantic elements before adding ARIA roles.

## JavaScript runtime behavior

Minimize `undefined` in new or changed code and prefer `null` when a value is needed.
Do not require bulk conversion of existing `undefined` uses.
Review behavior before changing constructs that depend on `undefined`, including default parameters and optional chaining.
For null cleanup, early-return inversion, and discarded-call replacement, meet functional requirements without preserving existing evaluation order for its own sake.

Remove unnecessary terminal `return undefined` statements when fallthrough preserves the return contract.
Keep required early exits and inferred or declared return types.
Preserve required exits, labels, `finally` behavior, loop effects, and async contracts.

Review single-condition early returns for condition inversion and apply it when functional requirements and readability are satisfied.
Keep guards where inversion would harm either.
Within the requested change, replace `void` used solely to discard a function call with an appropriate form such as `await`.
Preserve required callback return contracts, async signatures, and concurrency.
Propagate rejections to the caller or handle them explicitly without ignoring them, including in background work.
Preserve parallel execution when needed, using an explicit error-handling path such as a non-ignoring `catch`.
Do not use an empty `catch` or catch and ignore errors.

Prefer `await` to promise chaining for sequential work.
Prefer `await` with `try` and `catch` to `Promise.catch` when that structure preserves the required error boundary.

Use iterative traversal or an explicit work list when input depth can exceed the stack.

## Declaration documentation

Use [Development's shared comment guidance](../SKILL.md#documentation-and-comments) to decide whether a declaration needs prose.
Preserve type information carried by JSDoc, including information consumed by TypeScript checkJs.
Follow documented project API and tooling requirements for JSDoc, including required tags and formatting.
Describe constraints and behavior that public API callers need to know.
Remove empty JSDoc blocks and tags added solely to satisfy a lint requirement.
