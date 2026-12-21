import { execFileSync } from "node:child_process";
import {
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

import manifest from "./skill-sources/manifest.ts";

const check = process.argv.includes("--check");
const root = process.argv.slice(2).find((arg) => arg !== "--check");
if (root === undefined || process.argv.length !== (check ? 4 : 3)) {
  throw new Error("Usage: node sync-skills.ts [--check] <upstream-root>");
}

const sources = new Map(Object.entries(manifest.sources));

const upstream = (name: string, file: string): Buffer => {
  const source = sources.get(name);
  if (source === undefined) {
    throw new Error(`Unknown source: ${name}`);
  }
  return execFileSync("git", [
    "-C",
    path.resolve(root, source.repository),
    "show",
    `${source.revision}:${file}`
  ]);
};

const hasInvocationOverride = (content: Buffer): boolean =>
  /^disable-model-invocation:/mu.test(
    content.toString("utf-8").split(/^---\r?$/mu, 3)[1] ?? ""
  );
const withoutInvocationOverride = new Set<string>();

const workspace = mkdtempSync(path.join(tmpdir(), "freehand-sync-"));
try {
  for (const [name, file] of Object.entries(manifest.files)) {
    const content = upstream(file.source, file.path);
    if (name.endsWith("/SKILL.md") && !hasInvocationOverride(content)) {
      withoutInvocationOverride.add(name);
    }
    mkdirSync(path.dirname(path.join(workspace, name)), { recursive: true });
    writeFileSync(path.join(workspace, name), content);
  }
  for (const { references } of Object.values(manifest.local)) {
    for (const reference of references) {
      const [source, file] = reference.split(":", 2);
      if (source === undefined || file === undefined) {
        throw new Error(`Invalid source reference: ${reference}`);
      }
      upstream(source, file);
    }
  }
  for (const name of sources.keys()) {
    const patch = readFileSync(
      new URL(`skill-sources/${name}.patch`, import.meta.url)
    );
    if (patch.length > 0) {
      execFileSync("git", ["apply", "--whitespace=nowarn", "-"], {
        cwd: workspace,
        input: patch
      });
    }
  }

  const outputs = Object.keys(manifest.files).map((name) => {
    const file = path.join(workspace, name);
    if (!lstatSync(file).isFile()) {
      throw new Error(`Expected a regular generated file: ${name}`);
    }
    const expected = readFileSync(file);
    if (
      withoutInvocationOverride.has(name) &&
      hasInvocationOverride(expected)
    ) {
      throw new Error(
        `Invocation override not present in upstream skill: ${name}`
      );
    }
    return { expected, name };
  });
  const stale: string[] = [];
  for (const { expected, name } of outputs) {
    const target = new URL(name, import.meta.url);
    if (check) {
      if (!expected.equals(readFileSync(target))) {
        stale.push(name);
      }
    } else {
      mkdirSync(path.dirname(path.join(import.meta.dirname, name)), {
        recursive: true
      });
      writeFileSync(target, expected);
    }
  }
  if (stale.length > 0) {
    throw new Error(`Stale generated files:\n${stale.join("\n")}`);
  }
  console.log(
    `${check ? "Verified" : "Generated"} ${Object.keys(manifest.files).length} files. ${Object.keys(manifest.local).length} local files were left as-is.`
  );
} finally {
  rmSync(workspace, { force: true, recursive: true });
}
