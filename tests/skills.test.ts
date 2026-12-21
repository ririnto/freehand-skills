import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";

import MarkdownIt from "markdown-it";

import manifest from "../skill-sources/manifest.ts";

const markdown = new MarkdownIt();
const root = path.resolve(import.meta.dirname, "../skills");
const index = readFileSync(path.join(root, "poteto-mode/index.md"), "utf-8");
const checkLinks = (dir: string): void => {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (
      entry.isDirectory() &&
      !["node_modules", ".lake"].includes(entry.name)
    ) {
      checkLinks(file);
    } else if (entry.name.endsWith(".md")) {
      const links = markdown
        .parse(readFileSync(file, "utf-8"), {})
        .flatMap((token) => token.children ?? []);
      for (const token of links) {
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
await test("every command is indexed and only poteto-mode is automatically advertised", () => {
  assert.ok(!existsSync(path.join(root, "formal-verification", "SKILL.md")));
  for (const dir of readdirSync(root, { withFileTypes: true })) {
    if (dir.isDirectory()) {
      const { name } = dir;
      const source = readFileSync(path.join(root, name, "SKILL.md"), "utf-8");
      assert.match(name, /^[a-z0-9][a-z0-9_-]{0,39}$/u);
      assert.ok(source.startsWith(`---\nname: ${name}\ndescription: `), name);
      if (name === "poteto-mode") {
        assert.ok(!source.includes("disable-model-invocation: true"));
      } else {
        assert.ok(index.includes(`](../${name}/SKILL.md)`), name);
        assert.ok(
          source.includes("\ndisable-model-invocation: true\n---"),
          name
        );
      }
    }
  }
});

await test("every distributed skill has a pinned source or a local origin", () => {
  const upstream = Object.keys(manifest.files);
  const local = Object.keys(manifest.local);
  const accountedFor = new Set([...upstream, ...local]);
  assert.equal(accountedFor.size, upstream.length + local.length);
  for (const file of accountedFor) {
    assert.ok(existsSync(path.resolve(root, "..", file)), file);
  }
  for (const skill of readdirSync(root)) {
    const file = `skills/${skill}/SKILL.md`;
    if (existsSync(path.resolve(root, "..", file))) {
      assert.ok(accountedFor.has(file), file);
    }
  }
});
