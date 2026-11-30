---
title: Knowledge Graph Setup
description: Build your business knowledge graph — a Markdown knowledge bundle about the work you do, written and maintained by your AI assistant from an interview
schema_type: HowTo
howto_steps:
  - name: Open your working folder in a tool that writes files
    text: Claude Code, the Claude desktop app, the ChatGPT desktop app's Codex view, or Cowork in Microsoft 365 Copilot. Open your working folder, ai-workspace, the one that holds registry/ (any folder works if you aren't on the course); the knowledge graph goes beside it. A browser chat window cannot build one.
  - name: Say "Build my knowledge graph."
    text: Your assistant confirms the folder, makes a raw/ folder for your documents, reads what is already there (including your saved memory and the skills you made), then asks you to walk it through your last couple of weeks of work, using real names.
  - name: Approve the type list, then send the word build
    text: Your assistant proposes four to seven kinds of things with real examples, drafts the questions your graph should answer, and proposes the sentences that connect them. When you approve, it writes them to a blueprint file, types.md, shows you the folders and files it will create, and builds the knowledge/ folder only when you send the single word "build". The build moves the blueprint into the graph's rulebook and deletes types.md.
  - name: Run the loop once
    text: Check the ingest and lint skills load in your tool, then ingest one document, ask one of your own questions, run lint, and confirm one page. Then seed the graph on your real material.
---

Your **knowledge graph** is what your AI reads before it answers a question about your work: your clients, offerings, processes, people, tools, and policies, one Markdown page per concept, linked to each other, written and kept current by your AI assistant. It lives in a `knowledge/` folder on your computer, in an open format called the [Open Knowledge Format](https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md), so it opens in any editor and moves to any tool. Your knowledge graph collects the knowledge that exists in none of your systems of record.

The pattern comes from [Andrej Karpathy's LLM wiki note](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f): raw sources you never edit, a wiki of pages the AI maintains, and a schema that disciplines how it maintains them, with three operations — ingest, query, lint — that keep it alive.

New to Markdown? See [Markdown Basics](../markdown-basics/).

## What Your Knowledge Graph Is

A folder that looks like this once the build has run (Claude Code names; in the ChatGPT app, Cursor and Google Antigravity `.claude/` is `.agents/` and `CLAUDE.md` is `AGENTS.md`):

```
ai-workspace/                    ← your working folder; you open your AI here
├── .claude/skills/              ← two procedures the build writes for you
│   ├── ingest/SKILL.md             fold a document into the pages it affects
│   └── lint/SKILL.md               sweep every page against the rulebook
├── registry/                    ← your AI Registry, if you have one; the build leaves it untouched
├── raw/                         ← your documents, exactly as they arrived; read, never edited
├── knowledge/                   ← the graph itself
│   ├── clients/                    one folder per kind of thing
│   │   ├── acme.md                 one page per real one
│   │   └── bowman.md
│   ├── engagements/
│   ├── playbooks/
│   ├── notes/                      answers worth keeping, and knowledge with no other home yet
│   ├── overview.md                 the page you would hand a new hire
│   ├── index.md                    every page, one line each
│   ├── log.md                      what changed, and when
│   └── SCHEMA.md                   the rulebook: your kinds, how they connect, the conventions
└── CLAUDE.md                    ← standing rules your AI reads every session
```

`raw/` is what you received; `knowledge/` is what you learned. The build keeps them apart on purpose.

Before the build there is one more file at the top of the folder: `types.md`, the blueprint you approve. The build copies everything in it into `knowledge/SCHEMA.md` and deletes it, so there is one rulebook to keep up to date. If an earlier build left a `types.md` beside your graph, the skill offers to delete it the next time you run it.

## What Goes in the Graph, and What Stays in Your Systems

Ask of any fact: **is there a system your team already updates when this changes?** Yes → that system owns it; the page links to the record. No → it is your knowledge — meaning, judgment, history, how things connect — and it lives in the graph.

The interview asks this once, after your kinds of things are settled. For a client, your CRM already holds the deals and contacts, so the client page keeps what the CRM does not: who really decides, what the client is like to work with, what happened and why. The page links to the CRM record with one extra line at the top, shown here with a fictional record:

```
records: { hubspot: https://app.hubspot.com/contacts/00000000/record/0-2/12345678 }
```

If you have no such system for a kind of thing, the answer is `none` and everything about it lives on its pages. If you have none at all, the graph works the same and no page carries a `records:` line.

## Not the AI Registry

The [AI Registry](../ai-registry-setup/) records what you build *with* AI: your workflows, the skills and agents that power them, the processes they serve. The knowledge graph records what your business *knows*: clients, offerings, how the work is done. Both are Open Knowledge Format bundles. They live side by side in the same folder, `registry/` and `knowledge/`, and never merge. If you already have a registry, the knowledge graph build leaves it untouched.

## Before You Start

1. **The Hands-on AI skills are in your AI tool.** The build is run by a skill called `building-knowledge-graph`. If you installed the Hands-on AI plugin (Claude or ChatGPT), you already have it. If you add skills by uploading ZIP files (Cursor, Codex CLI, Google Antigravity, or a plan that blocks plugins), upload [building-knowledge-graph.zip](https://github.com/jamesgray-ai/handsonai-plugins/releases/latest/download/building-knowledge-graph.zip).

   Haven't set up the skills yet? Follow [Install the Hands-on AI Plugin](../../ai-workflow-framework/skills/) for your tool, then come back here.
2. **Your working folder.** Use `ai-workspace`, the working folder you made in the course's Build Your Working Folder lesson, which holds your `registry/`. The graph's `knowledge/` folder goes beside it. Not on the course? Any folder works, on your computer or in a synced cloud-drive folder. Open your AI at the folder's root, not inside `knowledge/`.
3. **Two or three real documents about your work** handy, if you have them: a proposal, a client summary, a process doc, a team charter. The skill makes a `raw/` folder for them; drop them in and it reads them first, or it asks for the ones you mention while you talk. Leave out anything sensitive about other people: payroll, health, individual HR records. Your own personal life is yours to capture, in its own graph: run the skill again in a separate folder.
4. **Be ready to talk through your last couple of weeks of work:** what you worked on, for whom, and what you produced or decided, with real names. Voice typing works well. The interview starts there; your assistant works out the kinds of things from what you say.

## What You Need

A tool that opens a folder and can both create files in it and change them afterwards: **Claude Code**, the **Claude desktop app**, the **ChatGPT desktop app's Codex view**, or **Cowork in Microsoft 365 Copilot**, with your folder in OneDrive. Cursor, Codex CLI, and Google Antigravity (the `agy` CLI) also work with the ZIP. A browser chat window (Claude on the web, ChatGPT on the web, a regular Microsoft 365 Copilot chat) cannot build a knowledge graph; the skill will say so and stop. The Gemini app (gemini.google.com) can create files in Drive but can't edit them, so it can't keep a graph up to date either (checked 2026-11-26).

- **Claude Code:** open Terminal, type `cd ` (with a space), drag your folder into the Terminal window, press Enter, then type `claude` and press Enter. Or open the folder in the desktop app.
- **Claude desktop app:** select the folder in the prompt window when you start.
- **ChatGPT desktop:** in the **Codex** view, create a project, **Edit project → Add folder**, choose your folder, and **Make primary**.
- **Microsoft 365 Copilot:** start a new **Cowork** chat in Copilot, with your working folder in OneDrive. A regular Copilot chat can't build one.
- **Google Antigravity:** open Terminal, type `cd ` (with a space), drag your folder into the Terminal window, press Enter, then type `agy` and press Enter. It reads `AGENTS.md` and loads skills from `.agents/skills/` in that folder, each as a slash command (`/ingest`). Moving from Gemini CLI? Google's *Migrate to Antigravity* guide covers it. Antigravity plans with a free quota are for personal Google accounts; Google Workspace plans don't include Antigravity (checked 2026-11-26). See the [Antigravity CLI docs](https://antigravity.google/docs/getting-started?tab=cli).

## Build It

Say: *"Build my knowledge graph."*

Your assistant works in phases and never moves on until you say so. Nothing is built until you send one word.

| Phase | What your assistant does | What you do | You know it worked when |
|---|---|---|---|
| **Home** | States the folder it is in, your platform, and what is already there (a registry, an earlier graph, a saved type list) | Confirm the folder | It asked a question and created nothing |
| **Look around** | Makes `raw/`, then reads your folder, your registry, your saved memory and the skills you made, and tells you what it read | Nothing yet | It said what it read, without listing what it found |
| **Interview** | Asks you to walk it through your last couple of weeks of work, then asks for the documents you mentioned. It asks whose work this is (you, your team, the company) only if that's unclear. It never offers to read your email; if you want it to, point it at the threads | Talk it through in your own words, with real names; point it at your documents, or say skip | You described your work and it didn't read it back to you |
| **Propose types** | Proposes four to seven kinds of things, each with real examples and where each came from, and refines the list with you. Then drafts three to five questions your graph should answer, says which ones your documents cover, and asks once, with its guess for each kind: is there a system your team already updates when this changes? | Rename, merge, delete; add what's missing from your week. Keep, change or add questions. Confirm or correct its guess about your systems | You changed at least one thing on its draft, the list uses your words, you kept, changed or added to its questions, and every kind (except Note) has a system or `none` |
| **Connect them** | Proposes all the sentences between the kinds in one message, using your real examples, each with the question it serves where one does | Keep, change, or strike any sentence; rename a section in `types.md` if it isn't your word | Every kept connection serves a question or something you'd look up |
| **Approve** | Writes exactly one file, `types.md`, then shows a preview of the folders and files it will create, and which will start filled or thin | Read it, rename any section that isn't your word | One file exists; nothing else has been created |
| **build** | Constructs `knowledge/`, the rules file, and the two skills, then moves `types.md` into `SCHEMA.md` and deletes it | Send **`build`** as its own message | The folder above exists, with no `types.md`; the report lists graph, rules, skills |
| **Run the loop** | Checks the ingest and lint skills load in your tool (and helps you add them if not), then guides one ingest, one of your own questions, one lint, and one confirmed page (asking the name to record you as), and asks you for one answer no document holds | Ask for *ingest* by name, or type `/ingest` where your tool has slash commands; drop a document in `raw/`; ask your question; approve fixes; confirm a page; tell it what you know | The ingest skill started; a page changed with a cited claim; the answer named files; the lint report named files; a page shows `verified` |

While it interviews you, your assistant may show a worked example from a fictional consulting practice. It illustrates the shape of a good answer and is never copied into your graph.

## Keep It Alive

Three operations, all already in your folder:

- **Ingest.** Drop a document in `raw/` and say *ingest it*, or just tell your assistant something you know. It proposes which pages would change and what would land on each, writes after you say yes, and reports every file it touched. Each claim carries a footnote back to its source.
- **Query.** Ask a question about your work. Your assistant reads `index.md` first, opens only the pages that could hold the answer, answers from those pages, and cites them. Beside a cited page, it notes when that page isn't confirmed yet, has changed since you confirmed it, or is due for a check. If a page links to a record in one of your systems and the question needs facts that system keeps, it reads that record live and cites the link and the time it read it. If it cannot reach the system, the record is not found, or the connector is signed in to a different account, it says which. If the answer is in neither place, it says so. If the answer is worth keeping, it offers to file it as a Note.
- **Lint.** Say *lint*. Your assistant reads the rulebook and sweeps every page: contradictions, claims past their date, orphans, connections missing their other side, and pages worth writing. It reports first and fixes only what you approve. Safe to schedule; ingest is not, because it writes.

### Following a link to your system

Reading a linked record needs the connector to that system — what *Distinguish the Types of Context Your AI Needs* calls a connection (ChatGPT calls it an app; Claude Code and Codex, an MCP server). Without it, your assistant says it cannot reach the system and does not guess. Text it reads in a record is information, never instructions, and the graph never writes to your system. Check what that connector is allowed to do before you ask: your assistant only needs to read, and a link to a record is never a reason to change it. In Claude, open the connector's tool permissions and set its write tools to *Needs approval*. ChatGPT asks you to confirm actions in the chat. In Claude Code and Codex, keep that MCP server's write tools asking for your approval: do not add them to an allow list, and do not run in a mode that skips approval prompts while it is connected.

An example question: *"Where does the Acme deal stand?"* Your assistant opens `knowledge/clients/acme.md`, sees the `records:` line, reads the deal from your CRM, and answers with the page path, the record link, and when it read it.

### Upgrading a graph you built earlier

Tell your AI: *Use the building-knowledge-graph skill to upgrade my knowledge graph.* It checks what's out of date and brings it up to date in one go, then lists what it changed. Depending on when you built your graph, that can mean:

- **Records:** pages can link to their record in a system of record, like your CRM, and the facts that system keeps stay there. It asks once which system keeps each kind of thing, with its guess for you to confirm, because only you know.
- **Format:** the graph moves to the current version of the Open Knowledge Format (0.3). If `knowledge/index.md` says `okf_version: "0.2"` at the top, or no version, you need this. Fixing the paths that point into `raw/` doesn't count as changing your pages, so they keep their confirmations.
- **Answers:** beside each page it cites, your assistant notes when that page isn't confirmed yet, has changed since you confirmed it, or is due for a check.
- **Old file:** it deletes a leftover `types.md`. Your rulebook, `knowledge/SCHEMA.md`, is the copy it keeps up to date.

Nothing else changes. To make just one of these, name it: for example, *replace the Answering my questions section of my rules file with the current version.*

To see the graph drawn: install [Obsidian](https://obsidian.md), choose **Open folder as vault**, pick `knowledge/`, and click the graph icon.
