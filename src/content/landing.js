export const heroContent = {
  eyebrow: "Specs-First Autonomous Development",
  title: ["Ship features with", "structured autonomy."],
  description:
    "Relay Studio turns a plain-language feature request into a PRD, decomposes it into scoped tasks, and runs an autonomous build loop — with isolated commits, task-level diffs, and human review gates at every step.",
  primaryCta: { label: "Install with npx", href: "#install" },
  secondaryCta: { label: "Open Docs", href: "/docs/" },
  meta: ["macOS · Windows · Linux", "Open source", "Claude Code + Codex"],
};

export const installContent = {
  eyebrow: "Install",
  title: "Run Relay Studio in one command.",
  description:
    "No signed installer, no Gatekeeper warnings — Relay ships on npm. Run it instantly with npx, or install it globally. Works on macOS, Windows, and Linux.",
  command: "npx relay-studio",
  alt: {
    label: "Or install globally:",
    command: "npm install -g relay-studio",
  },
  note: "First run caches the app to ~/.relay-studio/ — every launch after that is instant.",
  platforms: [
    { name: "macOS", note: "Apple Silicon via npm · Intel via .dmg" },
    { name: "Windows", note: "x64" },
    { name: "Linux", note: "x64 · AppImage" },
  ],
  downloadCta: {
    label: "Prefer a packaged build? Browse the releases",
    href: "https://github.com/YoniRaviv/Relay/releases/latest",
    external: true,
  },
};

export const platformIntro = {
  eyebrow: "Product",
  title: "One surface for specs, tasks, builds, and review.",
};

export const featureCards = [
  {
    eyebrow: "Feature Specification",
    title: "Describe once — generate a spec, brainstorm a design, or go straight to tasks.",
    body:
      "Type a feature request, attach wireframes, and choose your path: generate a structured specification with clarifying questions, brainstorm through a guided conversation that explores approaches and converges on a design, or skip straight to manual tasks.",
  },
  {
    eyebrow: "Build Loop",
    title: "An autonomous agent that builds task-by-task on a feature branch.",
    body:
      "Relay picks the next pending task, injects cumulative context from completed work, runs the agent, creates a WIP commit, and routes to review — or keeps building in continuous mode.",
  },
  {
    eyebrow: "Review & Approve",
    title: "Task-scoped diffs, human review gates, and an AI code reviewer after the build.",
    body:
      "Every task pauses with a syntax-highlighted diff and acceptance criteria checklist — approve, reject, or let the agent retry with your notes. When all tasks are done, run the Code Review Agent: it scans the full feature diff across 7 categories, flags Critical, Warning, and Info findings, and fixes the ones you select in a single commit.",
  },
];

export const workflowContent = {
  eyebrow: "Workflow",
  title: "From feature request to merged PR in a single loop.",
  description:
    "Relay keeps the full lifecycle visible: PRD, kanban board, agent activity, commit trail, and cost metrics — all on one surface. No context switching between terminal, editor, and project tracker.",
  steps: [
    {
      id: "01",
      title: "Describe the feature",
      text:
        "Open your project, describe what you want to build, and optionally attach images or reference files. Relay asks 3–5 clarifying questions to capture intent.",
    },
    {
      id: "02",
      title: "Generate spec & tasks",
      text:
        "Relay reads your codebase, generates a structured PRD with scope and dependencies, then decomposes it into prioritized tasks with acceptance criteria.",
    },
    {
      id: "03",
      title: "Run the build loop",
      text:
        "Each task is executed by Claude Code or Codex with cumulative context from prior tasks. Commits land on the feature branch as work progresses.",
    },
    {
      id: "04",
      title: "Review, then code review & merge",
      text:
        "Inspect task-level diffs, check acceptance criteria, and approve or reject with notes. When all tasks are complete, optionally run the Code Review Agent — it scans the full feature diff for security, performance, and convention issues, then fixes what you select before you open a PR.",
    },
  ],
};

export const showcaseContent = {
  eyebrow: "Operator Surface",
  title: "A kanban board that orchestrates autonomous agents.",
  description:
    "Pending, Building, Human Review, Complete — every task moves through a visual pipeline. Drag to reorder, click to inspect diffs, and control the loop with play, pause, and stop.",
  panels: [
    {
      type: "summary",
      label: "Feature Summary",
      title: "Cost, time, passes, and quality for every feature",
      body:
        "Know exactly what the agent consumed: tokens, dollars, tool calls, and time — broken down per task and per model.",
      stats: [
        ["Total Tasks", "13", "4 pending, 2 in progress"],
        ["Completion Rate", "54%", "7 of 13 completed"],
        ["Build Time", "26m 30s"],
        ["Total Cost", "$1.26"],
        ["Tool Calls", "334"],
        ["First-Pass", "86%"],
      ],
      models: [
        ["Sonnet 4.6", "61.3K tokens", "$0.92"],
        ["GPT-5.4 Mini", "2.2M tokens", "$0.34"],
      ],
      rows: [
        ["US-002", "Done", "Sonnet 4.6", "$0.02"],
        ["US-005", "Review", "Sonnet 4.6", "$0.32"],
        ["US-008", "Done", "GPT-5.4 Mini", "$0.20"],
      ],
    },
    {
      type: "spec",
      label: "New Feature",
      title: "Start from intent, not templates",
      body:
        "Describe what you want in plain language, attach wireframes or reference files, toggle unit tests on or off — Relay handles the rest.",
      steps: ["Describe", "Review Specification", "Edit", "Tasks", "Confirm"],
    },
    {
      type: "brainstorm",
      label: "Brainstorm",
      title: "Explore approaches before committing to a design",
      body:
        "A structured conversation that walks through your needs, presents approaches with trade-offs, and converges on a design document — before any code is written.",
      phases: ["Understanding", "Approaches", "Designing", "Complete"],
      activePhase: 1,
      question: "How should we handle state management for the new dashboard?",
      approaches: [
        {
          title: "Local component state",
          description: "Each widget manages its own state with useState/useReducer.",
          pro: "Simple, no extra dependencies",
          con: "Hard to share state across widgets",
        },
        {
          title: "Zustand store",
          description: "Single shared store with selector-based subscriptions.",
          pro: "Minimal boilerplate, great perf",
          con: "Another dependency to maintain",
          recommended: true,
        },
      ],
    },
  ],
};

export const summaryContent = {
  metrics: [
    { value: "PRD", label: "generated from natural language + attached files" },
    { value: "Kanban", label: "4-column board with drag-and-drop orchestration" },
    { value: "3 Engines", label: "Claude Code, Anthropic SDK, OpenAI Codex" },
    { value: "Git-Native", label: "WIP commits, feature branches, auto-push" },
  ],
  panel: {
    eyebrow: "Build Metrics",
    title: "Every feature ships with a receipt.",
    description:
      "Relay tracks token usage, cost per model, build duration, tool calls, and first-pass success rate — so you can compare engines, estimate future features, and hold the agent accountable.",
    bullets: [
      "Per-task cost breakdown across Anthropic and OpenAI models",
      "First-pass success rate as a quality signal for your specs",
      "Exportable markdown reports for team visibility",
    ],
  },
};

export const governanceContent = {
  eyebrow: "Build Modes",
  title: "Control how much the agent can do before it stops for you.",
  modes: [
    {
      name: "Review",
      description:
        "The agent builds one task, creates a WIP commit, and pauses. You review the diff, check acceptance criteria, and approve or reject before the next task starts.",
    },
    {
      name: "Continuous",
      description:
        "The agent keeps building without pausing. Completed tasks accumulate in the review column for batch approval after the loop finishes.",
    },
    {
      name: "Autopilot",
      description:
        "Fully autonomous. The agent builds, commits, and pushes each task without waiting for approval. Best for trusted, well-scoped work.",
    },
  ],
};

export const ctaContent = {
  eyebrow: "Open Source",
  title: "Autonomous builds. Engineering-grade output.",
  description:
    "Relay Studio is free, open source, and runs locally. No API keys needed — it uses your existing Claude Code authentication. Bring your own keys if you want SDK or Codex engines.",
  primaryCta: {
    label: "Install with npx",
    href: "#install",
  },
  secondaryCta: {
    label: "View Repository",
    href: "https://github.com/YoniRaviv/Relay",
    external: true,
  },
};
