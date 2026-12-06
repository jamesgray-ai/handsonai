# Installing and Updating the Plugin

Contents: [Claude](#claude-web-desktop-app-cowork) · [Claude Code](#claude-code) ·
[ChatGPT and Codex](#chatgpt-and-codex) · [Microsoft 365 Copilot](#microsoft-365-copilot-cowork) ·
[Gemini](#gemini) · [Downloading the ZIP files](#downloading-the-zip-files)

Checked on 2026-12-06 against the vendors' own pages:
Anthropic: [Plugins](https://claude.com/docs/plugins/overview),
[Manage plugins for your organization](https://claude.com/docs/plugins/admin.md),
[Install and manage plugins (Claude Code)](https://code.claude.com/docs/en/plugins/install.md).
OpenAI: [Package your plugin](https://developers.openai.com/plugins/build/plugins),
[Plugins](https://learn.chatgpt.com/docs/plugins),
[Importing and syncing plugin marketplaces from GitHub](https://help.openai.com/en/articles/20001504-importing-and-syncing-plugin-marketplaces-from-github).
Microsoft: [Use plugins with Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/cowork-plugins),
[Customize Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/cowork-customize).
Google: [Create & manage skills for Gemini Apps](https://support.google.com/gemini/answer/17094296),
[Transfer skills from other platforms to Gemini Apps](https://support.google.com/gemini/answer/18977944),
[Create and manage Skills (Gemini Enterprise)](https://support.google.com/g/answer/18067667).
GitHub: [Managing releases](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository).
Recheck before relying on menu names. Where a step below says **unconfirmed**, the vendor's pages
didn't show it: say so in one line, describe in plain words what to look for, and name the page.
Never make up a menu path.

The plugin repository is a **marketplace**: a GitHub repository Claude and ChatGPT can install
plugins from. It can hold several plugins. In Claude Code a plugin is named `<plugin>@<marketplace>`,
where the marketplace name is the `name` at the top of `.claude-plugin/marketplace.json`; ChatGPT
shows the same name.

**Why the version number matters:** Claude decides an update is available from the `version` in the
plugin's descriptor files, and ChatGPT keeps each installed plugin by its version. If files change
but the number doesn't, people who installed it keep the old copy. This is why every release gets a
new number, in all four files at once.

**What each platform gets:** Claude gets the whole plugin, agents included. ChatGPT, Microsoft 365
Copilot and Gemini get the skills only.

Give only the steps for where the teammates work. Fill in the real names (the GitHub account, the
plugin repository, the plugin, the marketplace name, the version); never show the angle-bracket
placeholders.

**Teammates and a private repository**, on every platform: add each one on GitHub first. Open the
plugin repository › **Settings** › **Collaborators** › **Add people**, and enter their GitHub
username. They accept the email invitation. The ZIP files on a private repository's releases can
also be downloaded only by people with access. (Where a Claude Owner syncs the plugins for everyone,
below, members don't need this.)

## Claude (web, desktop app, Cowork)

**First release: add and install.**
1. Open the plugins page: [claude.ai/customize/plugins](https://claude.ai/customize/plugins). In the
   desktop app, select **Plugins** in the sidebar; if the sidebar shows **Customize** instead,
   select **Customize**, then **Plugins**.
2. Select **Add** › **Add marketplace**, and enter `<owner>/<plugin-repo>` (or the repository's
   github.com address).
3. For a private repository, the dialog asks you to connect GitHub and give the Claude GitHub App
   access to the repository: it shows **Connect GitHub** or **Install the Claude GitHub App**. The
   app needs access to the plugin repository only.
4. Select the plugin, then **Add**, and try one of its skills. It's then on your account in chat,
   Cowork and Claude Code.

**Later releases.** A new version reaches your account on its own once it syncs from GitHub. To get
it now, select **Check for updates** for the marketplace. Turning on **Sync automatically** for it
keeps it current.

**Teammates** do the same steps. On a Team or Enterprise plan, an Owner can instead add the plugin
repository for everyone: **Organization settings** › **Plugins & skills** › **Add** › **Sync from
GitHub** (where Organization settings shows a **Plugins** page instead: **Add plugins** › **Sync
from GitHub**), then set each plugin's **Default access**, such as **Available to install** or
**Installed by default**. Members then get it without access to the repository. That marketplace
syncs when the Owner selects **Re-sync** (or **Check for updates**) on the **Marketplaces** tab, or
on every release once **Sync automatically** is on. Whether members may add their own marketplaces
is the **User-created skills** switch under **Policy**.

## Claude Code

**First release: add and install.** In a session:
```
/plugin marketplace add <owner>/<plugin-repo>
/plugin install <plugin>@<marketplace>
```
For a private repository, Git on this computer must already be signed in to GitHub
(`gh auth login`, then `gh auth setup-git`): Claude Code uses those credentials and never asks.

**Later releases.** `/plugin` › **Marketplaces** › select it › **Update marketplace**, which also
updates its plugins. Then `/reload-plugins` (or start a new session). To stop doing this by hand:
`/plugin` › **Marketplaces** › select it › turn auto-update on.

## ChatGPT and Codex

The plugin repository carries ChatGPT's own files (`.agents/plugins/marketplace.json` and each
plugin's `.codex-plugin/plugin.json`), so ChatGPT and Codex install the same plugins from it.

**A workspace (ChatGPT for business), first release.** A workspace admin adds it for everyone:
1. Admin Console › select the workspace › **Plugins** › **Add** › **Import marketplace**.
2. In **Source**, enter the repository's address only (`https://github.com/<owner>/<plugin-repo>`).
   Leave **Path** and **Branch, tag, or commit** empty.
3. Select **Import marketplace** and authorize GitHub when asked. For a private repository, the
   admin's GitHub account must be able to read it, and any approval the GitHub organization requires
   comes first.
4. Review **Import results**, then open each plugin and set who gets it (**Available** or
   **Installed**). Teammates then find it in ChatGPT's **Plugins** tab.

**A workspace, later releases.** The workspace checks GitHub for updates daily. To get a release now,
the admin goes to Admin Console › **Plugins** › **Marketplaces**, selects the marketplace and chooses
**Sync now**. If a release can't be read, teammates keep the last version that worked.

**On your own computer (Codex), first release.** Run
`codex plugin marketplace add <owner>/<plugin-repo>` (when the leader works in Codex, you run it).
Then type `/plugins` in Codex to browse and install the plugin. In the ChatGPT desktop app, restart
it, open the Plugins Directory, choose the marketplace and install from it. For a private repository,
the add uses Git on this computer; whether it uses this computer's GitHub sign-in (`gh auth login`,
then `gh auth setup-git`) is **unconfirmed**: OpenAI's pages don't say.

**On your own computer, later releases.** Run `codex plugin marketplace upgrade <marketplace>`, then
restart the ChatGPT desktop app or start a new Codex session.

**ChatGPT on the web, without a workspace admin: unconfirmed.** OpenAI's pages describe adding a
marketplace only for workspace admins and through Codex. Say so, and offer the Codex route or asking
their workspace admin.

## Microsoft 365 Copilot (Cowork)

Copilot takes the **plugin archive**, `<plugin>.zip` (`<plugin>-plugin.zip` when a skill has the
plugin's name), from the release (see
[Downloading the ZIP files](#downloading-the-zip-files)). It holds the skills only.

**First release.**
1. In Cowork, on the left navigation menu, select **Plugins**.
2. Select **Add** › **Upload** and choose `<plugin>.zip`. Cowork converts a Claude plugin package
   into its own format, with the skills it holds.
3. To share it, select the plugin, select the **Share** icon, choose **Specific users in your
   organization** (or **Only you**) and select **Publish**.

**Later releases.** Upload the new `<plugin>.zip` the same way, then open the plugin's detail page and
select **Share** to send the new version to everyone you shared it with.

A single skill can be uploaded too (**Add** › **Upload**), but Microsoft's page asks for a `.zip`
with `SKILL.md` at its root; whether it takes `<skill>.zip`, which has the skill's folder at its
root, is **unconfirmed**, so recommend the plugin archive. An admin can deploy a plugin for the whole
organization from the Microsoft 365 admin center; those steps are **unconfirmed** on the pages above
(see [Manage Cowork for your organization](https://learn.microsoft.com/en-us/copilot/cowork/cowork-admin-governance)).

## Gemini

Gemini takes **one skill at a time**, from the release's `<skill>.zip` files (see
[Downloading the ZIP files](#downloading-the-zip-files)). Open each ZIP file on the computer to get
the skill's folder (on a Mac, double-click it; on Windows, right-click it and choose **Extract
All**), because Gemini needs `SKILL.md` directly in what's uploaded. Uploading the ZIP file as it
is, unopened, is **unconfirmed**.

**Gemini app, first release** (web or Mac app):
1. On the sidebar, select **Customize**, then **Skills** at the top. If **Customize** isn't showing,
   select **More** first.
2. Select **Create** › **Upload**, choose the skill's folder and select **Open**, then **Upload**.
   Review it and select **Create**. Repeat for each skill.
3. To share a skill (web app only): on the Skills page, hover over it, select **More** › **Share
   skill**, enter the teammate's email and choose **Viewer**.

**Later releases.** Open the skill, select **More** › **Replace skill**, and upload the whole folder
again.

Gemini refuses an upload over 100 files, scripts that need the internet, and some file types (such
as `.ts`, `.sql`, older Office files, or a ZIP inside the skill); if it refuses one, say which file.

**Gemini Enterprise:** **Skills** in the left navigation › **+** (**Add**) › **Upload skill**, choose
the `.zip` (or the skill's `SKILL.md`) and select **Import**. To share: next to the skill, **More
options** › **Share**, then enter email addresses. Which ZIP layout it accepts, and how to update an
uploaded skill, are **unconfirmed**: Google's page doesn't say.

## Downloading the ZIP files

Each release's ZIP files are on GitHub at
`https://github.com/<owner>/<plugin-repo>/releases/tag/<plugin>-vX.Y.Z`: give that address. (From
the repository's main page: **Releases**, to the right of the list of files, then the version.)
Download `<plugin>.zip` for Copilot, or the `<skill>.zip` files for Gemini.
