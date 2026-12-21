import { execFileSync } from "node:child_process";
import { copyFileSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

import { chart } from "../chart.ts";
import type { Edge } from "../chart.ts";

const base = new URL("../../references/gate/Gate", import.meta.url);
const explore = () => {
  const cwd = mkdtempSync(path.join(tmpdir(), "gate-"));
  try {
    for (const ext of ["tla", "cfg"]) {
      copyFileSync(
        new URL(`${base.href}.${ext}`),
        path.join(cwd, `Gate.${ext}`)
      );
    }
    execFileSync(
      "tlaplus",
      [
        "check",
        "Gate.tla",
        "--config",
        "Gate.cfg",
        "--",
        "-workers",
        "1",
        "-dump",
        "dot,actionlabels",
        "graph"
      ],
      { cwd, stdio: "inherit" }
    );
    return readFileSync(path.join(cwd, "graph.dot"), "utf-8");
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
};
const nodes = new Map<string, string>();
const edges: Edge[] = [];
for (const line of explore().split("\n")) {
  const node = /^(?<id>-?\d+) \[label="phase = \\"(?<phase>\w+)\\""/u.exec(
    line
  )?.groups;
  const edge = /^(?<from>-?\d+) -> (?<to>-?\d+) \[label="(?<action>\w+)"/u.exec(
    line
  )?.groups;
  if (node) {
    nodes.set(node.id, node.phase);
  } else if (edge) {
    edges.push({ from: edge.from, to: edge.to, action: edge.action });
  } else if (/^\s*-?\d/u.test(line)) {
    throw new Error(`Unknown DOT record: ${line}`);
  }
}
const phase = (id: string) => {
  const value = nodes.get(id);
  if (value === undefined) {
    throw new Error(`Unknown state ${id}`);
  }
  return value;
};
if (nodes.size !== 3 || edges.length !== 3) {
  throw new Error("Expected three gate states and three transitions");
}
await chart(
  base,
  edges.map(({ from, action, to }) => ({
    from: phase(from),
    action,
    to: phase(to)
  }))
);
