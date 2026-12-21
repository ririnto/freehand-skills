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
      "arena",
      "interrogate",
      "swarm",
      "ketchup-video",
      "make-bot-ui",
      "setup-pstack",
      "tdd",
      "poteto-mode/worker.md",
      "poteto-mode/playbooks/autopilot-full.md",
      "poteto-mode/playbooks/autopilot-stack.md",
      "poteto-mode/playbooks/worktree-cleanup.md",
      "poteto-mode/scripts",
      "statechart/scripts"
    ],
    aliases: {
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
    exclude: ["ask-matt", "grill-me", "teach", "wait-what"]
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
