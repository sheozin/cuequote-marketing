import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import Nav from "../../../components/Nav";
import Footer from "../../../components/Footer";
import { Testimonials } from "../../../components/Testimonials";
import {
  Sparkles, FileText, PenTool, CreditCard, Package, TrendingUp,
  ArrowRight, Clock, AlertTriangle, EyeOff, Palette,
  MessageSquare, Cpu, Send, Building2, Rocket, Music,
  HelpCircle, ChevronDown, RefreshCw,
} from "lucide-react";
import { getTranslations, getLocale } from "next-intl/server";
import { appShot } from "@/lib/appShots";
import { jsonLd } from "@/lib/json-ld";

const APP_URL = "https://app.cuequote.com";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("avPage");
  const locale = await getLocale();
  const localePath = locale === 'en' ? '' : `/${locale}`;
  const pagePath = '/for-av-companies';
  const title = t("metaTitle");
  const description = t("metaDescription");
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
      siteName: 'CueQuote',
      type: 'website',
      images: [{ url: 'https://cuequote.com/og-image.png', width: 1200, height: 630, alt: title }],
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

export default async function ForAvCompaniesPage() {
  const locale = await getLocale();
  const t = await getTranslations("avPage");

  const painPoints = [
    { icon: <Clock size={20} />, titleKey: "pain1Title" as const, descKey: "pain1Desc" as const },
    { icon: <AlertTriangle size={20} />, titleKey: "pain2Title" as const, descKey: "pain2Desc" as const },
    { icon: <EyeOff size={20} />, titleKey: "pain3Title" as const, descKey: "pain3Desc" as const },
    { icon: <Palette size={20} />, titleKey: "pain4Title" as const, descKey: "pain4Desc" as const },
  ];

  const steps = [
    { step: "1", icon: <MessageSquare size={22} />, titleKey: "how1Title" as const, descKey: "how1Desc" as const },
    { step: "2", icon: <Cpu size={22} />, titleKey: "how2Title" as const, descKey: "how2Desc" as const },
    { step: "3", icon: <Send size={22} />, titleKey: "how3Title" as const, descKey: "how3Desc" as const },
  ];

  const featuresGrid = [
    { icon: <Sparkles size={22} />, titleKey: "feat1Title" as const, descKey: "feat1Desc" as const },
    { icon: <FileText size={22} />, titleKey: "feat2Title" as const, descKey: "feat2Desc" as const },
    { icon: <PenTool size={22} />, titleKey: "feat3Title" as const, descKey: "feat3Desc" as const },
    { icon: <CreditCard size={22} />, titleKey: "feat4Title" as const, descKey: "feat4Desc" as const },
    { icon: <Package size={22} />, titleKey: "feat5Title" as const, descKey: "feat5Desc" as const },
    { icon: <TrendingUp size={22} />, titleKey: "feat6Title" as const, descKey: "feat6Desc" as const },
  ];
  const featureWide = { icon: <RefreshCw size={22} />, titleKey: "feat7Title" as const, descKey: "feat7Desc" as const };

  const useCases = [
    { icon: <Building2 size={28} />, titleKey: "useCase1Title" as const, subtitleKey: "useCase1Subtitle" as const, descKey: "useCase1Desc" as const },
    { icon: <Rocket size={28} />, titleKey: "useCase2Title" as const, subtitleKey: "useCase2Subtitle" as const, descKey: "useCase2Desc" as const },
    { icon: <Music size={28} />, titleKey: "useCase3Title" as const, subtitleKey: "useCase3Subtitle" as const, descKey: "useCase3Desc" as const },
  ];

  const faqs = [
    { qKey: "faq1Q" as const, aKey: "faq1A" as const },
    { qKey: "faq2Q" as const, aKey: "faq2A" as const },
    { qKey: "faq3Q" as const, aKey: "faq3A" as const },
    { qKey: "faq4Q" as const, aKey: "faq4A" as const },
    { qKey: "faq5Q" as const, aKey: "faq5A" as const },
    { qKey: "faq6Q" as const, aKey: "faq6A" as const },
    { qKey: "faq7Q" as const, aKey: "faq7A" as const },
    { qKey: "faq8Q" as const, aKey: "faq8A" as const },
    { qKey: "faq9Q" as const, aKey: "faq9A" as const },
  ];

  // "AV quoting" searches had no page of their own (Search Console, Oct-Nov
  // 2026: av quoting, av quoting software, av estimating software). This page
  // is that page rather than a new thin one.
  const quoting = [
    { titleKey: "quoting1Title" as const, descKey: "quoting1Desc" as const },
    { titleKey: "quoting2Title" as const, descKey: "quoting2Desc" as const },
    { titleKey: "quoting3Title" as const, descKey: "quoting3Desc" as const },
    { titleKey: "quoting4Title" as const, descKey: "quoting4Desc" as const },
  ];

  return (
    <>
      <Nav />
      <main>

      {/* ── Hero ───────────────────────────────────────────────────────────── */}
      <section style={{
        background: "linear-gradient(135deg, #08172E 0%, #0f2d50 50%, #08172E 100%)",
        padding: "120px 24px 100px",
        position: "relative",
        overflow: "hidden",
        textAlign: "center",
      }}>
        <div style={{
          position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)",
          width: 600, height: 600, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(16,185,129,0.12) 0%, transparent 70%)",
          filter: "blur(60px)", pointerEvents: "none",
        }} />

        <div style={{ maxWidth: 800, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 600, color: "#10b981",
            background: "rgba(16,185,129,0.15)", padding: "6px 16px", borderRadius: 20, marginBottom: 28,
          }}>
            <Sparkles size={12} /> {t("badge")}
          </div>

          <h1 style={{
            fontFamily: "var(--font-dm-sans)", fontWeight: 800, fontSize: "clamp(2rem, 6vw, 48px)", color: "#fff",
            marginBottom: 20, lineHeight: 1.15, letterSpacing: -1,
          }}>
            {t("heroTitle")}
          </h1>

          <p style={{
            fontSize: 18, color: "rgba(255,255,255,0.7)", lineHeight: 1.7, maxWidth: 640, margin: "0 auto 32px",
          }}>
            {t("heroSubtitle")}
          </p>

          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href={`${APP_URL}/signup?lang=${locale}&for=av`} style={{
              textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8,
              background: "#10b981", color: "#fff", padding: "14px 28px", borderRadius: 10,
              fontWeight: 600, fontSize: 16,
            }}>
              <Sparkles size={18} /> {t("ctaStart")}
            </Link>
            <Link href="/blog/audio-visual-proposal-example-what-to-include" style={{
              textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8,
              border: "1px solid rgba(255,255,255,0.2)", color: "#fff", padding: "14px 28px", borderRadius: 10,
              fontWeight: 500, fontSize: 16,
            }}>
              {t("ctaDemo")} <ArrowRight size={16} />
            </Link>
          </div>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", marginTop: 16 }}>{t("heroNote")}</p>
        </div>
      </section>

      {/* ── Pain Points ────────────────────────────────────────────────────── */}
      <section style={{ padding: "96px 24px", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: "#ef4444", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 12 }}>
              {t("painLabel")}
            </p>
            <h2 style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 800, fontSize: 36, color: "#08172E", marginBottom: 12 }}>
              {t("painTitle")}
            </h2>
            <p style={{ fontSize: 18, color: "#6b7280", maxWidth: 600, margin: "0 auto" }}>
              {t("painSubtitle")}
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
            {painPoints.map(({ icon, titleKey, descKey }) => (
              <div key={titleKey} style={{
                background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 16, padding: 28,
                borderLeft: "4px solid #ef4444",
              }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 10, background: "#fee2e2",
                  display: "flex", alignItems: "center", justifyContent: "center", color: "#ef4444", marginBottom: 16,
                }}>
                  {icon}
                </div>
                <h3 style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 700, fontSize: 16, color: "#991b1b", marginBottom: 6 }}>
                  {t(titleKey)}
                </h3>
                <p style={{ fontSize: 14, color: "#7f1d1d", lineHeight: 1.6, opacity: 0.8 }}>{t(descKey)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ───────────────────────────────────────────────────── */}
      <section style={{ padding: "96px 24px", background: "#f9fafb" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: "#10b981", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 12 }}>
              {t("howLabel")}
            </p>
            <h2 style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 800, fontSize: 36, color: "#08172E", marginBottom: 12 }}>
              {t("howTitle")}
            </h2>
            <p style={{ fontSize: 18, color: "#6b7280" }}>{t("howSubtitle")}</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }} className="av-steps-grid">
            {steps.map(({ step, titleKey, descKey }) => (
              <div key={step} style={{ textAlign: "center" }}>
                <div style={{
                  width: 56, height: 56, borderRadius: "50%", background: "#10b981", color: "#fff",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "var(--font-dm-sans)", fontWeight: 800, fontSize: 24,
                  margin: "0 auto 20px",
                }}>
                  {step}
                </div>
                <h3 style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 700, fontSize: 18, color: "#08172E", marginBottom: 8 }}>
                  {t(titleKey)}
                </h3>
                <p style={{ fontSize: 14, color: "#6b7280", lineHeight: 1.6 }}>{t(descKey)}</p>
              </div>
            ))}
          </div>
        </div>
        <style>{`
          @media (max-width: 768px) {
            .av-steps-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>

      {/* ── AV quoting and estimating ─────────────────────────────────────── */}
      <section style={{ padding: "96px 24px", background: "#fff" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: "#10b981", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 12 }}>
              {t("quotingLabel")}
            </p>
            <h2 style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 800, fontSize: 36, color: "#08172E", marginBottom: 12 }}>
              {t("quotingTitle")}
            </h2>
            <p style={{ fontSize: 18, color: "#6b7280", lineHeight: 1.7, maxWidth: 720, margin: "0 auto" }}>{t("quotingIntro")}</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24 }} className="av-quoting-grid">
            {quoting.map(({ titleKey, descKey }) => (
              <div key={titleKey} style={{ background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 16, padding: 28 }}>
                <h3 style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 700, fontSize: 18, color: "#08172E", marginBottom: 8 }}>
                  {t(titleKey)}
                </h3>
                <p style={{ fontSize: 15, color: "#6b7280", lineHeight: 1.6 }}>{t(descKey)}</p>
              </div>
            ))}
          </div>
        </div>
        <style>{`
          @media (max-width: 768px) {
            .av-quoting-grid { grid-template-columns: 1fr !important; gap: 16px !important; }
          }
        `}</style>
      </section>

      {/* ── Screenshot: Proposal Editor ─────────────────────────────────── */}
      <section style={{ padding: "100px 24px", background: "#fff", position: "relative", overflow: "hidden" }}>
        <div style={{
          position: "absolute", top: 40, right: 0, width: 200, height: 200, opacity: 0.04,
          backgroundImage: "radial-gradient(circle, #08172E 1.5px, transparent 1.5px)",
          backgroundSize: "20px 20px",
        }} />
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", gap: 80 }} className="av-showcase-row">
          <div style={{ flex: "1 1 360px", position: "relative", zIndex: 1 }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "#ecfdf5", borderRadius: 20, padding: "6px 14px", marginBottom: 20,
            }}>
              <Sparkles size={14} style={{ color: "#10b981" }} />
              <span style={{ fontSize: 12, fontWeight: 700, color: "#059669", textTransform: "uppercase", letterSpacing: 1.5 }}>{t("showcaseProposalBadge", { defaultValue: "AI PROPOSALS" })}</span>
            </div>
            <h2 style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 800, fontSize: 32, color: "#08172E", lineHeight: 1.15, marginBottom: 20 }}>
              {t("showcaseProposalTitle", { defaultValue: "From event brief to branded proposal in 2 minutes" })}
            </h2>
            <p style={{ fontSize: 16, color: "#6b7280", lineHeight: 1.7, marginBottom: 28 }}>
              {t("showcaseProposalDesc", { defaultValue: "Describe the event, AI generates a complete equipment list from your catalog, with your prices, your terms, ready to send." })}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                t("showcaseProposalBullet1", { defaultValue: "AI generates from your exact catalog prices" }),
                t("showcaseProposalBullet2", { defaultValue: "Track sent, viewed, won, and lost" }),
                t("showcaseProposalBullet3", { defaultValue: "E-signatures and client portal built in" }),
              ].map(item => (
                <div key={item} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#ecfdf5", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  <span style={{ fontSize: 14, color: "#374151", fontWeight: 500 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ flex: "1 1 520px", position: "relative" }}>
            <div style={{
              position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)",
              width: "90%", height: "80%", borderRadius: 40,
              background: "radial-gradient(ellipse, rgba(16,185,129,0.12) 0%, transparent 70%)",
              filter: "blur(40px)", pointerEvents: "none",
            }} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={locale === "ar" ? appShot("proposal-editor", 1440, locale) : "/screenshots/12-proposal-editor.png"} alt="CueQuote proposal editor with AI-generated line items" style={{
              width: "100%", borderRadius: 16, position: "relative", zIndex: 1,
              boxShadow: "0 25px 60px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.06)",
            }} />
          </div>
        </div>
        <style>{`
          @media (max-width: 768px) {
            .av-showcase-row { flex-direction: column !important; gap: 40px !important; }
          }
        `}</style>
      </section>

      {/* ── Screenshot: Equipment Catalog ─────────────────────────────────── */}
      <section style={{ padding: "100px 24px", background: "#f9fafb", position: "relative", overflow: "hidden" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", gap: 80 }} className="av-showcase-row-reverse">
          <div style={{ flex: "1 1 520px", position: "relative", order: 1 }}>
            <div style={{
              position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)",
              width: "90%", height: "80%", borderRadius: 40,
              background: "radial-gradient(ellipse, rgba(59,130,246,0.1) 0%, transparent 70%)",
              filter: "blur(40px)", pointerEvents: "none",
            }} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={locale === "ar" ? appShot("catalog", 1440, locale) : "/screenshots/03-catalog.png"} alt="Equipment catalog with categories and pricing" style={{
              width: "100%", borderRadius: 16, position: "relative", zIndex: 1,
              boxShadow: "0 25px 60px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.06)",
            }} />
          </div>
          <div style={{ flex: "1 1 360px", position: "relative", zIndex: 1, order: 2 }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "#eff6ff", borderRadius: 20, padding: "6px 14px", marginBottom: 20,
            }}>
              <Package size={14} style={{ color: "#3b82f6" }} />
              <span style={{ fontSize: 12, fontWeight: 700, color: "#2563eb", textTransform: "uppercase", letterSpacing: 1.5 }}>{t("showcaseCatalogBadge", { defaultValue: "EQUIPMENT CATALOG" })}</span>
            </div>
            <h2 style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 800, fontSize: 32, color: "#08172E", lineHeight: 1.15, marginBottom: 20 }}>
              {t("showcaseCatalogTitle", { defaultValue: "Your equipment. Your prices. Always accurate." })}
            </h2>
            <p style={{ fontSize: 16, color: "#6b7280", lineHeight: 1.7, marginBottom: 28 }}>
              {t("showcaseCatalogDesc", { defaultValue: "Import your equipment list or build it in CueQuote. The AI uses your exact price for every item in your catalog and marks anything else as an estimate for you to check." })}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                t("showcaseCatalogBullet1", { defaultValue: "Price Sync keeps catalog and proposals aligned" }),
                t("showcaseCatalogBullet2", { defaultValue: "Duplicate items with one click" }),
                t("showcaseCatalogBullet3", { defaultValue: "AI suggests adding new items as you go" }),
              ].map(item => (
                <div key={item} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#eff6ff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  <span style={{ fontSize: 14, color: "#374151", fontWeight: 500 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <style>{`
          @media (max-width: 768px) {
            .av-showcase-row-reverse { flex-direction: column !important; gap: 40px !important; }
            .av-showcase-row-reverse > div:first-child { order: 2 !important; }
            .av-showcase-row-reverse > div:last-child { order: 1 !important; }
          }
        `}</style>
      </section>

      {/* ── Features Grid ──────────────────────────────────────────────────── */}
      <section id="features" style={{ padding: "96px 24px", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: "#10b981", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 12 }}>
              {t("featuresLabel")}
            </p>
            <h2 style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 800, fontSize: 36, color: "#08172E", marginBottom: 12 }}>
              {t("featuresTitle")}
            </h2>
            <p style={{ fontSize: 18, color: "#6b7280", maxWidth: 600, margin: "0 auto" }}>
              {t("featuresSubtitle")}
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
            {featuresGrid.map(({ icon, titleKey, descKey }) => (
              <div key={titleKey} style={{
                background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 16, padding: 28,
                transition: "box-shadow 0.3s, transform 0.3s",
              }} className="av-feature-card">
                <div style={{
                  width: 44, height: 44, borderRadius: 10, background: "#ecfdf5",
                  display: "flex", alignItems: "center", justifyContent: "center", color: "#10b981", marginBottom: 16,
                }}>
                  {icon}
                </div>
                <h3 style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 700, fontSize: 18, color: "#08172E", marginBottom: 6 }}>{t(titleKey)}</h3>
                <p style={{ fontSize: 14, color: "#6b7280", lineHeight: 1.6 }}>{t(descKey)}</p>
              </div>
            ))}
          </div>
          {/* Full-width card — avoids orphan */}
          <div style={{
            marginTop: 24, background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 16, padding: "28px 32px",
            display: "flex", alignItems: "center", gap: 20, transition: "box-shadow 0.3s, transform 0.3s",
          }} className="av-feature-card">
            <div style={{ width: 44, height: 44, borderRadius: 10, background: "#ecfdf5", display: "flex", alignItems: "center", justifyContent: "center", color: "#10b981", flexShrink: 0 }}>
              {featureWide.icon}
            </div>
            <div>
              <h3 style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 700, fontSize: 18, color: "#08172E", marginBottom: 4 }}>{t(featureWide.titleKey)}</h3>
              <p style={{ fontSize: 14, color: "#6b7280", lineHeight: 1.6 }}>{t(featureWide.descKey)}</p>
            </div>
          </div>
        </div>
        <style>{`
          .av-feature-card:hover { box-shadow: 0 8px 24px rgba(0,0,0,0.08); transform: translateY(-2px); }
        `}</style>
      </section>

      {/* ── Use Cases ──────────────────────────────────────────────────────── */}
      <section style={{ padding: "96px 24px", background: "#f9fafb" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: "#10b981", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 12 }}>
              {t("useCasesLabel")}
            </p>
            <h2 style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 800, fontSize: 36, color: "#08172E", marginBottom: 12 }}>
              {t("useCasesTitle")}
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
            {useCases.map(({ icon, titleKey, subtitleKey, descKey }) => (
              <div key={titleKey} style={{
                background: "#fff", border: "1px solid #e5e7eb", borderRadius: 16, padding: 32,
                textAlign: "center",
              }}>
                <div style={{
                  width: 56, height: 56, borderRadius: 14, background: "#ecfdf5",
                  display: "flex", alignItems: "center", justifyContent: "center", color: "#10b981",
                  margin: "0 auto 20px",
                }}>
                  {icon}
                </div>
                <h3 style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 700, fontSize: 20, color: "#08172E", marginBottom: 4 }}>
                  {t(titleKey)}
                </h3>
                <p style={{ fontSize: 13, color: "#10b981", fontWeight: 600, marginBottom: 12 }}>
                  {t(subtitleKey)}
                </p>
                <p style={{ fontSize: 14, color: "#6b7280", lineHeight: 1.6 }}>{t(descKey)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ───────────────────────────────────────────────────── */}
      <Testimonials title={t("testimonialsTitle")} subtitle={t("testimonialsSubtitle")} />

      {/* ── Pricing Teaser ─────────────────────────────────────────────────── */}
      <section style={{ padding: "64px 24px", background: "#ecfdf5", textAlign: "center" }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <Sparkles size={24} style={{ color: "#10b981", marginBottom: 16 }} />
          <h2 style={{
            fontFamily: "var(--font-dm-sans)", fontWeight: 800, fontSize: 28, color: "#08172E",
            marginBottom: 8,
          }}>
            {t("pricingTeaser")}
          </h2>
          <p style={{ fontSize: 16, color: "#6b7280", marginBottom: 24 }}>
            {t("pricingDesc")}
          </p>
          <Link href="/pricing" style={{
            textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8,
            color: "#10b981", fontWeight: 600, fontSize: 16,
          }}>
            {t("pricingLink")} <ArrowRight size={16} />
          </Link>
          <p style={{ fontSize: 15, color: "#6b7280", marginTop: 20 }}>
            <Link href="/blog/best-av-proposal-software-2026" style={{ color: "#059669", fontWeight: 600 }}>
              {t("compareLink")}
            </Link>
          </p>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────────────────────── */}
      <section style={{ padding: "96px 24px", background: "#fff" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: "#10b981", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 12 }}>
              {t("faqLabel")}
            </p>
            <h2 style={{ fontFamily: "var(--font-dm-sans)", fontWeight: 800, fontSize: 36, color: "#08172E" }}>
              {t("faqTitle")}
            </h2>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {faqs.map(({ qKey, aKey }) => (
              <details key={qKey} style={{
                background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 12,
                overflow: "hidden",
              }}>
                <summary style={{
                  padding: "20px 24px", cursor: "pointer", fontFamily: "var(--font-dm-sans)",
                  fontWeight: 600, fontSize: 16, color: "#08172E", listStyle: "none",
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                }}>
                  {t(qKey)}
                  <ChevronDown size={18} style={{ color: "#6b7280", flexShrink: 0 }} />
                </summary>
                <div style={{ padding: "0 24px 20px", fontSize: 15, color: "#6b7280", lineHeight: 1.7 }}>
                  {t(aKey)}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map(({ qKey, aKey }) => ({
          "@type": "Question",
          name: t(qKey),
          acceptedAnswer: { "@type": "Answer", text: t(aKey) },
        })),
      }) }} />

      {/* ── Bottom CTA ─────────────────────────────────────────────────────── */}
      <section style={{
        padding: "96px 24px",
        background: "linear-gradient(135deg, #08172E 0%, #0f2d50 100%)",
        textAlign: "center",
      }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <h2 style={{
            fontFamily: "var(--font-dm-sans)", fontWeight: 800, fontSize: 40, color: "#fff",
            marginBottom: 16, lineHeight: 1.2,
          }}>
            {t("ctaBottomTitle")}
          </h2>
          <p style={{ fontSize: 18, color: "#94a3b8", marginBottom: 32 }}>
            {t("ctaBottomSubtitle")}
          </p>
          <Link href={`${APP_URL}/signup?lang=${locale}&for=av`} style={{
            textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8,
            background: "#10b981", color: "#fff", padding: "16px 36px", borderRadius: 12,
            fontWeight: 700, fontSize: 18,
          }}>
            <Sparkles size={20} /> {t("ctaBottomButton")}
          </Link>
        </div>
      </section>

      </main>
      <Footer />
    </>
  );
}
