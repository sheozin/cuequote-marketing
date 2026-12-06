#!/usr/bin/env node
/**
 * The lock on the blog. Runs inside `npm run build`, so Vercel refuses to
 * deploy a post that breaks it, whoever pushed it. On 2 Dec 2026 a post written
 * by hand went live with no screens: the Content Editor only sees posts that go
 * through the app's blog pipeline, and nothing checked the others.
 *
 * Every post not in "baseline" (live before 6 Dec 2026; never add to it) needs:
 *   1. the house rules below, and
 *   2. an approval in src/lib/blog-approvals.json for exactly this English text:
 *      by "content-editor" (written by publish-approved-posts.mjs), or
 *      by "owner", only after Sherif has seen the finished post and said yes:
 *        node scripts/check-blog-posts.mjs --owner-approved <slug> "<their words, date>"
 *      Any later edit to the text needs a new approval.
 * blog-sync in the app also notifies the owner of any live post that did not
 * come through the pipeline, so a forged entry is still seen.
 */
import fs from 'node:fs'
import path from 'node:path'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
export const APPROVALS_FILE = path.join(ROOT, 'src', 'lib', 'blog-approvals.json')

export const postHash = (p) => createHash('sha256').update(JSON.stringify([p.title, p.excerpt, p.content])).digest('hex').slice(0, 16)

export function postProblems(p, fileSize) {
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
    else if (size > 1_500_000) out.push(`image ${m[1]} is ${size} bytes (max 1.5 MB)`)
    const words = m[2].trim().split(/\s+/).length
    if (words < 8 || words > 25) out.push(`alt text of ${m[1]} is ${words} words (8 to 25)`)
  }
  return out
}

function main() {
  const source = fs.readFileSync(path.join(ROOT, 'src', 'lib', 'blog-posts.ts'), 'utf8')
  const slugs = [...source.slice(source.indexOf('export const POSTS')).matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1])
  if (slugs.length < 90) { console.error(`Blog check: read only ${slugs.length} posts from blog-posts.ts, expected 90 or more`); process.exit(1) }
  const posts = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'messages', 'en.json'), 'utf8')).posts
  const reg = JSON.parse(fs.readFileSync(APPROVALS_FILE, 'utf8'))

  const [flag, slug, note] = process.argv.slice(2)
  if (flag === '--owner-approved') {
    if (!posts[slug] || !note) { console.error('usage: --owner-approved <slug> "<owner\'s words, date>"'); process.exit(1) }
    reg.approved[slug] = { by: 'owner', hash: postHash(posts[slug]), note }
    fs.writeFileSync(APPROVALS_FILE, JSON.stringify(reg, null, 2) + '\n')
  }

  const fileSize = (p) => { try { return fs.statSync(path.join(ROOT, 'public', p)).size } catch { return null } }
  const baseline = new Set(reg.baseline)
  const checked = slugs.filter((s) => !baseline.has(s))
  let failed = 0
  for (const s of checked) {
    const problems = postProblems(posts[s], fileSize)
    const a = reg.approved[s]
    if (!a || !['content-editor', 'owner'].includes(a.by)) problems.push('not approved by the Content Editor or the owner')
    else if (posts[s] && a.hash !== postHash(posts[s])) problems.push('the text changed after it was approved')
    if (problems.length) { failed++; console.error(`BLOCKED /blog/${s}:\n  - ${problems.join('\n  - ')}`) }
  }
  if (failed) { console.error('Blog check failed, the site will not deploy. How to approve a post: top of scripts/check-blog-posts.mjs'); process.exit(1) }
  console.log(`Blog check: ${checked.length} posts pass, ${baseline.size} older posts not checked`)
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main()
