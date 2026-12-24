export interface BlogPostSummary {
  slug: string;
  category: string;
  date: string;
  /** "team": written by the content team (agents), bylined CueQuote Team. Absent: Sherif. */
  author?: "team";
}

/**
 * Posts whose date has arrived. A date in the future genuinely holds the post back
 * rather than merely labelling it — before this existed, everything in the array went
 * live the moment it deployed, so a future date only printed a date nobody had reached.
 *
 * The blog routes render per request, so a scheduled post appears on its date without a
 * deploy. The sitemap revalidates hourly for the same reason.
 */
export function publishedPosts(now: Date = new Date()): BlogPostSummary[] {
  // Compare date-only, so a post dated today is live from midnight UTC rather than 00:00 local.
  const today = now.toISOString().slice(0, 10);
  return POSTS.filter((p) => p.date <= today);
}

export const POSTS: BlogPostSummary[] = [
  // Newest first — published every 2-3 days
  {
    slug: "commercial-av-project-estimate-cost-your-crew-properly",
    category: "Guides",
    date: "2026-12-25",
    author: "team",
  },
  {
    slug: "software-generating-professional-audio-visual-quotes",
    category: "Guides",
    date: "2026-12-24",
    author: "team",
  },
  {
    slug: "av-estimating-software-what-to-check-before-buying",
    category: "Guides",
    date: "2026-12-17",
    author: "team",
  },
  {
    slug: "stage-designer-design-the-stage-then-quote-it",
    category: "Product Updates",
    date: "2026-12-12",
    author: "team",
  },
  {
    slug: "av-design-proposal-software-pick-gear",
    category: "Product Updates",
    date: "2026-12-08",
    author: "team",
  },
  {
    slug: "corporate-event-production-quote-how-to-build-one",
    category: "Guides",
    date: "2026-12-10",
    author: "team",
  },
  {
    slug: "read-compare-event-production-company-quote",
    category: "Guides",
    date: "2026-12-03",
    author: "team",
  },
  {
    slug: "audio-video-proposal-software-loads-your-price-list",
    category: "Product Updates",
    date: "2026-12-01",
    author: "team",
  },
  {
    slug: "cuequote-v180-whats-new",
    category: "Product Updates",
    date: "2026-11-30",
  },
  {
    slug: "cuequote-v179-whats-new",
    category: "Product Updates",
    date: "2026-11-30",
  },
  {
    slug: "av-quoting-automation-build-from-catalog-or-ai",
    category: "Product Updates",
    date: "2026-11-24",
    author: "team",
  },
  {
    slug: "audio-visual-proposal-example-what-to-include",
    category: "Guides",
    date: "2026-11-26",
    author: "team",
  },
  {
    slug: "how-to-correct-a-paid-invoice",
    category: "Guides",
    date: "2026-10-21",
  },
  {
    slug: "cuequote-v160-whats-new",
    category: "Product Updates",
    date: "2026-10-10",
  },
  {
    slug: "cuequote-v159-whats-new",
    category: "Product Updates",
    date: "2026-10-08",
  },
  {
    slug: "cuequote-v158-whats-new",
    category: "Product Updates",
    date: "2026-10-06",
  },
  {
    slug: "cuequote-v157-whats-new",
    category: "Product Updates",
    date: "2026-10-01",
  },
  {
    slug: "qr-code-equipment-labels-av-rental",
    category: "Product Updates",
    date: "2026-09-17",
  },
  // Scheduled for 18 Aug: the same morning the in-app announcement email goes
  // out, so the release has somewhere to land rather than pointing only at the
  // changelog. publishedPosts() genuinely holds it back until then.
  {
    slug: "sub-hire-work-orders-without-sharing-your-client",
    category: "Product Updates",
    date: "2026-08-18",
  },
  {
    slug: "cuequote-integrations-api-widget-webhooks",
    category: "Product Updates",
    date: "2026-08-14",
  },
  {
    slug: "rentman-alternative-small-av-companies",
    category: "Business",
    date: "2026-08-09",
  },
  {
    slug: "cuequote-v134-whats-new",
    category: "Product Updates",
    date: "2026-08-07",
  },
  {
    slug: "av-cost-london-corporate-events",
    category: "Guides",
    date: "2026-08-05",
  },
  // Scheduled — these go live on their own dates, three days apart from London.
  {
    slug: "av-cost-warsaw-poland-events",
    category: "Guides",
    date: "2026-08-11",
  },
  {
    slug: "av-cost-dubai-uae-events",
    category: "Guides",
    date: "2026-08-08",
  },
  {
    slug: "event-risk-assessment-proposal-guide",
    category: "Guides",
    date: "2026-08-03",
  },
  {
    slug: "event-layout-designer-floor-plans",
    category: "Technology",
    date: "2026-07-29",
  },
  {
    slug: "how-to-write-av-rfp",
    category: "Guides",
    date: "2026-07-28",
  },
  {
    slug: "corporate-iftar-planning-guide",
    category: "Guides",
    date: "2026-07-28",
  },
  {
    slug: "corporate-event-cost-2026",
    category: "Guides",
    date: "2026-07-28",
  },
  {
    slug: "conference-cost-realistic-budget",
    category: "Guides",
    date: "2026-07-27",
  },
  {
    slug: "plan-company-event-without-experience",
    category: "Guides",
    date: "2026-07-27",
  },
  {
    slug: "corporate-event-planning-mistakes",
    category: "Guides",
    date: "2026-07-26",
  },
  {
    slug: "conference-planning-mistakes",
    category: "Guides",
    date: "2026-07-26",
  },
  {
    slug: "how-to-write-av-brief",
    category: "Guides",
    date: "2026-07-26",
  },
  {
    slug: "how-to-choose-event-company-checklist",
    category: "Guides",
    date: "2026-07-25",
  },
  {
    slug: "event-av-cost-price-guide-2026",
    category: "Guides",
    date: "2026-07-25",
  },
  {
    slug: "av-basics-for-event-planners",
    category: "Guides",
    date: "2026-07-24",
  },
  {
    slug: "corporate-event-cost-saudi",
    category: "Guides",
    date: "2026-07-24",
  },
  {
    slug: "organize-company-seminar-checklist",
    category: "Guides",
    date: "2026-07-24",
  },
  {
    slug: "plan-corporate-event-from-scratch",
    category: "Guides",
    date: "2026-07-23",
  },
  {
    slug: "event-budget-template-free-2026",
    category: "Guides",
    date: "2026-07-23",
  },
  {
    slug: "cuequote-v132-whats-new",
    category: "Product Updates",
    date: "2026-07-27",
  },
  {
    slug: "price-sync-catalog-proposal-matching",
    category: "Guides",
    date: "2026-07-25",
  },
  {
    slug: "complete-guide-av-quoting",
    category: "Guides",
    date: "2026-07-23",
  },
  {
    slug: "how-much-does-av-cost-for-events",
    category: "Guides",
    date: "2026-07-22",
  },
  {
    slug: "event-production-budget-template-guide",
    category: "Guides",
    date: "2026-07-20",
  },
  {
    slug: "ai-event-proposal-software-guide",
    category: "Technology",
    date: "2026-07-18",
  },
  {
    slug: "how-cuequote-helps-event-planners",
    category: "Guides",
    date: "2026-07-16",
  },
  {
    slug: "cuequote-vs-rentman",
    category: "Industry",
    date: "2026-07-11",
  },
  {
    slug: "interactive-proposal-viewer-client-comments",
    category: "Technology",
    date: "2026-06-27",
  },
  {
    slug: "equipment-inventory-crew-scheduling",
    category: "Technology",
    date: "2026-06-25",
  },
  {
    slug: "project-costing-margin-tracking-av",
    category: "Technology",
    date: "2026-06-23",
  },
  {
    slug: "av-industry-glossary",
    category: "Guides",
    date: "2026-06-21",
  },
  {
    slug: "av-proposal-software-freelancers",
    category: "Guides",
    date: "2026-06-19",
  },
  {
    slug: "av-proposals-conferences-trade-shows",
    category: "Business",
    date: "2026-06-17",
  },
  {
    slug: "av-proposals-weddings-private-events",
    category: "Business",
    date: "2026-06-15",
  },
  {
    slug: "av-proposals-corporate-events",
    category: "Business",
    date: "2026-06-13",
  },
  {
    slug: "best-av-proposal-software-2026",
    category: "Guides",
    date: "2026-06-11",
  },
  {
    slug: "cuequote-vs-jetbuilt",
    category: "Business",
    date: "2026-06-09",
  },
  {
    slug: "cuequote-vs-d-tools",
    category: "Business",
    date: "2026-06-07",
  },
  {
    slug: "how-to-price-av-services-events",
    category: "Guides",
    date: "2026-06-03",
  },
  {
    slug: "av-proposal-guide-uk-event-companies",
    category: "Business",
    date: "2026-05-31",
  },
  {
    slug: "av-quoting-guide-us-production-companies",
    category: "Business",
    date: "2026-05-29",
  },
  {
    slug: "av-proposals-dubai-gcc-events",
    category: "Business",
    date: "2026-05-28",
  },
  {
    slug: "av-proposals-germany-guide",
    category: "Business",
    date: "2026-05-27",
  },
  {
    slug: "av-production-quoting-saudi-vision-2030",
    category: "Business",
    date: "2026-05-26",
  },
  {
    slug: "av-proposals-france-guide",
    category: "Business",
    date: "2026-05-25",
  },
  {
    slug: "av-proposals-poland-guide",
    category: "Business",
    date: "2026-05-24",
  },
  {
    slug: "av-quoting-guide-netherlands-events",
    category: "Business",
    date: "2026-05-23",
  },
  {
    slug: "av-proposal-guide-australia-events",
    category: "Business",
    date: "2026-05-22",
  },
  {
    slug: "av-event-proposals-egypt-mena",
    category: "Business",
    date: "2026-05-21",
  },
  {
    slug: "led-video-wall-quoting-guide",
    category: "Guides",
    date: "2026-05-19",
  },
  {
    slug: "international-av-proposals-multi-currency",
    category: "Business",
    date: "2026-05-17",
  },
  {
    slug: "corporate-event-av-checklist-2026",
    category: "Guides",
    date: "2026-05-15",
  },
  {
    slug: "event-technology-trends-2026",
    category: "Industry",
    date: "2026-05-13",
  },
  {
    slug: "av-equipment-rental-pricing-guide-2026",
    category: "Guides",
    date: "2026-05-11",
  },
  {
    slug: "smart-suggestions-ai-av-proposals",
    category: "Technology",
    date: "2026-05-09",
  },
  {
    slug: "risk-assessment-av-events",
    category: "Guides",
    date: "2026-05-07",
  },
  {
    slug: "regenerate-proposals-save-time",
    category: "Business",
    date: "2026-05-05",
  },
  {
    slug: "client-portal-av-proposals",
    category: "Business",
    date: "2026-05-03",
  },
  {
    slug: "e-signatures-av-proposals",
    category: "Guides",
    date: "2026-05-01",
  },
  {
    slug: "proposal-analytics-client-engagement",
    category: "Business",
    date: "2026-04-29",
  },
  {
    slug: "av-invoice-from-proposal",
    category: "Guides",
    date: "2026-04-27",
  },
  {
    slug: "proposal-tracking-know-when-clients-view",
    category: "Business",
    date: "2026-04-25",
  },
  {
    slug: "av-rental-pricing-per-day-vs-per-event",
    category: "Guides",
    date: "2026-04-23",
  },
  {
    slug: "multi-language-av-proposals",
    category: "Business",
    date: "2026-04-21",
  },
  {
    slug: "av-proposal-template-guide",
    category: "Guides",
    date: "2026-04-19",
  },
  {
    slug: "ai-av-proposal-generator-how-it-works",
    category: "Technology",
    date: "2026-04-17",
  },
  {
    slug: "how-to-write-av-proposal-that-wins",
    category: "Guides",
    date: "2026-03-10",
  },
  {
    slug: "true-cost-of-manual-av-quoting",
    category: "Industry",
    date: "2026-03-08",
  },
  {
    slug: "ai-in-event-production-real-vs-hype",
    category: "Technology",
    date: "2026-03-05",
  },
  {
    slug: "av-equipment-pricing-guide",
    category: "Guides",
    date: "2026-03-02",
  },
  {
    slug: "from-whatsapp-quotes-to-professional-proposals",
    category: "Business",
    date: "2026-02-28",
  },
  {
    slug: "5-mistakes-that-lose-av-contracts",
    category: "Business",
    date: "2026-02-25",
  },
];
