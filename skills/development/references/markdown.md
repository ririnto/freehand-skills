# Markdown

## Sentence-per-line Markdown

Outside tables, write one sentence per Markdown source line.
Put one sentence in each list item.
Use separate list items for additional sentences.
Put at most one sentence in each table cell.
Two cells on the same row may each contain a sentence.
Put an additional sentence for a table cell in a continuation row with the preceding cells blank.
Use continuation rows in place of HTML breaks such as `<br>`.

> [!IMPORTANT]
>
> Put a line containing only `>` after the Alert marker.
> Leave a blank line between the Alert and the next block.

Keep Markdown rules in Markdown lint and format tools.

| Scenario | Contract | Evidence |
| --- | --- | --- |
| Cache limit | The application holds entries up to a configured limit. | A test records the cache size before the limit. |
| | | A second assertion checks eviction at the limit. |

## Markdown hidden notes

The `comments/no-hidden-notes` rule flags parsed block and inline HTML comments in Markdown, including comments nested in Markdown lists and quotes.
It ignores fenced and inline code, recognized Markdownlint and Prettier directives, and legal markers.
For a template or generated marker with an actual consumer, set `allowed` to the exact comment body in that directory's lint config.
Keep markdownlint's existing ignores for generated or vendored paths.
HTML nested inside a raw HTML element, rendered descriptions, and scope decisions require review.

The built-in `link-image-reference-definitions` rule reports unused or duplicate link definitions.
An empty `ignored_definitions` list also checks the hidden reference form `[//]: # (note)`.
Retain other consumer settings where they serve a documented interface.

Matching content contains a hidden workaround.

```markdown
<!-- Keep this workaround until the next refactor. -->
```

Non-matching content uses a legal marker and displays a comment as a code example.

```markdown
<!-- SPDX-License-Identifier: MIT -->

Use `<!-- sample -->` as the marker in examples.
```
