import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import {
  copyFileSync,
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempDisposableSync,
  readdirSync,
  readFileSync,
  readlinkSync,
  realpathSync,
  symlinkSync,
  writeFileSync
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";

const observe = (file: string) => {
  const entry = lstatSync(file, { throwIfNoEntry: false });
  if (entry === undefined) {
    return { kind: "missing", value: "" };
  }
  if (entry.isSymbolicLink()) {
    return {
      kind: existsSync(file) ? "link" : "dangling",
      value: readlinkSync(file)
    };
  }
  if (entry.isDirectory()) {
    return { kind: "directory", value: JSON.stringify(readdirSync(file)) };
  }
  return { kind: "file", value: readFileSync(file, "utf-8") };
};

await test("installer protects collisions and removes only owned links across all pairs", () => {
  using directory = mkdtempDisposableSync(
    path.join(tmpdir(), "install skills ")
  );
  const cwd = realpathSync(directory.path);
  const installer = path.join(cwd, "install.sh");
  copyFileSync(new URL("../install.sh", import.meta.url), installer);
  const names = ["one", "two"];
  const targets = names.map((name) => path.join(cwd, "skills", name));
  for (const target of targets) {
    mkdirSync(target, { recursive: true });
  }

  const kinds = ["missing", "link", "dangling", "file", "directory", "owned"];
  const runs = [];
  for (const first of kinds) {
    for (const second of kinds) {
      const destination = path.join(cwd, first, second);
      mkdirSync(destination, { recursive: true });
      const entries = names.map((name) => path.join(destination, name));
      for (const [index, file] of entries.entries()) {
        const kind = [first, second][index];
        if (kind === "owned") {
          symlinkSync(targets[index], file);
        } else if (kind === "link" || kind === "dangling") {
          const previous = `${file}.previous`;
          if (kind === "link") {
            mkdirSync(previous);
          }
          symlinkSync(previous, file);
        } else if (kind === "file") {
          writeFileSync(file, "user content");
        } else if (kind === "directory") {
          mkdirSync(file);
        }
      }
      const before = entries.map(observe);
      const result = spawnSync(installer, [destination]);
      assert.ifError(result.error);
      assert.equal(result.signal, null);
      const after = entries.map(observe);
      execFileSync(installer, ["--uninstall", destination]);
      runs.push({
        before,
        after,
        code: result.status,
        removed: entries.map(observe)
      });
    }
  }
  for (const file of ["Installer.tla", "Installer.cfg"]) {
    copyFileSync(
      new URL(`installer/${file}`, import.meta.url),
      path.join(cwd, file)
    );
  }
  writeFileSync(path.join(cwd, "runs.json"), JSON.stringify({ targets, runs }));
  execFileSync("tlaplus", ["check", "Installer.tla"], {
    cwd,
    stdio: "inherit"
  });
});
