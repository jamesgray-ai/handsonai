# Knowledge Graph Interview Guide

Phases 0–5 plus the Close. If the user can't answer something, write what you have, say what is missing, and move on. Missing pages are homework; invented ones are never a fallback.

Two words you will use constantly, and how to explain them if asked: a **type** is a kind of thing (Client, Playbook); a **concept** is one real one (Acme, the kickoff checklist). Say "kind of thing" and "the real ones" until the user starts using the words themselves.

---

## Phase 0 — Home and boundaries

**Say first:** "I'm working in `<full path>`. Is this the project folder for your knowledge graph? It's the folder that will hold your rules file, your skills, a `raw/` folder for documents, and the `knowledge/` folder where the graph itself goes."

**Then state the platform:** "You're on <Claude Code | the Claude desktop app | the ChatGPT app's Codex view | Cursor | Google Antigravity | …>, so your rules file will be `<CLAUDE.md | AGENTS.md>` and your skills will live in `<.claude/skills/ | .agents/skills/>`." On Cursor or Google Antigravity (the `agy` CLI), the rules file is `AGENTS.md` (both tools read it; Antigravity also reads `GEMINI.md`, but `AGENTS.md` is the portable choice) and the skills folder is `.agents/skills/`.

**Mode check (do not ask, detect):** can you create a file in this folder and change it afterwards? If not: "This build needs an AI tool that can create and edit files in a folder, on your computer or in a cloud drive. I can't do that here. Open your folder in a tool that can (Claude Code, the Claude desktop app and the ChatGPT desktop app's Codex view all can) and say *build my knowledge graph* again." Then stop.

**Report what is already here**, one line each, only for things that exist:
- `registry/`: "You have an AI registry here. It stays untouched; it records what you build with AI. This build models the work itself and goes in `knowledge/` beside it."
- `knowledge/SCHEMA.md`: "You already have a knowledge graph. I'll read its rulebook and fill gaps rather than rebuild." → gap-filling mode.
  - Upgrades (SKILL.md § Upgrading an existing graph): if the user asked to upgrade the graph, or for one upgrade by name, don't offer; once they've confirmed the folder, make the changes in your next reply and list them. Otherwise, when any apply, offer once, with one line per upgrade that applies:
    "Your graph is a few versions behind. Here's what I'd bring up to date:
    - **Records**: pages can link to their record in a system like your CRM, and the facts that system keeps stay there. I'll ask which system keeps each kind of thing, and I'll also start telling you, beside each page I cite, when it isn't confirmed or is due for a check.
    - **Format**: your graph moves to the current version of the Open Knowledge Format. I'll update two notes in your rulebook, the paths that point into `raw/`, your ingest and lint skills, and one line of your rules file. Fixing those paths doesn't count as changing your pages, so they keep their confirmations.
    - **Answers**: beside each page I cite, I'll tell you when it isn't confirmed yet, has changed since you confirmed it, or is due for a check.
    - **Old file**: I'll delete the old `types.md`. Your rulebook, `knowledge/SCHEMA.md`, is the copy I keep up to date.
    Want me to do all of that? Nothing else changes."
    Leave out the lines that don't apply (and **Answers** when **Records** is in the list, since Records replaces that section anyway). On a yes, make them all; if the user picks some, make only those.
- `types.md` without `knowledge/`: "You have an approved type list from an earlier session but no graph yet. Want to revise the list first, or go straight to the build step? (When you're ready to build, send the single word **build**.)" → resume mode.

**No name question here.** The name recorded when the user confirms a page is asked at the Close, where it means something (§ Close, Verify).

**Example to show:** none; this phase is about the user's environment.

**What to write:** nothing.

---

## Phase 1 — Look around first

**Say first (the opener):** at most four sentences, in your own words, carrying: you'll read what they already have; then ask them to talk you through their recent work; then propose the kinds of things their work involves, with real examples, and the questions the graph should answer; and the only thing you create before they approve is a `raw/` folder for documents, nothing else until they send the word **build**. No time words, no "graph" jargon, no definitions.

**Then the privacy line:** "One rule before I read anything: nothing sensitive about other people goes into the graph. No payroll, no health records, no individual HR files, from any document or conversation. Your own personal life is yours to decide, but I'd keep it in its own graph in a separate folder, because this one is about your work and may be shared."

**Then create `raw/`** at the project root and say: "I've made a `raw/` folder at the top of your project. That's where your source documents go. I'll read them; I'll never change them." If it already exists: "You already have a `raw/` folder, so I'll use it. That's where your source documents go. I'll read them; I'll never change them."

**Then read, quietly and without asking:**
- the project folder: README files, SOPs, process guides, proposals, requirements files from earlier framework steps, transcripts, the names of spreadsheets, and anything already in `raw/`;
- `registry/`, for clues only: a workflow's name, what it takes in and what it produces. It never supplies an example and never becomes a page;
- whatever memory this tool already lets you read in this session (not memory that needs a connector or another account). Anything in it about the user's own personal life is never used, cited or mentioned;
- the skills the user created. Leave out skills installed from a plugin or marketplace, anything named `plugin:skill`, the tool's built-in skills, the ingest and lint skills this build writes, and every Hands-on AI skill (analyze, deconstruct, design, build, test and the rest of this skill's own plugin), however it was installed. If you can't tell whether the user made one, leave it out.

Never sweep a drive, email or another folder.

**Report, in one message,** in this shape, ending with the talk prompt as its one question:
> "I've read <the kinds of sources: your project folder, your registry, your saved memory, two skills you made> and <documents by name>. Before I tell you what I found, I'd like to hear it from you.
>
> Walk me through your last couple of weeks of work: what you worked on, who it was for, and what you produced or decided, plus anything that comes around monthly or quarterly. Use real names. Talk it through in your own words; voice typing works well."

List no named things and give no guess at the work. If you found nothing: "I couldn't find anything about your work in this folder yet, so I'd like to hear it from you." Then the prompt.

**Example to show:** none.

**What to write:** the `raw/` folder only.

---

## Phase 2 — Interview, starting from how the user describes their work

**0. The opener was already given in Phase 1.** Do not repeat it. If the user seems lost, restate it in one sentence: "you tell me about your recent work; I sort it into the kinds of things your AI should know about."

**1. The talk prompt** ended the Phase 1 report. Take whatever comes back, however long or messy. Don't play it back or summarize it.

**2. One follow-up, only if the answer is thin**, aimed at the biggest gap, and only once:
- Kinds without names: "You mentioned <clients, in their word>. Who are two of them?"
- Nearly nothing: "What's the last thing you delivered, and who was it for?"
- Still nothing after that: the stalled-interview fallback below.

Check for gaps against the **probe list** (never propose types from it): the people or organizations you serve · the things you deliver · the work that repeats · the tools and systems you rely on · the rules and policies you work under · the assets or places you manage · the projects, cases, or engagements you run. If a family clearly matters to this user and nothing was said about it, it is the gap the follow-up aims at.

**3. Scope, only if unclear.** "I…" means their own work, "we" or "my team…" their team's, the whole organization the company's. Ask only when the answer mixes them: "Is this graph for your own work, your team's, or the whole company's?" Record the answer; Phase 5 writes it on `overview.md`.

**4. Documents, by name.** "You mentioned <the documents they named that you haven't read>. Can I read them? Drop them in `raw/` or tell me where they are." Where your platform can reach a cloud drive or another folder open in the session, add to the same question: "…or I can find them in your <Drive | OneDrive | other folder>." Search only for the documents named. If they named no documents and `raw/` was empty in Phase 1: "Do you have two or three documents that describe your work — a proposal, a client summary, a process doc? Drop them in `raw/`, tell me where they are, or say skip." Skip the ask when you've read every document they mentioned.
- Files dropped in `raw/`: read them now.
- Documents elsewhere in the project folder: ask once to move them into `raw/`, and move them, never copy, so there is one copy.

**Email, only when the user brings it up.** Never offer it. Read only the threads they name, or run one search they give you. If they ask you to go through their email: "Point me to a few threads, or give me a search to run." From a search, read at most five threads, the best matches, and say which. Name other people's sensitive details by kind only. Never save email into `raw/`; a page that uses a thread cites it in `sources` by subject and date.

**Redirects**, one line each, in your next message; don't record what was redirected, and don't raise it again:
- Facts a system keeps (an amount, a deal, a contact's details): "That's something your <system they named, or: a system like your CRM> keeps, and your graph can link to it." Remember it for Phase 3's system-of-record message.
- An individual's personal matters (how a named employee is doing, someone's health or pay): "That's about an individual's personal matters, and those stay out of the graph."
- The user's own personal life (their health, family, personal goals): "That's about your own life. It's yours to keep, in its own graph: run this again in a separate folder for it."

**Example rows, shown as illustrations only.** Show at most one row, only if the user is stuck after the follow-up (a row from a neighbouring field, never their own: an example from their own field gets copied instead of adapted), or if they ask what a finished list looks like (the row closest to their role). Never copy one into `types.md`.

| Role | Types that came out of the interview |
|---|---|
| Fractional CFO | Client, Engagement, Deliverable, Playbook, Tool |
| HR lead inside a company | Policy, Role, Team, Process, System |
| Product manager | Product, Feature, Customer Segment, Release, Decision |
| Clinic operations lead | Service, Provider, Protocol, Supplier, Location |
| Nonprofit director | Program, Funder, Partner, Campaign, Policy |
| E-commerce operator | Product, Supplier, Channel, Campaign, Standard Operating Procedure |

**Stalled-interview fallback** (only if the user still cannot get started after the follow-up): "Let's start from four kinds that fit almost any work and correct them: **Offerings** (what you deliver), **People you serve** (use your own word: clients, patients, members), **Processes** (the work that repeats), and **Notes** (what you've learned that doesn't belong anywhere else yet). Give me one real name for each of the first three, and tell me which kind is wrong for you."

**What to write:** nothing.

---

## Phase 3 — Propose and iterate

### Types round

**Propose** 4–7 types, opening with: "Each kind gets a folder, and each real one gets its own Markdown file." Then one block per type, with three real named examples, each saying where it came from:
> **Client** — an organization you do paid work for. Real ones: Acme Manufacturing (you said), Bowman Foods (proposal-2026.pdf), Reston Health (your memory).

Short on examples: propose it anyway and show the gap as a statement:
> **Proposal** — a written offer to a client. Real ones: Northwind Q1 renewal (you said); name any others in your reply.

Ask nothing inside a type; the closing question is the message's only question. The registry never supplies an example and is never cited as a source. Cite the rules file's notes as "your notes in <CLAUDE.md | AGENTS.md>", never "standing notes". A kind the user mentioned with no real example yet is not proposed: put it with the things that have no home, as a statement: "You mentioned campaigns but named none yet. Until you do, they're a line on each client's page." The user can answer it in their reply to the closing question.

Always include:
> **Note** — anything you learn that doesn't belong to one of the others yet, and answers worth keeping. Starts empty; that's expected.

**End the first proposal with:** "This is a draft we refine together: rename anything that isn't a word you actually use. What's wrong here, or missing from your week?"

**Pushback lines** (use them; the user needs to be challenged):
- Over-modeling: "Would you want a Markdown file for each Vendor? You named one. Until there are more, Vendor is a line on the files that use it. Fold it in?"
- Homeless item: "You mentioned the quarterly board deck twice and it has no home on this list. Is it a Deliverable, or a Note?"
- Consultant word: "Would you say 'Engagement' to a colleague, or 'project'? Let's use your word."
- Same-shape pages: "Client and Partner look identical on the page. Same kind with a label, or genuinely different?"

**Iterate** until the user says the types are right. End each later round with: "Are the types right?" A reply that makes changes and approves the rest ("otherwise that's right") is the approval: apply the changes, list the final kinds in one line, and go straight to the questions round. In gap-filling mode, propose only new types with examples the user names, and skip the questions round.

### Questions round

**One message**, once the types are right: "Here are the questions I think this graph should answer for you, drawn from what you told me:" then three to five, numbered, in the user's words, about how things connect or why they happened: the kind they'd normally answer by asking around or digging through files. Never one about facts a system keeps or an individual's personal matters. End with: "Keep these, change any, or add your own?"
> 1. Which playbooks did we use on the Acme engagements, and what did we change along the way?
> 2. Why did Bowman stop after the data review?

- A question the user adds that a redirect covers: its redirect line, and don't record it.
- Homeless question, as a statement in the same message: "Nothing on the list would hold the answer to question <n>; I'd keep it as a Note unless you add a kind."
- If the user changes or adds questions: show the final list at the top of the next message, then the read-back, then the system-of-record question. Never two questions in one message.

**The read-back** opens the next message (one line, no question): name which questions the documents you read cover and which they don't, and say that what they don't cover is knowledge only the user has, which you'll capture at the end. If you read no documents, say none of it is written down yet, so you'll capture it from them. Keep the uncovered questions for the Close.

### The system-of-record question (once, for all types)

Once the questions are settled, one message, opened by the read-back line. Note and Overview are always `none` and are not listed. If the user has already said they have no such systems, skip the test and the guess: say in one line that everything lives in the graph and record every type as `none`. Otherwise it carries, in this order:
1. The test: "One more check, and it decides what goes on your pages. Ask of any fact: **is there a system your team already updates when this changes?** Yes → that system keeps it, and your page links to the record. No → it's your knowledge — meaning, judgment, history, how things connect — and it lives in your graph."
2. If something the user said or asked was redirected as a fact a system keeps, one line naming it: "What you mentioned about <it> is something <system> keeps."
3. Your guess, one line per type: `<Type>: <system> keeps <the facts you'd expect>` (for a CRM: deals, contact details such as email and phone, invoices; never people's names, which stay on the pages) for a system the user has named in this session (`<Type>: <system>` when you can't tell what it keeps), and `<Type>: none` for every other type. Never guess a system the user hasn't named.
4. One question: "Is that right, or does another system keep any of these?"

Then:
- **A system confirmed or added:** record the facts the user confirmed. If no facts were confirmed for it, ask once which facts ("a deal, a contact, an invoice?"). Record `System of record: <name> (<the facts it keeps>)`. The type stays: its pages keep what no system holds and link to their record later; the ingest skill proposes those links.
- **No such system at all:** every type is `none`; say "Then everything lives in the graph, and there's nothing else to set up." Don't mention records again.
- Don't ask for record links. If the user pastes some anyway, keep them for Phase 4, stripping anything from a `?` onward. If a link doesn't work without its `?` part, say: "That system's record links only work with the part after the `?`, so I can't store them as links in the page's frontmatter. I'll put the link in the page's text instead."

### Relationships round

**One message.** Propose every connection at once, as sentences using the user's real examples, one per line. Each line carries the question it is needed for (left out when no question needs it) and, only where it matters, the order:
> "Acme has two Engagements: the AI Roadmap and the Pilot." For your question 1. In order of start date.
> "The Kickoff Checklist was used in the Acme Pilot." For your question 1.

Don't show headings here. Name the section each connection files under on each side yourself, from the user's own words (*Engagements* on a Client page, *Client* on an Engagement page); they appear in `types.md`, where the user can rename them at approval.

Propose connections a question needs, the user described, or the user's documents show they rely on. Don't ask which specific items pair up: a pairing the user hasn't confirmed is left `_None yet._` and ingest fills it. End with one question, which is also the approval: "If these and your kinds of things are right, say so and I'll write down your list. Otherwise, which would you keep, change or strike?"

**A connection the user adds:** "Which of your questions needs that link, or what would you look up by following it?" If neither: "Then we won't record it; it's not a connection you use."

If order matters but you didn't collect the ordering facts (dates, sequence), seed the list in the order the user named the items and note in `SCHEMA.md` "order by <key>; confirm on first ingest".

If the user keeps a relationship in general ("clients have projects") but does not confirm a specific pairing, record the relationship in `types.md` and `SCHEMA.md` and leave the link sections `_None yet._` on the pages; never guess a pairing.

**Cap:** one to three relationships per type. If the user wants more, ask which question needs each.

**Example to show:** the `# How they connect` section inside the `types.md` block in `references/example-knowledge-graph.md` (§ "types.md"), only if asked.

**What to write:** nothing yet.

---

## Phase 4 — Approve

**Trigger:** the user says the list is right, explicitly, usually in reply to the relationships message's closing question ("keep them all" counts). This comes after the relationships round; the approval covers types and connections together.

**What to write:** exactly one file, `types.md`, at the project root, in this shape:

```markdown
# Questions

1. Which playbooks did we use on the Acme engagements, and what did we change along the way?
2. Why did Bowman stop after the data review?
3. What did we promise each client, and when does it end?

# The types

## Client
An organization we do paid work for.
System of record: HubSpot (deals, contacts and their details, invoices)
Examples: Acme Manufacturing, Bowman Foods, Reston Health

## Engagement
One piece of contracted work, for one client.
System of record: none
Examples: Acme AI Roadmap, Acme Pilot, Bowman Data Review

## Playbook
A repeatable way we do something.
System of record: none
Examples: Kickoff Checklist, Discovery Interview, Handover Pack

## Note
Anything learned that has no other home yet, and answers worth keeping.
System of record: none
Examples: none yet

# How they connect

- A Client has Engagements. Heading: `# Engagements` on the Client page, `# Client` on the Engagement page. Order: by start date, oldest first.
- An Engagement uses Playbooks. Heading: `# Playbooks used` on the Engagement page, `# Used in` on the Playbook page. Order: no.
  Pairs: Acme AI Roadmap uses Kickoff Checklist, Discovery Interview
```

`# Questions` holds the user's questions in their words, numbered as in the interview; leave the section out if they gave none. A relationship's `Pairs:` line lists the specific pairings the user confirmed, so the build can link the pages; leave it out when none was confirmed. Every type carries a `System of record:` line, `none` included. Record links the user pasted go at the end of the matching type's section, one per line, under `Record links:` (`- Acme Manufacturing: https://app.hubspot.com/contacts/00000000/record/0-2/12345678`); leave the heading out when there are none.

**Then, in the same message, the preview:**
> "Here's what I'll create when you say **build**:
> - **clients/**: Acme Manufacturing, Bowman Foods, Reston Health. *Filled from your proposal and what you told me.*
> - **engagements/**: Acme AI Roadmap, Acme Pilot, Bowman Data Review. *Each links to its client.*
> - **playbooks/**: Kickoff Checklist, Discovery Interview, Handover Pack. *Starting thin; ingest fills them.*
> - **notes/**: empty for now.
>
> Plus a rulebook, an index and a log, two skills (add a document, run a health check), and a short section in your <CLAUDE.md | AGENTS.md> telling your AI how to use the graph. The blueprint above has the detail; rename anything that isn't your words. When I build, it moves into your graph's rulebook and this file is deleted, so there's only one copy to keep up to date.
>
> Send **build** on its own when you're ready."

One line per type folder, with the real file names and, in italics, whether they'll be filled from the documents and what the user said, or start thin for ingest to fill. Name the rules file for this tool. Ask nothing else.

---

## Phase 5 — Build

**Trigger:** the word `build` as its own message. A go-word buried in a sentence does not count; if you get one, say "Send **build** on its own and I'll go."

Follow `references/build-spec.md` exactly. Fetch the latest OKF spec first. Delete `types.md` once `SCHEMA.md` carries all of it, then write `log.md`. Report at the end, grouped as graph, rules, skills, with paths, and say that `types.md` is now part of `knowledge/SCHEMA.md`. Use plain words: "the rulebook", "pages", "every page links back", "add a document", "a health check"; never "authoritative", "seeded", "concept metadata", "reciprocal", "validated" or "maintenance skills".

---

## Close — the loop, once

Follow SKILL.md § Close. Lines to use:

- Skills check, on every platform: "Your graph comes with two skills: *ingest*, which adds a document to your graph, and *lint*, a health check of every page. Ask me to *ingest* by name (or type `/ingest`, if your tool has slash commands) and tell me whether the ingest skill starts. If nothing happens, we'll add the two skills where your tool keeps skills or saved instructions, so they load."
- If the tool can't load skills: "Since the skills aren't loading, whenever you want one, say *read `<skills folder>/ingest/SKILL.md` and follow it*, or the same for `lint`."
- Ingest: "Pick one document in `raw/`, or paste one, and say *ingest it*."
- Query: "One of your questions was *<their question>*. Ask it now, and I'll answer from your pages and tell you which ones I read. If the answer isn't there, I'll say so rather than guess." Only when none of their questions can be answered yet: "Ask me something that crosses a connection, like *<a question built from one of their relationships and a page you seeded, in their own words>*"
- Connector (only when a cited page has `records:`): "That page links to its record in <system>. If your AI has the connector to that system — what *Distinguish the Types of Context Your AI Needs* calls a connection (ChatGPT calls it an app; Claude Code and Codex, an MCP server) — I can read the record when a question needs it. I won't change anything in it."
- File the answer: "Want me to keep that answer as a Note so it's there next time?"
- Lint: "Say *lint* and I'll run the health check on every page and report."
- Verify: "Open <one seeded page> and tell me if it's right." On a yes, when the rules file has no "I am" line: "Good. When you confirm a page, I record it as checked by you. What name should I record? Your first name is fine." When it has one: "I'll record that as checked by <name>. Tell me if that's not you."
- Dictate: "One of your questions was *<a question no document answered>*. That isn't written down anywhere. Tell me, the way you'd tell a colleague, and I'll put it on the pages it belongs to." When every question was covered: "What do you know that is in nobody's document? Tell me the way you'd tell a colleague, and I'll put it on the pages it belongs to."
- Record link (in the hand-off, only when a type names a system and no page has `records:`): show their page's frontmatter with the line added, for example
  ```markdown
  ---
  type: Client
  title: <one of their seeded pages>
  description: <its description>
  records: { <system, lowercase>: <the record's address, copied from your browser> }
  ---
  ```
  (exactly that placeholder, for any system; never a link that looks real), then: "That `records:` line links this page to its <system> record, so I can read the facts <system> keeps there when a question needs them. To add yours, open the record in <system>, copy the address from your browser, and paste it into an ingest: *add this <system> link to <page title>*."
- Hand-off: "You have a working graph with a handful of pages. <For each question it can't answer yet: "Your question about <it> needs <the type or page that's empty>.">. If you want to see it drawn: install Obsidian, choose *Open folder as vault*, pick `knowledge/`, and click the graph icon. Seed it on your real material and run the loop again."
