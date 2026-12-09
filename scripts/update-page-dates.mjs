/**
 * Writes src/lib/page-dates.json: the day each page's English text last changed,
 * read from git. sitemap.ts sends these dates to Google as <lastmod>.
 *
 * Until 8 Dec 2026 the sitemap carried one hand-typed date (24 July) for every
 * static page and tutorial, so Google was told nothing had changed since.
 *
 *   node scripts/update-page-dates.mjs     (needs the full git history)
 *
 * .githooks/pre-push runs it and refuses a push while the file is stale. Robot
 * commits (blog, site fixes) are picked up by the next push from a person.
 */
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { writeFileSync } from 'node:fs'

const PAGES = {
  '': ['hero', 'features', 'useCases', 'howItWorks', 'homePricing', 'homeFaq', 'homeShowcase', 'homeCta'],
  '/pricing': ['pricing'],
  '/features': ['featuresPage'],
  '/about': ['about'],
  '/for-av-companies': ['avPage'],
  '/for-event-planners': ['plannerPage'],
  '/av-cost-calculator': ['avCalculator'],
  '/contact': ['contact'],
  '/privacy': ['privacy', 'dataHandling'],
  '/terms': ['terms'],
  '/docs': ['docs'],
}
const FILES = {
  '/docs/api': 'src/app/[locale]/docs/api/page.tsx',
  '/docs/widget': 'src/app/[locale]/docs/widget/page.tsx',
  '/docs/mcp': 'src/app/[locale]/docs/mcp/page.tsx',
  '/docs/webhooks': 'src/app/[locale]/docs/webhooks/page.tsx',
  '/compare/rentman-alternative': 'src/app/[locale]/compare/rentman-alternative/page.tsx',
}

const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 1 << 28 })
if (git('rev-parse', '--is-shallow-repository').trim() === 'true') throw new Error('needs the full git history')

const history = (file) =>
  git('log', '--first-parent', '--format=%H %cs', '--', file).trim().split('\n').map((l) => l.split(' '))
// Letters and digits only: a punctuation clean-up across every post (6 Dec 2026) is not an update.
const hash = (v) => createHash('sha1').update((JSON.stringify(v) ?? '').replace(/\\[nt]|[^\p{L}\p{N}]/gu, '')).digest('hex')

/** Walk back from the newest version; a key's date is the oldest commit that still has today's text. */
function lastChanged(file, parse) {
  const dates = {}
  let now
  const open = new Set()
  for (const [sha, day] of history(file)) {
    const version = parse(git('show', `${sha}:${file}`))
    if (!now) {
      now = version
      Object.keys(now).forEach((k) => open.add(k))
    }
    for (const k of open) {
      if (version[k] === now[k]) dates[k] = day
      else open.delete(k)
    }
    if (!open.size) break
  }
  return dates
}

const messages = lastChanged('src/messages/en.json', (src) => {
  const m = JSON.parse(src)
  const out = {}
  for (const [path, spaces] of Object.entries(PAGES)) out[path] = hash(spaces.map((s) => m[s]))
  for (const [slug, post] of Object.entries(m.posts ?? {})) out[`/blog/${slug}`] = hash(post)
  return out
})

const tutorials = lastChanged('src/lib/tutorials/en.ts', (src) =>
  Object.fromEntries(
    src.split(/\n {2}\{\n(?= {4}slug: ')/).slice(1).map((block) => [`/tutorials/${block.match(/slug: '([^']+)'/)[1]}`, hash(block.trim())]),
  ),
)
const files = Object.fromEntries(Object.entries(FILES).map(([path, file]) => [path, history(file)[0][1]]))

const all = { ...messages, ...tutorials, ...files }
const sorted = Object.fromEntries(Object.keys(all).sort().map((k) => [k, all[k]]))
writeFileSync(new URL('../src/lib/page-dates.json', import.meta.url), JSON.stringify(sorted, null, 2) + '\n')
console.log(`page-dates.json: ${Object.keys(sorted).length} pages`)
