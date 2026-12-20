import type { Rule } from "markdownlint";

import { htmlCodeDepth } from "./token-children.ts";

/**
 * Reports em dashes in Markdown prose outside code spans, code blocks, and
 * inline HTML code elements.
 */
export default {
  description: "Em dashes are not allowed in Markdown prose",
  function: (params, onError) => {
    for (const parent of params.parsers.markdownit.tokens) {
      let codeDepth = 0;
      for (const token of parent.children ?? []) {
        codeDepth = htmlCodeDepth(token, codeDepth);
        if (
          codeDepth === 0 &&
          token.type === "text" &&
          token.content.includes("—")
        ) {
          onError({
            context: token.content.trim(),
            detail: "Use a comma, colon, or a separate sentence instead.",
            lineNumber: token.lineNumber
          });
        }
      }
    }
  },
  names: ["docs/no-em-dash"],
  parser: "markdownit",
  tags: ["docs", "unicode"]
} satisfies Rule;
