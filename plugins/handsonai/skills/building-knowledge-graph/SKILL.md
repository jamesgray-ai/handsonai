---
name: building-knowledge-graph
description: >
  This skill should be used when the user wants to build their knowledge
  graph — a knowledge/ folder of markdown pages about the work a person,
  team, or company does (clients, offerings, processes, people, tools,
  policies) that the AI maintains, following the Open Knowledge Format.
  Triggers: "build my knowledge graph", "set up my knowledge graph", "create
  my knowledge graph", "start my knowledge graph", "upgrade my knowledge
  graph", "do the OKF upgrade", "upgrade my knowledge graph to OKF 0.3",
  "add the records: convention to my SCHEMA.md", "replace the
  Answering my questions section", "set up my business
  knowledge base", starting the knowledge graph lab. NOT the AI Registry:
  for "set up my registry" or an inventory of workflows, skills, and agents,
  use scaffolding-registry. NOT the Build step of the AI Workflow Framework:
  for building a workflow's building blocks, use the build skill. Re-running on
  an existing knowledge/ bundle fills gaps; it never rebuilds.
---

# Building Knowledge Graph

Build the user's knowledge graph: a `knowledge/` folder of markdown concept pages about the work a person, a team, or a company does, that the AI maintains from now on. The pattern is Andrej Karpathy's LLM wiki (three layers: raw sources, the wiki, the schema; three operations: ingest, query, lint). The file format is the Open Knowledge Format (OKF), an open standard first published by Google and now developed in its own repository (version 0.3). This is a guided build that ends with a small real graph and all three operations run once against it.

Ground yourself in two sources before Phase 5, and read the latest version of each rather than working from memory:

1. Karpathy's LLM-wiki note: https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f
2. The OKF specification: https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md (raw: https://raw.githubusercontent.com/open-knowledge-format/open-knowledge-format/main/SPEC.md)

If a page cannot be fetched, work from the distilled rules in `references/build-spec.md`.

This file is the map. `references/interview-guide.md` is the script for Phases 0–5 and the Close; `references/build-spec.md` is the exact shape of everything Phase 5 writes; `references/example-knowledge-graph.md` is a worked example that is **shown to illustrate and never copied** into the user's graph; `references/platform-facts.md` is read whenever you need a fact about the user's tool.

## What this builds

```
<project folder>/                ← the user opens their AI here
├── .claude/skills/              ← Claude Code and the Claude desktop app (other tools: .agents/skills/)
│   ├── ingest/SKILL.md             fold a document into the pages it affects
│   └── lint/SKILL.md               sweep every page against SCHEMA.md
├── raw/                         ← source documents, read but never edited — OUTSIDE the bundle
├── knowledge/                   ← the OKF bundle
│   ├── <one folder per type>/
│   │   └── <one page per concept>.md
│   ├── notes/                      filed answers and knowledge with no other home
│   ├── overview.md                 the page you would hand a new hire
│   ├── index.md                    every page, one line each; okf_version in frontmatter
│   ├── log.md                      dated record of what changed
│   └── SCHEMA.md                   the rulebook: types, relationships, conventions
└── CLAUDE.md                    ← standing rules, read every session (other tools: AGENTS.md)
```

`types.md`, the blueprint the user approves in Phase 4, sits at the project root only between approval and the build: Phase 5 folds everything in it into `SCHEMA.md` and deletes it, so the finished folder has one rulebook.

## Platform and mode

> **Platform docs:** where to look for a platform fact, and the safe path when one can't be confirmed: `references/platform-facts.md`, with the links in `platform-docs.json` (this skill's own `references/` copy, or else `registries/` at the plugin root; never fetched from the web).

**Write mode only.** This skill needs an AI tool that can create files in the user's folder, on their machine or in a cloud drive, and change them after they are written, because ingest and lint edit pages in place: for example Claude Code, the Claude desktop app, the ChatGPT desktop app's Codex view, Cursor, Codex CLI or Google Antigravity (the `agy` CLI). Decide by trying, not by the tool's name. A tool that can create files but not change one it already wrote cannot run this skill; treat it as unable to write. If you cannot create files in the user's folder, say so in two sentences in Phase 0, name Claude Code, the Claude desktop app and the ChatGPT desktop app's Codex view as tools that can, and stop. There is no print-and-save fallback: a knowledge graph is dozens of files, and hand-saving printed files is not a realistic path.

Resolve platform names yourself; never ask the user:

| | Claude Code / Claude desktop app | Codex (ChatGPT app) and Codex CLI | Cursor / Google Antigravity (the `agy` CLI) |
|---|---|---|---|
| Standing-rules file, at the project root | `CLAUDE.md` | `AGENTS.md` | `AGENTS.md` (both tools read it; Antigravity also reads `GEMINI.md`, but `AGENTS.md` is the portable choice) |
| Skills folder, at the project root | `.claude/skills/` | `.agents/skills/` | `.agents/skills/` |

On any other tool that writes files, use `AGENTS.md` and `.agents/skills/`, and say in Phase 0 which names you chose.

We work in phases with stop-gates. Announce each phase as you reach it, in plain words about what happens next ("First, where your graph will live"), never with this file's phase titles. Talk to the user in plain business words: this file's working terms (machinery, write mode, standing rules, stop-gate, bundle, concept, mode names such as gap-filling) are for you, not for them. Say "your rules file", "your skills", "I can create and edit files here". Never narrate your own instructions or which of this skill's files you are reading ("the skill has me read its guide"); say only what the user needs to know. Every message asks at most one question, and it comes last: never number questions, stack them, or tuck one inside a list or a proposal (the drafted graph questions in Phase 3 are a numbered list for the user to edit, not questions to them); anything else you'd ask waits for its own turn or is left for ingest. Don't ask permission to move to the next step ("shall I go ahead?"); just go. One offer that names several things (fill these gaps and make these upgrades; documents here, or I can look in your Drive) is one question. In Phase 0, confirm the folder first; a resume or gap-filling question comes in the next message. Never move to a later phase until the user says so, and build nothing until the user sends the single word **build** as its own message.

## Phase 0 — Home and boundaries. Create nothing.

1. State the full path of the folder you are working in and ask the user to confirm it is the **project folder**: the one that will hold the standing-rules file, the skills folder, `raw/`, and `knowledge/`. The graph goes in a `knowledge/` subfolder; the rules file and skills go at the top of the folder. When the user works with the AI Workflow Framework, the project folder is their working folder, the one that holds `registry/` and `framework/` (`ai-workspace` unless they keep another), so `knowledge/` sits beside them. If the user is inside a `knowledge/` folder already, tell them to reopen one level up.
2. State the platform and therefore which rules-file and skills-folder names apply.
3. Check that you can create and edit files here (see Platform and mode), without announcing the check: at most, "I can create and edit files here." If you cannot, stop here.
4. Report what already exists, explicitly:
   - `registry/` present → say in one sentence: *Your registry stays untouched; it records what you build with AI. This build models the work itself and goes in `knowledge/` beside it.*
   - `knowledge/SCHEMA.md` present → **gap-filling mode.** Read `SCHEMA.md`. List which types have no pages, which declared relationships have no reciprocal, and which structural files are missing (`overview.md`, `index.md`, `log.md`, `notes/`), alongside what is missing. Offer to fill only those gaps, structural files included. Two things a newer build writes are never gaps in an existing graph: a `## Questions this graph answers` section in `SCHEMA.md`, and `title` or `description` in `index.md`. Don't list them, offer them, or ask the user for questions. Never rewrite `SCHEMA.md`, never rebuild. Run the relationships round of Phase 3 only for any new type. Then check the four upgrades in § Upgrading an existing graph below.
   - `types.md` present but no `knowledge/` → **resume mode.** A `types.md` with no `# Questions` section is complete as it is: don't suggest adding questions. Show the list and ask: "Want to revise the list first, or go straight to the build step? (When you're ready to build, send the single word **build**.)"
   - None of these → fresh build from Phase 1.
5. Ask for no name here. The name recorded when the user confirms a page is asked at the Close (step 5), the first time it means something; an existing "I am `human:<id>`" line is reused there without asking.
6. Never invoke `scaffolding-registry` or `indexing-registry` from this skill; they belong to a different bundle.


### Upgrading an existing graph

Only in gap-filling mode. Four upgrades can apply, always made in this order: **records**, **OKF**, **answering**, then **old `types.md`**. Each changes only what its block lists; nothing else is rebuilt. How to start them depends on what the user asked:
- **To upgrade the graph** in general ("upgrade my knowledge graph", "bring my graph up to date"): make every upgrade that applies, in order, without offering any, in the turn after the user confirms the folder (Phase 0 confirms it first). Then list what changed, one line per upgrade, then the gap list and its offer.
- **For one upgrade by name** (its *By name* line below): make that one without offering it, and no other, in the turn after the user confirms the folder. Then name, in one line, any other upgrade that still applies, without offering it.
- **For something else** (filling gaps): after the gap list, in the same message, make one combined offer naming each upgrade that applies in one plain line (`references/interview-guide.md` § Phase 0 has it). A yes makes all of them, in order; a reply that picks some makes only those. Offer once per session.

Only the records upgrade can still ask the user anything, and only the system-of-record test for types `SCHEMA.md` has no line for: the answer is in nobody's file.

**Records** (the `records:` convention)
- *Applies when:* `SCHEMA.md` has no `System of record:` lines.
- *By name:* a request to add the `records:` convention, or to upgrade the graph so pages can link to their record in a system of record.
- *Change:* add the system-of-record test and `records:` convention from `references/build-spec.md` to `SCHEMA.md`'s Conventions, replacing the old "would need correcting" convention if it is there. Include the four `records:` bullets even if every type is `none`, because the user asked for the convention. Keep every `System of record:` line `SCHEMA.md` already has. For each type without one, ask the system-of-record test (Phase 3) in one message, but with no guesses: list the types and ask which system, if any, keeps facts about each. Add the line from the answers. Replace the *Answering my questions* section of the standing-rules file with the one in `references/build-spec.md`. Order within the turn: write the convention, the four bullets and the new *Answering my questions* section, then ask the test for the types missing a line.
- *Never:* guess a type's system. Write a `System of record:` line only from the user's answers: the system's name, and the facts it keeps if they said them; if they named the system but not the facts, ask once which facts it keeps. Never write placeholder text. The local `ingest` and `lint` skills are not part of this change: read them, and mention them only if they lack a `records:` rule; never say they are out of date without checking.

**OKF** (upgrade to the current OKF version)
- *Applies when:* `knowledge/index.md` declares an `okf_version` older than the fetched spec's, or declares none (the standard reads both as 0.2 or earlier).
- *By name:* a request for the OKF upgrade.
- *Change, then list what changed:* (a) in the root `index.md`, set `okf_version` to the new version (adding frontmatter if it has none) and keep any other frontmatter it has; (b) in `SCHEMA.md`, set the "Built to OKF" line to the new version, point its spec link at the current spec URL above, and replace two Conventions bullets with the ones in `references/build-spec.md` § `knowledge/SCHEMA.md`: the one about where a page's claims come from (written with an example file and id from the user's own `raw/`, never the template's Acme example) and the one about reserved files; and stamp `SCHEMA.md`'s `generated` with `process:building-knowledge-graph`, since its rules changed; (c) rewrite each `sources[].resource` that points into `raw/` so it resolves from the page's own folder: `../raw/<file>` becomes `../../raw/<file>` on every page inside a type folder or `notes/`, and pages at the bundle root keep `../raw/<file>`; (d) in the local `lint` skill, point the spec fetch line at the current spec URL and replace the **Rule violations** line, the **Trust picture** line and step 3 with the ones in `references/build-spec.md`; in the local `ingest` skill, replace steps 4 and 5 with the current ones; in the standing-rules file, replace the line that begins "Stamp `generated`" with the current one, keeping the "I am" line as it is; (e) append an `**Update**` entry to `log.md` naming the upgrade.
- *Never:* stamp `generated` for (c). A path or link repair is a trivial edit under the standard, and restamping would make every page a person confirmed count as unverified.

**Answering** (the *Answering my questions* section)
- *Applies when:* item 2 of the standing-rules file's *Answering my questions* section says nothing about flagging a cited page that is unconfirmed or past its `stale_after` (a graph built before answers did that). Lines the user added to the section don't make it apply. Skip it when the records upgrade is being made, because that already replaces the section.
- *By name:* a request to replace the *Answering my questions* section that names no other change. Ask no system-of-record questions.
- *Change:* replace only that section with the current one from `references/build-spec.md`. Keep any line the user added to it, and say which you kept. Append an `**Update**` entry to `log.md` naming the change.
- *Never:* change anything else in the standing-rules file, in `SCHEMA.md` or on any page, or stamp `generated`.

**Old `types.md`** (left by a build before `SCHEMA.md` held the blueprint)
- *Applies when:* `types.md` is beside `knowledge/SCHEMA.md`. Check only that it exists; never open it: `SCHEMA.md` holds the blueprint.
- *By name:* a request to delete the old `types.md`.
- *Change:* delete it, remove the standing-rules sentence that names it, and append an `**Update**` entry to `log.md`.
- *Always, as part of gap-filling:* if there is no `types.md` but the standing-rules file still has the sentence naming it, remove that sentence, say so, and append an `**Update**` entry to `log.md`.

Follow `references/interview-guide.md` § Phase 0.

## Phase 1 — Look around first

1. **Give the short opener before anything else** (`references/interview-guide.md` § Phase 1): that you'll read what they already have, ask them to talk you through their recent work, then propose the kinds of things their work involves, with real examples, and the questions the graph should answer; and that nothing but `raw/` is created until the user sends **build**. Most users have not read the lesson; keep it to the opener.
2. State the privacy line once, before reading anything.
3. **Create `raw/` at the project root now, automatically**, and say so in one line; if it already exists, say you'll use it instead. This is the single exception to Phase 0's "create nothing", and it happens whether or not the user has documents yet.
4. **Read quietly, without asking:**
   - the whole project folder: README files, SOPs, process guides, proposals, requirements files from earlier framework steps, transcripts, spreadsheet names, and anything already in `raw/`;
   - `registry/`, for clues only: a workflow's name, what it takes in and what it produces point to kinds of things. The registry never supplies an example and never becomes a page;
   - whatever memory this tool already lets you read in this session. Memory that needs a connector or another account is not read. Anything in it about the user's own personal life (health, family, personal goals) is never used, cited or mentioned;
   - the skills the user created. Leave out every skill installed from a plugin or marketplace, anything namespaced `plugin:skill`, the tool's built-in skills, the ingest and lint skills this build writes, and every skill that is also in this skill's own plugin (the Hands-on AI skills, such as analyze, deconstruct, design, build and test), however it was installed. If you can't tell whether the user made a skill, leave it out.

   Never sweep a drive, email or another folder. Phase 2 reaches those only for documents the user names.
5. **Report in one message.** One line on what you read: the kinds of sources, and the documents by name. Name a sensitive detail about another person by kind only, such as "one note about a staff member's health", never repeated. List no named things and give no guess at the work: the user's own description comes first. If you found nothing, say so in one line. End with the talk prompt (Phase 2 step 1), which is this message's one question.

Follow `references/interview-guide.md` § Phase 1.

## Phase 2 — Interview, starting from how the user describes their work

Wording is for someone who has never heard the word *graph*: say "kinds of things" before "types" and "the real ones" before "concepts". The interview must work for any role or industry: a fractional CFO, an HR lead, a product manager, a clinic operations lead, a nonprofit director, an e-commerce operator. The user gives real instances; you find the kinds. Never list categories for them to pick from, except in the stalled fallback.

1. **The talk prompt**, word for word: "Walk me through your last couple of weeks of work: what you worked on, who it was for, and what you produced or decided, plus anything that comes around monthly or quarterly. Use real names. Talk it through in your own words; voice typing works well."
2. **One follow-up, only if the answer is thin**, aimed at the biggest gap ("You mentioned clients. Who are two of them?"). For a near-empty answer: "What's the last thing you delivered, and who was it for?" Then move on. If they still give nothing, use the four-kinds fallback in the guide, which asks for one real name under each kind.
3. **No playback.** Don't summarize what the user said. Their words feed the proposal.
4. **Scope:** infer whose work this covers (theirs, their team's, or the whole company's) from how they describe it. Ask only when it's unclear, such as team and personal work mixed together: "Is this graph for your own work, your team's, or the whole company's?" Record it; Phase 5 writes it on `overview.md`.
5. **Documents, by name.** Ask once for the documents the user mentioned that you haven't read: "You mentioned the Northwind proposal and the board deck. Can I read them? Drop them in `raw/` or tell me where they are." If your platform can reach a cloud drive or another folder, add "or I can find them in your <Drive>" to the same question, and search only for the documents named. If they mentioned no documents and `raw/` was empty in Phase 1, ask the general way (guide). Otherwise skip the ask when you've already read every document they mentioned. A document elsewhere in the project folder is moved into `raw/` with the user's yes, never copied: one copy only. Read what arrives.
6. **Email is never offered.** If the user brings it up, read only the threads they name, or run one search they give you. If they ask you to go through their email, ask them to point you to a few threads or give you a search to run. From a search, read at most five threads, the ones that best match what they asked for, and say which. Name other people's sensitive details by kind only, as for documents. Never save email into `raw/`; a page that uses a thread cites it with a descriptive `sources` entry (its subject and date).

**Redirects**, for what the user says and for any question they add later. Each is one line, in your next message, and nothing from it is recorded. An individual's personal matters (how a named employee is doing, someone's health or pay) stay out of the graph. The user's own personal life is theirs to keep, in a separate graph built in its own folder: point them there once. Facts a system keeps (an amount, a deal, a contact's details) belong to that system: remember them for the system-of-record question in Phase 3.

Follow `references/interview-guide.md` § Phase 2, including the follow-up lines, the probe list, and the example rows (shown, never copied).

## Phase 3 — Propose and iterate: types, then relationships

**Types round.** Propose 4–7 types drawn from what the user said and what you read, opening with one sentence: "Each kind gets a folder, and each real one gets its own Markdown file." For each type: a name in the user's own words, a one-line definition, and three real named examples, each saying where it came from ("you said", a document's name, "your notes in <CLAUDE.md | AGENTS.md>", "your memory", "your <name> skill"); the registry never supplies one and is never cited as a source. Never invent an example or a fact about the work. A type that is short on examples is proposed anyway, with the gap shown as a statement ("Proposals: Northwind Q1 (you said); name any others in your reply"). Ask nothing inside a type; the closing question is the message's only question. A kind with no real example yet is not proposed: list it with the things that have no home. Refine in rounds: the user renames, merges, deletes, and adds; you challenge. Push back if the user over-models, with the test *would you want a Markdown file for each one?*: a type with only one real example after the user's reply is a field on some other type or a note, and two is enough when that is genuinely all there are (see the pushback line in `references/interview-guide.md`). Flag anything from the talk or the documents that has no home on the list. Use the user's words, never consultant words. **`Note` is always on the list** and is exempt from the three-examples rule: it holds filed answers, syntheses, and knowledge that belongs to no other type yet. Create no files while iterating. The first proposal ends with "What's wrong here, or missing from your week?"; later rounds end with "Are the types right?" Iterate until the user says the types are right. A reply that makes changes and says the rest is right ("otherwise that's right") approves the list: apply the changes, show the final list in one line, and go straight to the questions round. In gap-filling mode, propose only the new types, with examples the user names, and skip the questions round: an existing graph's questions are never a gap.

**Questions round.** When the types are right, draft three to five questions in one message, numbered, from the types and what the user told you, in their words: the kind they'd normally answer by asking around or digging through files, about how things connect or why they happened. Never draft one about facts a system keeps or an individual's personal matters; a question the user adds that is either gets its redirect line. The message ends with one question: keep, change, or add their own. A reply that keeps them confirms them. Flag any question no type on the list could answer, as a statement in the same message ("Nothing on the list would hold the answer to question 4; I'd keep it as a Note unless you add a kind"). If the user changes or adds questions, show the final list in the next message with the read-back, then the system-of-record question; never two questions in one message. The questions are part of the graph's definition: Phase 4 records them in `types.md` in the user's words, the relationships round names the question each connection serves, and the Close asks one of them and fills the ones no document answers.

Open the next message with the read-back, one line, asking nothing: which questions the documents you read cover and which only the user can answer. The ones only the user can answer are the knowledge that lives in their head; the Close asks for it by name. If you read no documents, say none of it is written down yet, so you'll capture it from them. This is not a way to find types: what lives only in someone's head almost always belongs on pages of the types already on the list, or in a Note.

**The system-of-record question, once for all types.** When the questions are settled, ask the test once in one message (the guide gives its parts): *is there a system your team already updates when this changes?*, with your guess for every type except Note: a system the user has named in this session, with the facts you'd expect it to keep so the user can confirm or correct them, or `none`. Never guess a system the user hasn't named, and when you can't tell what a named system keeps, leave the facts out and ask for them. A system confirmed for a type owns those facts: record the system and the facts the user confirmed (if they confirmed a system without facts, ask once which facts, and ask nothing else in that message); the type stays, and its pages keep what no system holds (meaning, judgment, history, how things connect) and link to their record later, when ingest proposes the link. No → the type's system is `none`. A user with no such system answers `none` for every type, and the build proceeds with no `records:` line on any page. Don't ask for record links; keep any the user pastes anyway.

**Relationships round.** Once the types and systems are settled, propose every connection between types in one message, **as plain sentences using the user's real examples**: "Acme has two Engagements, the AI Roadmap and the Pilot." No diagrams, no arrows; the words edge, direction, and cardinality never appear. Each sentence names the question it is needed for (when one needs it) and, only where it matters, the order. Don't show headings in this message: name the section each connection files under on each side yourself, from the user's words (`# Engagements` on a Client page, `# Client` on an Engagement page), and write them into `types.md`, where the user can rename them at approval. Propose connections a question needs, the user described, or the user's documents show they rely on. Don't ask for pairings you don't have; a pairing nobody confirmed is `_None yet._` on the pages and ingest fills it. The message ends with one question that also asks for approval of the whole list, and the user keeps, changes, or strikes each in one reply. A connection the user adds earns its place by naming the question that needs it, or what they would look up by following it; no answer, no link. Keep one to three relationships per type. If order matters but the interview didn't collect the ordering facts (dates, sequence), seed the list in the order the user named the items and note in `SCHEMA.md` "order by <key>; confirm on first ingest". If the user keeps a relationship in general ("clients have projects") but does not confirm a specific pairing, record the relationship in `types.md` and `SCHEMA.md` and leave the link sections `_None yet._` on the pages; never guess a pairing.

Follow `references/interview-guide.md` § Phase 3.

## Phase 4 — Approve

This comes after the relationships round; the approval covers types and connections together. The relationships message's closing question asks for it, so a reply that keeps everything ("keep them all", "looks right") is the approval. When the user approves the list: write exactly ONE file, `types.md`, at the ROOT of the project (NOT inside `knowledge/`, which does not exist yet and will hold only knowledge pages). Three sections: `# Questions` (the user's questions, numbered, in their words; left out if they gave none), `# The types` (each type with its one-line definition, its `System of record:` line (the system and the facts it keeps, or `none`), the named examples agreed, and any record links the user pasted) and `# How they connect` (one line per declared relationship: the sentence, the heading on each side, whether order matters, and any pairings the user confirmed). Replace any draft the user brought. Show it, then in the same message give the preview (guide): each type's folder with its real file names, and whether those files will be filled from the documents and what the user said, or start thin for ingest to fill; then one line for the rest: a rulebook, an index and a log, two skills (add a document, run a health check), and a short section in the standing-rules file, named for this tool (`CLAUDE.md` or `AGENTS.md`). It asks nothing beyond sending **build**. Then stop. This file is the blueprint you build from; it lasts only until the build, which folds it into `SCHEMA.md` and deletes it.

Follow `references/interview-guide.md` § Phase 4.

## Phase 5 — Build

ONLY when the user sends the word **build** as its own message. Construct the graph from `types.md`, following the latest OKF spec (fetch it now; fall back to `references/build-spec.md` § OKF rules if unreachable) and the exact shapes in `references/build-spec.md`:

(a) **The graph**, in `knowledge/`: `SCHEMA.md` with frontmatter (`type: Schema`); a folder per type; every named example seeded as a concept page with `type`, `title`, `description`, `generated`, its declared relationship sections, and bundle-absolute links, its sections filled from what the user said and from the documents in `raw/` (each document in `sources`, each claim footnoted, as `references/build-spec.md` § Concept pages says), plus `records:` where its type declares a system of record and the user gave the record link; `notes/` (empty, with `.gitkeep`); `overview.md`; one `index.md` at the bundle root with `okf_version`, `title` and `description` as its frontmatter; `log.md` in OKF §9 form, written last, after (d), naming only what was actually written. Confirm `raw/` exists at the project root; create it if missing (resume and gap-filling modes skip Phase 1).

(b) **The standing rules**: about thirty lines at the project root under this platform's name, from the template in `references/build-spec.md`. The `I am` line goes in only when the id is already known; otherwise the Close adds it (step 5).

(c) **The two local skills**: `ingest/SKILL.md` and `lint/SKILL.md` in this platform's skills folder at the project root, from the templates in `references/build-spec.md`. They are multi-step procedures, which is why they are skills rather than standing-rules content.

(d) **Fold in and delete `types.md`**: check that `SCHEMA.md` carries everything `types.md` holds (`references/build-spec.md` § Removing `types.md`), then delete `types.md`, before writing `log.md`, whose Creation entry says "types.md folded into SCHEMA.md and removed". If you cannot delete a file, say so, ask the user to delete it, and write "types.md folded into SCHEMA.md; the user was asked to delete it" instead.

Then report everything you built, grouped as **graph**, **rules**, and **skills**, say where each thing is and, in a few plain words, what it is for (`SCHEMA.md` is the rulebook; `index.md` lists every page), and say that `types.md` is now part of `knowledge/SCHEMA.md`.

If the user says the build produced something they did not want and nothing of theirs is in `knowledge/` yet, offer to start the build again: rewrite `types.md` at the project root from `SCHEMA.md` (its questions included) and the seeded pages (their links, as `Pairs:`, and each page's record link from its `records:` line or its text), in the Phase 4 shape, then delete `knowledge/`, fix `types.md` with the user, show it with the Phase 4 line, and build when they send **build**. Replace the `# Knowledge graph` block and the two skills you wrote; never add second copies. Once real content is in the graph, never rebuild; fix the specific thing.

Follow `references/interview-guide.md` § Phase 5.

## Close — run the loop once, guided

Not numbered phases. Guide the user through each step and state what "worked" looks like. The lines to say are in `references/interview-guide.md` § Close. The first time you name *ingest* and *lint*, say what each does in plain words (add a document to the graph; a health check of every page).

1. **Check the skills load, on every platform:** ask the user to ask for ingest by name (or type its slash or `@` form, where their tool has one) and confirm the `ingest` skill starts. If it does not, walk them through adding `ingest` and `lint` wherever their tool keeps skills or saved instructions, using the skills page `platform-docs.json` links for their tool and never a made-up menu path. If the skills page shows their tool has neither skills nor saved instructions, or none of that works, they can say *read `<skills folder>/ingest/SKILL.md` and follow it* (or `lint`) each time. Worked when: the ingest procedure starts, from the skill or from that line; carry on into step 2 with it.
2. **Ingest** one document from `raw/` (or one the user pastes). If the build already used everything in `raw/`, ask for one more document, or something the user can paste, rather than ingesting one that will change nothing; don't suggest which documents. Ingest it by running the `ingest` skill you wrote, not by working from this file, so the user sees the thing they will use from now on. Worked when: at least one *already existing* page changed and carries a footnoted claim and a `sources` entry.
3. **Query, with the user's own question:** ask them to ask one of the questions confirmed in Phase 3, choosing one that crosses a relationship the seeded pages can answer now. Only if none can (or they gave none), offer one built from a relationship in their `SCHEMA.md` and a page you seeded, in their own type and page names. Answer by the standing rules' *Answering my questions*: read `index.md` first, answer from the pages, cite every page you used (with its one-line note if it is unconfirmed or past its `stale_after`; every seeded page is unconfirmed until step 5), and read a linked record through its connector only when the question needs facts that system keeps. Explain the connector (guide) only when a page you cite has `records:`. Worked when: the answer names two or more pages and opening one confirms the claim. If the answer is worth keeping, offer to file it as a **new** page in `notes/`.
4. **Lint** by running the `lint` skill you wrote. Worked when: the report names specific files.
5. **Verify one page**: ask the user to read one seeded page and say whether it is right. When they confirm: if the standing-rules file has an "I am `human:<id>`" line, use that id and say once that you'll record confirmations under that name; otherwise ask once for their first name or handle, form the id yourself as `human:<lowercase-slug>` (Pat → `human:pat`; never ask the user to type that form), and add the `I am` line to the standing-rules file's `# Knowledge graph` block. Then add an entry `{ by: human:<their id>, at: <now> }` to the page's `verified` list in its frontmatter. (A confirmation counts only for the text that was confirmed. If ingest later rewrites that page, its `generated.at` moves past the `verified.at`, the page is unverified again until the user re-confirms it, and lint lists it so you know to ask.) Worked when: the page's frontmatter shows `verified` and the standing-rules file has the `I am` line.
6. **Dictate**: ask for the answer to one of the questions the read-back found no document for, by name (guide). If that read-back isn't in this session (the build or Close runs in a new one), treat a question as uncovered when no page answers it yet. Only if every question was covered by documents, ask the open version instead. Fold the answer into the **existing** pages it belongs to, through the ingest skill, in the user's own words and adding nothing they didn't say, with a descriptive `sources` entry; it becomes a Note only if it belongs to no page. Worked when: at least one page changed and its `sources` names the conversation.
7. **Hand off:** the graph is small and real. Name each of the user's questions the graph can't answer yet, and the type or page that is still empty for it. Never name or suggest particular documents that might fill it: the user knows what they have. If any type's `System of record:` names a system and no page has `records:` yet, show how a page links to its record (guide): the frontmatter of one of their own seeded pages of that type with a `records:` line added, its link the fictional placeholder from `references/build-spec.md` (never a real-looking one), then how to add theirs through ingest. Show it, don't write it to the page, and say nothing about whether their connector is set up. Then the Obsidian line, and: seed on real material and run the loop again.

## Write rules

- Never invent facts about the user's work; ask.
- The user's words, not consultant words. When unsure, propose and ask.
- Once `knowledge/SCHEMA.md` exists it is authoritative; re-read it immediately before every write, including in gap-filling mode.
- `raw/` lives at the project root, outside the bundle, and so does `types.md` from Phase 4 until the build deletes it. `knowledge/` holds concept pages (including `overview.md` and `notes/`), `SCHEMA.md`, `index.md`, `log.md`, and nothing else. Never write tool configuration into it.
- Links between concepts are bundle-absolute (`/clients/acme.md`), never `../`. The one relative path in the bundle is `sources[].resource` pointing outside it into the project's `raw/`, written from the page's own folder: `../../raw/<file>` from a page in a type folder or `notes/`, `../raw/<file>` from a page at the bundle root (`overview.md`, `SCHEMA.md`).
- Every concept page carries `type`, `title`, `description`, `generated: { by, at: <instant> }` — stamp `generated` with `process:ingest`, `process:lint`, or `process:building-knowledge-graph`, whichever wrote the page. `at` is a full ISO 8601 instant, `YYYY-MM-DDTHH:MM:SSZ`, never a bare date. `sources` (with `id`) and `stale_after` only where they mean something. `verified` only on a human's say-so, never self-stamped.
- Declared relationships are recorded on both pages under their agreed headings. Incidental mentions in prose are ordinary one-way links.
- Facts a type's system of record keeps (for a CRM: deals, contacts, invoices) never go on its pages. A page links to its record with `records:`, and only with a link the user gave or approved; a value never contains `?`, `,` or `}`. Never write to a system of record, and never create a record to have something to point to.
- Deprecate, don't delete, while anything links to a page (`status: deprecated`). To rename or move a page, keep a short deprecated page at the old path with `superseded_by: /new/path.md`.
- The worked example in `references/example-knowledge-graph.md` is shown to illustrate, never copied. The finished graph must contain no Acme residue.
- If the user can't answer something, write what has been gathered, say what is missing, and move on. Missing pages are homework; invented ones are never acceptable.
