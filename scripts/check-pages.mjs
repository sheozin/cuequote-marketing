#!/usr/bin/env node
/**
 * Page rules, read from the finished pages (owner, 6 Dec 2026): starts the
 * built site and opens every sitemap page in English and Polish. Each needs a title (60
 * characters or less), a description (160 or less), a canonical link, a sharing
 * title and image, and a twitter card. Last step of `npm run build`.
 * page-baseline.json lists the old pages that break a length limit; they are
 * allowed until someone fixes them. Never add a page to it.
 */
import fs from 'node:fs'
import { spawn } from 'node:child_process'

const OLD = new Set(JSON.parse(fs.readFileSync(new URL('./page-baseline.json', import.meta.url), 'utf8')))

const PORT = 4399
const SITE = `http://localhost:${PORT}`
const server = spawn('npx', ['next', 'start', '-p', String(PORT)], { stdio: 'ignore', detached: true })
const stop = (code) => { try { process.kill(-server.pid) } catch { /* already gone */ } process.exit(code) }

let xml = ''
for (let i = 0; i < 30 && !xml; i++) {
  await new Promise((r) => setTimeout(r, 1000))
  xml = await fetch(`${SITE}/sitemap.xml`).then((r) => (r.ok ? r.text() : '')).catch(() => '')
}
const paths = [...xml.matchAll(/<loc>https:\/\/cuequote\.com([^<]*)<\/loc>/g)].map((m) => m[1] || '/').filter((p) => !/^\/(ar|de|fr)(\/|$)/.test(p))
if (paths.length < 100) { console.error(`Page check: only ${paths.length} pages in the sitemap, the check itself is broken`); stop(1) }

const decode = (s) => s?.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
const problems = []
async function check(p) {
  const r = await fetch(SITE + p)
  if (!r.ok) return problems.push(`${p}: HTTP ${r.status}`)
  const h = await r.text()
  const get = (re) => decode(h.match(re)?.[1])
  const title = get(/<title>([^<]*)<\/title>/)
  const desc = get(/<meta name="description" content="([^"]*)"/)
  if (!title) problems.push(`${p}: no title`)
  else if (title.length > 60 && !OLD.has(`${p} title`)) problems.push(`${p}: title is ${title.length} characters: ${title}`)
  if (!desc) problems.push(`${p}: no description`)
  else if (desc.length > 160 && !OLD.has(`${p} description`)) problems.push(`${p}: description is ${desc.length} characters`)
  for (const [name, re] of [['canonical', /rel="canonical" href="([^"]+)"/], ['og:title', /property="og:title" content="([^"]+)"/], ['og:image', /property="og:image" content="([^"]+)"/], ['twitter:card', /name="twitter:card" content="([^"]+)"/]]) {
    if (!get(re)) problems.push(`${p}: no ${name}`)
  }
}
const queue = [...paths]
await Promise.all(Array.from({ length: 8 }, async () => { while (queue.length) { const p = queue.shift(); await check(p).catch((e) => problems.push(`${p}: ${e.message}`)) } }))
if (problems.length) { console.error(`Page check FAILED:\n  - ${problems.join('\n  - ')}`); stop(1) }
console.log(`Page check: ${paths.length} pages have a title, description and sharing image within limits`)
stop(0)
