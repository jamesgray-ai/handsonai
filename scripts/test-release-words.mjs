// Tests for release-words.mjs. Run: node --test scripts/test-release-words.mjs
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { test } from 'node:test'
import {
  addToPage,
  approve,
  parseWords,
  postToSlack,
  requireApproved,
  settle,
  slackMessage,
} from './release-words.mjs'

const BIG = `# Release 11.6.0

You can plan a workflow in half the time.

### What changed

The \`design\` skill asks fewer questions.

### What it means for you

You see a **first plan** sooner. [Read more](/skills).

### Try this

"Help me design R&D's <next> workflow."

### Do you need to do anything?

Yes, update the skills.
`
const SMALL = `# Release 11.5.2

Fixed a step that asked the same question twice.
`
const entry = (version, day, extra = '') =>
  `## ${version} (${day})\n\nSummary.\n\n### What changed\n\nA.\n\n### What it means for you\n\nB.\n\n### Try this\n\nC.\n\n### Do you need to do anything?\n\nNo.\n${extra}`
const PAGE = `---\ntype: SitePage\n---\n# What They Are\n\nOne. Two.\n\n# What's New\n\n${entry('11.5', '2026-12-07')}\n${entry('11.4', '2026-11-30')}\n# Install\n\nSteps.\n`
const LINE = '- **11.5.2 (2026-12-23):** Fixed a step that asked the same question twice.'

test('a new version and a small update are read by their number', () => {
  const big = parseWords(BIG)
  assert.equal(big.kind, 'new version')
  assert.equal(big.heading, '11.6')
  assert.equal(big.summary, 'You can plan a workflow in half the time.')
  const small = parseWords(SMALL)
  assert.equal(small.kind, 'small update')
  assert.equal(small.heading, '11.5')
})

for (const [name, words, re] of [
  ['no version', BIG.replace('# Release 11.6.0', '# Release'), /# Release <version>/],
  ['a missing part', BIG.replace(/### Try this[\s\S]*?(?=###)/, ''), /must have these parts/],
  ['an empty part', BIG.replace('Yes, update the skills.', ''), /nothing under/],
  ['no summary', BIG.replace('You can plan a workflow in half the time.', ''), /summary/],
  ['two lines in a small update', `${SMALL}\nAnd more.\n`, /one line/],
  ['an empty small update', '# Release 11.5.2\n', /one line/],
  ['a small update that says nothing', '# Release 11.5.2\n\nBug fixes and improvements.\n', /what changed/],
  ['a heading inside the words', BIG.replace('Yes, update', '# Install\n\nYes, update'), /heading/],
]) {
  test(`refused: ${name}`, () => assert.throws(() => parseWords(words), re))
}

test('a new version goes above the others, word for word', () => {
  const page = addToPage(PAGE, parseWords(BIG), '2026-12-23')
  const body = BIG.replace('# Release 11.6.0\n\n', '')
  assert.ok(page.includes(`# What's New\n\n## 11.6 (2026-12-23)\n\n${body}\n## 11.5 (`))
  assert.equal(page.replace(`## 11.6 (2026-12-23)\n\n${body}\n`, ''), PAGE)
})

test('a prompt with headings in it is only text', () => {
  const fenced = '```text\n# Goal\n## 9.9 (2026-01-01)\nPlan my week.\n```'
  const words = parseWords(BIG.replace(/"Help me design.*/, fenced))
  const page = addToPage(PAGE, words, '2026-12-23')
  assert.equal(addToPage(page, words, '2026-12-23'), page)
  const small = addToPage(page, parseWords(SMALL), '2026-12-23')
  assert.ok(small.includes(`No.\n\n${'### Small updates'}\n\n${LINE}\n\n## 11.4 (`))
})

test('the first small update opens its part, inside its own version', () => {
  const page = addToPage(PAGE, parseWords(SMALL), '2026-12-23')
  assert.ok(page.includes(`No.\n\n### Small updates\n\n${LINE}\n\n## 11.4 (`))
  assert.equal(page.replace(`\n### Small updates\n\n${LINE}\n`, ''), PAGE)
})

test('a later small update goes above the earlier one', () => {
  const once = addToPage(PAGE, parseWords(SMALL), '2026-12-23')
  const next = parseWords('# Release 11.5.10\n\nClearer steps.\n')
  const page = addToPage(once, next, '2026-12-24')
  assert.ok(page.includes(`### Small updates\n\n- **11.5.10 (2026-12-24):** Clearer steps.\n${LINE}\n`))
})

test('a small update of the last version stays above the next section', () => {
  const words = parseWords('# Release 11.4.1\n\nClearer steps.\n')
  const page = addToPage(PAGE, words, '2026-12-23')
  assert.ok(page.includes('- **11.4.1 (2026-12-23):** Clearer steps.\n\n# Install\n'))
})

test('running it again changes nothing, even on a later day', () => {
  for (const words of [BIG, SMALL].map(parseWords)) {
    const once = addToPage(PAGE, words, '2026-12-23')
    assert.equal(addToPage(once, words, '2026-12-24'), once)
  }
})

test('different words for a version already there are refused', () => {
  const once = addToPage(PAGE, parseWords(BIG), '2026-12-23')
  const changed = parseWords(BIG.replace('fewer', 'fewer good'))
  assert.throws(() => addToPage(once, changed, '2026-12-23'), /already there with other words/)
  const small = addToPage(PAGE, parseWords(SMALL), '2026-12-23')
  const other = parseWords(SMALL.replace('twice', 'again'))
  assert.throws(() => addToPage(small, other, '2026-12-23'), /already there with other words/)
})

test('a small update needs its version on the page', () => {
  const words = parseWords('# Release 11.7.1\n\nClearer steps.\n')
  assert.throws(() => addToPage(PAGE, words, '2026-12-23'), /11\.7 is not on the page/)
})

test('the Slack post uses the approved words, in Slack’s own format', () => {
  const { text, blocks } = slackMessage(parseWords(BIG))
  assert.equal(text, 'Hands-on AI skills 11.6: You can plan a workflow in half the time.')
  assert.equal(
    blocks[0].text.text,
    [
      '*Hands-on AI skills 11.6: You can plan a workflow in half the time.*',
      '*What it means for you:* You see a *first plan* sooner. <https://jamesgray.ai/skills|Read more>.',
      '*Try this:* "Help me design R&amp;D\'s &lt;next&gt; workflow."',
      '*Do you need to do anything?* Yes, update the skills.',
      'See everything that changed and how to update: https://jamesgray.ai/skills/whats-new#v11-6',
    ].join('\n\n')
  )
})

test('a small update has no Slack post', () => {
  assert.throws(() => slackMessage(parseWords(SMALL)), /only new versions/)
})

test('a post too long for Slack is refused, not cut', () => {
  const long = BIG.replace('Yes, update the skills.', 'Update. '.repeat(500))
  assert.throws(() => slackMessage(parseWords(long)), /too long/)
})

const folder = () => fs.mkdtempSync(path.join(os.tmpdir(), 'release-words-'))
const WEBHOOK = 'https://hooks.slack.com/services/T0/B0/not-a-real-one'
const live = { current: '11.6.0', whatsNew: '<section id="v11-6">' }
/** A stand-in for the live site and Slack. */
function web({ status = 200, body = 'ok', site = live } = {}) {
  const posts = []
  const fetch = async (url, options) => {
    if (url.startsWith('https://hooks.slack.com/')) {
      posts.push(JSON.parse(options.body))
      if (status === 'broken') throw new Error(`failed to reach ${url}`)
      return { ok: status === 200, status, text: async () => body }
    }
    const page = url.endsWith('/whats-new')
      ? site.whatsNew
      : `The current version is <!-- -->${site.current}<!-- -->.`
    return { ok: true, status: 200, text: async () => page }
  }
  return { fetch, posts }
}
const approved = () => {
  const dir = folder()
  approve(BIG, dir)
  return dir
}

test('words that changed after the approval are refused', () => {
  const dir = approved()
  assert.doesNotThrow(() => requireApproved(BIG, dir))
  assert.throws(() => requireApproved(BIG.replace('half', 'a third of'), dir), /changed since James approved/)
  assert.throws(() => requireApproved(SMALL, dir), /has not approved/)
})

test('approving other words after the post is sent is refused', async () => {
  const dir = approved()
  await postToSlack(BIG, { dir, webhook: WEBHOOK, fetch: web().fetch })
  assert.throws(() => approve(BIG.replace('half', 'a third of'), dir), /already posted/)
})

test('it posts once, and a second run sends nothing', async () => {
  const dir = approved()
  const { fetch, posts } = web()
  assert.match(await postToSlack(BIG, { dir, webhook: WEBHOOK, fetch }), /Posted/)
  assert.match(await postToSlack(BIG, { dir, webhook: WEBHOOK, fetch }), /already posted/)
  assert.equal(posts.length, 1)
})

test('it does not post before the site shows the release', async () => {
  for (const site of [{ ...live, current: '11.5.1' }, { ...live, whatsNew: '<section id="v11-5">' }]) {
    const { fetch, posts } = web({ site })
    const dir = approved()
    await assert.rejects(postToSlack(BIG, { dir, webhook: WEBHOOK, fetch }), /does not show 11\.6/)
    assert.equal(posts.length, 0)
  }
})

test('an unclear answer stops every later try, and never shows the link', async () => {
  const dir = approved()
  const first = web({ status: 'broken' })
  await assert.rejects(postToSlack(BIG, { dir, webhook: WEBHOOK, fetch: first.fetch }), (error) => {
    assert.match(error.message, /look in the channel/)
    assert.doesNotMatch(error.message, /hooks\.slack\.com/)
    return true
  })
  const second = web()
  await assert.rejects(postToSlack(BIG, { dir, webhook: WEBHOOK, fetch: second.fetch }), /look in the channel/)
  assert.equal(second.posts.length, 0)
})

test('after James looks, an unclear post is closed or sent again', async () => {
  for (const seen of [true, false]) {
    const dir = approved()
    const broken = web({ status: 'broken' })
    await assert.rejects(postToSlack(BIG, { dir, webhook: WEBHOOK, fetch: broken.fetch }))
    settle(BIG, dir, seen)
    const { fetch, posts } = web()
    await postToSlack(BIG, { dir, webhook: WEBHOOK, fetch })
    assert.equal(posts.length, seen ? 0 : 1)
    assert.throws(() => settle(BIG, dir, false), /no unclear post/)
  }
})

test('a clear refusal by Slack can be tried again', async () => {
  const dir = approved()
  const refused = web({ status: 404, body: 'no_service' })
  await assert.rejects(postToSlack(BIG, { dir, webhook: WEBHOOK, fetch: refused.fetch }), /refused.*404/)
  assert.match(await postToSlack(BIG, { dir, webhook: WEBHOOK, fetch: web().fetch }), /Posted/)
})

test('it needs a Slack link, and does not repeat a wrong one', async () => {
  const dir = approved()
  for (const webhook of [undefined, '', 'https://example.com/secret-part']) {
    await assert.rejects(postToSlack(BIG, { dir, webhook, fetch: web().fetch }), (error) => {
      assert.match(error.message, /SLACK_WEBHOOK_SKILLS/)
      assert.doesNotMatch(error.message, /secret-part/)
      return true
    })
  }
})
