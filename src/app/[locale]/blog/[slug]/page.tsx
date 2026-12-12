import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";
import Nav from "../../../../components/Nav";
import Footer from "../../../../components/Footer";
import { ArrowLeft, ArrowRight, Clock, Calendar, Zap } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { publishedPosts } from "../../../../lib/blog-posts";
import ShareButtons from "../../../../components/ShareButtons";
import { isEnglishText, longTailLanguages, longTailRobots } from "../../../../lib/seo-indexing";
import { jsonLd } from "@/lib/json-ld";
import { sanitizeHtml } from "@/lib/sanitize-html";
import pageDates from "@/lib/page-dates.json";

/* ─── Category gradients for hero ─────────────────────────────────────────── */

const CATEGORY_STYLE: Record<string, { gradient: string; accent: string; badge: string; badgeText: string }> = {
  Guides:     { gradient: "linear-gradient(135deg, #08172E 0%, #0f2d50 50%, #134e6e 100%)", accent: "#10b981", badge: "rgba(16,185,129,0.15)", badgeText: "#10b981" },
  Industry:   { gradient: "linear-gradient(135deg, #08172E 0%, #1a2744 50%, #1e3a5f 100%)", accent: "#3b82f6", badge: "rgba(59,130,246,0.15)", badgeText: "#60a5fa" },
  Technology: { gradient: "linear-gradient(135deg, #08172E 0%, #1a1a3e 50%, #2d1b69 100%)", accent: "#8b5cf6", badge: "rgba(139,92,246,0.15)", badgeText: "#a78bfa" },
  Business:   { gradient: "linear-gradient(135deg, #08172E 0%, #1f2937 50%, #2d1f0e 100%)", accent: "#f59e0b", badge: "rgba(245,158,11,0.15)", badgeText: "#fbbf24" },
};

/* ─── Static params ─────────────────────────────────────────────────────────── */

export function generateStaticParams() {
  const locales = ['en', 'pl', 'ar', 'de', 'fr'];
  return locales.flatMap((locale) =>
    publishedPosts().map((post) => ({ locale, slug: post.slug }))
  );
}

/* ─── Metadata ──────────────────────────────────────────────────────────────── */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = publishedPosts().find((p) => p.slug === slug);
  if (!post) return { title: "Post Not Found" };
  const tp = await getTranslations("posts");
  const title = tp(`${slug}.title`);
  const description = tp(`${slug}.excerpt`);
  const ogImageUrl = `https://cuequote.com/blog/${slug}/opengraph-image`;
  const localePath = locale === 'en' ? '' : `/${locale}`;
  const pagePath = `/blog/${slug}`;
  // Read from Polish: the publisher writes the same English text into every locale.
  const tPl = await getTranslations({ locale: 'pl', namespace: 'posts' });
  const englishOnly = isEnglishText(tPl.raw(`${slug}.content`) as string[]);
  return {
    // The layout adds " | CueQuote"; leave it off when Google would cut the title.
    title: title.length + 11 > 60 ? { absolute: title } : title,
    description,
    // Undefined for locales we still index, so no robots tag is emitted at all.
    // An untranslated copy points to the English page instead (canonical below).
    robots: englishOnly ? undefined : longTailRobots(locale, slug),
    alternates: {
      canonical: `https://cuequote.com${englishOnly ? '' : localePath}${pagePath}`,
      languages: longTailLanguages(pagePath, slug, englishOnly),
    },
    openGraph: {
      title,
      description,
      type: "article",
      url: `https://cuequote.com${localePath}${pagePath}`,
      siteName: "CueQuote",
      locale: "en_US",
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      site: '@cuequote',
      images: [ogImageUrl],
    },
  };
}

/* ─── Page ──────────────────────────────────────────────────────────────────── */

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const post = publishedPosts().find((p) => p.slug === slug);
  if (!post) notFound();

  const style = CATEGORY_STYLE[post.category] || CATEGORY_STYLE.Guides;
  const t = await getTranslations("blog");
  const tCalc = await getTranslations("avCalculator");
  const tp = await getTranslations("posts");

  const title = tp(`${slug}.title`);
  const excerpt = tp(`${slug}.excerpt`);
  const readTime = tp(`${slug}.readTime`);
  const contentArray = tp.raw(`${slug}.content`) as string[];

  // Extract key takeaways. Glossary paragraphs start with "1. TERM: ..." — handle separately.
  const isGlossaryParagraph = (p: string) => /^\d+\.\s[A-Z]{2,}/.test(p);

  // Content-team posts (blog-draft) structure the article with "## " headings and
  // "- " list items. They render as real <h2> sections and <ul> lists; before
  // 27 Nov both printed as plain paragraphs with the markers showing.
  const isHeading = (p: string) => p.startsWith('## ');
  const isListItem = (p: string) => p.startsWith('- ');
  // "| " entries are tables, one row per line, the first line the header
  // (12 Dec 2026: gear lists read as "item, 2, 1 day; ..." in one sentence).
  const isTable = (p: string) => p.startsWith('| ');
  const tableRows = (p: string) => p.split('\n')
    .filter((line) => line.trim().startsWith('|') && !/^\|[\s:|-]+\|$/.test(line.trim()))
    .map((line) => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((cell) => cell.trim()));
  const isPlain = (p: string) => !isHeading(p) && !isListItem(p) && !isTable(p) && !p.startsWith('[IMAGE:') && !isGlossaryParagraph(p);
  const usedIds = new Set<string>();
  const headingIds = contentArray.map((p) => {
    if (!isHeading(p)) return '';
    const base = p.slice(3).toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-').slice(0, 60) || 'section';
    let id = base;
    for (let n = 2; usedIds.has(id); n++) id = `${base}-${n}`;
    usedIds.add(id);
    return id;
  });
  const toc = contentArray.map((p, i) => ({ text: p.slice(3), id: headingIds[i] })).filter((h) => h.id);

  // Sectioned posts: one takeaway per section, its first paragraph. Older posts keep alternating paragraphs.
  const nonGlossaryParagraphs = toc.length
    ? contentArray.filter((p, i) => isPlain(p) && i > 0 && isHeading(contentArray[i - 1]))
    : contentArray.filter((p, i) => i % 2 === 0 && !isGlossaryParagraph(p) && !isTable(p) && !p.startsWith('[IMAGE:'));
  const normalTakeaways = nonGlossaryParagraphs.slice(0, 5).map(p => {
    // A sentence ends at . ! ? followed by a space or the end, so a decimal
    // ("Version 1.57", "2.5 days") does not cut it off: the v1.57 post's first
    // takeaway rendered as "Version 1.".
    const firstSentence = p.match(/^[\s\S]+?[.!?](?=\s|$)/)?.[0] || p.slice(0, 120) + '...';
    return firstSentence;
  });

  let takeaways: string[];
  if (normalTakeaways.length >= 3) {
    // Enough non-glossary paragraphs — use them as-is
    takeaways = normalTakeaways;
  } else {
    // Glossary post: collect first ~8 term names and present as a summary item
    const glossaryParagraph = contentArray.find(isGlossaryParagraph);
    const termNames: string[] = [];
    if (glossaryParagraph) {
      const termMatches = glossaryParagraph.matchAll(/\d+\.\s([A-Z][A-Z\s()\/\-0-9,]+):/g);
      for (const m of termMatches) {
        termNames.push(m[1].trim());
        if (termNames.length >= 8) break;
      }
    }
    takeaways = [
      ...normalTakeaways,
      ...(termNames.length > 0 ? [`Terms covered: ${termNames.join(', ')}…`] : []),
    ].slice(0, 5);
  }

  // Related posts: same category, excluding current, max 3. The cornerstone
  // comparison is pinned first in its category: it earns the most impressions
  // on the site (Search Console, Oct-Nov 2026) but "newest 3" never showed it.
  const CORNERSTONE = "best-av-proposal-software-2026";
  // The others are the next posts in the category, wrapping round, so every post
  // is linked from its neighbours. "Newest 3" left most posts with one link, from
  // the blog index, and Google declined to index many of them (8 Dec 2026).
  const inCategory = publishedPosts().filter(p => p.category === post.category);
  const at = inCategory.findIndex(p => p.slug === slug);
  const relatedPosts = [...inCategory.slice(at + 1), ...inCategory.slice(0, at)]
    .sort((a, b) => Number(b.slug === CORNERSTONE) - Number(a.slug === CORNERSTONE))
    .slice(0, 3);

  // Popular posts: latest 3 from different slugs
  const popularPosts = publishedPosts()
    .filter(p => p.slug !== slug)
    .slice(0, 3);

  // Insert inline CTA after ~40% of content
  // On a plain paragraph only, so it never lands between a heading and its section.
  const ctaFrom = Math.floor(contentArray.length * 0.4);
  const ctaInsertIndex = contentArray.findIndex((p, i) => i >= ctaFrom && isPlain(p));

  const isTeam = post.author === 'team';
  const authorName = isTeam ? t('teamAuthor', { defaultValue: 'CueQuote Team' }) : 'Sherif Abdalazeem';
  // Structured data — built from trusted static data (post titles/dates), not user input
  const structuredData = jsonLd([
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: title,
      description: excerpt,
      datePublished: post.date,
      // The day the English text last changed (scripts/update-page-dates.mjs), as the sitemap says.
      dateModified: [post.date, (pageDates as Record<string, string>)[`/blog/${slug}`] ?? ''].sort().at(-1),
      author: isTeam
        ? { '@type': 'Organization', name: 'CueQuote', url: 'https://cuequote.com' }
        : { '@type': 'Person', name: 'Sherif Abdalazeem', url: 'https://cuequote.com/about' },
      publisher: { '@type': 'Organization', name: 'CueQuote', url: 'https://cuequote.com', logo: { '@type': 'ImageObject', url: 'https://cuequote.com/icon.png' } },
      mainEntityOfPage: { '@type': 'WebPage', '@id': `https://cuequote.com/blog/${slug}` },
      articleSection: post.category,
      image: `https://cuequote.com/blog/${slug}/opengraph-image`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://cuequote.com' },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://cuequote.com/blog' },
        { '@type': 'ListItem', position: 3, name: title, item: `https://cuequote.com/blog/${slug}` },
      ],
    },
  ]);

  return (
    <>
      <Nav />
      <main>
      {/* Safe: structuredData is built from trusted static data, not user input */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />

      {/* ── Hero banner ────────────────────────────────────────────── */}
      <section style={{
        background: style.gradient,
        padding: "80px 24px 60px",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{ position: "absolute", top: -100, right: -100, width: 400, height: 400, borderRadius: "50%", background: `${style.accent}11`, pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -150, left: -50, width: 300, height: 300, borderRadius: "50%", background: `${style.accent}0a`, pointerEvents: "none" }} />

        <div style={{ maxWidth: 800, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div style={{ marginBottom: 24 }}>
            <span style={{
              fontSize: 12, fontWeight: 700, color: style.badgeText,
              background: style.badge, padding: "6px 16px", borderRadius: 12,
              textTransform: "uppercase", letterSpacing: 0.5,
            }}>
              {post.category}
            </span>
          </div>

          <h1 style={{
            fontFamily: "var(--font-dm-sans)", fontWeight: 800,
            fontSize: title.length > 60 ? 36 : 44,
            color: "#fff", lineHeight: 1.15, letterSpacing: -1,
            marginBottom: 20,
          }}>
            {title}
          </h1>

          <p style={{
            fontSize: 18, color: "rgba(255,255,255,0.6)",
            lineHeight: 1.6, marginBottom: 28, maxWidth: 650,
          }}>
            {excerpt}
          </p>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              width: 40, height: 40, borderRadius: "50%",
              background: `linear-gradient(135deg, ${style.accent}, ${style.accent}cc)`,
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "#fff", fontWeight: 700, fontSize: 16,
            }}>
              {isTeam ? 'CQ' : 'SA'}
            </div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)" }}>
              <span style={{ color: "#fff", fontWeight: 600 }}>{authorName}</span>
              <br />
              <span style={{ display: "inline-flex", alignItems: "center", gap: 12 }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                  <Calendar size={12} />
                  {new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                </span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                  <Clock size={12} />
                  {readTime}
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Two-column layout ──────────────────────────────────────── */}
      <article style={{ background: "#fff" }}>
        <div className="blog-grid" style={{
          maxWidth: 1100, margin: "0 auto", padding: "48px 24px 80px",
          display: "grid", gridTemplateColumns: "1fr 300px", gap: 60,
        }}>
          {/* minWidth 0: a wide table scrolls inside its box instead of widening the column */}
          <div style={{ minWidth: 0 }}>
            {toc.length >= 3 && (
              <nav aria-label={t("tocTitle", { defaultValue: "In this article" })} className="blog-toc" style={{
                background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 12,
                padding: "20px 24px", marginBottom: 40,
              }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#08172E", textTransform: "uppercase", letterSpacing: 0.6, marginBottom: 12 }}>
                  {t("tocTitle", { defaultValue: "In this article" })}
                </div>
                <ol style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 8 }}>
                  {toc.map((h) => (
                    <li key={h.id} style={{ fontSize: 15, lineHeight: 1.5, color: "#6b7280" }}>
                      <a href={`#${h.id}`} style={{ color: "#374151", textDecoration: "none" }}>{h.text}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            {contentArray.map((paragraph, i) => {
              if (isHeading(paragraph)) {
                return (
                  <h2 key={i} id={headingIds[i]} className="blog-h2" style={{
                    fontSize: 28, fontWeight: 700, color: "#08172E", lineHeight: 1.3,
                    letterSpacing: -0.3, margin: "48px 0 16px", scrollMarginTop: 96,
                  }}>
                    {paragraph.slice(3)}
                  </h2>
                );
              }

              if (isTable(paragraph)) {
                const [head, ...rows] = tableRows(paragraph);
                return (
                  <div key={i} className="blog-table" style={{ margin: "0 0 28px", overflowX: "auto", border: "1px solid #e5e7eb", borderRadius: 12 }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 15, lineHeight: 1.5, color: "#374151" }}>
                      <thead>
                        <tr style={{ background: "#f8fafc" }}>
                          {head.map((cell, j) => (
                            <th key={j} scope="col" style={{ textAlign: j === 1 || j === 2 ? "right" : "left", padding: "10px 12px", fontWeight: 700, color: "#08172E", borderBottom: "1px solid #e5e7eb", whiteSpace: j === 0 ? "normal" : "nowrap" }}>{cell}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {rows.map((row, r) => (
                          <tr key={r} style={{ borderTop: r ? "1px solid #f1f5f9" : undefined }}>
                            {row.map((cell, j) => (
                              <td key={j} style={{ textAlign: j === 1 || j === 2 ? "right" : "left", padding: "9px 12px", verticalAlign: "top", whiteSpace: j === 1 || j === 2 ? "nowrap" : "normal", color: j === 3 ? "#6b7280" : undefined }}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              }

              // Consecutive "- " entries form one list, rendered at its first item.
              if (isListItem(paragraph)) {
                if (i > 0 && isListItem(contentArray[i - 1])) return null;
                const items: string[] = [];
                for (let j = i; j < contentArray.length && isListItem(contentArray[j]); j++) items.push(contentArray[j].slice(2));
                return (
                  <ul key={i} className="blog-list" style={{ margin: "0 0 28px", paddingLeft: 24, display: "grid", gap: 10, listStyleType: "disc" }}>
                    {items.map((item, j) => (
                      <li key={j} style={{ fontSize: 17, color: "#374151", lineHeight: 1.7, paddingLeft: 4 }}
                        dangerouslySetInnerHTML={{ __html: sanitizeHtml(item) }} />
                    ))}
                  </ul>
                );
              }

              // Detect glossary paragraphs with numbered terms (e.g. "1. AMPLIFIER: ...")
              const isGlossary = /^\d+\.\s[A-Z]{2,}.*:\s/.test(paragraph);

              if (isGlossary) {
                // Split on numbered term pattern, keep the delimiter
                const terms = paragraph.split(/\s(?=\d+\.\s[A-Z])/).filter(Boolean);
                return (
                  <div key={i} style={{ marginBottom: 28 }}>
                    {terms.map((term, j) => {
                      const match = term.match(/^(\d+)\.\s([A-Z][A-Z\s()\/\-0-9,]+):\s*(.*)/);
                      if (!match) return <p key={j} style={{ fontSize: 17, color: "#374151", lineHeight: 1.8, marginBottom: 12 }}>{term}</p>;
                      const [, num, name, def] = match;
                      return (
                        <div key={j} style={{
                          display: "flex", gap: 12, marginBottom: 16,
                          paddingBottom: 16, borderBottom: "1px solid #f3f4f6",
                        }}>
                          <span style={{
                            fontSize: 13, fontWeight: 700, color: "#10b981",
                            minWidth: 32, textAlign: "right", paddingTop: 2,
                          }}>{num}.</span>
                          <div>
                            <span style={{
                              fontSize: 15, fontWeight: 700, color: "#08172E",
                              letterSpacing: 0.3,
                            }}>{name}</span>
                            <p style={{
                              fontSize: 15, color: "#6b7280", lineHeight: 1.6,
                              marginTop: 4, marginBottom: 0,
                            }}>{def.trim()}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              }

              // Detect image paragraphs: [IMAGE:/path/to/image.png|Alt text]
              const imageMatch = paragraph.match(/^\[IMAGE:(\/[^\]|]+)\|?([^\]]*)\]$/);
              if (imageMatch) {
                return (
                  <div key={i} style={{ margin: "32px 0" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={imageMatch[1]}
                      alt={imageMatch[2] || ''}
                      style={{
                        width: "100%", borderRadius: 16,
                        boxShadow: "0 8px 32px rgba(0,0,0,0.1), 0 0 0 1px rgba(0,0,0,0.05)",
                      }}
                    />
                    {imageMatch[2] && (
                      <p style={{ fontSize: 13, color: "#6b7280", textAlign: "center", marginTop: 10 }}>
                        {imageMatch[2]}
                      </p>
                    )}
                  </div>
                );
              }

              return (
              <div key={i}>
                <p
                  style={{ fontSize: 17, color: "#374151", lineHeight: 1.8, marginBottom: 28 }}
                  dangerouslySetInnerHTML={{ __html: sanitizeHtml(paragraph) }}
                />
                {i === ctaInsertIndex && (
                  <div style={{
                    background: "linear-gradient(135deg, #ecfdf5, #d1fae5)",
                    borderRadius: 16, padding: 32, margin: "40px 0",
                    border: "1px solid rgba(16,185,129,0.2)",
                  }}>
                    <h3 style={{ fontSize: 18, fontWeight: 700, color: "#08172E", marginBottom: 8 }}>
                      {t("ctaTitle", { defaultValue: "Ready to create proposals in minutes?" })}
                    </h3>
                    <p style={{ fontSize: 14, color: "#374151", marginBottom: 16, lineHeight: 1.6 }}>
                      {t("ctaDescription", { defaultValue: "CueQuote generates professional event proposals with AI. Start free, no credit card required." })}
                    </p>
                    <a href={`https://app.cuequote.com/signup?lang=${locale}&utm_source=website&utm_medium=blog&utm_campaign=${slug}`} target="_blank" rel="noopener" style={{
                      display: "inline-block", padding: "12px 28px", borderRadius: 10,
                      background: "#10b981", color: "#fff", fontWeight: 700,
                      fontSize: 14, textDecoration: "none",
                    }}>
                      {t("ctaButton", { defaultValue: "Try CueQuote Free →" })}
                    </a>
                  </div>
                )}
              </div>
              );
            })}

            <div style={{
              borderTop: "1px solid #e5e7eb", marginTop: 56, paddingTop: 32,
              display: "flex", alignItems: "center", justifyContent: "space-between",
              flexWrap: "wrap", gap: 16,
            }}>
              <Link href="/blog" style={{
                display: "inline-flex", alignItems: "center", gap: 6, whiteSpace: "nowrap",
                fontSize: 14, fontWeight: 600, color: "#10b981", textDecoration: "none",
              }}>
                <ArrowLeft size={14} /> {t("allPosts")}
              </Link>
              <ShareButtons url={`https://cuequote.com/blog/${slug}`} title={title} description={excerpt} />
            </div>
          </div>

          {/* ── Sidebar ── */}
          <aside className="blog-sidebar">
            <div className="sidebar-sticky">
            <div style={{
              background: "#f9fafb", borderRadius: 12, padding: 24,
              marginBottom: 24, borderLeft: `3px solid ${style.accent}`,
            }}>
              <h3 style={{
                fontSize: 14, fontWeight: 700, color: "#08172E",
                marginBottom: 16, display: "flex", alignItems: "center", gap: 8,
              }}>
                <Zap size={16} style={{ color: style.accent }} /> {t("keyTakeaways", { defaultValue: "Key Takeaways" })}
              </h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {takeaways.map((item, i) => (
                  <li key={i} style={{
                    fontSize: 13, color: "#374151", padding: "8px 0",
                    paddingLeft: 20, position: "relative", lineHeight: 1.5,
                  }}>
                    <span style={{ position: "absolute", left: 0, color: style.accent, fontWeight: 700 }}>→</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Free tool promo — every post, so the calculator is reachable from the
                highest-traffic pages on the site rather than only the footer. */}
            <Link href="/av-cost-calculator" style={{ textDecoration: "none", display: "block", marginBottom: 24 }}>
              <div style={{
                background: "linear-gradient(135deg, #08172E 0%, #0f2d50 100%)",
                borderRadius: 12, padding: 22, color: "#fff",
              }}>
                <div style={{
                  fontSize: 10, fontWeight: 700, textTransform: "uppercase",
                  letterSpacing: 1.4, color: "#10b981", marginBottom: 9,
                }}>
                  {tCalc("badge")}
                </div>
                <h3 style={{
                  fontFamily: "var(--font-dm-sans)", fontWeight: 800, fontSize: 17,
                  lineHeight: 1.3, marginBottom: 8, letterSpacing: -0.3,
                }}>
                  {tCalc("sidebarTitle")}
                </h3>
                <p style={{ fontSize: 12.5, color: "#94a3b8", lineHeight: 1.55, marginBottom: 14 }}>
                  {tCalc("sidebarBody")}
                </p>
                <span style={{
                  display: "inline-flex", alignItems: "center", gap: 6,
                  fontSize: 13, fontWeight: 700, color: "#10b981",
                }}>
                  {tCalc("sidebarCta")} <ArrowRight size={14} />
                </span>
              </div>
            </Link>

            <div className="sidebar-share" style={{
              background: "#f9fafb", borderRadius: 12, padding: 20,
              marginBottom: 24, textAlign: "center",
            }}>
              <h3 style={{
                fontSize: 11, fontWeight: 700, textTransform: "uppercase",
                letterSpacing: 1.5, color: "#6b7280", marginBottom: 12,
              }}>
                {t("shareThisPost", { defaultValue: "Share This Post" })}
              </h3>
              <ShareButtons url={`https://cuequote.com/blog/${slug}`} title={title} description={excerpt} />
            </div>

            <div style={{ background: "#f9fafb", borderRadius: 12, padding: 24 }}>
              <h3 style={{
                fontSize: 11, fontWeight: 700, textTransform: "uppercase",
                letterSpacing: 1.5, color: "#6b7280", marginBottom: 16,
              }}>
                {t("popularThisWeek", { defaultValue: "Popular This Week" })}
              </h3>
              {popularPosts.map((pp, i) => {
                let ppTitle: string;
                try { ppTitle = tp(`${pp.slug}.title`); } catch { ppTitle = pp.slug.replace(/-/g, ' '); }
                return (
                  <Link key={pp.slug} href={`/blog/${pp.slug}`} style={{
                    display: "flex", gap: 12, padding: "12px 0",
                    borderBottom: i < popularPosts.length - 1 ? "1px solid #e5e7eb" : "none",
                    alignItems: "flex-start", textDecoration: "none",
                  }}>
                    <span style={{ fontSize: 28, fontWeight: 800, color: "#e5e7eb", lineHeight: 1, minWidth: 28 }}>
                      {i + 1}
                    </span>
                    <span style={{ fontSize: 13, fontWeight: 600, color: "#08172E", lineHeight: 1.4 }}>
                      {ppTitle}
                    </span>
                  </Link>
                );
              })}
            </div>
            </div>{/* end sidebar-sticky */}
          </aside>
        </div>
      </article>

      {/* ── Related articles ───────────────────────────────────────── */}
      {relatedPosts.length > 0 && (
        <section style={{ background: "#fff", paddingBottom: 80 }}>
          <div className="related-grid-wrap" style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: "#08172E", marginBottom: 24 }}>
              {t("relatedArticles", { defaultValue: "Related Articles" })}
            </h2>
            <div className="related-grid" style={{
              display: "grid",
              gridTemplateColumns: `repeat(${Math.min(relatedPosts.length, 3)}, 1fr)`,
              gap: 20,
            }}>
              {relatedPosts.map(rp => {
                const rpCat = CATEGORY_STYLE[rp.category] || CATEGORY_STYLE.Guides;
                let rpTitle: string, rpExcerpt: string;
                try { rpTitle = tp(`${rp.slug}.title`); } catch { rpTitle = rp.slug.replace(/-/g, ' '); }
                try { rpExcerpt = tp(`${rp.slug}.excerpt`); } catch { rpExcerpt = ''; }
                return (
                  <Link key={rp.slug} href={`/blog/${rp.slug}`} style={{
                    background: "#f9fafb", borderRadius: 12, padding: 24,
                    border: "1px solid #e5e7eb", textDecoration: "none",
                  }}>
                    <div style={{ fontSize: 10, fontWeight: 700, color: rpCat.accent, textTransform: "uppercase", marginBottom: 8, letterSpacing: 0.5 }}>
                      {rp.category}
                    </div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#08172E", lineHeight: 1.4, marginBottom: 8 }}>
                      {rpTitle}
                    </div>
                    <div style={{
                      fontSize: 13, color: "#6b7280", lineHeight: 1.5,
                      display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}>
                      {rpExcerpt}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      </main>
      <Footer />

      <style>{`
        .sidebar-sticky { position: -webkit-sticky; position: sticky; top: 80px; }
        @media (max-width: 768px) {
          .blog-grid { grid-template-columns: 1fr !important; }
          .blog-sidebar { position: static !important; }
          .sidebar-sticky { position: static !important; }
          .sidebar-share { display: none; }
          section:first-of-type h1 { font-size: 28px !important; }
          section:first-of-type > div > p { font-size: 15px !important; }
          .related-grid { grid-template-columns: 1fr !important; }
          .blog-h2 { font-size: 22px !important; margin: 36px 0 12px !important; }
          .blog-toc { padding: 16px 18px !important; margin-bottom: 32px !important; }
        }
        .blog-list li::marker { color: #10b981; }
        .blog-toc a:hover { color: #10b981 !important; text-decoration: underline !important; }
      `}</style>
    </>
  );
}
