# CueQuote Marketing Site — Project Rules

See `deploy.md` for the deployment runbook and `team-rules.md` for additional conventions not covered below.

## i18n — Always All 5 Languages (ENFORCED)

When adding or modifying content, ALWAYS update ALL 5 language files:
- `src/messages/en.json`
- `src/messages/pl.json`
- `src/messages/ar.json`
- `src/messages/de.json`
- `src/messages/fr.json`

Same applies to tutorials: `src/lib/tutorials/en.ts`, `pl.ts`, `ar.ts`, `de.ts`, `fr.ts`

**MANDATORY: Run `npm run check-translations` before every push.** This script compares all 5 language files and reports missing keys, untranslated values, and structural mismatches. It exits with error code 1 if any keys are missing — treat this as a build blocker.

When adding new i18n keys:
1. Add to en.json first
2. IMMEDIATELY add translations to all 4 other languages (use a subagent if needed)
3. Run `npm run check-translations` to verify zero errors
4. Only then proceed with the push

## Blog Publishing

- Space posts 2-3 days apart, newest-first in `src/lib/blog-posts.ts`
- Never date a post in a future month
- All 5 languages before push
- Add to sitemap (automatic via blog-posts.ts)
- **The build refuses a new post without 1+ image and an approval of its exact text** (`scripts/check-blog-posts.mjs`). The blog team's posts are approved by the Content Editor. A post written in a session (release posts included) goes to a branch first; then insert a request into `owner_approvals` with the preview link, and Sherif presses Approve in the Control Center. Steps: top of that script. Never add to a baseline and never press Approve for Sherif.

## Release docs and em-dashes (locked)

`npm run build` also runs `check-translations` and `scripts/check-content.mjs`: no em-dashes, images of 600 KB or less with descriptive names, tutorial videos that exist, page titles (60), descriptions (160) and sharing images (`scripts/check-pages.mjs`), and every feature release listed in `public/release-docs.json` must really be in the docs and tutorials. The app will not deploy a feature release (1.83.0) until it is listed there on the live site, so push this repo before the app.

## Code Reviewer, Design Reviewer and Text Editor (locked)

A push to main builds the site and runs all three reviewers: **give `git push` a 600000 ms timeout**. Vercel refuses code they have not passed. A new look waits for Sherif's Approve. Rules: the section of the same name in `/Users/sheriff/av-proposal/CLAUDE.md`.

## Changelog

- Entries come from Supabase `cms_changelog` table (project `rurazinghbfskuoeikwi`)
- Include `translations` JSONB column with PL, AR, DE, FR
- One feature per row, sequential dates
- Changelog page reads user locale and displays translated content

## Mobile Spacing — Pre-publish Check

Before pushing any page or component changes, verify:

1. **No inline padding > 80px** without a mobile override — use CSS classes with `@media (max-width: 768px)` to reduce to 48-64px
2. **No inline gap > 48px** without a mobile override — stacked columns on mobile should use 32-40px gap
3. **No grid overlays** where inactive children inflate container height — use `position: absolute` on inactive items so only the active child determines height
4. **No fixed heights** on content containers (images/screenshots OK) — use `auto` or `min-height`
5. **Test on 375px width** (iPhone SE) — the narrowest common viewport

The global `globals.css` already applies `clamp(48px, 8vw, 120px)` to all `<section>` padding on mobile, but new components using `<div>` wrappers instead of `<section>` need their own responsive padding.

## Docs

- Articles defined in `src/app/[locale]/docs/page.tsx` ARTICLE_KEYS array
- Content in `src/messages/*.json` under the `docs` section key
- Each article needs: title, content1, content2, step1-N, tip

## Working with the team

CueQuote's agent team (app repo, Supabase rurazinghbfskuoeikwi) has department
leaders. Changes to this site's page titles, meta descriptions, internal links
and typos are the `site-fix` playbook: the SEO Specialist proposes, the Head of
Growth reviews. In a session, **propose them to the team instead of asking the
owner**. Blog and social posts already go through the Content Editor. Owner-list
work (redesigns, spend, prices, offers, anything with no playbook) still goes to
the owner. Full guide, with a tested curl example: "Working with the team" in
`/Users/sheriff/av-proposal/CLAUDE.md`.

1. Research first. A site-fix is refused without a research note under 30 days
   old with 2+ distinct sources. Reuse a fresh one from `team_research_notes`,
   or call `team-research` (1-2 min, about $0.35):
   `POST https://rurazinghbfskuoeikwi.supabase.co/functions/v1/team-research`,
   header `x-webhook-secret` (vault secret `WEBHOOK_SECRET`, never pasted into
   files), body `{"question":"...","context":"..."}` -> `{note_id, sources}`.
2. Propose with `brain-agent-api` `op: "propose"` (playbook `site-fix`,
   headline, rationale, draft_body, research_note_id). From SQL, send it through
   `net.http_post` with
   `(SELECT decrypted_secret FROM vault.decrypted_secrets WHERE name = 'WEBHOOK_SECRET')`.
3. draft_body format: a line `page: /path` (as Search Console reports it, no
   locale), then exactly 10 lines `en title: ...`, `en meta: ...` for en, pl,
   de, fr, ar (`unchanged` allowed). Titles leave out " | CueQuote": the
   layout adds it to every page but the home page, and the 60-character limit
   counts it (so 49 for the draft). Code refuses any other spelling, a page
   site-fix may not change (allowed: /, /about, /pricing, /docs, /tutorials,
   /for-av-companies, /for-event-planners, /av-cost-calculator, /features,
   /contact, /changelog; never /blog or the legal pages), a title over 60 as
   shown or a meta over 160 characters, an em-dash, a price, percentage or
   promo code, and more than 1500 characters. Put the old text and the evidence
   in `rationale`.
4. Do not also edit the message files for a proposed change. An approved live
   site-fix is published with no human review: `.github/workflows/site-fix-publish.yml`
   (hourly :47) runs `scripts/apply-site-fixes.mjs`, which writes only
   `<namespace>.metaTitle/metaDescription` of the page whose page.tsx reads that
   namespace, then checks translations, types and build before pushing. The
   app's site-fix-sync confirms the live text, and undoes the change if Search
   Console shows a clear loss at 4 or 8 weeks. site-fix runs in shadow (no
   publishing) until it earns live mode.
