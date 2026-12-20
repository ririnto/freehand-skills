import type { MarkdownItToken } from "markdownlint";

export const htmlCodeDepth = (
  token: MarkdownItToken,
  depth: number
): number => {
  if (token.type === "html_inline") {
    if (/^<code[\s>]/iu.test(token.content)) {
      return depth + 1;
    }
    if (depth > 0 && /^<\/code\s*>$/iu.test(token.content)) {
      return depth - 1;
    }
  }
  return depth;
};
