#!/usr/bin/env node
// The words readers see about a release of the Hands-on AI plugin. One approved file feeds the
// website's What's New page and the Slack post, so both say exactly what James approved.
// Used by the releasing-the-plugin skill (.claude/skills/), which explains the whole release.
//
//   node scripts/release-words.mjs check   <words.md>    shows the words and the Slack post
//   node scripts/release-words.mjs approve <words.md>    after James's yes: records these words
//   node scripts/release-words.mjs apply   <words.md> --page <hands-on-ai-skills.md>
//   node scripts/release-words.mjs slack   <words.md> --send    once the live site shows them
//   node scripts/release-words.mjs slack   <words.md> --seen | --not-seen
//       only after Slack gave no clear answer and James looked in the channel
//
// The words file starts with "# Release <x.y.z>". For a new version (z is 0) a one-sentence
// summary and the four parts below follow; for a small update, one line of text.
//
// Records live in outputs/releases/ in the main checkout, which git ignores. The Slack link is
// SLACK_WEBHOOK_SKILLS, from the environment or that checkout's .env. It is never printed.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const SITE = 'https://jamesgray.ai'
const PARTS = ['What changed', 'What it means for you', 'Try this', 'Do you need to do anything?']
const SMALL_HEADING = '### Small updates'
const SLACK_LIMIT = 3000 // characters in one Slack text block

const fail = (message) => {
  throw new Error(message)
}

/** Each line with its position, and whether it is inside a fenced block such as a prompt. */
function readLines(text) {
  let fence = null
  let offset = 0
  return text.split('\n').map((line) => {
    const mark = line.match(/^\s*(`{3,}|~{3,})/)?.[1]
    const fenced = Boolean(fence || mark)
    if (mark && !fence) fence = mark
    else if (mark && mark[0] === fence?.[0] && mark.length >= fence.length) fence = null
    const at = offset
    offset += line.length + 1
    return { line, at, fenced }
  })
}

/** The text cut at its headings: first what comes before them, then each with its text. */
function splitAtHeadings(text) {
  const blocks = [{ heading: null, lines: [] }]
  for (const { line, fenced } of readLines(text)) {
    if (!fenced && /^#{1,6}\s/.test(line)) blocks.push({ heading: line.trim(), lines: [] })
    else blocks[blocks.length - 1].lines.push(line)
  }
  return blocks.map(({ heading, lines }) => ({ heading, body: lines.join('\n').trim() }))
}

export function parseWords(source) {
  const text = source.replace(/\r\n/g, '\n').trim()
  const [, version, rest] = text.match(/^# Release (\d+\.\d+\.\d+)[ \t]*(?:\n([\s\S]*))?$/) ?? []
  if (!version) fail('The file must start with "# Release <version>", such as # Release 11.6.0')
  const body = (rest ?? '').trim()
  const heading = version.split('.').slice(0, 2).join('.')
  const [intro, ...parts] = splitAtHeadings(body)

  if (!version.endsWith('.0')) {
    if (!body || body.includes('\n') || parts.length) fail(`${version} is a small update: write one line of text`)
    if (/^(minor |small |various )?(bug ?fixes|fixes|improvements)\b[^:]*$/i.test(body)) {
      fail(`${version}: say what changed, in plain words`)
    }
    return { kind: 'small update', version, heading, body, summary: body }
  }
  const stray = parts.find((part) => !part.heading.startsWith('### '))
  if (stray) fail(`${version}: the heading "${stray.heading}" would break the page; use ### for the four parts only`)
  if (!intro.body || intro.body.includes('\n')) fail(`${version} must open with a one-sentence summary`)
  const names = parts.map((part) => part.heading.slice(4))
  if (names.join('\n') !== PARTS.join('\n')) {
    fail(`${version} must have these parts, in this order: ${PARTS.map((name) => `### ${name}`).join(', ')}`)
  }
  for (const part of parts) if (!part.body) fail(`${version} has nothing under ${part.heading}`)
  const [, meaning, tryThis, action] = parts.map((part) => part.body)
  return { kind: 'new version', version, heading, body, summary: intro.body, meaning, tryThis, action }
}

// --- The website's text ------------------------------------------------------

/** The page with the words in it. The same words a second time change nothing. */
export function addToPage(page, words, day) {
  const section = page.match(/^# What's New\n/m)
  if (!section) fail("The page has no # What's New")
  const start = section.index + section[0].length
  const rest = page.slice(start)
  const next = readLines(rest).find(({ line, fenced }) => !fenced && line.startsWith('# '))
  const length = next?.at ?? rest.length
  const before = page.slice(0, start)
  const after = page.slice(start + length)
  let news = page.slice(start, start + length)

  const at = (heading) => {
    const found = readLines(news).filter(({ line, fenced }) => !fenced && line.startsWith('## '))
    const i = found.findIndex(({ line }) => line.startsWith(`## ${heading} (`))
    return i === -1 ? null : { from: found[i].at, to: found[i + 1]?.at ?? news.length }
  }
  const place = at(words.heading)
  const entry = place && news.slice(place.from, place.to)
  const [main, small = ''] = entry ? entry.split(`\n${SMALL_HEADING}\n`) : []

  if (words.kind === 'new version') {
    if (entry) {
      return main.slice(main.indexOf('\n')).trim() === words.body ? page : fail(`${words.heading} is already there with other words`)
    }
    news = `\n## ${words.heading} (${day})\n\n${words.body}\n${news}`
    return before + news + after
  }

  if (!entry) fail(`${words.heading} is not on the page, so ${words.version} has nowhere to go`)
  const known = small.split('\n').find((line) => line.startsWith(`- **${words.version} (`))
  if (known) {
    return known.replace(/^.*?:\*\* /, '') === words.body ? page : fail(`${words.version} is already there with other words`)
  }
  const lines = [`- **${words.version} (${day}):** ${words.body}`, small.trim()].filter(Boolean)
  const updated = `${main.trimEnd()}\n\n${SMALL_HEADING}\n\n${lines.join('\n')}\n\n`
  return before + news.slice(0, place.from) + updated + news.slice(place.to) + after
}

// --- The Slack post ----------------------------------------------------------

const toSlack = (markdown) =>
  markdown
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/^(\s*```)\w+$/gm, '$1')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => `<${url.startsWith('/') ? SITE + url : url}|${label}>`)
    .replace(/\*\*([^*]+)\*\*/g, '*$1*')
    .replace(/^(\s*)- /gm, '$1• ')

export function slackMessage(words) {
  if (words.kind !== 'new version') fail(`${words.version}: only new versions are announced in Slack`)
  const title = `Hands-on AI skills ${words.heading}: ${words.summary}`
  const id = words.heading.replace(/\./g, '-')
  const text = [
    `*${toSlack(title)}*`,
    `*What it means for you:* ${toSlack(words.meaning)}`,
    `*Try this:* ${toSlack(words.tryThis)}`,
    `*Do you need to do anything?* ${toSlack(words.action)}`,
    `See everything that changed and how to update: ${SITE}/skills/whats-new#v${id}`,
  ].join('\n\n')
  if (text.length > SLACK_LIMIT) fail(`The Slack post is too long: ${text.length} characters, and Slack takes ${SLACK_LIMIT}`)
  return { text: title, blocks: [{ type: 'section', text: { type: 'mrkdwn', text } }], unfurl_links: false }
}

// --- Approval and sending ----------------------------------------------------

const digest = (source) => createHash('sha256').update(JSON.stringify(parseWords(source))).digest('hex')
const recordFile = (source, dir) => path.join(dir, `${parseWords(source).version}.json`)
const readRecord = (file) => (fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : null)
const writeRecord = (file, record) => fs.writeFileSync(file, JSON.stringify(record, null, 2) + '\n')

export function approve(source, dir) {
  const file = recordFile(source, dir)
  const known = readRecord(file)
  if (known?.slack && known.words !== digest(source)) fail('These words were already posted in Slack. Correct the website instead.')
  fs.mkdirSync(dir, { recursive: true })
  writeRecord(file, { ...known, words: digest(source), approved: known?.approved ?? new Date().toISOString() })
}

export function requireApproved(source, dir) {
  const record = readRecord(recordFile(source, dir))
  if (!record) fail(`James has not approved the words for ${parseWords(source).version}`)
  if (record.words !== digest(source)) fail('The words changed since James approved them. Ask him again.')
  return record
}

const LOOK = 'The post may already be there. Ask James to look in the channel before anything else is sent.'

/** What James saw in the channel, after an answer from Slack that was not clear. */
export function settle(source, dir, posted) {
  const record = requireApproved(source, dir)
  if (record.slack !== 'sending') fail('There is no unclear post to settle')
  const { slack, ...rest } = record
  writeRecord(recordFile(source, dir), posted ? { ...rest, slack: 'sent' } : rest)
}

export async function postToSlack(source, { dir, webhook, fetch }) {
  const words = parseWords(source)
  const message = slackMessage(words)
  const record = requireApproved(source, dir)
  const file = recordFile(source, dir)
  if (record.slack === 'sent') return `${words.heading} was already posted. Nothing sent.`
  if (record.slack) fail(LOOK)
  if (!webhook?.startsWith('https://hooks.slack.com/')) fail('SLACK_WEBHOOK_SKILLS is missing, or is not a Slack webhook link')

  const read = async (address) => {
    const response = await fetch(SITE + address, { signal: AbortSignal.timeout(20_000) })
    return response.ok ? (await response.text()).replace(/<!--.*?-->/g, '') : ''
  }
  const [skills, whatsNew] = await Promise.all([read('/skills'), read('/skills/whats-new')])
  const shown = skills.match(/The current version is (\d+(?:\.\d+)+)/)?.[1]
  if (shown !== words.version || !whatsNew.includes(`id="v${words.heading.replace(/\./g, '-')}"`)) {
    fail(`The live site does not show ${words.version} yet. Nothing sent.`)
  }

  // Recorded first: if this stops halfway, the next run must not send it again.
  writeRecord(file, { ...record, slack: 'sending' })
  let response
  try {
    response = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(message),
      signal: AbortSignal.timeout(20_000),
    })
  } catch {
    fail(`Slack gave no answer. ${LOOK}`) // the original error can hold the link
  }
  if (response.status >= 500) fail(`Slack answered ${response.status}. ${LOOK}`)
  if (!response.ok) {
    writeRecord(file, record)
    fail(`Slack refused the post (${response.status}). Nothing was sent.`)
  }
  writeRecord(file, { ...record, slack: 'sent', sentAt: new Date().toISOString() })
  return `Posted ${words.heading} in Slack.`
}

// --- Command line ------------------------------------------------------------

function mainCheckout() {
  const git = execFileSync('git', ['rev-parse', '--path-format=absolute', '--git-common-dir'], {
    cwd: import.meta.dirname,
    encoding: 'utf8',
  })
  return path.dirname(git.trim())
}

function webhookFrom(checkout) {
  if (process.env.SLACK_WEBHOOK_SKILLS) return process.env.SLACK_WEBHOOK_SKILLS
  const file = path.join(checkout, '.env')
  if (!fs.existsSync(file)) return undefined
  const line = fs.readFileSync(file, 'utf8').match(/^\s*(?:export\s+)?SLACK_WEBHOOK_SKILLS=(.*)$/m)
  return line?.[1].trim().replace(/^(['"])(.*)\1$/, '$2')
}

async function main([command, file, ...options]) {
  const usage = 'Usage: release-words.mjs check|approve|apply|slack <words.md> [--page <file>] [--send | --seen | --not-seen]'
  if (!['check', 'approve', 'apply', 'slack'].includes(command) || !file) fail(usage)
  const source = fs.readFileSync(file, 'utf8')
  const words = parseWords(source)
  const checkout = mainCheckout()
  const dir = path.join(checkout, 'outputs', 'releases')
  const preview = () => slackMessage(words).blocks[0].text.text

  if (command === 'check') {
    console.log(`${words.version}, a ${words.kind}. On the website:\n\n${words.body}\n`)
    console.log(words.kind === 'new version' ? `In Slack:\n\n${preview()}` : 'No Slack post.')
  } else if (command === 'approve') {
    approve(source, dir)
    console.log(`Recorded James's approval of these words for ${words.version}.`)
  } else if (command === 'apply') {
    const page = options[options.indexOf('--page') + 1]
    if (!options.includes('--page') || !page) fail(usage)
    requireApproved(source, dir)
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago' }).format(new Date())
    const before = fs.readFileSync(page, 'utf8')
    const after = addToPage(before, words, today)
    if (after !== before) fs.writeFileSync(page, after)
    console.log(after === before ? `${words.version} is already on the page.` : `Added ${words.version} to the page.`)
  } else if (options.includes('--seen') || options.includes('--not-seen')) {
    const posted = options.includes('--seen')
    settle(source, dir, posted)
    console.log(posted ? 'Recorded as posted.' : 'Recorded as not posted. It can be sent again.')
  } else if (options.includes('--send')) {
    console.log(await postToSlack(source, { dir, webhook: webhookFrom(checkout), fetch }))
  } else {
    console.log(`Not sent. This is the post:\n\n${preview()}`)
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href) {
  main(process.argv.slice(2)).catch((error) => {
    console.error(`Error: ${error.message}`)
    process.exitCode = 1
  })
}
