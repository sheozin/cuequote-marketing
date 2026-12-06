#!/usr/bin/env node
/**
 * Content rules as a lock (owner, 6 Dec 2026). Runs in `npm run build`, so
 * Vercel will not deploy a push that breaks them.
 *
 * 1. No new em-dash in the message files or tutorials. The counts below are
 *    what existed on 6 Dec; lower them when old text is cleaned, never raise them.
 * 2. public/release-docs.json, which the app's release check reads before a
 *    feature release may deploy. Per version:
 *      "docs": { "<docs article key>": "<a phrase from its English text about the feature>" }
 *      "tutorials": ["<a phrase from the English tutorials about the feature>"]
 *    or "none: <reason>" in place of either. The phrase must really be there,
 *    and a docs article must exist in all 5 languages.
 */
import fs from 'node:fs'

const EM_DASHES = {
  'src/messages/en.json': 1002,
  'src/lib/tutorials/en.ts': 134,
  'src/messages/pl.json': 1091,
  'src/lib/tutorials/pl.ts': 127,
  'src/messages/de.json': 1022,
  'src/lib/tutorials/de.ts': 124,
  'src/messages/fr.json': 895,
  'src/lib/tutorials/fr.ts': 119,
  'src/messages/ar.json': 795,
  'src/lib/tutorials/ar.ts': 121,
}
const problems = []
for (const [f, max] of Object.entries(EM_DASHES)) {
  const n = fs.readFileSync(f, 'utf8').split('—').length - 1
  if (n > max) problems.push(`${f} has ${n - max} new em-dash(es): use a colon, a comma or two sentences`)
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

if (problems.length) {
  console.error(`Content check FAILED, the site will not deploy:\n  - ${problems.join('\n  - ')}`)
  process.exit(1)
}
console.log('Content check: no new em-dashes, release docs are in place')
