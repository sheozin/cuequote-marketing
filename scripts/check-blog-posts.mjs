#!/usr/bin/env node
/**
 * The lock on the blog. Runs inside `npm run build`, so Vercel refuses to
 * deploy a post that breaks it, whoever pushed it. On 2 Dec 2026 a post written
 * by hand went live with no screens: the Content Editor only sees posts that go
 * through the app's blog pipeline, and nothing checked the others.
 *
 * Every post not in "baseline" (src/lib/blog-approvals.json: live before 6 Dec
 * 2026, never add to it) needs the house rules below and an approval of exactly
 * its English text. The app's approval-check function answers that:
 *   - an article the Content Editor approved, published word for word, or
 *   - a post the owner approved in Control Center > Waiting on you (mig 570).
 * For a post written by hand: push it to a branch, and when its Vercel preview
 * is ready, insert into owner_approvals (kind 'blog-post', ref slug, the hash
 * this script prints, a title, a detail, the preview url). Merge after the yes.
 * Any later edit to the text needs a new approval. Previews skip this step.
 */
import fs from 'node:fs'
import path from 'node:path'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const APPROVALS_FILE = path.join(ROOT, 'src', 'lib', 'blog-approvals.json')
const APPROVAL_URL = 'https://rurazinghbfskuoeikwi.supabase.co/functions/v1/approval-check'

const postHash = (p) => createHash('sha256').update(JSON.stringify([p.title, p.excerpt, p.content])).digest('hex').slice(0, 16)

function postProblems(p, fileSize) {
  const out = []
  if (!p || !Array.isArray(p.content)) return ['no English text in en.json']
  const all = [p.title, p.excerpt, ...p.content].join('\n')
  if (p.title.length > 60) out.push(`title is ${p.title.length} characters (max 60)`)
  if (p.excerpt.length > 160) out.push(`excerpt is ${p.excerpt.length} characters (max 160)`)
  if (all.includes('—')) out.push('contains an em-dash')
  if (/\p{Emoji_Presentation}/u.test(all)) out.push('contains an emoji')
  const images = p.content.filter((c) => c.startsWith('[IMAGE:'))
  if (!images.length) out.push('has no image: place 1 to 3 real app screens, or the release banner')
  for (const c of images) {
    const m = c.match(/^\[IMAGE:(\/[^\]|]+)\|([^\]]+)\]$/)
    if (!m) { out.push(`bad image entry ${c.slice(0, 60)}`); continue }
    const size = fileSize(m[1])
    if (size === null) out.push(`image ${m[1]} is not in public/`)
    else if (size > 600_000) out.push(`image ${m[1]} is ${size} bytes (max 600 KB)`)
    const words = m[2].trim().split(/\s+/).length
    if (words < 8 || words > 25) out.push(`alt text of ${m[1]} is ${words} words (8 to 25)`)
  }
  return out
}

async function approvedSlugs(items) {
  if (!items.length) return new Set()
  let last
  for (let i = 0; i < 5; i++) {
    try {
      const r = await fetch(`${APPROVAL_URL}?kind=blog-post&items=${items.map(([s, h]) => `${s}:${h}`).join(',')}`, { signal: AbortSignal.timeout(10000) })
      if (r.ok) return new Set((await r.json()).approved)
      last = `HTTP ${r.status}`
    } catch (e) { last = e.message }
    await new Promise((ok) => setTimeout(ok, 3000))
  }
  console.error(`Blog check: could not ask whether new posts are approved (${last}), so the site will not deploy. Try again.`)
  process.exit(1)
}

const source = fs.readFileSync(path.join(ROOT, 'src', 'lib', 'blog-posts.ts'), 'utf8')
const slugs = [...source.slice(source.indexOf('export const POSTS')).matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1])
if (slugs.length < 90) { console.error(`Blog check: read only ${slugs.length} posts from blog-posts.ts, expected 90 or more`); process.exit(1) }
const posts = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'messages', 'en.json'), 'utf8')).posts
const baseline = new Set(JSON.parse(fs.readFileSync(APPROVALS_FILE, 'utf8')).baseline)
const fileSize = (p) => { try { return fs.statSync(path.join(ROOT, 'public', p)).size } catch { return null } }
const checked = slugs.filter((s) => !baseline.has(s))
const preview = process.env.VERCEL_ENV === 'preview'
const approved = preview ? null : await approvedSlugs(checked.filter((s) => posts[s]).map((s) => [s, postHash(posts[s])]))
let failed = 0
for (const s of checked) {
  const problems = postProblems(posts[s], fileSize)
  if (approved && !approved.has(s)) problems.push(`this text is not approved by the Content Editor or the owner (hash ${posts[s] ? postHash(posts[s]) : 'none'})`)
  if (problems.length) { failed++; console.error(`BLOCKED /blog/${s}:\n  - ${problems.join('\n  - ')}`) }
}
if (failed) { console.error('Blog check failed, the site will not deploy. How to get a post approved: top of scripts/check-blog-posts.mjs'); process.exit(1) }
console.log(`Blog check: ${checked.length} new posts pass${preview ? ' (preview: approval not checked)' : ''}, ${baseline.size} older posts not checked`)
