#!/usr/bin/env node
/**
 * Writes approved site-fix copy (page titles and meta descriptions) into the
 * 5 message files. Run by .github/workflows/site-fix-publish.yml.
 *
 * The app's agent team approves site-fix changes (SEO Specialist proposes, the
 * Head of Growth and any affected department review, code checks the text).
 * The app lists them at site-fix-feed once the owner's veto window has passed,
 * and also lists "revert" jobs when a 4/8-week Search Console check finds the
 * page did clearly worse. The app's site-fix-sync confirms each change on the
 * live site; this script only writes.
 *
 * What it may change, and nothing else (checked on the parsed files after the
 * edit, so a bug here cannot widen it):
 *   <namespace>.metaTitle and <namespace>.metaDescription, for the namespace
 *   the named page's own page.tsx reads with getTranslations("<namespace>").
 * It never touches blog-posts.ts or posts.* keys (the blog pipeline owns them).
 *
 * Usage: node scripts/apply-site-fixes.mjs [--dry-run] [--feed-file path]
 * When GITHUB_OUTPUT is set it writes summary=<one line> for the commit.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const FEED_URL = 'https://rurazinghbfskuoeikwi.supabase.co/functions/v1/site-fix-feed'
const LANGS = ['en', 'pl', 'de', 'fr', 'ar']
const SUFFIX = ' | CueQuote' // the layout's title template adds it to every page but the home page
const LIMITS = { title: 60, meta: 160 }

function fail(msg) {
  console.error(`apply-site-fixes: ${msg}`)
  process.exit(1)
}

function args() {
  const a = process.argv.slice(2)
  const i = a.indexOf('--feed-file')
  return { dryRun: a.includes('--dry-run'), feedFile: i >= 0 ? a[i + 1] : null }
}

async function loadJobs(feedFile) {
  let text
  if (feedFile) {
    try { text = fs.readFileSync(feedFile, 'utf8') } catch (e) { fail(`cannot read feed file ${feedFile}: ${e.message}`) }
  } else {
    let res
    try { res = await fetch(FEED_URL, { signal: AbortSignal.timeout(30000) }) } catch (e) { fail(`feed unreachable (${FEED_URL}): ${e.message}`) }
    text = await res.text()
    if (!res.ok) fail(`feed returned HTTP ${res.status}: ${text.slice(0, 300)}`)
  }
  let feed
  try { feed = JSON.parse(text) } catch (e) { fail(`feed is not valid JSON: ${e.message}`) }
  if (!feed || !Array.isArray(feed.jobs)) fail('feed has no "jobs" array')
  return feed.jobs
}

/** The page.tsx that renders a page path, e.g. /about -> src/app/[locale]/about/page.tsx */
function pageFile(page) {
  return path.join(ROOT, 'src/app/[locale]', page === '/' ? '' : page.slice(1), 'page.tsx')
}

/** Why a job cannot be applied, or null. */
function jobProblem(job) {
  if (!job || typeof job !== 'object') return 'not an object'
  if (!/^[0-9a-f-]{36}$/.test(String(job.id))) return `bad id ${JSON.stringify(job.id)}`
  if (job.kind !== 'apply' && job.kind !== 'revert') return `unknown kind ${JSON.stringify(job.kind)}`
  if (typeof job.page !== 'string' || !/^\/[a-z0-9-]*$/.test(job.page)) return `bad page ${JSON.stringify(job.page)}`
  if (typeof job.namespace !== 'string' || !/^[A-Za-z]+$/.test(job.namespace) || job.namespace === 'posts') return `bad namespace ${JSON.stringify(job.namespace)}`
  // Bind the copy to its page: that page's own code must read this namespace.
  let src
  try { src = fs.readFileSync(pageFile(job.page), 'utf8') } catch { return `no page file for ${job.page}` }
  if (!src.includes(`getTranslations("${job.namespace}")`) && !src.includes(`getTranslations('${job.namespace}')`)) {
    return `${job.page} does not read the "${job.namespace}" messages`
  }
  if (!job.copy || typeof job.copy !== 'object') return 'no copy'
  for (const lang of LANGS) {
    const c = job.copy[lang] ?? { title: null, meta: null }
    for (const field of ['title', 'meta']) {
      const v = c[field]
      if (v == null) continue
      if (typeof v !== 'string' || !v.trim() || /[\n\r]/.test(v)) return `${lang} ${field} is not one line of text`
      if (v.includes('—')) return `${lang} ${field} has an em-dash`
      const shown = field === 'title' && job.page !== '/' ? v + SUFFIX : v
      if ([...shown].length > LIMITS[field]) return `${lang} ${field} is ${[...shown].length} characters as shown (max ${LIMITS[field]})`
    }
  }
  return null
}

/** Dotted paths whose values differ between two parsed JSON trees. */
function changedPaths(a, b, prefix = '') {
  if (a === b) return []
  const isObj = (x) => x && typeof x === 'object' && !Array.isArray(x)
  if (!isObj(a) || !isObj(b)) return JSON.stringify(a) === JSON.stringify(b) ? [] : [prefix || '(root)']
  const out = []
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) out.push(...changedPaths(a[k], b[k], prefix ? `${prefix}.${k}` : k))
  return out
}

async function main() {
  const { dryRun, feedFile } = args()
  const jobs = await loadJobs(feedFile)
  if (!jobs.length) { console.log('nothing to publish'); return }

  const files = {}
  for (const lang of LANGS) {
    const file = path.join(ROOT, 'src/messages', `${lang}.json`)
    const raw = fs.readFileSync(file, 'utf8')
    const json = JSON.parse(raw)
    if (JSON.stringify(json, null, 2) + '\n' !== raw) fail(`${lang}.json is not in 2-space JSON.stringify format; refusing to reformat it`)
    files[lang] = { file, original: JSON.parse(raw), json }
  }

  const done = []
  const allowed = new Set()
  const pages = new Set()
  for (const job of jobs) {
    const problem = jobProblem(job)
    if (problem) fail(`job ${job?.id ?? '?'}: ${problem}`) // red run: the app's watchdog reports it stuck
    if (pages.has(job.page)) { console.log(`SKIP ${job.id}: another job for ${job.page} runs first`); continue }
    pages.add(job.page)
    let wrote = 0
    for (const lang of LANGS) {
      const ns = files[lang].json[job.namespace]
      if (!ns || typeof ns !== 'object' || typeof ns.metaTitle !== 'string' || typeof ns.metaDescription !== 'string') {
        fail(`job ${job.id}: ${lang}.json has no ${job.namespace}.metaTitle/metaDescription`)
      }
      const c = job.copy[lang] ?? {}
      if (c.title != null && ns.metaTitle !== c.title) { ns.metaTitle = c.title; wrote++ }
      if (c.meta != null && ns.metaDescription !== c.meta) { ns.metaDescription = c.meta; wrote++ }
    }
    allowed.add(`${job.namespace}.metaTitle`).add(`${job.namespace}.metaDescription`)
    if (wrote) done.push(`${job.kind === 'revert' ? 'revert ' : ''}${job.page} (${wrote} field${wrote > 1 ? 's' : ''}, action ${job.id.slice(0, 8)})`)
    else console.log(`already live in the files: ${job.page} (${job.id})`)
  }

  const writes = []
  for (const lang of LANGS) {
    const { file, original, json } = files[lang]
    const changed = changedPaths(original, json)
    const outside = changed.filter((p) => !allowed.has(p))
    if (outside.length) fail(`${lang}.json: refusing, would change ${outside.join(', ')}`)
    if (changed.length) writes.push([file, JSON.stringify(json, null, 2) + '\n'])
  }

  if (!writes.length) { console.log('nothing to write'); return }
  if (dryRun) { console.log(`dry run: would write ${writes.map(([f]) => path.relative(ROOT, f)).join(', ')}: ${done.join('; ')}`); return }
  for (const [file, content] of writes) fs.writeFileSync(`${file}.tmp`, content)
  for (const [file] of writes) fs.renameSync(`${file}.tmp`, file)
  console.log(`wrote ${writes.map(([f]) => path.relative(ROOT, f)).join(', ')}: ${done.join('; ')}`)
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `summary=${done.join('; ')}\n`)
}

main().catch((e) => fail(e.stack || e.message))
