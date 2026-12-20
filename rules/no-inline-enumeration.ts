import type { MarkdownItToken, Rule } from "markdownlint";

import { htmlCodeDepth } from "./token-children.ts";

const lineItems = (parent: MarkdownItToken): Map<number, string> => {
  const lines = new Map<number, string>();
  let link = false;
  let codeDepth = 0;
  for (const token of parent.children ?? []) {
    let item = "";
    const previousCodeDepth = codeDepth;
    codeDepth = htmlCodeDepth(token, codeDepth);
    if (codeDepth > 0 || previousCodeDepth > 0) {
      if (previousCodeDepth === 0 && !link) {
        item = "￼";
      }
    } else if (token.type === "link_open") {
      link = true;
      item = "￼";
    } else if (token.type === "link_close") {
      link = false;
    } else if (!link) {
      if (token.type === "text") {
        item = token.content;
      } else if (token.type === "code_inline") {
        item = "￼";
      }
    }
    if (item) {
      lines.set(token.lineNumber, (lines.get(token.lineNumber) ?? "") + item);
    }
  }
  return lines;
};

export default {
  description: "Write enumerations as Markdown lists or tables",
  function: (params, onError) => {
    let table = false;
    let heading = false;
    for (const parent of params.parsers.markdownit.tokens) {
      if (parent.type === "table_open" || parent.type === "table_close") {
        table = parent.type === "table_open";
      } else if (
        parent.type === "heading_open" ||
        parent.type === "heading_close"
      ) {
        heading = parent.type === "heading_open";
      } else if (parent.type === "inline" && !table && !heading) {
        for (const [lineNumber, line] of lineItems(parent)) {
          if (
            /\S\s+·\s+\S/u.test(line) ||
            /^\s*￼(?:\s*[·;,/]\s*￼)+\s*$/u.test(line)
          ) {
            onError({
              detail: "Put each enumerated item in a Markdown list or table.",
              lineNumber
            });
          }
        }
      }
    }
  },
  names: ["docs/no-inline-enumeration"],
  parser: "markdownit",
  tags: ["docs", "structure"]
} satisfies Rule;
