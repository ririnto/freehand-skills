import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

import { parse } from "mermaid";
import { render } from "pele";

export interface Edge {
  from: string;
  action: string;
  to: string;
}
export const chart = async (base: URL, edges: Edge[]) => {
  const source = [
    "stateDiagram-v2",
    ...edges.map(({ from, action, to }) => `    ${from} --> ${to} : ${action}`),
    ""
  ].join("\n");
  await parse(source);
  const { svg } = render(source, {
    idPrefix: path.basename(base.pathname).toLowerCase(),
    now: 0
  });
  for (const [ext, data] of Object.entries({ mmd: source, svg })) {
    const file = new URL(`${base.href}.${ext}`);
    if (process.argv.at(2) === "--write") {
      writeFileSync(file, data);
    } else if (readFileSync(file, "utf-8") !== data) {
      throw new Error(`Stale ${file.pathname}; run pnpm generate`);
    }
  }
};
