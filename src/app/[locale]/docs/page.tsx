import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import Nav from "../../../components/Nav";
import Footer from "../../../components/Footer";
import { Sparkles } from "lucide-react";
import { getTranslations, getLocale } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("docs");
  const locale = await getLocale();
  const localePath = locale === 'en' ? '' : `/${locale}`;
  const pagePath = '/docs';
  const title = t("metaTitle", { defaultValue: "Documentation: Getting Started" });
  const description = t("metaDescription", { defaultValue: "Learn how to use CueQuote to create professional event proposals." });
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

// Ordered by user journey: onboard → set up → create proposals → customize → send → invoice → account
const ARTICLE_KEYS = [
  // ── Getting started ──
  {
    id: "quick-start",
    key: "quickStart",
    contentKeys: ["content1", "content2", "content3"],
    stepKeys: ["step1", "step2", "step3", "step4", "step5"],
  },
  {
    id: "getting-started-checklist",
    key: "gettingStartedChecklist",
    contentKeys: ["content1", "content2"],
    stepKeys: ["step1", "step2", "step3"],
  },
  {
    id: "cost-calculator",
    key: "costCalculator",
    contentKeys: ["content1", "content2"],
    stepKeys: ["step1", "step2", "step3", "step4"],
  },
  // ── Set up your equipment ──
  {
    id: "equipment-catalog",
    key: "equipmentCatalog",
    contentKeys: ["content1", "content2", "content3", "content4"],
    stepKeys: ["step1", "step2", "step3", "step4"],
  },
  {
    id: "clients",
    key: "clients",
    contentKeys: ["content1", "content2"],
    stepKeys: ["step1", "step2", "step3", "step4"],
  },
  // ── Create & customize proposals ──
  {
    id: "creating-proposals",
    key: "creatingProposals",
    contentKeys: ["content1", "content2", "content3"],
    stepKeys: ["step1", "step2", "step3", "step4", "step5"],
  },
  {
    id: "ai-quota",
    key: "aiQuota",
    contentKeys: ["content1", "content2"],
    stepKeys: ["step1", "step2", "step3", "step4", "step5"],
  },
  {
    id: "proposal-language",
    key: "proposalLanguage",
    contentKeys: ["content1", "content2", "content3"],
    stepKeys: ["step1", "step2", "step3", "step4", "step5"],
  },
  {
    id: "terms-details",
    key: "termsDetails",
    contentKeys: ["content1", "content2", "content3"],
    stepKeys: ["step1", "step2", "step3", "step4", "step5"],
  },
  {
    id: "pdf-templates",
    key: "pdfTemplates",
    contentKeys: ["content1", "content2"],
    stepKeys: ["step1", "step2", "step3", "step4"],
  },
  {
    id: "regenerate-proposals",
    key: "regenerateProposals",
    contentKeys: ["content1", "content2"],
    stepKeys: ["step1", "step2", "step3", "step4"],
  },
  {
    id: "risk-assessment",
    key: "riskAssessment",
    contentKeys: ["content1", "content2"],
    stepKeys: ["step1", "step2", "step3", "step4"],
  },
  { id: 'proposal-comparison', key: 'proposalComparison', contentKeys: ['content1', 'content2'], stepKeys: ['step1', 'step2', 'step3', 'step4'] },
  { id: 'proposal-comments', key: 'proposalComments', contentKeys: ['content1', 'content2'], stepKeys: ['step1', 'step2', 'step3', 'step4'] },
  // ── Send & track ──
  {
    id: "sharing-tracking",
    key: "sharingTracking",
    contentKeys: ["content1", "content2", "content3", "content4"],
    stepKeys: ["step1", "step2", "step3", "step4", "step5", "step6"],
  },
  {
    id: "invoicing",
    key: "invoicing",
    contentKeys: ["content1", "content2", "content3", "content4", "content5"],
    stepKeys: ["step1", "step2", "step3", "step4", "step5", "step6", "step7", "step8", "step9"],
  },
  {
    id: "payment-tracking",
    key: "paymentTracking",
    contentKeys: ["content1", "content2"],
    stepKeys: ["step1", "step2", "step3", "step4", "step5"],
  },
  {
    id: "corrective-invoices",
    key: "correctiveInvoices",
    contentKeys: ["content1", "content2"],
    stepKeys: ["step1", "step2", "step3", "step4", "step5", "step6"],
  },
  {
    id: "smart-suggestions",
    key: "smartSuggestions",
    contentKeys: ["content1", "content2"],
    stepKeys: ["step1", "step2", "step3", "step4"],
  },
  {
    id: "client-portal",
    key: "clientPortal",
    contentKeys: ["content1", "content2"],
    stepKeys: ["step1", "step2", "step3", "step4"],
  },
  // ── Team & templates ──
  {
    id: "team-management",
    key: "teamManagement",
    contentKeys: ["content1", "content2"],
    stepKeys: ["step1", "step2", "step3", "step4", "step5", "step6"],
  },
  {
    id: "scope-templates",
    key: "scopeTemplates",
    contentKeys: ["content1", "content2"],
    stepKeys: ["step1", "step2", "step3", "step4", "step5"],
  },
  { id: 'inventory-management', key: 'inventoryManagement', contentKeys: ['content1', 'content2', 'content3', 'content4', 'content5'], stepKeys: ['step1', 'step2', 'step3', 'step4', 'step5', 'step6', 'step7', 'step8', 'step9', 'step10', 'step11', 'step12', 'step13', 'step14', 'step15'] },
  { id: 'crew-scheduling', key: 'crewScheduling', contentKeys: ['content1', 'content2', 'content3'], stepKeys: ['step1', 'step2', 'step3', 'step4', 'step5', 'step6', 'step7', 'step8', 'step9', 'step10', 'step11'] },
  { id: 'crew-contracts', key: 'crewContracts', contentKeys: ['content1', 'content2', 'content3'], stepKeys: ['step1', 'step2', 'step3', 'step4', 'step5', 'step6', 'step7', 'step8'] },
  { id: 'crew-badges', key: 'crewBadges', contentKeys: ['content1', 'content2', 'content3'], stepKeys: ['step1', 'step2', 'step3', 'step4', 'step5', 'step6'] },
  { id: 'badge-print-file', key: 'badgePrintFile', contentKeys: ['content1', 'content2', 'content3'], stepKeys: ['step1', 'step2', 'step3', 'step4', 'step5', 'step6'] },
  // ── Account & configuration ──
  {
    id: "billing-plans",
    key: "billingPlans",
    contentKeys: ["content1", "content2", "content3"],
    stepKeys: ["step1", "step2", "step3", "step4"],
  },
  {
    id: "account-profile",
    key: "accountProfile",
    contentKeys: ["content1", "content2"],
    stepKeys: ["step1", "step2", "step3", "step4"],
  },
  {
    id: "settings",
    key: "settings",
    contentKeys: ["content1"],
    stepKeys: ["step1", "step2", "step3", "step4", "step5", "step6", "step7"],
  },
  { id: 'costing-margins', key: 'costingMargins', contentKeys: ['content1', 'content2'], stepKeys: ['step1', 'step2', 'step3', 'step4', 'step5', 'step6'] },
  // ── Event Planner ──
  { id: 'vendor-management', key: 'vendorManagement', contentKeys: ['content1', 'content2'], stepKeys: ['step1', 'step2', 'step3', 'step4', 'step5'] },
  { id: 'supplier-work-orders', key: 'supplierWorkOrders', contentKeys: ['content1', 'content2'], stepKeys: ['step1', 'step2', 'step3', 'step4', 'step5'] },
  { id: 'supplier-quotes', key: 'supplierQuotes', contentKeys: ['content1', 'content2'], stepKeys: ['step1', 'step2', 'step3', 'step4', 'step5'] },
  { id: 'supplier-compliance', key: 'supplierCompliance', contentKeys: ['content1', 'content2'], stepKeys: ['step1', 'step2', 'step3', 'step4', 'step5'] },
  { id: 'quote-comparison', key: 'quoteComparison', contentKeys: ['content1', 'content2'], stepKeys: ['step1', 'step2', 'step3', 'step4'] },
  { id: 'market-rate-budgets', key: 'marketRateBudgets', contentKeys: ['content1', 'content2'], stepKeys: ['step1', 'step2', 'step3', 'step4'] },
  { id: 'planner-plan-checks', key: 'plannerPlanChecks', contentKeys: ['content1', 'content2'], stepKeys: ['step1', 'step2', 'step3', 'step4'] },
  { id: 'planner-budget-tracking', key: 'plannerBudgetTracking', contentKeys: ['content1', 'content2'], stepKeys: ['step1', 'step2', 'step3', 'step4', 'step5', 'step6', 'step7', 'step8'] },
  { id: 'planner-tasks', key: 'plannerTasks', contentKeys: ['content1', 'content2'], stepKeys: ['step1', 'step2', 'step3', 'step4'] },
  { id: 'planner-cuedeck-handoff', key: 'plannerCuedeckHandoff', contentKeys: ['content1', 'content2'], stepKeys: ['step1', 'step2', 'step3'] },
  // ── New features ──
  { id: 'feedback-support', key: 'feedbackSupport', contentKeys: ['content1', 'content2'], stepKeys: ['step1', 'step2', 'step3', 'step4', 'step5'] },
  { id: 'catalog-suggestions', key: 'catalogSuggestions', contentKeys: ['content1', 'content2'], stepKeys: ['step1', 'step2', 'step3'] },
  { id: 'planner-budget', key: 'plannerBudget', contentKeys: ['content1', 'content2', 'content3'], stepKeys: ['step1', 'step2', 'step3', 'step4', 'step5'] },
  { id: 'multi-currency-pricing', key: 'multiCurrencyPricing', contentKeys: ['content1', 'content2'], stepKeys: ['step1', 'step2', 'step3', 'step4'] },
  { id: 'proposal-approval-workflow', key: 'proposalApprovalWorkflow', contentKeys: ['content1', 'content2'], stepKeys: ['step1', 'step2', 'step3', 'step4', 'step5'] },
  { id: 'custom-categories', key: 'customCategories', contentKeys: ['content1', 'content2'], stepKeys: ['step1', 'step2', 'step3'] },
  { id: 'price-sync', key: 'priceSync', contentKeys: ['content1', 'content2'], stepKeys: ['step1', 'step2', 'step3', 'step4'] },
  { id: 'production-budget-planner', key: 'productionBudgetPlanner', contentKeys: ['content1', 'content2'], stepKeys: ['step1', 'step2', 'step3', 'step4'] },
  { id: 'event-layout-designer', key: 'eventLayoutDesigner', contentKeys: ['content1', 'content2'], stepKeys: ['step1', 'step2', 'step3', 'step4', 'step5'] },
  { id: 'two-factor-authentication', key: 'twoFactorAuthentication', contentKeys: ['content1', 'content2'], stepKeys: ['step1', 'step2', 'step3', 'step4'] },
];

export default async function DocsPage() {
  const t = await getTranslations("docs");

  return (
    <>
      <Nav />
      <main>

      {/* Hero */}
      <section
        style={{
          background:
            "linear-gradient(135deg, #08172E 0%, #0f2d50 50%, #08172E 100%)",
          padding: "120px 24px 80px",
          position: "relative",
          overflow: "hidden",
          textAlign: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 600,
            height: 600,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(16,185,129,0.12) 0%, transparent 70%)",
            filter: "blur(60px)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            maxWidth: 800,
            margin: "0 auto",
            position: "relative",
            zIndex: 1,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontSize: 12,
              fontWeight: 600,
              color: "#10b981",
              background: "rgba(16,185,129,0.15)",
              padding: "6px 16px",
              borderRadius: 20,
              marginBottom: 28,
            }}
          >
            <Sparkles size={12} /> {t("badge")}
          </div>
          <h1
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontWeight: 800,
              fontSize: 48,
              color: "#fff",
              marginBottom: 20,
              lineHeight: 1.15,
              letterSpacing: -1,
            }}
          >
            {t("heading")}{" "}
            <span style={{ color: "#10b981" }}>{t("headingHighlight")}</span>
          </h1>
          <p
            style={{
              fontSize: 18,
              color: "rgba(255,255,255,0.7)",
              lineHeight: 1.7,
              maxWidth: 600,
              margin: "0 auto",
            }}
          >
            {t("subtitle")}
          </p>
        </div>
      </section>

      {/* Sidebar + Content */}
      <section style={{ background: "#fff", minHeight: "80vh" }}>
        <div
          className="docs-layout"
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "flex",
            gap: 0,
          }}
        >
          {/* Sidebar */}
          <aside
            className="docs-sidebar"
            style={{
              width: 260,
              minWidth: 260,
              borderRight: "1px solid #e5e7eb",
              padding: "40px 24px",
              position: "sticky",
              top: 64,
              alignSelf: "flex-start",
              height: "fit-content",
              maxHeight: "calc(100vh - 64px)",
              overflowY: "auto",
            }}
          >
            <p
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: "#6b7280",
                textTransform: "uppercase",
                letterSpacing: 1.2,
                marginBottom: 16,
              }}
            >
              {t("toc")}
            </p>
            <nav style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {ARTICLE_KEYS.map((a) => (
                <a
                  key={a.id}
                  href={`#${a.id}`}
                  style={{
                    textDecoration: "none",
                    fontSize: 14,
                    fontWeight: 500,
                    color: "#4b5563",
                    padding: "8px 12px",
                    borderRadius: 8,
                    transition: "background 0.15s, color 0.15s",
                  }}
                  className="docs-sidebar-link"
                >
                  {t(`${a.key}.title`)}
                </a>
              ))}

              {/* The developer guides are their own pages, not articles in this
                  list — they need code blocks this renderer does not do.
                  Without a link here nobody finds them. */}
              <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", color: "#9ca3af", margin: "18px 0 6px 12px" }}>
                {t("developersTitle", { defaultValue: "For developers" })}
              </p>
              {[
                { href: "/docs/api", label: t("devApi", { defaultValue: "API reference" }) },
                { href: "/docs/widget", label: t("devWidget", { defaultValue: "Website quote form" }) },
                { href: "/docs/mcp", label: t("devMcp", { defaultValue: "AI assistants (MCP)" }) },
                { href: "/docs/webhooks", label: t("devWebhooks", { defaultValue: "Webhooks" }) },
              ].map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  style={{
                    textDecoration: "none",
                    fontSize: 14,
                    fontWeight: 500,
                    color: "#4b5563",
                    padding: "8px 12px",
                    borderRadius: 8,
                  }}
                >
                  {l.label} →
                </a>
              ))}
            </nav>
          </aside>

          {/* Content */}
          <main
            className="docs-content"
            style={{
              flex: 1,
              maxWidth: 720,
              padding: "48px 48px 96px",
            }}
          >
            {ARTICLE_KEYS.map((article, idx) => (
              <article
                key={article.id}
                id={article.id}
                style={{
                  marginBottom: 64,
                  paddingBottom: idx < ARTICLE_KEYS.length - 1 ? 64 : 0,
                  borderBottom:
                    idx < ARTICLE_KEYS.length - 1
                      ? "1px solid #e5e7eb"
                      : "none",
                }}
              >
                <h2
                  style={{
                    fontFamily: "var(--font-dm-sans)",
                    fontWeight: 800,
                    fontSize: 28,
                    color: "#08172E",
                    marginBottom: 20,
                    letterSpacing: -0.5,
                  }}
                >
                  {t(`${article.key}.title`)}
                </h2>

                {article.contentKeys.map((ck) => (
                  <p
                    key={ck}
                    style={{
                      fontSize: 17,
                      color: "#4b5563",
                      lineHeight: 1.8,
                      marginBottom: 20,
                    }}
                  >
                    {t(`${article.key}.${ck}`)}
                  </p>
                ))}

                <ol
                  style={{
                    paddingLeft: 24,
                    marginBottom: 24,
                  }}
                >
                  {article.stepKeys.map((sk) => (
                    <li
                      key={sk}
                      style={{
                        fontSize: 16,
                        color: "#374151",
                        lineHeight: 1.8,
                        marginBottom: 8,
                      }}
                    >
                      {t(`${article.key}.${sk}`)}
                    </li>
                  ))}
                </ol>

                <div
                  style={{
                    background: "#ecfdf5",
                    borderLeft: "4px solid #10b981",
                    borderRadius: "0 12px 12px 0",
                    padding: "16px 20px",
                    fontSize: 15,
                    color: "#065f46",
                    lineHeight: 1.7,
                  }}
                >
                  <strong style={{ display: "block", marginBottom: 4 }}>
                    {t("tip")}
                  </strong>
                  {t(`${article.key}.tip`)}
                </div>
              </article>
            ))}
          </main>
        </div>
      </section>

      <style>{`
        .docs-sidebar-link:hover {
          background: #f3f4f6 !important;
          color: #10b981 !important;
        }
        @media (max-width: 768px) {
          .docs-layout { flex-direction: column !important; }
          .docs-sidebar {
            position: static !important;
            width: 100% !important;
            min-width: 100% !important;
            border-right: none !important;
            border-bottom: 1px solid #e5e7eb !important;
            max-height: none !important;
            padding: 24px !important;
          }
          .docs-content {
            padding: 32px 20px 64px !important;
            max-width: 100% !important;
          }
        }
      `}</style>

      </main>
      <Footer />
    </>
  );
}
