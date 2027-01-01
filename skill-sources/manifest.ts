export interface Source {
  readonly repository: string;
  readonly roots: readonly string[];
  readonly exclude: readonly string[];
  readonly patch?: string;
  readonly aliases?: Readonly<Record<string, string>>;
  readonly extra?: Readonly<Record<string, string>>;
}

const sources: Readonly<Record<string, Source>> = {
  pstack: {
    repository: "cursor/plugins",
    roots: ["pstack/skills"],
    patch: "pstack.patch",
    exclude: [
      "make-bot-ui",
      "setup-pstack",
      "poteto-mode/worker.md",
      "poteto-mode/scripts/bootstrap.ts",
      "poteto-mode/scripts/bun.lock",
      "poteto-mode/scripts/package.json",
      "poteto-mode/scripts/watch-pr",
      "statechart/scripts"
    ],
    aliases: {
      tdd: "pstack-tdd",
      "principle-separate-before-serializing-shared-state":
        "principle-isolate-shared-state",
      "principle-migrate-callers-then-delete-legacy-apis":
        "principle-migrate-callers",
      "principle-test-behavior-not-implementation": "principle-test-behavior"
    },
    extra: {
      "pstack/agents/comment-sicko.md":
        "no-comments/references/comment-sicko.md"
    }
  },
  matt: {
    repository: "mattpocock/skills",
    roots: ["skills/engineering", "skills/productivity"],
    patch: "matt.patch",
    aliases: { teach: "matt-teach" },
    exclude: []
  },
  workgraph: {
    repository: "ririnto/workgraph",
    roots: ["skills"],
    exclude: ["codex-scoped-cleanup"]
  },
  "clear-writing": {
    repository: "ririnto/clear-writing",
    roots: ["skills"],
    exclude: []
  }
};

export default sources;
