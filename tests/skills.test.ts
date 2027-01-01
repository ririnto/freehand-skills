import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";

import MarkdownIt from "markdown-it";

const markdown = new MarkdownIt();
const root = path.resolve(import.meta.dirname, "../skills");
const markdownTokens = (file: string) =>
  markdown
    .parse(readFileSync(file, "utf-8"), {})
    .flatMap((token) => token.children ?? []);
const checkLinks = (dir: string): void => {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (
      entry.isDirectory() &&
      !["node_modules", ".lake"].includes(entry.name)
    ) {
      checkLinks(file);
    } else if (entry.name.endsWith(".md")) {
      for (const token of markdownTokens(file)) {
        const href = token.attrGet("href") ?? token.attrGet("src");
        const target =
          typeof href === "string" ? href.split("#").at(0) : undefined;
        if (
          target !== undefined &&
          target !== "" &&
          !target.startsWith("https://")
        ) {
          const resolved = path.resolve(dir, target);
          assert.ok(
            resolved.startsWith(root + path.sep) && existsSync(resolved),
            `${file}: ${target}`
          );
        }
      }
    }
  }
};
await test("skill references resolve from their referring document", () => {
  checkLinks(root);
});

await test("the rendered index links to every distributed skill exactly once", () => {
  const indexed = markdownTokens(path.join(root, "../SKILLS.md"))
    .map((token) => token.attrGet("href"))
    .filter((href) => typeof href === "string")
    .toSorted((a, b) => a.localeCompare(b));
  const available = readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => `skills/${entry.name}/SKILL.md`)
    .toSorted((a, b) => a.localeCompare(b));
  assert.deepEqual(indexed, available);
});
