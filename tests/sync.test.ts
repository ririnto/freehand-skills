import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import {
  copyFileSync,
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  renameSync,
  rmdirSync,
  rmSync,
  symlinkSync,
  unlinkSync,
  writeFileSync
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";

import sources from "../skill-sources/manifest.ts";

const git = (cwd: string, ...args: string[]): void => {
  execFileSync(
    "git",
    [
      "-c",
      "user.name=Fixture",
      "-c",
      "user.email=test@example.invalid",
      "-c",
      "commit.gpgsign=false",
      "-c",
      "core.hooksPath=/dev/null",
      ...args
    ],
    { cwd }
  );
};

await test("sync follows the fetched default branch and includes new files without reading the working tree", (t) => {
  const cwd = mkdtempSync(path.join(tmpdir(), "sync skills "));
  t.after(() => {
    rmSync(cwd, { recursive: true, force: true });
  });
  const root = path.join(cwd, "upstream");
  const call =
    'Call the Skill tool twice, for "grilling" and "domain-modeling".';
  git(cwd, "init", "--quiet");
  mkdirSync(path.join(cwd, "skill-sources"));
  for (const file of ["sync-skills.ts", "skill-sources/manifest.ts"]) {
    copyFileSync(
      path.resolve(import.meta.dirname, "..", file),
      path.join(cwd, file)
    );
  }
  for (const [name, source] of Object.entries(sources)) {
    const repo = path.join(root, source.repository);
    mkdirSync(repo, { recursive: true });
    git(repo, "init", "--quiet");
    const skill = path.join(repo, source.roots[0], name);
    mkdirSync(skill, { recursive: true });
    writeFileSync(path.join(skill, "SKILL.md"), `${call}\n`);
    git(repo, "add", ".");
    git(repo, "commit", "-qm", "baseline");
    git(repo, "update-ref", "refs/remotes/origin/release", "HEAD");
    git(
      repo,
      "symbolic-ref",
      "refs/remotes/origin/HEAD",
      "refs/remotes/origin/release"
    );
    if (source.patch !== undefined) {
      writeFileSync(
        path.join(cwd, "skill-sources", source.patch),
        `--- a/skills/${name}/SKILL.md
+++ b/skills/${name}/SKILL.md
@@ -1 +1,2 @@
 ${call}
+Run directly.
`
      );
    }
  }
  const sync = (...args: string[]) =>
    spawnSync(process.execPath, ["sync-skills.ts", ...args, root], {
      cwd,
      encoding: "utf-8"
    });
  const patch = path.join(cwd, "skill-sources/matt.patch");
  const validPatch = readFileSync(patch, "utf-8");
  writeFileSync(
    patch,
    `--- a/skills/matt/SKILL.md
+++ b/skills/matt/SKILL.md
@@ -1 +1 @@
-${call}
+Read [grilling](../grilling/SKILL.md) and [domain-modeling](../domain-modeling/SKILL.md).
`
  );
  const rewritten = sync();
  assert.notEqual(rewritten.status, 0);
  assert.match(rewritten.stderr, /Skill tool.*skills\/matt\/SKILL\.md/u);
  assert.ok(!existsSync(path.join(cwd, "skills")));
  writeFileSync(patch, validPatch);
  const first = sync();
  assert.equal(first.status, 0, first.stderr);
  const repo = path.join(root, "ririnto/workgraph");
  const source = path.join(repo, "skills/workgraph/references/notes.md");
  const target = path.join(cwd, "skills/workgraph/references/notes.md");
  mkdirSync(path.dirname(source));
  writeFileSync(source, "Fetched reference.\n");
  git(repo, "add", ".");
  git(repo, "commit", "-qm", "new reference");
  writeFileSync(source, "Unpublished edit.\n");
  const unchanged = sync("--check");
  assert.equal(unchanged.status, 0, unchanged.stderr);
  git(repo, "update-ref", "refs/remotes/origin/next", "HEAD");
  git(
    repo,
    "symbolic-ref",
    "refs/remotes/origin/HEAD",
    "refs/remotes/origin/next"
  );
  const drift = sync("--check");
  assert.notEqual(drift.status, 0);
  assert.ok(drift.stderr.includes("skills/workgraph/references/notes.md"));
  assert.ok(!existsSync(target));
  const earlier = path.join(cwd, "skills/matt/SKILL.md");
  writeFileSync(earlier, "Local edit.\n");
  mkdirSync(target, { recursive: true });
  assert.equal(sync().status, 1);
  assert.equal(readFileSync(earlier, "utf-8"), "Local edit.\n");
  rmdirSync(target);
  const updated = sync();
  assert.equal(updated.status, 0, updated.stderr);
  assert.equal(readFileSync(target, "utf-8"), "Fetched reference.\n");
  assert.equal(readFileSync(earlier, "utf-8"), `${call}\nRun directly.\n`);
  for (const link of [target, path.dirname(target)]) {
    const external = path.join(cwd, "outside");
    renameSync(link, external);
    symlinkSync(external, link);
    assert.notEqual(sync("--check").status, 0);
    writeFileSync(target, "Local edit.\n");
    assert.notEqual(sync().status, 0);
    unlinkSync(link);
    renameSync(external, link);
    assert.equal(readFileSync(target, "utf-8"), "Local edit.\n");
    writeFileSync(target, "Fetched reference.\n");
  }
  git(cwd, "add", "skills");
  git(
    repo,
    "symbolic-ref",
    "refs/remotes/origin/HEAD",
    "refs/remotes/origin/release"
  );
  const retired = sync();
  assert.notEqual(retired.status, 0);
  assert.ok(retired.stderr.includes("retired files"));
  assert.ok(existsSync(target));
  unlinkSync(target);
  symlinkSync("missing.md", target);
  writeFileSync(earlier, "Local edit.\n");
  for (const args of [[], ["--check"]]) {
    const result = sync(...args);
    assert.equal(result.status, 1, result.stderr);
    assert.match(
      result.stderr,
      /retired files[^]*skills\/workgraph\/references\/notes\.md/u
    );
    assert.ok(lstatSync(target).isSymbolicLink());
    assert.equal(readFileSync(earlier, "utf-8"), "Local edit.\n");
  }
  unlinkSync(target);
  const removed = sync();
  assert.equal(removed.status, 0, removed.stderr);
  assert.equal(readFileSync(earlier, "utf-8"), `${call}\nRun directly.\n`);
  rmdirSync(path.dirname(target));
  writeFileSync(path.dirname(target), "A local file.\n");
  const blockedParent = sync("--check");
  assert.equal(blockedParent.status, 0, blockedParent.stderr);
});
