# Publishing by Hand

Use these steps when the script can't run. They do exactly what `scripts/publish-plugin.sh` does.
Use your own file tools for copying, and Git for the history. Git is required: without it, nothing
can be sent to GitHub, so stop and help the user install it.

## First time

1. Write `.publish-plugin` in the plugin repository with three lines: `source=<path>`,
   `skills_dir=.claude/skills`, `agents_dir=.claude/agents` (or `skills` and `agents` if the source
   repository keeps them at the top level). Skills in the source's `.agents/skills` (where ChatGPT
   and Codex keep them) are always read as well. Add `.publish-plugin` and `.DS_Store` to
   `.gitignore`.
2. Create `.claude-plugin/marketplace.json`:

   ```json
   {
     "name": "<marketplace-name>",
     "description": "<one sentence>",
     "owner": { "name": "<their name>" },
     "plugins": []
   }
   ```

3. Create `release-plan.txt` with a comment header. Each line is `<plugin|none> <skill|agent> <name>`
   (agent names without `.md`).
4. For each plugin, create `plugins/<plugin>/.claude-plugin/plugin.json`:

   ```json
   {
     "name": "<plugin>",
     "description": "<one sentence>",
     "version": "0.0.0",
     "author": { "name": "<their name>" }
   }
   ```

5. For each plugin that has skills, create `plugins/<plugin>/.codex-plugin/plugin.json` (ChatGPT's
   manifest), with the same name, version, description and author as its Claude one:

   ```json
   {
     "name": "<plugin>",
     "version": "<same as plugin.json>",
     "description": "<same>",
     "author": { "name": "<their name>" },
     "skills": "./skills/",
     "interface": {
       "displayName": "<plugin>",
       "shortDescription": "<same description>",
       "developerName": "<their name>",
       "category": "Productivity"
     }
   }
   ```

   And `.agents/plugins/marketplace.json` (ChatGPT's list), naming the marketplace as in the Claude
   one, with one entry per plugin that has skills:

   ```json
   {
     "name": "<marketplace-name>",
     "interface": { "displayName": "<marketplace-name>" },
     "plugins": [
       {
         "name": "<plugin>",
         "source": { "source": "local", "path": "./plugins/<plugin>" },
         "policy": { "installation": "AVAILABLE", "authentication": "ON_INSTALL" },
         "category": "Productivity"
       }
     ]
   }
   ```

6. Write a README saying what the repository is and how to install it (see
   `installing-and-updating.md`).

## Every release

1. **Check.** Every skill (a folder under the skills folder holding `SKILL.md`) and every agent (a
   `.md` file at the top of the agents folder) has a line in `release-plan.txt`; ask about any that
   don't. A skill in both `.claude/skills` and `.agents/skills` must be identical in both; if the two
   copies differ, ask which one the team gets and make the other match before going on. In the
   plugin repository, `git status --porcelain` must show nothing except `release-plan.txt`,
   `.gitignore`, `.gitattributes`, `.agents/plugins/marketplace.json`, and files under
   `.claude-plugin/` or `plugins/`; in the source repository, no unsaved changes under the skills
   or agents folders. Look for files named `.env`, `credentials.json`, `token.json`, `*.pem`,
   `*.key`, `id_rsa*`, or with "secret" or "credentials" in the name, in anything a plugin would
   release: if any exist, stop.
2. **Copy.** For each plugin, delete its `skills/` and `agents/`, then copy in exactly the skills and
   agents its lines in the release plan name. Remove any `.DS_Store`, `Thumbs.db`, `desktop.ini`,
   `node_modules` or `__pycache__` that came along inside a skill. Never remove a skill's own files.
3. **See what changed.** `git status --porcelain --untracked-files=all` in the plugin repository,
   grouped by plugin, then by skill folder or agent file. A skill or agent is *added* if it isn't in
   the last release (`git ls-tree HEAD <path>` prints nothing), *removed* if it's in the last release
   but not on disk now, and *updated* otherwise.
4. **Version each changed plugin.** Version 0.x: 1.0.0. Any removal: next major. Any addition: next
   minor (a plugin's first `.codex-plugin/plugin.json` counts as an addition). Otherwise: next
   patch. Set it in that plugin's `plugin.json` and `.codex-plugin/plugin.json`, then rewrite the
   `plugins` list in `.claude-plugin/marketplace.json` with one entry per plugin (`name`,
   `source: ./plugins/<name>`, `description`, `version`), copying each from its `plugin.json`, and
   `.agents/plugins/marketplace.json` as in step 5 of the first time. A plugin left with no skills
   loses its `.codex-plugin/` and its ChatGPT entry.
5. **Save and send.** One commit, then push, exactly as in Phase 5 of the skill.

## ZIP files for Microsoft 365 Copilot and Gemini

Build them outside both repositories, never in them, and never commit them.

- **The plugin archive**, `<plugin>.zip`: the contents of `plugins/<plugin>/` (its `.claude-plugin`
  and `.codex-plugin` folders and its `skills` folder, not `agents`) at the ZIP's root. If the
  `zips` command can't run, use whatever this computer has: `zip -r`, Python's `zipfile`, `ditto -c
  -k` on a Mac, or Windows' own `tar.exe -a -c -f`. The folders' names start with a dot, which a
  Mac's Finder hides, so build it with a command, not by hand in Finder.
- **One `<skill>.zip` per skill:** the skill's folder itself at the ZIP's root (`<skill>/SKILL.md`).

**Attach them to GitHub without `gh`.** The leader does this on github.com, with the files you
built: open the plugin repository, select **Releases** (to the right of the list of files), then
**Draft a new release**. Under **Choose a tag**, pick `<plugin>-vX.Y.Z` (the tag the release already
pushed). Title it `<plugin> vX.Y.Z`, drop the ZIP files into the box for files, and select **Publish
release**. Build the files in a folder beside their repositories (not a hidden temporary folder),
name it, and open it for them. Once the release is published, that folder can be deleted.
