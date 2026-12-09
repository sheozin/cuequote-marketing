#!/usr/bin/env node
/**
 * Content rules as a lock (owner, 6 Dec 2026). Runs in `npm run build`, so
 * Vercel will not deploy a push that breaks them.
 *
 * 1. No em-dash in the message files or tutorials (all cleaned on 6 Dec).
 * 2. public/release-docs.json, which the app's release check reads before a
 *    feature release may deploy. Per version:
 *      "docs": { "<docs article key>": "<a phrase from its English text about the feature>" }
 *      "tutorials": ["<a phrase from the English tutorials about the feature>"]
 *    or "none: <reason>" in place of either. The phrase must really be there,
 *    and a docs article must exist in all 5 languages.
 * 3. Images in public/: 600 KB or less, and a lowercase descriptive name with
 *    hyphens, never a camera or screenshot id. OLD_BIG may only get shorter.
 * 4. The narrated walkthrough stays the owner's original 7:38 cut (owner, 9 Dec
 *    2026: "bring back the original one and leave it"). It was shortened twice
 *    by other sessions, once by a merge. Changing it needs the owner's yes first.
 */
import path from 'node:path'
import fs from 'node:fs'
import crypto from 'node:crypto'

const problems = []
for (const f of ['en', 'pl', 'de', 'fr', 'ar'].flatMap((l) => [`src/messages/${l}.json`, `src/lib/tutorials/${l}.ts`])) {
  const n = fs.readFileSync(f, 'utf8').split('\u2014').length - 1
  if (n) problems.push(`${f} has ${n} em-dash(es): use a colon, a comma or two sentences`)
}

const docs = Object.fromEntries(['en', 'pl', 'de', 'fr', 'ar'].map((l) => [l, JSON.parse(fs.readFileSync(`src/messages/${l}.json`, 'utf8')).docs]))
const tutorials = fs.readFileSync('src/lib/tutorials/en.ts', 'utf8')
const skipped = (v) => typeof v === 'string' && /^none: .{10,}/.test(v)
for (const [version, r] of Object.entries(JSON.parse(fs.readFileSync('public/release-docs.json', 'utf8')))) {
  if (!/^\d+\.\d+\.0$/.test(version)) problems.push(`release-docs.json: ${version} is not a feature release`)
  if (!skipped(r.docs)) {
    const list = r.docs && typeof r.docs === 'object' ? Object.entries(r.docs) : []
    if (!list.length) problems.push(`release-docs.json ${version}: no docs listed`)
    for (const [key, phrase] of list) {
      const absent = Object.keys(docs).filter((l) => !docs[l][key])
      if (absent.length) problems.push(`release-docs.json ${version}: docs article "${key}" is missing in ${absent.join(', ')}`)
      else if (!(phrase?.length >= 8) || !Object.values(docs.en[key]).join('\n').includes(phrase)) problems.push(`release-docs.json ${version}: docs article "${key}" does not say "${phrase}"`)
    }
  }
  if (!skipped(r.tutorials)) {
    if (!Array.isArray(r.tutorials) || !r.tutorials.length) problems.push(`release-docs.json ${version}: no tutorials listed`)
    else for (const phrase of r.tutorials) if (!(phrase?.length >= 8) || !tutorials.includes(phrase)) problems.push(`release-docs.json ${version}: the tutorials do not say "${phrase}"`)
  }
}

const OLD_BIG = ['screenshots/planner-06-editor-full.png', 'screenshots/13-proposal-pdf.png', 'screenshots/12-proposal-editor-full.png']
const images = fs.readdirSync('public', { recursive: true }).filter((f) => /\.(png|jpe?g|webp|gif|avif)$/i.test(f))
if (images.length < 50) problems.push(`found only ${images.length} images in public/: the check itself is broken`)
for (const f of images) {
  const size = fs.statSync(path.join('public', f)).size
  if (size > 600_000 && !OLD_BIG.includes(f)) problems.push(`public/${f} is ${Math.round(size / 1000)} KB: compress it to 600 KB or less`)
  const name = path.basename(f)
  if (!/^[a-z0-9]+([-._][a-z0-9]+)*$/.test(name) || /^(img|dsc|pxl|image|photo|untitled|screen-?shot)[-_.]?\d*[-_.]/.test(name) || /^\d+\.\w+$/.test(name)) problems.push(`public/${f}: give it a descriptive lowercase name with hyphens`)
}

const WALKTHROUGH = 'public/videos/cuequote-walkthrough-master.mp4'
if (crypto.createHash('sha256').update(fs.readFileSync(WALKTHROUGH)).digest('hex') !== '7ca9dfcce39c1db1513eb75bac1be0605b86a1959aada11fb679244bc8d616c9')
  problems.push(`${WALKTHROUGH} is not the owner's original 7:38 walkthrough: restore it with git show 4f11142 > ${WALKTHROUGH}`)

if (problems.length) {
  console.error(`Content check FAILED, the site will not deploy:\n  - ${problems.join('\n  - ')}`)
  process.exit(1)
}
console.log('Content check: em-dashes, release docs, images and the walkthrough pass')
