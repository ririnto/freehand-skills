# Go

Wrap errors with `%w` when callers must inspect the chain.
Return errors and log them at the boundary where handling ends.
Name error variables `err`.
Check errors when failure can realistically affect the result.
Explicitly discard an error only when it cannot affect the result.
Keep sentinel errors at package scope with `ErrXxx` names and error types with `XxxError` names.

Pass `context.Context` first in request-scoped functions instead of storing it in structs.
Let finite goroutines finish by returning from their functions.
Stop long-running or coordinated goroutines with a cancellation or channel-closure signal.
Use a `sync.WaitGroup` only to wait for them after that signal lets them exit.
Synchronize shared memory between goroutines.

Define interfaces where callers use them.
Accept interfaces and return concrete types.
Use pointer receivers for mutation or shared identity and value receivers for small independent structs.
Use `any`, `slices`, and `maps` only when the declared Go version supports them.
When the declared Go version is 1.23 or later, use these functions to express what the loop iterates:

- Use `maps.Keys` when only map keys are needed.
- Use `maps.Values` when the map key is unused.
- Use `slices.Values` when the slice index is unused.

Preserve needed keys or indices and existing behavior when changing iteration.

Use `strings.Builder` for repeated concatenation in loops.
Pre-size maps and slices when required hot-path performance justifies it.
Sort map keys when iteration order is observable.

Document exported declarations in supported package APIs when callers need information beyond the signature.
Start those comments with the identifier's name.
Write a package comment when callers need a package-wide contract, such as the effect of importing a registration package.
Start that comment with `Package` and the package name.

Use table-driven subtests for pure logic when they fit the behavior under test.
Use `t.Parallel()` for independent cases whose setup and shared resources permit it.

## Tooling

### Workspaces and tool dependencies

Use `go.work` when repository modules need workspace coordination and the declared Go version supports it.
Declare adopted tools and their versions in the Go project that uses them.
A workspace can make the declared tools available when a check runs from another module in that workspace.

For Go 1.24 or later, use `go get -tool <tool-package>@<version>` to record tool dependencies in the module file.
Run them with `go tool <tool-package>`.
For earlier declared versions, retain tool dependencies through blank imports in a build-constrained `tools.go` file.
Use build constraints supported by the declared Go version.
Run those tools with `go run <tool-package>` without a version suffix to use the module's dependency requirements.
See the official [tool dependency guidance](https://go.dev/doc/modules/managing-dependencies#tools) and [workspace reference](https://go.dev/ref/mod#workspaces).
