import type { Metadata } from "next";
import { textDir } from "@/lib/text-dir";
import { Link } from "@/i18n/navigation";
import Nav from "../../../components/Nav";
import Footer from "../../../components/Footer";
import { BlogCover } from "../../../components/BlogCover";
import { BlogGrid } from "../../../components/BlogGrid";
import Image from "next/image";
import { ArrowRight, BookOpen } from "lucide-react";
import { publishedPosts } from "../../../lib/blog-posts";
import { getTranslations, getLocale } from "next-intl/server";
import { jsonLd } from "@/lib/json-ld";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("blog");
  const locale = await getLocale();
  const localePath = locale === 'en' ? '' : `/${locale}`;
  const pagePath = '/blog';
  const title = t("metaTitle", { defaultValue: "Event Production Blog: AV Tips & Industry Insights" });
  const description = t("metaDescription", { defaultValue: "Expert guides on AV pricing, event production budgets, proposal best practices, and AI tools for event professionals. Tips for AV companies and planners." });
  return {
    title,
    description,
    alternates: {
      canonical: `https://cuequote.com${localePath}${pagePath}`,
      languages: {
        'en': `https://cuequote.com${pagePath}`,
        'pl': `https://cuequote.com/pl${pagePath}`,
        'ar': `https://cuequote.com/ar${pagePath}`,
        'de': `https://cuequote.com/de${pagePath}`,
        'fr': `https://cuequote.com/fr${pagePath}`,
        'x-default': `https://cuequote.com${pagePath}`,
      },
    },
    openGraph: {
      title,
      description,
      url: `https://cuequote.com${localePath}${pagePath}`,
      siteName: "CueQuote",
      type: "website",
      images: [{ url: 'https://cuequote.com/og-image.png', width: 1200, height: 630, alt: 'CueQuote Blog: Event Production Tips & AV Insights' }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      site: '@cuequote',
      images: ['https://cuequote.com/og-image.png'],
    },
  };
}

const CATEGORY_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  Guides: { bg: "#ecfdf5", text: "#10b981", border: "#10b981" },
  Industry: { bg: "#eff6ff", text: "#3b82f6", border: "#3b82f6" },
  Technology: { bg: "#f5f3ff", text: "#8b5cf6", border: "#8b5cf6" },
  Business: { bg: "#fef3c7", text: "#d97706", border: "#d97706" },
  "Product Updates": { bg: "#fce7f3", text: "#ec4899", border: "#ec4899" },
};

export default async function BlogPage() {
  const t = await getTranslations("blog");

  // next-intl has no defaultValue: the second argument is interpolation values,
  // ignored when the key is missing, and the raw path renders instead —
  // "blog.categoryProduct Updates" was live on /blog. Spaces are stripped so a
  // multi-word category maps to a key that can exist at all, and the category
  // name itself is the real fallback.
  const catLabel = (category: string) => {
    const key = `category${category.replace(/\s+/g, "")}`;
    const label = t(key);
    return label === `blog.${key}` ? category : label;
  };
  const tp = await getTranslations("posts");
  const ts = await getTranslations("subscribe");
  const locale = await getLocale();

  const posts = publishedPosts();
  const featured = posts[0];
  // The featured post's first screen: "[IMAGE:/path|alt]" in its content.
  const featuredImage = (tp.raw(`${featured.slug}.content`) as string[])
    .map((c) => c.match(/^\[IMAGE:(\/[^\]|]+)\|?([^\]]*)\]$/)).find(Boolean);
  const latestPosts = posts.slice(1, 4);
  const gridPosts = posts.slice(4);
  const featuredCat = CATEGORY_COLORS[featured.category] || CATEGORY_COLORS.Guides;

  // Build category list with counts
  const categoryCounts: Record<string, number> = {};
  for (const p of gridPosts) {
    categoryCounts[p.category] = (categoryCounts[p.category] || 0) + 1;
  }
  const categories = [
    { key: "Guides", label: t("categoryGuides", { defaultValue: "Guides" }), count: categoryCounts.Guides || 0 },
    { key: "Industry", label: t("categoryIndustry", { defaultValue: "Industry" }), count: categoryCounts.Industry || 0 },
    { key: "Technology", label: t("categoryTechnology", { defaultValue: "Technology" }), count: categoryCounts.Technology || 0 },
    { key: "Business", label: t("categoryBusiness", { defaultValue: "Business" }), count: categoryCounts.Business || 0 },
    { key: "Product Updates", label: catLabel("Product Updates"), count: categoryCounts["Product Updates"] || 0 },
  ];

  // Prepare posts data for client component
  const gridPostsData = gridPosts.map((post) => ({
    slug: post.slug,
    category: post.category,
    categoryLabel: catLabel(post.category),
    date: post.date,
    title: tp(`${post.slug}.title`),
    excerpt: tp(`${post.slug}.excerpt`),
    readTime: tp(`${post.slug}.readTime`),
  }));

  // Safe: breadcrumbLd is built from static data, not user input
  const breadcrumbLd = jsonLd({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://cuequote.com' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://cuequote.com/blog' },
    ],
  });

  // Safe: breadcrumbLd uses only static data (no user input)
  const structuredData = breadcrumbLd;

  return (
    <>
      <Nav />
      <main>
      <script type="application/ld+json" suppressHydrationWarning>{structuredData}</script>

      <BlogCover title={t("heading")} subtitle={t("headingSubtitle")} />

      {/* ── Featured post (magazine-style) ────────────────────────── */}
      <section style={{ padding: "48px 24px 0" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <Link
            href={`/blog/${featured.slug}`}
            className="blog-featured-link"
            style={{ textDecoration: "none", color: "inherit", display: "block" }}
          >
            <article
              className="blog-featured-card"
              style={{
                borderRadius: 24, padding: "56px 52px",
                display: "grid", gridTemplateColumns: featuredImage ? "1fr 400px" : "1fr 200px", gap: 48, alignItems: "center",
                transition: "box-shadow 0.3s ease, transform 0.2s ease", cursor: "pointer",
                background: `linear-gradient(135deg, ${featuredCat.bg} 0%, #fff 60%)`,
                border: "1px solid #e5e7eb", position: "relative", overflow: "hidden",
              }}
            >
              <div style={{
                position: "absolute", top: 0, left: 0, width: 6, height: "100%",
                background: featuredCat.border, borderRadius: "24px 0 0 24px",
              }} />

              <div style={{ paddingLeft: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                  <span style={{
                    fontSize: 11, fontWeight: 700, color: "#d97706",
                    background: "#fef3c7", padding: "4px 12px", borderRadius: 100,
                    textTransform: "uppercase", letterSpacing: 0.8,
                  }}>
                    {t("featured", { defaultValue: "Featured" })}
                  </span>
                  <span style={{
                    fontSize: 12, fontWeight: 600, color: featuredCat.text,
                    background: featuredCat.bg, padding: "4px 12px", borderRadius: 100,
                  }}>
                    {catLabel(featured.category)}
                  </span>
                </div>

                <h2 dir={textDir(tp(`${featured.slug}.title`))} style={{
                  fontFamily: "var(--font-dm-sans)", fontWeight: 800, fontSize: 32,
                  color: "#08172E", lineHeight: 1.2, marginBottom: 16, letterSpacing: -0.5, maxWidth: 580,
                }}>
                  {tp(`${featured.slug}.title`)}
                </h2>

                <p dir={textDir(tp(`${featured.slug}.excerpt`))} style={{
                  fontSize: 16, color: "#6b7280", lineHeight: 1.7, marginBottom: 24, maxWidth: 580,
                  display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden",
                }}>
                  {tp(`${featured.slug}.excerpt`)}
                </p>

                <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                  <span style={{ fontSize: 13, color: "#6b7280", fontWeight: 500 }}>
                    {new Date(featured.date).toLocaleDateString(locale, { month: "long", day: "numeric", year: "numeric" })}
                  </span>
                  <span dir={textDir(tp(`${featured.slug}.readTime`))} style={{ fontSize: 13, color: "#6b7280" }}>{tp(`${featured.slug}.readTime`)}</span>
                  <span style={{
                    display: "inline-flex", alignItems: "center", gap: 6,
                    fontSize: 14, fontWeight: 700, color: featuredCat.text,
                  }}>
                    {t("readMore")} <ArrowRight size={15} />
                  </span>
                </div>
              </div>

              {featuredImage ? (
                <div className="blog-featured-image" style={{
                  position: "relative", aspectRatio: "4 / 3", borderRadius: 16, overflow: "hidden",
                  border: "1px solid #e5e7eb", boxShadow: "0 8px 24px rgba(8,23,46,0.10)", background: "#fff",
                }}>
                  <Image src={featuredImage[1]} alt={featuredImage[2]} fill
                    sizes="(max-width: 768px) 100vw, 400px" style={{ objectFit: "cover", objectPosition: "top" }} />
                </div>
              ) : (
                <div className="blog-featured-icon" style={{
                  width: 160, height: 160, borderRadius: 24,
                  background: `linear-gradient(135deg, ${featuredCat.bg}, ${featuredCat.border}30)`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0, border: `1px solid ${featuredCat.border}20`,
                }}>
                  <BookOpen size={56} color={featuredCat.text} aria-hidden />
                </div>
              )}
            </article>
          </Link>
        </div>
      </section>

      {/* ── Latest Posts (3 cards) ────────────────────────────────── */}
      <section style={{ padding: "56px 24px 0" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <h2 style={{
            fontFamily: "var(--font-dm-sans)", fontWeight: 800, fontSize: 24,
            color: "#08172E", letterSpacing: -0.5, marginBottom: 24,
          }}>
            {t("latestPosts", { defaultValue: "Latest Posts" })}
          </h2>

          <div className="blog-latest-grid" style={{
            display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24,
          }}>
            {latestPosts.map((post) => {
              const cat = CATEGORY_COLORS[post.category] || CATEGORY_COLORS.Guides;
              return (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="blog-card-link"
                  style={{ textDecoration: "none", color: "inherit", display: "block" }}
                >
                  <article
                    className="blog-card"
                    style={{
                      border: "1px solid #e5e7eb", borderRadius: 20, padding: "32px 28px",
                      display: "flex", flexDirection: "column", gap: 14,
                      transition: "box-shadow 0.25s ease, transform 0.2s ease",
                      cursor: "pointer", height: "100%", background: "#fff", position: "relative",
                    }}
                  >
                    <div style={{
                      position: "absolute", top: 0, left: 28, right: 28,
                      height: 3, borderRadius: "0 0 4px 4px", background: cat.border, opacity: 0.6,
                    }} />

                    <div style={{ display: "flex", alignItems: "center", gap: 8, paddingTop: 4 }}>
                      <span style={{
                        fontSize: 11, fontWeight: 700, color: cat.text,
                        background: cat.bg, padding: "3px 10px", borderRadius: 100, letterSpacing: 0.3,
                      }}>
                        {catLabel(post.category)}
                      </span>
                      <span dir={textDir(tp(`${post.slug}.readTime`))} style={{ fontSize: 12, color: "#b0b8c4" }}>{tp(`${post.slug}.readTime`)}</span>
                    </div>

                    <h3 dir={textDir(tp(`${post.slug}.title`))} style={{
                      fontFamily: "var(--font-dm-sans)", fontWeight: 700, fontSize: 20,
                      color: "#08172E", lineHeight: 1.3,
                      display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden",
                    }}>
                      {tp(`${post.slug}.title`)}
                    </h3>

                    <p dir={textDir(tp(`${post.slug}.excerpt`))} style={{
                      fontSize: 14, color: "#6b7280", lineHeight: 1.65, flex: 1,
                      display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden",
                    }}>
                      {tp(`${post.slug}.excerpt`)}
                    </p>

                    <div style={{
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                      paddingTop: 12, borderTop: "1px solid #f3f4f6", marginTop: "auto",
                    }}>
                      <span style={{ fontSize: 13, color: "#6b7280" }}>
                        {new Date(post.date).toLocaleDateString(locale, { month: "short", day: "numeric", year: "numeric" })}
                      </span>
                      <span className="blog-card-arrow" style={{
                        display: "inline-flex", alignItems: "center", gap: 4,
                        fontSize: 13, fontWeight: 600, color: cat.text, transition: "gap 0.2s ease",
                      }}>
                        {t("readMore")} <ArrowRight size={13} />
                      </span>
                    </div>
                  </article>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Divider ──────────────────────────────────────────────── */}
      <section style={{ padding: "56px 24px 0" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto", borderTop: "1px solid #e5e7eb" }} />
      </section>

      {/* ── All Posts (filterable + load more) ───────────────────── */}
      <section style={{ padding: "48px 24px 96px" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <h2 style={{
            fontFamily: "var(--font-dm-sans)", fontWeight: 800, fontSize: 24,
            color: "#08172E", letterSpacing: -0.5, marginBottom: 32,
          }}>
            {t("allPosts", { defaultValue: "All Posts" })}
          </h2>

          <BlogGrid
            posts={gridPostsData}
            categories={categories}
            locale={locale}
            labels={{
              allPosts: t("allPosts", { defaultValue: "All Posts" }),
              readMore: t("readMore"),
              loadMore: t("loadMore", { defaultValue: "Load More" }),
              // t.raw, not t(): the message carries {shown}/{total} placeholders that only the
              // client knows, and t() treats its second argument as interpolation values — so
              // calling it here returned the literal key "blog.showingOf" to the page.
              showingOf: t.raw("showingOf") as string,
              noPostsFound: t("noPostsFound", { defaultValue: "No posts found in this category." }),
              subscribeTitle: ts("title"),
              subscribeSubtitle: ts("subtitle"),
            }}
          />
        </div>
      </section>

      <style>{`
        .blog-featured-link:hover .blog-featured-card {
          box-shadow: 0 20px 60px rgba(0,0,0,0.08);
          transform: translateY(-3px);
        }
        .blog-card-link:hover .blog-card {
          box-shadow: 0 12px 40px rgba(0,0,0,0.07);
          transform: translateY(-4px);
        }
        .blog-card-link:hover .blog-card-arrow {
          gap: 8px;
        }
        .blog-newsletter-cta input[type="email"] {
          background: rgba(255,255,255,0.1) !important;
          border-color: rgba(255,255,255,0.2) !important;
          color: #fff !important;
        }
        .blog-newsletter-cta input[type="email"]::placeholder {
          color: #94a3b8 !important;
        }
        .blog-newsletter-cta .email-form {
          max-width: 440px !important;
        }
        /* An email field is about 200px wide at its narrowest, which made the
           newsletter box wider than a phone and pushed every card off the edge. */
        .blog-newsletter-cta input[type="email"] {
          min-width: 0;
        }
        @media (max-width: 1024px) {
          .blog-grid, .blog-latest-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }
        @media (max-width: 768px) {
          .blog-featured-card {
            grid-template-columns: 1fr !important;
            padding: 36px 28px !important;
          }
          .blog-featured-icon {
            display: none !important;
          }
          .blog-grid, .blog-latest-grid {
            grid-template-columns: minmax(0, 1fr) !important;
          }
          .blog-newsletter-cta {
            padding: 36px 24px !important;
          }
          /* One column on a phone has room for the whole title and excerpt. */
          .blog-card h2, .blog-card h3, .blog-card p {
            display: block !important;
            -webkit-line-clamp: unset !important;
          }
        }
      `}</style>

      </main>
      <Footer />
    </>
  );
}
