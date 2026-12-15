---
title: Agents & Skills
description: "The Hands-on AI plugin — skills for designing, building, and documenting AI workflows — plus a gallery of example components you can copy."
---

A focused toolkit of **skills** that give your AI tool everything it needs to design, build, and document AI workflows. Plain-text Markdown — install the plugin on Claude, ChatGPT, or Claude Code, or download individual skills as ZIPs for Gemini, M365 Copilot, Cursor, and other tools.

---

## 🛠️ The Hands-on AI Plugin

One plugin, one install. Bundles the AI Workflow Framework, the AI Registry skills, and the Agentic Coding feature-spec skills — everything you need to take an AI workflow from idea to documented production system.

| Where | How to install |
|---|---|
| **Claude** (web and desktop app, paid plans) | **Customize → Plugins → + → Add marketplace → Add from a repository** → `jamesgray-ai/handsonai-plugins` → **Install** |
| **ChatGPT** (paid plans) and Codex | In the **ChatGPT desktop app**: **Plugins → Add marketplace** → `jamesgray-ai/handsonai-plugins` → **Install Hands-on AI** (then works on the web and mobile too) |
| **Claude Code** | `/plugin marketplace add jamesgray-ai/handsonai-plugins` then `/plugin install handsonai@handsonai` |
| **Everything else** | [Download the skills as ZIPs](../../ai-workflow-framework/skills/#download-the-skill-zips) |

[→ See what's included](handsonai/) · [Step-by-step setup for every platform](../../ai-workflow-framework/skills/) · [Using Plugins in Claude Code](using-plugins/)

### What's inside

#### AI Workflow Framework — 5 skills

The five-step methodology for going from a workflow idea to a tested, live AI workflow. Say "continue my workflow" in a new chat: the skill works out the next step and either starts it or gives you the phrase to start it.

| Component | What it does |
|---|---|
| `analyze` skill | Find where AI can create value in your work and register each opportunity as a candidate workflow |
| `deconstruct` skill | Turn one workflow into Workflow Requirements: its goal, what every output must get right, its rules and checkpoints, and practice inputs |
| `design` skill | Design the AI workflow architecture and produce a Design Plan |
| `build` skill | Build the workflow from your approved Design Plan, task by task, check each part, and install it where it runs |
| `test` skill | Run the workflow on practice inputs and a new one, grade every requirement with proof, and take it live when you say yes |

#### Knowledge Graph — 1 skill

For modeling the work itself — clients, offerings, processes, people, tools, policies — as a graph the AI maintains.

| Component | What it does |
|---|---|
| [`building-knowledge-graph`](handsonai/#building-knowledge-graph) skill | Build your `knowledge/` knowledge graph — a guided interview finds the types and relationships of your work, then writes the schema, seeded pages, standing rules, and local `ingest` and `lint` skills |

#### AI Registry — 7 skills

For documenting and operating an AI workflow registry once you've built workflows worth tracking.

| Component | What it does |
|---|---|
| [`scaffolding-registry`](handsonai/#scaffolding-registry) skill | Stand up your `registry/` knowledge bundle — SCHEMA.md and real Business, Line of Business, Function, and Process nodes (Analyze adds the workflows) |
| [`naming-workflows`](handsonai/#naming-workflows) skill | Apply consistent naming conventions across your registry |
| [`writing-workflow-sops`](handsonai/#writing-workflow-sops) skill | Author standard operating procedures for AI-assisted workflows |
| [`writing-process-guides`](handsonai/#writing-process-guides) skill | Document multi-step processes for repeatable execution |
| [`indexing-registry`](handsonai/#indexing-registry) skill | Lint your registry bundle and regenerate REGISTRY.md and its visual dashboard — the derived views of your skills, agents, workflows, and apps |
| [`writing-ai-governance-policies`](handsonai/#writing-ai-governance-policies) skill | Drafts and reviews your company's AI governance policy: a short set of rules every AI workflow, skill and agent must meet, each with a named check, built on the eight governance practices (name, owner, process, building blocks, tests, SOP, operations, change management) |
| [`writing-governance-records`](handsonai/#writing-governance-records) skill | Writes one workflow's governance record: where it stands on each of the eight governance practices, with the evidence and a follow-up action for every gap |

#### Agentic Coding — 2 skills

For turning ideas into shippable feature specs before you write code.

| Component | What it does |
|---|---|
| `writing-vision-briefs` skill | Plan an app idea as a vision brief, then break it into epics and features tracked as GitHub issues |
| `writing-feature-prds` skill | Create a PRD with user stories, acceptance criteria, and a GitHub issue |

#### Building Skills — 3 skills

For building any Agent Skill well, on any platform, alongside your platform's own skill creator, for keeping the skills you have current, and for publishing them to your team.

| Component | What it does |
|---|---|
| [`applying-skill-best-practices`](handsonai/#applying-skill-best-practices) skill | Best-practice standards for building Agent Skills: reuse, scope, descriptions, content, settings, and test cases from your real examples |
| [`auditing-agent-skills`](handsonai/#auditing-agent-skills) skill | Audits your existing skills for retired models, broken references, stale facts, overlaps, missing test cases and registry gaps, with a proposed fix for each; changes nothing without approval |
| [`publishing-plugins`](handsonai/#publishing-plugins) skill | Publishes your skills and agents from your source repository to one or more plugins your teams install in Claude or ChatGPT, with ZIP files for Microsoft 365 Copilot and Gemini; you decide what goes into each, and every release gets a version number |

---

## 🔗 The Multi-Agent Example Plugin

A separate, deliberately small plugin containing **one complete multi-agent pipeline** — four specialist agents that research, write, edit, and publish a business article, coordinated by Claude Code with quality gates and a human approval step.

It is a **worked example, not a toolkit**. Install it to see how automatic delegation, subagent handoffs, `SubagentStop` and `PreToolUse` hooks, and a human-in-the-loop gate fit together in something that actually runs — then adapt the shape to your own work.

```
/plugin marketplace add jamesgray-ai/handsonai-plugins
/plugin install multi-agent-example@handsonai
```

| Component | Type | Role |
|-----------|------|------|
| [`ai-productivity-researcher`](multi-agent-example/#ai-productivity-researcher) | Agent | Finds case studies with quantified, sourced outcomes |
| [`tech-executive-writer`](multi-agent-example/#tech-executive-writer) | Agent | Drafts the article from the research dossier |
| [`hbr-editor`](multi-agent-example/#hbr-editor) | Agent | Produces the publication-ready revision plus an editorial memo |
| [`hbr-publisher`](multi-agent-example/#hbr-publisher) | Agent | Produces both deliverables and inspects its own output |
| [`editing-hbr-articles`](multi-agent-example/#editing-hbr-articles) | Skill | The editorial standards the editor loads |
| [`subagent-gate.sh`](multi-agent-example/#subagent-gatesh) | Hook | Validates each stage's artifacts before the agent may finish |
| [`publish-gate.sh`](multi-agent-example/#publish-gatesh) | Hook | Blocks publishing until a human approves |
| [`/hbr-article`](multi-agent-example/#hbr-article) | Command | Automatic delegation — Claude picks the specialists |
| [`/hbr-article-strict`](multi-agent-example/#hbr-article-strict) | Command | Deterministic — the same pipeline, explicit sequence |

**Why it is a separate plugin.** It ships hooks, which change how Claude Code behaves in your projects. Installing the Hands-on AI plugin should never silently do that, so this is its own explicit opt-in. Both hooks stay completely inert unless a pipeline run is in progress.

**Claude Code users** also need Anthropic's document skills for the Word output (`/plugin install document-skills@anthropic-agent-skills`). **Claude users** need nothing — it is already included.

[→ Read the full walkthrough](../../ai-workflow-framework/examples/autonomous-agent/)

---

## 🎨 Example Gallery

Looking for an agent that writes for executives? A researcher that scans AI news daily? A skill for prepping meetings? Templates you can copy and customize live in the [Example Gallery](../../use-cases/example-gallery/) — 7 agents, 5 skills, and 3 portable prompts adapted from real workflows.

These are not bundled in the plugin because they're scoped to specific personas, source lists, or industries. They're better as study material than installable defaults.

[→ Browse the gallery](../../use-cases/example-gallery/)
