import { execFileSync } from "node:child_process";
import {
  accessSync,
  chmodSync,
  constants,
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";

import sources from "./skill-sources/manifest.ts";
import type { Source } from "./skill-sources/manifest.ts";

const check = process.argv.includes("--check");
const root = process.argv.slice(2).find((arg) => arg !== "--check");
if (root === undefined || process.argv.length !== (check ? 4 : 3)) {
  throw new Error("Usage: node sync-skills.ts [--check] <upstream-root>");
}

const hasInvocationOverride = (content: Buffer): boolean =>
  /^disable-model-invocation:/mu.test(
    content.toString("utf-8").split(/^---\r?$/mu, 3)[1] ?? ""
  );

const skillCalls = (content: Buffer) =>
  content
    .toString("utf-8")
    .match(
      /Skill tool(?: (?:with|twice, for) ["`][a-z0-9-]+["`](?: and ["`][a-z0-9-]+["`])?)?/gu
    );

const workspace = mkdtempSync(path.join(tmpdir(), "freehand-sync-"));
const files = new Map<
  string,
  { readonly executable: boolean; readonly original: Buffer }
>();

const destination = (source: Source, file: string): string | null => {
  const input = source.roots.find((dir) => file.startsWith(`${dir}/`));
  const relative =
    input === undefined ? source.extra?.[file] : file.slice(input.length + 1);
  if (
    relative === undefined ||
    !relative.includes("/") ||
    relative.includes("/agents/") ||
    path.basename(relative) === ".node-version" ||
    source.exclude.some(
      (skip) => relative.startsWith(`${skip}/`) || relative === skip
    )
  ) {
    return null;
  }
  const [skill, ...rest] = relative.split("/");
  return path.join("skills", source.aliases?.[skill] ?? skill, ...rest);
};

const importSource = (source: Source, cwd: string): void => {
  const tree = execFileSync(
    "git",
    [
      "ls-tree",
      "-rz",
      "--format=%(objectmode) %(objectname) %(path)",
      "refs/remotes/origin/HEAD",
      "--",
      ...source.roots,
      ...Object.keys(source.extra ?? {})
    ],
    { cwd, encoding: "utf-8" }
  );
  for (const entry of tree.split("\0").filter(Boolean)) {
    const [mode, id, ...parts] = entry.split(" ");
    const file = parts.join(" ");
    const name = destination(source, file);
    if (name !== null) {
      if (mode !== "100644" && mode !== "100755") {
        throw new Error(`Expected a regular file: ${file}`);
      }
      if (files.has(name)) {
        throw new Error(`Duplicate destination: ${name}`);
      }
      const original = execFileSync("git", ["cat-file", "blob", id], { cwd });
      files.set(name, { original, executable: mode === "100755" });
      mkdirSync(path.dirname(path.join(workspace, name)), { recursive: true });
      writeFileSync(path.join(workspace, name), original);
    }
  }
};

const isExecutable = (file: string): boolean => {
  try {
    accessSync(file, constants.X_OK);
    return true;
  } catch {
    return false;
  }
};

try {
  for (const source of Object.values(sources)) {
    importSource(source, path.resolve(root, source.repository));
    if (source.patch !== undefined) {
      const patch = readFileSync(
        new URL(`skill-sources/${source.patch}`, import.meta.url)
      );
      execFileSync("git", ["apply", "--whitespace=nowarn", "-"], {
        cwd: workspace,
        input: patch
      });
    }
  }
  const outputs = [...files].map(([name, { original, executable }]) => {
    const file = path.join(workspace, name);
    if (!lstatSync(file).isFile()) {
      throw new Error(`Expected a regular generated file: ${name}`);
    }
    const expected = readFileSync(file);
    if (
      name.endsWith(".md") &&
      !isDeepStrictEqual(skillCalls(original), skillCalls(expected))
    ) {
      throw new Error(`Skill tool calls must match upstream: ${name}`);
    }
    if (
      name.endsWith("/SKILL.md") &&
      !hasInvocationOverride(original) &&
      hasInvocationOverride(expected)
    ) {
      throw new Error(
        `Invocation override not present in upstream skill: ${name}`
      );
    }
    const target = path.join(import.meta.dirname, name);
    let current = import.meta.dirname;
    for (const part of name.split(path.sep)) {
      current = path.join(current, part);
      const entry = lstatSync(current, { throwIfNoEntry: false });
      if (entry === undefined) {
        break;
      }
      const isTarget = current === target;
      if (isTarget ? !entry.isFile() : !entry.isDirectory()) {
        throw new Error(
          `Expected a ${isTarget ? "regular file" : "directory"}: ${current}`
        );
      }
    }
    return { expected, executable, name, target };
  });
  const retired = execFileSync("git", ["ls-files", "-z", "--", "skills"], {
    cwd: import.meta.dirname,
    encoding: "utf-8"
  })
    .split("\0")
    .filter((file) => {
      if (file === "" || files.has(file)) {
        return false;
      }
      try {
        return (
          lstatSync(path.join(import.meta.dirname, file), {
            throwIfNoEntry: false
          }) !== undefined
        );
      } catch (error) {
        if (
          error instanceof Error &&
          "code" in error &&
          error.code === "ENOTDIR"
        ) {
          return false;
        }
        throw error;
      }
    });
  if (retired.length > 0) {
    throw new Error(
      `Review and remove retired files before syncing:\n${retired.join("\n")}`
    );
  }
  const stale: string[] = [];
  for (const { expected, executable, name, target } of outputs) {
    if (check) {
      if (
        !existsSync(target) ||
        !expected.equals(readFileSync(target)) ||
        isExecutable(target) !== executable
      ) {
        stale.push(name);
      }
    } else {
      mkdirSync(path.dirname(target), { recursive: true });
      writeFileSync(target, expected);
      chmodSync(target, executable ? 0o755 : 0o644);
    }
  }
  if (stale.length > 0) {
    throw new Error(`Stale generated files:\n${stale.join("\n")}`);
  }
  console.log(`${check ? "Verified" : "Generated"} ${outputs.length} files.`);
} finally {
  rmSync(workspace, { force: true, recursive: true });
}
