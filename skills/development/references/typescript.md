# TypeScript

## Project configuration

Read the active compiler configuration and package scripts. Check declaration files, generated sources and dot directories against the intended compiler boundary.
For an existing project, merge the relevant include patterns and keep its compiler options.

For each source extension already eligible in the project, use these four `include` patterns, replacing `E` with that extension.

- `**/*.E`
- `**/.*/**/*.E`
- `**/.*.E`
- `**/.*/**/.*.E`

The recursive dotfile pattern covers root dotfiles.
Keep the existing project roots and compiler boundaries.
Exclude only paths verified to contain non-source material for that project.
Check TypeScript's wildcard behavior with the project's compiler version.
The hidden-directory patterns explicitly match one hidden directory segment.
Check paths with multiple hidden directory segments separately when they are in scope.
Imports and references can bring files into the program even when the include patterns do not select them as roots.

Capture the compiler's root selection and actual program membership before and after each configuration change.
Use `tsc --showConfig` and `tsc --listFilesOnly` with the project's config and compiler version.
You can use equivalent compiler evidence for that compiler version.
Probe ordinary files and dotfiles at the root, under ordinary directories, and under hidden directories.
Include ordinary subdirectories of hidden directories and hidden directories below ordinary directories.
Check for newly selected generated files and metadata.
Account for every membership difference and preserve prior membership apart from intended new eligible inputs.

Keep the fewest configuration files that preserve the existing contracts.
Combine check and build settings only when verification establishes that both entry points retain their prior behavior.
Use `extends` for shared settings when toolchain or workspace entry points require separate configs.
Document the contract that requires each distinct profile.
Compare emitted files and their paths for each build entry point, including checks that must emit no files.
Run the existing hooks and CI checks without weakening test, security, or output guarantees.

## Code style

Use `const` for bindings that do not change and `let` only when reassignment is required.
Use braces for every `if` and `else` branch, including guard returns.
Use `readonly` for TypeScript properties and arrays that must not change.
Preserve the binding's TypeScript type when inlining values.
Keep JSX expressions small and move non-trivial decisions into named functions or values.
Use semantic elements before adding ARIA roles.

For values, exits, promises, and error boundaries, follow [JavaScript runtime behavior](javascript.md#javascript-runtime-behavior) and preserve TypeScript types.
Use recursion only when the call bound is stack-safe and the recursive form is clearer.
Keep unknown-depth or unbounded traversal iterative.

## Declaration documentation

Use [Development's shared comment guidance](../SKILL.md#documentation-and-comments) to decide whether a declaration needs prose.
Follow documented project API and tooling requirements for TSDoc, including required tags and formatting.
