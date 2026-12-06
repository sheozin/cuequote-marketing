#!/usr/bin/env node
/**
 * Production builds refuse code the Code Reviewer and the Design Reviewer have
 * not passed, and texts the Text Editor has not passed (owner, 6 and 7 Dec 2026). The review itself runs before a push:
 * scripts/review-change.mjs in the app repo, called by .githooks/pre-push.
 *
 * A verdict belongs to codeHash: every tracked code file, not the texts and
 * facts that the publishing robots commit. A pull request the owner merges on
 * GitHub is let through; the next review starts from the last reviewed commit,
 * so it still covers that code. That exception reads the committer email, which
 * a person with push access could fake. Accepted: the same person could skip the
 * hook anyway, and faking it only delays the review to the next push.
 *
 * Texts have their own hash. The publishing robots' texts have their own
 * reviewers (Content Editor, Head of Growth), so the newest commit a person made
 * is the one that needs the Text Editor; the next push reads the robots' too.
 *
 * The same file lives in both repos (cuequote and cuequote-marketing).
 */
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
export const REPO = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).name === 'av-proposal' ? 'app' : 'website'
const CODE = /^(src|api|scripts|supabase\/(functions|migrations)|agents|\.github|\.githooks)\/|^(index\.html|package(-lock)?\.json|vercel\.json|(vite|next|tsconfig)[^/]*)$/
const TEXT = /^src\/(messages\/|lib\/i18n\/locales\/|lib\/tutorials\/|lib\/blog-(posts\.ts|approvals\.json))|_shared\/productFacts\.ts$/
export const isCode = (f) => CODE.test(f) && !TEXT.test(f)

export const isText = (f) => TEXT.test(f) && !/productFacts\.ts$/.test(f)

function hashOf(commit, wanted, atLeast) {
  const files = execFileSync('git', ['ls-tree', '-r', '-z', commit], { cwd: ROOT, encoding: 'utf8', maxBuffer: 1e8 }).split('\0').filter((l) => wanted(l.split('\t')[1] ?? ''))
  if (files.length < atLeast) throw new Error(`found only ${files.length} files: the check itself is broken`)
  return createHash('sha256').update(files.join('\n')).digest('hex').slice(0, 32)
}

export const codeHash = (commit) => hashOf(commit, isCode, 50)
export const textHash = (commit) => hashOf(commit, isText, 5)

export async function reviewed(hash, kind = 'release-review') {
  let last
  for (let i = 0; i < 5; i++) {
    try {
      const r = await fetch(`https://rurazinghbfskuoeikwi.supabase.co/functions/v1/approval-check?kind=${kind}&items=${REPO}:${hash}`, { signal: AbortSignal.timeout(10000) })
      if (r.ok) return (await r.json()).approved.length > 0
      last = `HTTP ${r.status}`
    } catch (e) { last = e.message }
    await new Promise((ok) => setTimeout(ok, 3000))
  }
  throw new Error(`could not ask whether this code was reviewed (${last})`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.env.VERCEL_ENV !== 'production') { console.log('Review check: only on a production build'); process.exit(0) }
  const hash = codeHash('HEAD')
  // The merge itself, or a robot's text-only commit on top of it (same code hash).
  const log = execFileSync('git', ['log', '-8', '--first-parent', '--format=%H %ce'], { cwd: ROOT, encoding: 'utf8' }).trim().split('\n')
  const merged = () => log.some((l) => l.endsWith(' noreply@github.com') && codeHash(l.split(' ')[0]) === hash)
  if (await reviewed(hash)) console.log(`Review check: code ${hash.slice(0, 8)} passed both reviewers`)
  else if (merged()) console.log('Review check: merged on GitHub by the owner, the next review covers it')
  else { console.error(`Review check FAILED: the reviewers have not passed this code (${hash}). Push through the pre-push hook, or run: node scripts/review-change.mjs in the app repo`); process.exit(1) }
  const person = log.find((l) => !/ noreply@github\.com$|github-actions\[bot\]/.test(l))?.split(' ')[0]
  if (person && !(await reviewed(textHash(person), 'text-review'))) { console.error('Review check FAILED: the Text Editor has not passed these texts. Push through the pre-push hook, or run: node scripts/review-change.mjs in the app repo'); process.exit(1) }
  console.log(person ? 'Review check: texts passed the Text Editor' : 'Review check: only robot texts lately, read at the next push')
}
