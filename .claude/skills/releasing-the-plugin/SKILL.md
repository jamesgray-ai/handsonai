---
name: releasing-the-plugin
description: >
  Release a new version of the Hands-on AI plugin, then update jamesgray.ai/skills and post in
  #handsonai-skills on Slack, all from one approval by James. Also use it when opening a pull
  request that changes plugins/handsonai/, to write its "For readers" section. Use when James says
  "release the plugin", "ship the skills", "publish the new version" or "finish the release".
  Not for other plugins, and not for handsonai.info blog posts (publishing-playbook-updates).
---

# Releasing the plugin

James approves each release once. His yes covers the plugin release, the website update and the Slack post, with exactly the words he saw.

| | New version (11.6.0) | Small update (11.6.1) |
| --- | --- | --- |
| When | Readers get something new, or something they rely on changes | Everything else |
| Website | A full What's New entry | One line under Small updates |
| Slack | A post | Nothing |

A rewritten skill is a new version, even though no skill was added. A renamed or removed skill, or one people must set up again, is a major version (12.0.0). Every release is written up, however small.

## In a pull request that changes the plugin

Don't change the version number: the release does that. End the description with this section.

```markdown
## For readers

**Release:** new version, or small update

<the words: see below>

**Skill descriptions:** <each new, changed, renamed or removed skill with its new line for the website, or "no change">
**Install and update steps:** <what must change on the website, or "no change">
```

**The words for a new version** are a one-sentence summary, then `### What changed`, `### What it means for you`, `### Try this` and `### Do you need to do anything?`. **For a small update**, one line that says what changed, never only "bug fixes".

Write for a business leader who isn't technical, in James's first person where he speaks. Explain any term they may not know. Read the newest entries on [What's new](https://jamesgray.ai/skills/whats-new) for the tone. Slack uses the summary and the last three parts, so keep those short. This repo is public: name no student or client.

## Release

Never work in James's own folders for the four repos: they may hold unsaved work. Use a new worktree or a new clone from GitHub for each. If a step was already done, by you or an earlier run, skip it: check first.

### 1. Gather
- See what will ship: `git fetch origin`, then compare `plugins/handsonai/` on the pull request's branch (or `origin/main`) with the same folder on `main` of `handsonai-plugins`.
- Find every merged pull request since the last release that is part of it, and combine their "For readers" sections into one. If one has no such section, write it and say so.
- If James has more changes coming soon, suggest waiting, so readers get one update instead of several.
- Save the words as `outputs/releases/<version>.md` in the main checkout, starting with `# Release <x.y.z>`. Then run `node scripts/release-words.mjs check <file>`.

### 2. Ask James, once
Show him in chat, in full: the version and why it's new or small, the words for the website, any skill descriptions or steps that change, and the Slack post. Then ask one question that names everything his yes will do: merge the pull request in `handsonai`, release the plugin, merge the pull requests in `business` and `my-website` that carry these words, and post in #handsonai-skills.

- If he changes a word, show the new version and ask again.
- After his yes, run `node scripts/release-words.mjs approve <file>` and note the commit he approved.
- His yes covers nothing else in those repos. If anything else turns up in one of the pull requests, stop and ask.

### 3. Release the plugin
1. Wait for the pull request's checks, and read the review comments. GitHub lets a pull request merge with failed checks, so this is on you. If a comment finds a real problem, stop. Then merge.
2. Check that nothing else got in: `git diff --quiet <approved commit> origin/main -- plugins/handsonai`. If it differs, stop.
3. **Is it already released?** Look at the version in `handsonai-plugins` on GitHub, and in `plugins/handsonai/.claude-plugin/plugin.json` on `origin/main`. `sync-plugins.sh` raises the number every time it runs, so never run it twice for one release.
4. In a new worktree of this repo and a new clone of `handsonai-plugins`, run `HANDSONAI_PLUGINS_DIR=<clone> SYNC_ACK_DRIFT=1 ./scripts/sync-plugins.sh handsonai <patch|minor|major>`. Read its drift report: it must list only what James approved. The number it prints must be the approved one.
5. Follow steps 4 and 5 under "Keeping `plugins/` and `handsonai-plugins` in sync" in CLAUDE.md: commit and push this repo, build the ZIPs, then push `handsonai-plugins` last, and only then create the GitHub release from that commit. If `registry-template/` changed, sync that too.
6. Check that the new release is the latest and that `https://github.com/jamesgray-ai/handsonai-plugins/releases/latest/download/handsonai-plugin.zip` downloads and holds the new version.

### 4. Update the website
The plugin must be out first: `business` compares its skill list with the published plugin.

1. **`business`:** on a new branch, run `node scripts/release-words.mjs apply <file> --page <business>/learning/knowledge/site-pages/hands-on-ai-skills.md`. It uses today's date. Update the rows and steps James approved. Run `node learning/courses/shared/compose-skill-catalog.js --repo <clone>`, `node learning/courses/shared/lint-knowledge.js` and the other commands in step 5 of `learning/process-guides/publishing-graymatter.md`. Open the pull request, wait for its checks, read the review and merge.
2. **`my-website`:** on a new branch, run `npm run sync-graymatter` with `BUSINESS_REPO_DIR` set to a clean clone of `business` on `main`. Check that only the skills text changed: if an unrelated piece comes along, stop and ask James. Open the pull request, wait for its checks, read the review and merge.
3. Wait until https://jamesgray.ai/skills says "The current version is <x.y.z>" and What's new shows the words.

### 5. Post in Slack (new versions only)
Run `node scripts/release-words.mjs slack <file> --send`. It refuses unless James approved these exact words and the live site shows them, and it sends a post only once. If Slack gives no clear answer, ask James to look in the channel, then run it with `--seen` or `--not-seen`.

If it says `SLACK_WEBHOOK_SKILLS` is missing, tell James. He adds it to `.env` in this repo's main folder himself. Never ask him to paste it in chat, and never print it.

### 6. Tell James
Say what's live, with links to What's new and the release. If anything stopped, say plainly what is live and what isn't, and what you need from him. Clean up the worktrees and clones you made.

The Thursday email picks up new versions from the website: `business` has its steps.
