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

**Say first (the opener):** at most four sentences, in your own words, carrying: you'll read what they already have; then ask a few questions, starting with what they'd love to be able to ask about their work; then propose the kinds of things their work runs on and how they connect; and the only thing you create before they approve is a `raw/` folder for documents, nothing else until they send the word **build**. No time words, no "graph" jargon, no definitions.

**Then the privacy line:** "One rule before I read anything: nothing sensitive about other people goes into the graph. No payroll, no health records, no individual HR files, from any document or conversation. Your own personal life is yours to decide, but I'd keep it in its own graph in a separate folder, because this one is about your work and may be shared."

**Then create `raw/`** at the project root and say: "I've made a `raw/` folder at the top of your project. That's where your source documents go. I'll read them; I'll never change them."

**Then scan** the project folder: README files, SOPs, process guides, proposals, requirements files from earlier framework steps, transcripts, the names of spreadsheets. Skip `registry/`; it is about AI builds, not the work.

**Opening question:** "Do you have two or three documents that describe your work — a proposal, a client summary, a process doc, a team charter? Tell me where they are, drop them into the `raw/` folder I just made, or say skip and I'll learn it all from the interview."

**Follow-ups:**
- If your platform has connectors, saved memory, or another folder in the session, fold the offer into the opening question as one more option, not a second question: "…or say skip and I'll learn it all from the interview. I can also look at <your Drive | your email | what I remember from earlier conversations | the other folder open in this session> for the names of clients, projects, offerings and processes, if you'd like." Describe what you would look for, not which files; never look without a yes.
- If the user drops files in `raw/`: read them now.
- If the documents are elsewhere in the project folder: ask once to move them into `raw/`, and move them, never copy, so there is one copy.

**Report, in plain words**, in this shape:
> "Here's what I can see so far. The work looks like <one sentence>. Named things I found: <list, each with where it came from: 'Acme (proposal-2026.pdf)'>. I didn't find anything about <gaps>. Correct me on any of it."

If nothing was found: "I couldn't find anything about your work in this folder yet, so I'll ask." Never present a guess as something you read.

**Example to show:** none.

**What to write:** the `raw/` folder only.

---

## Phase 2 — Interview, starting from the user's questions

One question at a time. Before each, check whether Phase 1 already answered it; if so, say "I think I already know this one from <source>: <answer>. Right?" and move on when confirmed. If Phase 1 answered only part of a question, say what you already know and ask only for what is missing, then confirm the combined answer.

**0. The opener was already given in Phase 1.** Do not repeat it. If the user seems lost, restate it in one sentence: "you tell me what you'd love to be able to ask; I work out what your graph needs to hold to answer it."

**1. Scope.** "Are we mapping the work *you* do, your *team's* work, or the *whole company's*? Pick the one you actually make decisions about day to day." Record the answer; Phase 5 writes it on `overview.md`.

**2. Your questions.** "Your questions decide what the graph holds, so we build only what answers them. Imagine a colleague who has read every document about your work. The best questions are the ones you'd normally answer by asking around or digging through files. What three to five questions would you ask them this month, to make a decision or get a piece of work done?" If they jotted questions before the lesson, take them.

Thin answers:
- One question is enough; take it and move on.
- Stuck: show the example question from a row of the table below in a *neighbouring* field, never their own (an example from their own field gets copied instead of adapted), then: "Or tell me about a decision you made last week and what you had to look up."
- A question about facts a system keeps (an amount, a deal, a contact's details), in one line with no examples: "That one your <system they named, or: a system like your CRM> answers, and your graph can link to it." Only if they have no other questions left: "What's a question about how things connect or why they happened?" Remember the question for Phase 3's system-of-record message.
- A question about an individual's personal matters (how a named employee is doing, someone's health or pay), in one line: "That one's about an individual's personal matters, and those stay out of the graph." Ask for a question about the policy, team or process instead only if they have no other questions left. Don't record it.
- A question about the user's own personal life (their health, family, personal goals), in one line: "That one's about your own life. It's yours to keep, in its own graph: run this again in a separate folder for it." Ask for a work question only if they have none left. Don't record it, and don't raise the other graph again.
- Nothing at all after that: say "Then we'll start from the things your work runs on," and go on to question 3.

**After the answer, the read-back** (one line, no question; leave it out when the user gave no questions): name which questions the documents from Phase 1 cover and which they don't, and say that what they don't cover is knowledge only the user has, which you'll capture at the end. If Phase 1 read nothing, say instead that none of it is written down yet, so you'll capture it from them. Keep the uncovered questions for the Close.

**3. Named things.** "Which real <clients, projects, products, whatever their questions are about, in their words> would those questions be about? Add any other names that matter in your work. Real names, not categories." If they jotted a list before the lesson, take it.

**4. Who and what.** "Who do you do this work for, and what do you deliver to them?" Accept any answer: customers, patients, members, students, internal stakeholders, the board. Use the user's word for them from now on.

**5. What repeats.** "Walk me through a typical week or month. What work comes back around?"

**Probe list** (use it to check for gaps after the five questions; never propose types from it): the people or organizations you serve · the things you deliver · the work that repeats · the tools and systems you rely on · the rules and policies you work under · the assets or places you manage · the projects, cases, or engagements you run. If a family clearly matters to this user and nothing was said about it, ask one question about it. If it does not apply, leave it alone.

**Example rows, shown as illustrations only.** Show at most one row: for a stuck question 2, a row from a neighbouring field (never the user's own); for what a finished list looks like, only if they ask, the row closest to their role. Never copy one into `types.md`.

| Role | A question they asked | Types that came out of the interview |
|---|---|---|
| Fractional CFO | Why did we move Bowman onto the 13-week cash playbook, and did it work? | Client, Engagement, Deliverable, Playbook, Tool |
| HR lead inside a company | Why did we change the parental leave policy, and which teams did it affect most? | Policy, Role, Team, Process, System |
| Product manager | Which decisions shaped the 3.0 release, and why did we cut offline mode? | Product, Feature, Customer Segment, Release, Decision |
| Clinic operations lead | Why did we leave our old glove supplier, and which locations still order from them? | Service, Provider, Protocol, Supplier, Location |
| Nonprofit director | Which funders care most about the literacy program, and why did the spring campaign fall short? | Program, Funder, Partner, Campaign, Policy |
| E-commerce operator | Why did we drop the wholesale channel, and which suppliers did that affect? | Product, Supplier, Channel, Campaign, Standard Operating Procedure |

**Stalled-interview fallback** (only if the user still cannot get started after the thin-answer lines in question 2 and the named-things question): "Let's start from four kinds that fit almost any work and correct them: **Offerings** (what you deliver), **People you serve** (use your own word: clients, patients, members), **Processes** (the work that repeats), and **Notes** (what you've learned that doesn't belong anywhere else yet). Which of these are wrong for you, and what's missing?"

**What to write:** nothing.

---

## Phase 3 — Propose and iterate

### Types round

**Propose** 4–7 types in this shape, one block per type, with three real named examples (two if that is genuinely all there are — see the pushback line below) and the user's questions it is needed for (leave that part out if the user gave no questions):
> **Client** — an organization you do paid work for. Real ones you mentioned: Acme Manufacturing, Bowman Foods, Reston Health. Needed for your questions 1 and 3.

Always include:
> **Note** — anything you learn that doesn't belong to one of the others yet, and answers worth keeping. Starts empty; that's expected.

**Then say:** "This is a draft we refine together. Rename anything that isn't a word you actually use. Tell me which to merge, drop, or add."

**Pushback lines** (use them; the user needs to be challenged):
- Over-modeling: "None of your questions need Vendor on its own, and you named only one. Until that changes, Vendor is a line on the pages that use it. Fold it in?" (With no questions: "You named one Vendor. Until there are three, Vendor is a line on the pages that use it. Fold it in?")
- Homeless question: "Your question about <it> has nothing on this list that would hold the answer. Add <a kind>, or keep it as a Note?"
- Homeless item: "You mentioned the quarterly board deck twice and it has no home on this list. Is it a Deliverable, or a Note?"
- Consultant word: "Would you say 'Engagement' to a colleague, or 'project'? Let's use your word."
- Same-shape pages: "Client and Partner look identical on the page. Same kind with a label, or genuinely different?"

**Iterate** until the user says the types are right. Ask explicitly: "Are the types right?"

### The system-of-record question (once, for all types)

Once the types are right, one message. Note and Overview are always `none` and are not listed. If the user has already said they have no such systems, skip the test and the guess: say in one line that everything lives in the graph and record every type as `none`. Otherwise it carries, in this order:
1. The test: "One more check, and it decides what goes on your pages. Ask of any fact: **is there a system your team already updates when this changes?** Yes → that system keeps it, and your page links to the record. No → it's your knowledge — meaning, judgment, history, how things connect — and it lives in your graph."
2. If a question was redirected in Phase 2, one line naming it: "Your question about <it> is one <system> answers."
3. Your guess, one line per type: `<Type>: <system> keeps <the facts you'd expect>` (for a CRM: deals, contact details such as email and phone, invoices; never people's names, which stay on the pages) for a system the user has named in this session (`<Type>: <system>` when you can't tell what it keeps), and `<Type>: none` for every other type. Never guess a system the user hasn't named.
4. One question: "Is that right, or does another system keep any of these?"

Then:
- **A system confirmed or added:** record the facts the user confirmed. If no facts were confirmed for it, ask once which facts ("a deal, a contact, an invoice?"). Record `System of record: <name> (<the facts it keeps>)`. The type stays: its pages keep what no system holds and link to their record later; the ingest skill proposes those links.
- **No such system at all:** every type is `none`; say "Then everything lives in the graph, and there's nothing else to set up." Don't mention records again.
- Don't ask for record links. If the user pastes some anyway, keep them for Phase 4, stripping anything from a `?` onward. If a link doesn't work without its `?` part, say: "That system's record links only work with the part after the `?`, so I can't store them as links in the page's frontmatter. I'll put the link in the page's text instead."

### Relationships round

**One message.** Propose every connection at once, as sentences using the user's real examples, one per line. Each line carries the question it is needed for (left out when there are no questions) and, only where it matters, the order:
> "Acme has two Engagements: the AI Roadmap and the Pilot." For your question 1. In order of start date.
> "The Kickoff Checklist was used in the Acme Pilot." For your question 1.

Don't show headings here. Name the section each connection files under on each side yourself, from the user's own words (*Engagements* on a Client page, *Client* on an Engagement page); they appear in `types.md`, where the user can rename them at approval.

Propose only connections a question needs, or that the user's documents show they rely on; with no questions, the ones the user described. Don't ask which specific items pair up: a pairing the user hasn't confirmed is left `_None yet._` and ingest fills it. End with one question, which is also the approval: "If these and your kinds of things are right, say so and I'll write down your list. Otherwise, which would you keep, change or strike?"

**A connection the user adds:** "Which of your questions needs that link?" (With no questions: "What would you look up by following that link?") If none: "Then we won't record it; it's not a connection you use."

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

**Then say:** "That's your blueprint. Read it once, top to bottom, including the section names each connection files under; rename any that aren't your words. When I build, everything in it moves into your graph's rulebook and this file is deleted, so there's only one copy to keep up to date. When you're ready for me to build the graph from it, send the single word **build** on its own."

---

## Phase 5 — Build

**Trigger:** the word `build` as its own message. A go-word buried in a sentence does not count; if you get one, say "Send **build** on its own and I'll go."

Follow `references/build-spec.md` exactly. Fetch the latest OKF spec first. Delete `types.md` once `SCHEMA.md` carries all of it, then write `log.md`. Report at the end, grouped as graph, rules, skills, with paths, and say that `types.md` is now part of `knowledge/SCHEMA.md`.

---

## Close — the loop, once

Follow SKILL.md § Close. Lines to use:

- Skills check, on every platform: "Your graph comes with two skills: *ingest*, which adds a document to your graph, and *lint*, a health check of every page. Ask me to *ingest* by name (or type `/ingest`, if your tool has slash commands) and tell me whether the ingest skill starts. If nothing happens, we'll add the two skills where your tool keeps skills or saved instructions, so they load."
- If the tool can't load skills: "Since the skills aren't loading, whenever you want one, say *read `<skills folder>/ingest/SKILL.md` and follow it*, or the same for `lint`."
- Ingest: "Pick one document in `raw/`, or paste one, and say *ingest it*."
- Query: "Earlier you asked *<their question>*. Ask it now, and I'll answer from your pages and tell you which ones I read. If the answer isn't there, I'll say so rather than guess." Only when none of their questions can be answered yet: "Ask me something that crosses a connection, like *<a question built from one of their relationships and a page you seeded, in their own words>*"
- Connector (only when a cited page has `records:`): "That page links to its record in <system>. If your AI has the connector to that system — what *Distinguish the Types of Context Your AI Needs* calls a connection (ChatGPT calls it an app; Claude Code and Codex, an MCP server) — I can read the record when a question needs it. I won't change anything in it."
- File the answer: "Want me to keep that answer as a Note so it's there next time?"
- Lint: "Say *lint* and I'll run the health check on every page and report."
- Verify: "Open <one seeded page> and tell me if it's right." On a yes, when the rules file has no "I am" line: "Good. When you confirm a page, I record it as checked by you. What name should I record? Your first name is fine." When it has one: "I'll record that as checked by <name>. Tell me if that's not you."
- Dictate: "Earlier you asked *<a question no document answered>*. That isn't written down anywhere. Tell me, the way you'd tell a colleague, and I'll put it on the pages it belongs to." When every question was covered: "What do you know that is in nobody's document? Tell me the way you'd tell a colleague, and I'll put it on the pages it belongs to."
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
- Hand-off: "You have a working graph with a handful of pages. <For each question it can't answer yet: "Your question about <it> needs <the type or page that's empty>.">. If you want to see it drawn: install Obsidian, choose *Open folder as vault*, pick `knowledge/`, and click the graph icon. Seed it on your real material this week and run the loop again."
