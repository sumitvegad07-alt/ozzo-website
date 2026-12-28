/**
 * Data-driven "OZZO vs X" comparison pages.
 *
 * HONESTY CONTRACT (do not break — it is what makes these pages trusted by
 * buyers AND cited by AI search engines):
 *   1. Concede each competitor's genuine strengths plainly. A page where the
 *      rival looks worthless reads as marketing and gets discounted by AI.
 *   2. NEVER state a competitor's exact price. Their pricing is quote-based or
 *      changes; a wrong number is a legal + trust risk. Position OZZO on
 *      affordability, transparency and integration — not on false "cheapest"
 *      superlatives.
 *   3. Every OZZO claim must be grounded in shipped capability
 *      (OZZO_FEATURE_MASTER_CATALOG.md) — the same bar as the rest of the site.
 *   4. "Choose them if…" must be real: send genuinely enterprise/CPG-scale
 *      buyers to the specialist. That honesty is what earns the SME buyers.
 *
 * Competitor facts were read on each vendor's own website on 28 December 2026.
 * "We did not see" means exactly that: use a dash, never turn it into "no".
 */

import { DMS_PRICE_INR, DMS_SEATS } from "./site";

export type CompareValue = "yes" | "partial" | "no";

export type CompareRow = {
  capability: string;
  ozzo: CompareValue;
  them: CompareValue;
  /** Short, fair clarification shown under the row. */
  note?: string;
};

export type Comparison = {
  /** URL slug: /compare/<slug> */
  slug: string;
  competitor: string;
  /** One-line category label, e.g. "Enterprise SFA for FMCG & CPG". */
  competitorCategory: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  /** Honest one-line framing shown in the hero. */
  tagline: string;
  /** 2–3 sentence quotable verdict (AI extracts this). */
  verdict: string;
  bestForThem: string;
  bestForOzzo: string;
  /** Genuine competitor strengths — conceded plainly. */
  theirStrengths: string[];
  /** Where OZZO wins, with substance. */
  ozzoWins: { title: string; body: string }[];
  /** Capability matrix. */
  table: CompareRow[];
  chooseThemIf: string[];
  chooseOzzoIf: string[];
  /** Honest pricing framing — no competitor numbers. */
  pricingNote: string;
  faqs: { q: string; a: string }[];
};

/**
 * The DMS row most comparisons carry. Several vendors ship a distributor or
 * retailer ordering app, and at least one (Koops) publishes a price for it, so
 * never write that they have none. Re-checked on their sites, 28 December 2026.
 */
const DMS_PRICE_NOTE = `OZZO DMS is ₹${DMS_PRICE_INR.toLocaleString("en-IN")} a year for ${DMS_SEATS} distributor and dealer logins, plus GST.`;
const dmsPortalRow: CompareRow = {
  capability: "Distributor & dealer portal at a published per-login price",
  ozzo: "yes",
  them: "partial",
  note: `Several vendors offer an ordering app or portal for the trade. We did not see a per-login price for this one on the pages we read. ${DMS_PRICE_NOTE}`,
};

/** Rows shared by the SFA comparisons. CRM and WhatsApp differ per vendor: see enterpriseRows. */
const sfaBaseRows: CompareRow[] = [
  { capability: "Field attendance, GPS & geo-tagged visits", ozzo: "yes", them: "yes" },
  { capability: "Beat / route planning", ozzo: "yes", them: "yes" },
  { capability: "Offline order capture", ozzo: "yes", them: "yes" },
  { capability: "Field payment collection & auto-outstanding", ozzo: "yes", them: "yes" },
  { capability: "Built-in CRM (leads, deals, pipelines)", ozzo: "yes", them: "partial" },
  { capability: "WhatsApp shared inbox + AI assistant", ozzo: "yes", them: "partial", note: "Not mentioned on the pages we read." },
  { capability: "Branded PDF quotations & documents", ozzo: "yes", them: "partial", note: "Not mentioned on the pages we read." },
  { capability: "Trade levels, schemes & price lists", ozzo: "yes", them: "yes" },
  { capability: "Transparent per-user pricing (no enterprise contract)", ozzo: "yes", them: "no", note: "The price is on request." },
  { capability: "AI image recognition / perfect-store shelf audits", ozzo: "no", them: "yes", note: "A genuine strength of the enterprise CPG specialists — OZZO does not ship planogram image recognition." },
  dmsPortalRow,
];

/** Rows for tracking-first field-force apps (Unolo, FieldSense) — strong on
 *  attendance/GPS, lighter on the front-office CRM and sell-collect-distribute flow. */
const trackingFirstRows: CompareRow[] = [
  { capability: "Live GPS tracking & selfie / geo attendance", ozzo: "yes", them: "yes" },
  { capability: "Geo-verified visits & beat planning", ozzo: "yes", them: "yes" },
  { capability: "Expenses & travel / conveyance claims", ozzo: "yes", them: "yes" },
  { capability: "Custom forms & data collection", ozzo: "yes", them: "yes" },
  { capability: "Built-in CRM — leads, deals & pipelines", ozzo: "yes", them: "partial", note: "Not mentioned on the pages we read." },
  { capability: "Offline order capture, dispatch & branded PDF", ozzo: "yes", them: "partial", note: "Not mentioned on the pages we read." },
  { capability: "Field payment collection & self-calculating outstanding", ozzo: "yes", them: "partial", note: "Not mentioned on the pages we read." },
  { capability: "WhatsApp shared inbox + AI assistant", ozzo: "yes", them: "partial", note: "Not mentioned on the pages we read." },
  { capability: "Distributor / dealer / retailer trade levels, schemes & price lists", ozzo: "yes", them: "partial", note: "Not mentioned on the pages we read." },
  { capability: "11 built-in reports + per-rep Daily Sales Report", ozzo: "yes", them: "partial" },
  dmsPortalRow,
];

/** Swap single rows in a shared table when one vendor differs from the group. */
const withRows = (base: CompareRow[], changes: CompareRow[]): CompareRow[] => {
  for (const c of changes)
    if (!base.some((r) => r.capability === c.capability)) throw new Error(`No compare row: ${c.capability}`);
  return base.map((r) => changes.find((c) => c.capability === r.capability) ?? r);
};

/** Read on unolo.com, 28 December 2026. "Not mentioned" is a dash, not a cross. */
const unoloRows = withRows(trackingFirstRows, [
  { capability: "Built-in CRM — leads, deals & pipelines", ozzo: "yes", them: "partial", note: "Unolo connects to outside CRMs such as Zoho CRM. Its website does not mention a CRM of its own." },
  { capability: "Offline order capture, dispatch & branded PDF", ozzo: "yes", them: "yes", note: "Unolo books orders offline and shares branded invoices as PDF. Its website does not mention dispatch." },
  { capability: "Field payment collection & self-calculating outstanding", ozzo: "yes", them: "partial", note: "Unolo creates invoices. Its website does not mention payment collection or outstanding." },
  { capability: "Distributor / dealer / retailer trade levels, schemes & price lists", ozzo: "yes", them: "partial", note: "Unolo has product discounts with an upper limit. Its website does not mention trade levels or schemes." },
]);

/** Read on deltasalesapp.com, 28 December 2026. */
const deltaRows = withRows(sfaBaseRows, [
  { capability: "Field payment collection & auto-outstanding", ozzo: "yes", them: "yes", note: "Delta tracks invoices and payments collected, and its customer app shows outstanding balances." },
  { capability: "Built-in CRM (leads, deals, pipelines)", ozzo: "yes", them: "partial", note: "Delta has customer management for contact details and visits. Its website does not mention leads, deals or a pipeline." },
  { capability: "Transparent per-user pricing (no enterprise contract)", ozzo: "yes", them: "no", note: "Delta's pricing page asks you to contact them for a price." },
]).filter((r) => !r.capability.startsWith("AI image recognition")); // not claimed by either

const CRM = "Built-in CRM (leads, deals, pipelines)";
const WA = "WhatsApp shared inbox + AI assistant";

/** Each read on the vendor's own website, 28 December 2026. */
const bizomRows = withRows(sfaBaseRows, [
  { capability: CRM, ozzo: "yes", them: "partial", note: "Bizom has lead management for finding and onboarding outlets and distributors. We did not see deals or quotations." },
  { capability: WA, ozzo: "yes", them: "partial", note: "Bizom has a WhatsApp ordering bot for retailers. We did not see a shared team inbox." },
]);
const beatrouteRows = withRows(sfaBaseRows, [
  { capability: CRM, ozzo: "yes", them: "yes", note: "BeatRoute has lead and opportunity management with stages and owners." },
  { capability: WA, ozzo: "yes", them: "partial", note: "BeatRoute takes trade orders through a WhatsApp bot. We did not see a shared team inbox." },
  { capability: "Transparent per-user pricing (no enterprise contract)", ozzo: "yes", them: "no", note: "BeatRoute charges per user and module on yearly contracts, with the price on request." },
]);
const fieldassistRows = withRows(sfaBaseRows, [
  { capability: CRM, ozzo: "yes", them: "partial", note: "FieldAssist has lead management with scoring and follow-ups. We did not see deals or quotations." },
  { capability: WA, ozzo: "yes", them: "partial", note: "FieldAssist supports retailer orders and alerts on WhatsApp. We did not see a shared team inbox." },
]);
const massistRows = withRows(sfaBaseRows, [
  { capability: CRM, ozzo: "yes", them: "yes", note: "MAssist has its own CRM and lead management product." },
  { capability: WA, ozzo: "yes", them: "partial", note: "MAssist CRM sends WhatsApp messages and keeps their history, and its mAIsy assistant answers questions about sales data. We did not see a shared team inbox." },
  { capability: "Branded PDF quotations & documents", ozzo: "yes", them: "yes" },
  { capability: "AI image recognition / perfect-store shelf audits", ozzo: "no", them: "partial", note: "MAssist has merchandising and planogram tracking. We did not see image recognition mentioned." },
]);

export const comparisons: Comparison[] = [
  // ─────────────────────────────────────────── BIZOM
  {
    slug: "ozzo-vs-bizom",
    competitor: "Bizom",
    competitorCategory: "Enterprise SFA for FMCG & CPG",
    metaTitle: "OZZO vs Bizom — affordable SFA for SMEs",
    metaDescription:
      "Bizom is a heavyweight enterprise SFA for large FMCG brands. OZZO is the all-in-one CRM, field sales and WhatsApp platform for Indian SMEs.",
    keywords: ["OZZO vs Bizom", "Bizom alternative", "Bizom alternative India", "affordable SFA software", "SME sales force automation", "Bizom competitor"],
    tagline: "Bizom is enterprise-grade FMCG software. OZZO is the all-in-one CRM + field sales platform SMEs can actually run — without an enterprise rollout.",
    verdict:
      "Bizom is one of India's largest sales-force-automation platforms, built for big FMCG and CPG brands with deep merchandising, AI ordering and trade-promotion needs. OZZO is built for small and mid-sized businesses that want field-sales visibility, order capture, collections, a CRM and a WhatsApp inbox in one affordable system — without an enterprise contract or a heavy rollout. If you run a national CPG brand, look at Bizom; if you run a growing SME or MSME field team, OZZO fits the way you already work.",
    bestForThem: "Large FMCG / CPG brands, 100s–1000s of outlets",
    bestForOzzo: "SMEs & MSMEs, 5–200 field reps",
    theirStrengths: [
      "Proven at scale: its website says 750+ brands in 35+ countries",
      "AI order suggestions, beat optimisation, trade promotions and claims",
      "Shelf checks with image recognition, for large retail networks",
      "Distributor management, van sales, a retailer app and a WhatsApp ordering bot",
    ],
    ozzoWins: [
      { title: "Deals and quotations with field sales", body: "Bizom manages leads for new outlets and distributors. OZZO also covers deals, quotations and a shared WhatsApp inbox, with field tracking, orders and collections on the same customer record." },
      { title: "Sized for small and mid-sized teams", body: "Bizom's pricing page starts at 100 users. OZZO suits a team of 5, and a small team can run it without a full-time admin." },
      { title: "Outstanding without an accounting link", body: "Every order and collection updates outstanding and stock inside OZZO, so you do not need an accounting integration to see who owes what." },
      { title: "A public price", body: "OZZO shows its per-user rates on the plans page. Bizom shares its price on request." },
    ],
    table: bizomRows,
    chooseThemIf: [
      "You are a large FMCG/CPG brand with hundreds or thousands of outlets",
      "You need AI image-recognition shelf audits and heavy trade-promotion management",
      "You have the budget and team for an enterprise implementation",
    ],
    chooseOzzoIf: [
      "You are an SME or MSME with a field team of 5–200 reps",
      "You want CRM, WhatsApp and field sales in one system, not three",
      "You want to go live in days with transparent pricing and no lock-in",
    ],
    pricingNote:
      "Bizom shares its price on request, and its pricing page starts at 100 users. OZZO publishes its rates per user on the plans page, with no enterprise contract. Ask Bizom for a full quote and compare the yearly cost of both for your own team size.",
    faqs: [
      { q: "Is OZZO a good Bizom alternative for small businesses?", a: "Yes. Bizom is built for large FMCG brands; OZZO is built for SMEs and MSMEs. If you have a field team of 5–200 reps and want CRM, WhatsApp and field sales in one affordable system, OZZO is designed for exactly that, without an enterprise rollout." },
      { q: "What does OZZO include that we did not see on Bizom's website?", a: "Deals, quotations and a shared WhatsApp team inbox with an AI assistant. Bizom does have lead management for onboarding outlets and distributors, and a WhatsApp bot that takes retailer orders." },
      { q: "Where is Bizom the better choice?", a: "For large CPG brands that need AI image-recognition shelf audits, deep trade-promotion management and merchandising across thousands of outlets, an enterprise specialist like Bizom is the stronger fit." },
    ],
  },

  // ─────────────────────────────────────────── BEATROUTE
  {
    slug: "ozzo-vs-beatroute",
    competitor: "BeatRoute",
    competitorCategory: "AI retail-execution SFA",
    metaTitle: "OZZO vs BeatRoute — the SME alternative",
    metaDescription:
      "BeatRoute is a goal-driven AI sales platform for larger brands. OZZO brings CRM, field sales and WhatsApp to smaller teams at a public price.",
    keywords: ["OZZO vs BeatRoute", "BeatRoute alternative", "BeatRoute alternative India", "retail execution software SME", "affordable SFA", "BeatRoute competitor"],
    tagline:
      "BeatRoute is a goal-driven AI platform for larger retail brands. OZZO is CRM and field sales for smaller teams, at a public price.",
    verdict:
      "BeatRoute is a goal-driven AI platform for retail sales and distribution. It covers field sales, distributor management, van sales, a retailer app and lead management, and its website says 200+ enterprise brands in 20+ countries use it. OZZO is built for smaller teams that want field visibility, orders, collections, a CRM and a shared WhatsApp inbox at a published price. Choose BeatRoute for retail execution at large-brand scale. Choose OZZO for a small or mid-sized field team.",
    bestForThem: "Mid-to-large consumer brands & their retail networks",
    bestForOzzo: "SMEs & MSMEs wanting CRM + field sales at a public price",
    theirStrengths: [
      "AI agents that suggest orders, plan visits, check shelf photos and phone retailers for orders",
      "Lead management built for sales with many people and stages",
      "Distributor management, van sales, loyalty and a retailer app on web, phone or WhatsApp",
      "Used by large brands such as Colgate-Palmolive, Perfetti Van Melle and JSW Paints",
    ],
    ozzoWins: [
      { title: "A shared WhatsApp inbox", body: "BeatRoute uses WhatsApp for trade orders. OZZO gives your team one shared inbox on your official number, with an AI assistant, on the same record as leads, visits and orders." },
      { title: "A public price for small teams", body: "BeatRoute sells per user and module on yearly contracts, with the price on request and no free trial. OZZO publishes its per-user rates and offers a 7-day trial." },
      { title: "Photo and voice entry for the salesman", body: "OZZO AI fills orders, expenses and other forms from a photo or from speech, and the salesman checks it before saving. It is an optional add-on." },
      { title: "Outstanding without an accounting link", body: "Outstanding and stock update inside OZZO as orders and collections happen." },
    ],
    table: beatrouteRows,
    chooseThemIf: [
      "You are a mid-to-large brand running retail execution across many outlets",
      "You want AI agents working across distributors, retailers and salesmen",
      "You need distributor stock, claims, van sales or AI shelf checks",
    ],
    chooseOzzoIf: [
      "You are an SME/MSME wanting CRM, WhatsApp and field sales in one system",
      "You want transparent per-user pricing and to go live in days",
      "You want built-in reports and custom fields without vendor configuration cycles",
    ],
    pricingNote:
      "BeatRoute sells per user and module on yearly contracts and shares the price on request. OZZO publishes its rates per user on the plans page, with no enterprise contract.",
    faqs: [
      { q: "Is OZZO a good BeatRoute alternative?", a: "For small and mid-sized teams, yes. Both cover field sales, orders, collections and leads. BeatRoute goes deeper on retail execution and AI agents for large brands. OZZO adds a shared WhatsApp inbox and a published price." },
      { q: "Does BeatRoute have a CRM?", a: "It has lead and opportunity management with stages, owners and follow-ups. OZZO has leads, deals, pipelines and quotations, plus a shared WhatsApp inbox." },
      { q: "When is BeatRoute the better fit?", a: "When you are a mid-to-large consumer brand that needs retail execution across many outlets, AI shelf checks, van sales or distributor stock and claims." },
    ],
  },

  // ─────────────────────────────────────────── FIELDASSIST
  {
    slug: "ozzo-vs-fieldassist",
    competitor: "FieldAssist",
    competitorCategory: "Enterprise SFA & DMS for FMCG/CPG",
    metaTitle: "OZZO vs FieldAssist — all-in-one for SMEs",
    metaDescription:
      "FieldAssist is an enterprise FMCG sales-automation and distribution platform. OZZO is the affordable all-in-one CRM and field sales platform for SMEs.",
    keywords: ["OZZO vs FieldAssist", "FieldAssist alternative", "FieldAssist alternative India", "SME SFA software", "affordable field sales app", "FieldAssist competitor"],
    tagline: "FieldAssist is enterprise FMCG software. OZZO gives SMEs field sales, CRM and WhatsApp in one affordable login.",
    verdict:
      "FieldAssist is a sales and distribution platform for FMCG and consumer brands, with shelf checks, route planning, distributor management and AI tools. Its website says 700+ enterprises use it. OZZO is for SMEs and MSMEs that want the field-sales essentials with a CRM and a shared WhatsApp inbox, at a published price. Large consumer brand: FieldAssist. Growing field team: OZZO.",
    bestForThem: "Enterprise FMCG/CPG brands & their distribution",
    bestForOzzo: "SMEs & MSMEs across many industries",
    theirStrengths: [
      "Built for large consumer brands: its website says 700+ enterprises",
      "AI assistant, route optimisation and shelf checks with image recognition",
      "Demand forecasting, stock replenishment and full distributor management",
      "Lead management with scoring, van sales and a retailer app",
    ],
    ozzoWins: [
      { title: "Right-sized for smaller teams", body: "OZZO gives you attendance, visits, routes, orders and collections without a large rollout." },
      { title: "Deals, quotations and a WhatsApp inbox", body: "FieldAssist manages leads. OZZO also covers deals, pipelines, quotations and a shared WhatsApp inbox with an AI assistant on the same record." },
      { title: "Photo and voice entry for the salesman", body: "OZZO AI fills orders, expenses and other forms from a photo or from speech, and the salesman checks it before saving. It is an optional add-on." },
      { title: "A public price", body: "OZZO shows its per-user rates on the plans page. FieldAssist shares its price on request." },
    ],
    table: fieldassistRows,
    chooseThemIf: [
      "You are an enterprise FMCG/CPG brand with a large distribution network",
      "You need image-recognition retail audits, demand forecasting and a full DMS",
      "You have the scale and budget for an enterprise platform",
    ],
    chooseOzzoIf: [
      "You are an SME/MSME and want field-sales essentials without enterprise depth",
      "You want deals, quotations and a WhatsApp inbox alongside field tracking",
      "You want to see the price before you talk to anyone",
    ],
    pricingNote:
      "FieldAssist shares its price on request. OZZO publishes its rates per user on the plans page, with no enterprise contract.",
    faqs: [
      { q: "Is OZZO a good FieldAssist alternative for smaller companies?", a: "Yes. FieldAssist is built for large consumer brands. OZZO gives SMEs and MSMEs the field-sales essentials plus a CRM and WhatsApp inbox at a published price." },
      { q: "What does FieldAssist do that OZZO doesn't?", a: "Shelf checks with AI image recognition, demand forecasting, van sales and full distributor management with stock and claims. If those matter to you, FieldAssist is the stronger choice." },
      { q: "Does FieldAssist work outside FMCG?", a: "Yes. Its website also lists pharma, building materials, consumer durables, apparel and auto parts. OZZO works across many of the same industries, so compare them on team size, features and price." },
    ],
  },

  // ─────────────────────────────────────────── ZOHO CRM
  {
    slug: "ozzo-vs-zoho",
    competitor: "Zoho CRM",
    competitorCategory: "General-purpose CRM",
    metaTitle: "OZZO vs Zoho CRM — for field sales teams",
    metaDescription:
      "Zoho CRM is a strong general CRM, with field visits through its RouteIQ app. OZZO has attendance, visits, orders and collections in one app.",
    keywords: ["OZZO vs Zoho", "OZZO vs Zoho CRM", "Zoho CRM field sales", "Zoho CRM GPS tracking alternative", "CRM with field force tracking India", "Zoho alternative for field sales"],
    tagline:
      "Zoho is a great general CRM with a separate app for field visits. OZZO puts CRM, attendance, visits, orders and collections in one app.",
    verdict:
      "Zoho CRM is an excellent general-purpose CRM with a huge feature set, AI, quotations and sales orders. For field teams Zoho has RouteIQ, its own app for route planning, check-ins and live tracking, which connects to Zoho CRM. OZZO puts selfie-GPS attendance, geo-tagged visits, beat routes, offline orders and field collections in the same app as the CRM, with a shared WhatsApp inbox. Office team, or already on Zoho: choose Zoho. Field team that books orders and collects payments: look at OZZO.",
    bestForThem: "Office-based sales teams, broad CRM customization",
    bestForOzzo: "Field-sales teams needing tracking + orders + CRM in one",
    theirStrengths: [
      "Mature, deeply customizable CRM with a very wide feature set",
      "Affordable per-user tiers and a free edition for up to 3 users",
      "Huge marketplace and the broader Zoho ecosystem (Books, Desk, People, etc.)",
      "Strong workflow automation and reporting for office sales processes",
    ],
    ozzoWins: [
      { title: "Attendance and visits in the same app", body: "Zoho handles routes and check-ins through RouteIQ, a separate app that you connect to the CRM. OZZO has selfie and GPS attendance, live location, geo-tagged visits and beat routes in one app for Android and iPhone." },
      { title: "Orders, collections and outstanding together", body: "OZZO takes orders offline, records field payments and works out outstanding and stock by itself. Zoho CRM has sales orders and invoices, and its wider accounting is in Zoho Books." },
      { title: "A shared WhatsApp inbox with an AI assistant", body: "Both connect to WhatsApp. OZZO's shared inbox and its AI assistant, trained on your own documents, come with the CRM plans." },
      { title: "Made for distributors and dealers", body: "Trade levels, slab schemes and customer price lists are built in for companies that sell through a channel." },
    ],
    table: [
      { capability: "Leads, deals & pipelines (CRM)", ozzo: "yes", them: "yes" },
      { capability: "Deep CRM customization & workflow automation", ozzo: "partial", them: "yes", note: "Zoho's automation depth and marketplace breadth are a genuine strength." },
      { capability: "GPS attendance & field tracking", ozzo: "yes", them: "partial", note: "Zoho has live tracking and check-ins in RouteIQ, a separate app that connects to Zoho CRM. We did not see selfie attendance." },
      { capability: "Geo-tagged visits & beat routes", ozzo: "yes", them: "yes", note: "Through RouteIQ. Check which Zoho CRM edition includes it." },
      { capability: "Offline order capture", ozzo: "yes", them: "partial", note: "Zoho CRM has sales orders, and its phone app can update records offline. We did not see offline order booking described." },
      { capability: "Field payment collection & auto-outstanding", ozzo: "yes", them: "partial", note: "Not mentioned for field staff on the pages we read." },
      { capability: "WhatsApp shared inbox + AI assistant", ozzo: "yes", them: "partial", note: "Zoho CRM connects to WhatsApp Business and several users can work on one number. Its AI, Zia, is a separate feature." },
      { capability: "Distributor / dealer / retailer trade levels", ozzo: "yes", them: "partial", note: "Zoho CRM has price books. We did not see trade levels or slab schemes." },
      { capability: "Broader business suite (accounting, helpdesk, HR)", ozzo: "no", them: "yes", note: "Zoho's wider ecosystem is a real advantage if you want one vendor for everything." },
      { capability: "Distributor & dealer portal at a published per-login price", ozzo: "yes", them: "partial", note: "Zoho CRM can open a portal for customers, partners and vendors. We did not see trade ordering with schemes and credit limits." },
    ],
    chooseThemIf: [
      "Your sales team is office-based and you want maximum CRM customization",
      "You want the broader Zoho ecosystem (Books, Desk, People) from one vendor",
      "You need route planning and check-ins, but not attendance, schemes or collections",
    ],
    chooseOzzoIf: [
      "You want attendance, visits and routes in the same app as your CRM",
      "You need offline order booking, field collections and automatic outstanding",
      "You sell through distributors and dealers with schemes and price lists",
    ],
    pricingNote:
      "Zoho CRM has clear per-user prices and a free edition for up to 3 users. When you compare, include RouteIQ and any other app your field team needs. OZZO's per-user rates are on the plans page. The CRM + SFA plan covers CRM, field tracking, orders, collections and WhatsApp.",
    faqs: [
      { q: "Does Zoho CRM have field-force GPS tracking?", a: "Yes, through RouteIQ, Zoho's own route planning app. It has check-ins, live tracking and route plans, and it connects to Zoho CRM. OZZO has selfie and GPS attendance, live location and geo-tagged visits in the same app as the CRM." },
      { q: "Is OZZO a Zoho CRM alternative for field sales?", a: "Yes, if your salesmen book orders and collect payments in the field. OZZO has attendance, visits, offline orders and collections beside the CRM. If you mainly need a CRM with route planning, Zoho may be enough." },
      { q: "When is Zoho CRM the better choice?", a: "If your team is office-based, you want the deepest customization and automation, or you want accounting, helpdesk and HR from the same vendor." },
    ],
  },

  // ─────────────────────────────────────────── SALESFORCE
  {
    slug: "ozzo-vs-salesforce",
    competitor: "Salesforce",
    competitorCategory: "Enterprise CRM platform",
    metaTitle: "OZZO vs Salesforce — the SME alternative",
    metaDescription:
      "Salesforce is a powerful CRM with plans from small business to enterprise. OZZO is an India-built CRM and field sales platform for smaller teams.",
    keywords: ["OZZO vs Salesforce", "Salesforce alternative India", "Salesforce alternative for SME", "affordable CRM India", "field sales CRM India", "Salesforce for small business India"],
    tagline:
      "Salesforce is a very powerful CRM platform. OZZO is an India-built CRM and field-sales app that a small team can run by itself.",
    verdict:
      "Salesforce is one of the most powerful CRM platforms in the world. It has small-business plans with prices in rupees, and its Consumer Goods Cloud adds store visits, route planning and offline orders for large brands. OZZO is made for Indian SME field sales: CRM, attendance, visits, orders, collections and WhatsApp in one system, at a published price. Large company with complex processes: Salesforce. Indian SME field team: OZZO.",
    bestForThem: "Large enterprises with complex, custom processes",
    bestForOzzo: "Indian SMEs & MSMEs with field sales teams",
    theirStrengths: [
      "A very powerful CRM platform with a vast app marketplace",
      "Deep customization, automation, analytics and AI (Agentforce)",
      "Consumer Goods Cloud for store visits, route planning and offline orders",
      "A global partner network, and it scales to very large sales teams",
    ],
    ozzoWins: [
      { title: "Field sales in the normal plan", body: "Salesforce offers store visits and offline orders through Consumer Goods Cloud, a separate product for consumer brands. In OZZO, attendance, visits, beat routes, orders and collections come with the SFA plan." },
      { title: "Simple enough to run yourself", body: "A small team can set up customers, products, routes and users in OZZO, with our team guiding them." },
      { title: "Selfie-GPS attendance and beat routes", body: "OZZO is built around the salesman's day, from punch-in and visits to orders, payments and expenses." },
      { title: "Outstanding and WhatsApp included", body: "OZZO works out outstanding and stock from orders and collections. A shared WhatsApp inbox with an AI assistant comes with the CRM plans." },
    ],
    table: [
      { capability: "Leads, deals & pipelines (CRM)", ozzo: "yes", them: "yes" },
      { capability: "Enterprise customization & automation depth", ozzo: "partial", them: "yes", note: "Salesforce's platform depth and marketplace are a genuine strength." },
      { capability: "Field-force GPS & attendance", ozzo: "yes", them: "partial", note: "Salesforce offers visit planning and maps in other products. We did not see selfie attendance." },
      { capability: "Offline order capture & field collections", ozzo: "yes", them: "partial", note: "Available in Consumer Goods Cloud, a separate product for consumer brands." },
      { capability: "WhatsApp shared inbox + AI assistant", ozzo: "yes", them: "partial", note: "WhatsApp messaging and AI are available. What you get depends on the product and plan." },
      { capability: "Auto outstanding & stock (no accounting bolt-on)", ozzo: "yes", them: "partial", note: "Not mentioned on the pages we read." },
      { capability: "Small teams can start without an admin", ozzo: "yes", them: "partial", note: "Salesforce has small-business suites for a quick start. Its larger products usually need setup help." },
      { capability: "Published per-user pricing in rupees", ozzo: "yes", them: "yes" },
      { capability: "Scales to the largest global enterprises", ozzo: "partial", them: "yes" },
      { capability: "Distributor & dealer portal at a published per-login price", ozzo: "yes", them: "partial", note: "Salesforce sells partner portals as separate products." },
    ],
    chooseThemIf: [
      "You are a large enterprise with complex, highly custom sales processes",
      "You have the budget and a dedicated admin/partner to implement and maintain it",
      "You need the deepest platform extensibility and enterprise integrations",
    ],
    chooseOzzoIf: [
      "You are an Indian SME/MSME and want to start in days",
      "You want attendance, visits, orders and collections in one plan",
      "You do not have a CRM admin and do not want to hire one",
    ],
    pricingNote:
      "Salesforce publishes prices in rupees for its small-business and sales plans. Its field product for consumer brands is a separate purchase, so add that, plus any setup work, before you compare. OZZO's per-user rates are on the plans page, and field sales is part of the SFA plan.",
    faqs: [
      { q: "Is OZZO a good Salesforce alternative for Indian SMEs?", a: "Yes, if you have a field team. OZZO gives you a CRM, attendance, visits, orders, collections and WhatsApp in one system that a small team can run itself." },
      { q: "Can Salesforce manage field sales?", a: "Yes. Its Consumer Goods Cloud has store visits, route planning and offline orders. It is a separate product made for consumer brands, so check the price and setup work for your team size." },
      { q: "When is Salesforce the better choice?", a: "For large companies with complex processes, deep integration needs, and the budget and team to run it." },
    ],
  },

  // ─────────────────────────────────────────── UNOLO
  {
    slug: "ozzo-vs-unolo",
    competitor: "Unolo",
    competitorCategory: "Field-force tracking & attendance",
    metaTitle: "OZZO vs Unolo — CRM and collections",
    metaDescription:
      "Unolo is a strong field tracking and attendance app with order booking. OZZO adds a full CRM, payment collection, schemes and a WhatsApp inbox.",
    keywords: ["OZZO vs Unolo", "Unolo alternative", "Unolo alternative India", "field force tracking with CRM", "field sales app with orders", "Unolo competitor"],
    tagline: "Unolo is excellent at tracking and attendance, and it takes orders. OZZO does that too — and adds a full CRM, payment collection and WhatsApp on one login.",
    verdict:
      "Unolo is a popular, quick-to-deploy field-force tracking app — real-time GPS, geo-verified visits, attendance, expenses and order booking with invoices, trusted by 1,200+ companies. If tracking, attendance and simple orders are all you need, it does that very well. OZZO covers the same field visibility but is a full platform: a CRM with pipelines, offline order capture, field payment collection with self-calculating outstanding, distributor trade levels and a shared WhatsApp inbox — one login for the office and the field. Tracking with simple orders: Unolo. Track, sell, collect and manage customers in one place: OZZO.",
    bestForThem: "Teams that mainly need GPS tracking, attendance & simple orders",
    bestForOzzo: "Field teams that also sell, collect & manage customers",
    theirStrengths: [
      "Fast to set up and easy to roll out to a field team",
      "Strong real-time GPS tracking, geo-verified visits (photo + OTP) and precise distance for conveyance claims",
      "Solid attendance, targets and expense-claim workflows",
      "Order booking that works offline, with branded invoices shared on WhatsApp, email or PDF",
      "Proven adoption — 1,200+ companies and 50,000+ field staff",
    ],
    ozzoWins: [
      { title: "A real CRM, not just tracking", body: "OZZO adds leads, deals and visual pipelines with custom fields — so the same customer a rep visits is the one your office works in the CRM, on one record." },
      { title: "Sell and collect in the field", body: "Both apps take orders offline. OZZO also makes branded quotations, collects field payments and keeps outstanding up to date by itself — the full sell-collect flow." },
      { title: "WhatsApp shared inbox + AI assistant", body: "Reply to customers from one shared WhatsApp inbox with templates and an AI assistant — included with the CRM line, not a separate tool." },
      { title: "Distribution built in", body: "Distributor / dealer / retailer trade levels, schemes and price lists, with primary/secondary tagging — for teams that sell through a channel, not just visit it." },
    ],
    table: unoloRows,
    chooseThemIf: [
      "Your core need is live GPS tracking and attendance for a field team",
      "You need simple order booking, but not payment collection or a full CRM",
      "You want the lightest possible tracking rollout",
    ],
    chooseOzzoIf: [
      "Your reps collect payments and manage leads as well as take orders",
      "You want a CRM and WhatsApp inbox on the same record as field visits",
      "You sell through distributors/dealers and need trade levels, schemes and price lists",
    ],
    pricingNote:
      "Unolo and OZZO both offer a 7-day free trial. We did not see an amount on Unolo's pricing page when we checked in December 2026, so ask them for a quote. The bigger difference is scope: OZZO can also cover the CRM, payment collection and WhatsApp inbox in one subscription.",
    faqs: [
      { q: "Is OZZO a good Unolo alternative?", a: "Yes, especially if your field team also collects payments or works on leads. Unolo is great at GPS tracking and attendance and it takes orders; OZZO covers that and adds a full CRM, payment collection and a WhatsApp inbox in one system." },
      { q: "Does OZZO do live tracking and attendance like Unolo?", a: "Yes — selfie + GPS attendance, live location, geo-tagged visits and beat routes are all built into the OZZO SALES app on Android and iPhone, alongside the CRM and sales features." },
      { q: "When is Unolo the better choice?", a: "If all you need is lightweight, fast-to-deploy field tracking and attendance with simple order booking — without a CRM or payment collection — Unolo is a focused, well-adopted option." },
    ],
  },

  // ─────────────────────────────────────────── FIELDSENSE
  {
    slug: "ozzo-vs-fieldsense",
    competitor: "FieldSense",
    competitorCategory: "Field-force management app",
    metaTitle: "OZZO vs FieldSense — tracking plus orders",
    metaDescription:
      "FieldSense is an easy, mobile-first tracking app with a free tier. OZZO adds a full CRM, offline orders, field collections and WhatsApp on top.",
    keywords: ["OZZO vs FieldSense", "FieldSense alternative", "FieldSense alternative India", "field force management with CRM", "field sales app with orders", "FieldSense competitor"],
    tagline: "FieldSense is a simple, mobile-first tracking app. OZZO adds a full CRM, orders, collections and WhatsApp to the same field visibility.",
    verdict:
      "FieldSense is an easy-to-use field-force management app — real-time tracking, visits, attendance, expenses and custom forms, with a free tier for up to 10 users. For lightweight field visibility it's a friendly starting point. OZZO delivers the same field tracking but as a complete platform: CRM pipelines, offline orders, field collections with auto-outstanding, distributor management and a shared WhatsApp inbox on one login. Simple tracking: FieldSense. One system for track-sell-collect-manage: OZZO.",
    bestForThem: "Small teams wanting easy tracking (with a free tier)",
    bestForOzzo: "Field teams that also sell, collect & manage customers",
    theirStrengths: [
      "Very easy to use and quick to adopt — mobile-first and intuitive",
      "Free for up to 10 users — a low-friction way to start",
      "Solid real-time tracking, visit scheduling, attendance and custom forms",
      "Offline support and instant team messaging",
    ],
    ozzoWins: [
      { title: "Grows beyond tracking", body: "OZZO adds a full CRM (leads, deals, pipelines), so tracking is one part of a system that also wins and keeps customers — not the whole product." },
      { title: "Orders, collections & outstanding", body: "Capture orders offline, collect field payments and watch a self-calculating outstanding and stock — which FieldSense does not mention on its website." },
      { title: "WhatsApp CRM included", body: "A shared WhatsApp inbox with templates and an AI assistant on your official number — customer conversations live on the same record as visits and orders." },
      { title: "Distribution & 11 reports + DSR", body: "Trade levels, schemes and price lists for channel sales, plus 11 built-in reports and a per-rep Daily Sales Report to manage by facts." },
    ],
    table: trackingFirstRows,
    chooseThemIf: [
      "You want the simplest possible field-tracking app, and a free tier to start",
      "Your team only needs attendance, visits and basic forms",
      "You don't need CRM pipelines, orders or collections",
    ],
    chooseOzzoIf: [
      "Your reps take orders, collect payments or manage a pipeline",
      "You want CRM + WhatsApp on the same record as field visits",
      "You sell through a distributor/dealer channel and need trade levels and schemes",
    ],
    pricingNote:
      "FieldSense offers a free tier for small teams and simple tracking — genuinely useful if that's all you need. OZZO is a paid, per-user platform because it includes the CRM, orders, collections and WhatsApp layer. The honest question isn't which is cheaper, but whether you need a tracking app or a full field-sales system.",
    faqs: [
      { q: "Is OZZO a good FieldSense alternative?", a: "Yes, when you outgrow simple tracking. FieldSense is easy and has a free tier for basic field-force management; OZZO adds a full CRM, offline orders, collections and a WhatsApp inbox in one platform." },
      { q: "Does OZZO have a free plan like FieldSense?", a: "No — OZZO has no free tier. It is a paid platform, and the rates are published: from ₹100 per user per month, billed yearly, excluding 18% GST. FieldSense's free-for-10 tier is a fair option if you only need lightweight tracking." },
      { q: "When is FieldSense the better choice?", a: "If you want the simplest, most affordable way to track attendance and visits for a small team and don't need CRM, orders or collections, FieldSense is a clean fit." },
    ],
  },

  // ─────────────────────────────────────────── TRACKOLAP
  {
    slug: "ozzo-vs-trackolap",
    competitor: "TrackOlap",
    competitorCategory: "Employee monitoring, HR & sales suite",
    metaTitle: "OZZO vs TrackOlap — sales depth or breadth",
    metaDescription:
      "TrackOlap covers sales CRM, HR, monitoring and helpdesk. OZZO is a field sales platform with orders, collections, schemes and distributor levels.",
    keywords: ["OZZO vs TrackOlap", "TrackOlap alternative", "TrackOlap alternative India", "field sales vs employee monitoring", "CRM with field sales", "TrackOlap competitor"],
    tagline:
      "TrackOlap covers HR, monitoring and sales. OZZO goes deep on field sales: orders, collections, schemes and distributors.",
    verdict:
      "TrackOlap is a broad suite: sales CRM, live tracking, order booking and WhatsApp CRM, plus HR and payroll, staff monitoring and an IT help desk. It suits a company that wants one vendor across very different jobs. OZZO is made for field sales and distribution: CRM, selfie-GPS attendance, offline orders, collections with automatic outstanding, trade schemes, price lists and distributor levels. HR, monitoring and sales together: TrackOlap. Selling through distributors and dealers: OZZO.",
    bestForThem: "Teams wanting HR + monitoring + sales from one vendor",
    bestForOzzo: "Field-sales & distribution teams wanting real depth",
    theirStrengths: [
      "Genuinely broad: sales CRM, HR and payroll, remote monitoring and IT help desk",
      "Lead and opportunity management, order booking and a WhatsApp CRM",
      "AI face recognition and geo-fence for attendance",
      "Prices shown by module on its website, with a 7-day free trial",
    ],
    ozzoWins: [
      { title: "Schemes, price lists and trade levels", body: "OZZO has slab schemes, customer price lists and distributor, dealer and retailer levels built in. We did not see these on TrackOlap's website." },
      { title: "Collections with automatic outstanding", body: "Every order and payment updates what the customer owes, with ageing reports and credit limits." },
      { title: "AI for the salesman's typing", body: "OZZO AI fills orders, expenses and other forms from a photo or from speech, and the salesman checks it before saving. It is an optional add-on." },
      { title: "A portal for your distributors", body: "With the DMS add-on, distributors and dealers log in, place their own orders and see their outstanding." },
    ],
    table: [
      { capability: "Built-in CRM — leads, deals & pipelines", ozzo: "yes", them: "yes" },
      { capability: "Selfie-GPS attendance & live field tracking", ozzo: "yes", them: "yes", note: "TrackOlap also has AI face recognition." },
      { capability: "Offline order capture, dispatch & branded PDF", ozzo: "yes", them: "partial", note: "TrackOlap books orders at the counter. We did not see offline order booking described." },
      { capability: "Field payment collection & self-calculating outstanding", ozzo: "yes", them: "partial", note: "TrackOlap has payment follow-ups, and loan collection for finance companies. We did not see automatic outstanding." },
      { capability: "Distributor / dealer / retailer trade levels, schemes & price lists", ozzo: "yes", them: "partial", note: "It covers dealer visits. We did not see schemes or price lists." },
      { capability: "WhatsApp shared inbox + AI assistant", ozzo: "yes", them: "partial", note: "TrackOlap has a WhatsApp CRM that saves chats against the lead and sends replies to the right person. We did not see an AI assistant for chats." },
      { capability: "HR: payroll & full HRMS", ozzo: "partial", them: "yes", note: "OZZO covers attendance, leave, holiday and announcements, not payroll." },
      { capability: "Remote-employee monitoring & productivity analytics", ozzo: "no", them: "yes", note: "OZZO is a field-sales platform, not a screen-monitoring tool." },
      { capability: "IT help desk / ticketing", ozzo: "no", them: "yes" },
      { capability: "11 built-in sales reports + per-rep DSR", ozzo: "yes", them: "partial" },
      dmsPortalRow,
    ],
    chooseThemIf: [
      "You want HR, payroll, staff monitoring and sales from a single vendor",
      "Employee productivity monitoring is a core requirement",
      "You need leads, orders and WhatsApp, but not trade schemes or distributor levels",
    ],
    chooseOzzoIf: [
      "You sell through distributors, dealers or retailers",
      "You need schemes, price lists, collections and automatic outstanding",
      "You want distributors to log in and place their own orders",
    ],
    pricingNote:
      "TrackOlap shows its prices by module, so the cost depends on how many modules you use. OZZO also publishes its rates, per user and plan. If you need payroll and staff monitoring too, TrackOlap may replace more than one tool. If selling through a channel is the job, compare the two on schemes, collections and distributor ordering.",
    faqs: [
      { q: "Is OZZO a good TrackOlap alternative for sales teams?", a: "Yes, mainly for companies that sell through distributors and dealers. Both have CRM, tracking, orders and WhatsApp. OZZO adds schemes, price lists, trade levels and automatic outstanding." },
      { q: "Does OZZO do payroll and employee monitoring like TrackOlap?", a: "No. OZZO covers attendance, leave, holiday and announcements, but not payroll or screen monitoring. If you need those, TrackOlap is the broader fit." },
      { q: "When is TrackOlap the better choice?", a: "When you want HR, payroll, staff monitoring, help desk and a sales CRM from one vendor." },
    ],
  },

  // ─────────────────────────────────────────── DELTA SALES APP
  {
    slug: "ozzo-vs-delta-sales-app",
    competitor: "Delta Sales App",
    competitorCategory: "Field sales automation for distributors",
    metaTitle: "OZZO vs Delta Sales App — leads added",
    metaDescription:
      "Delta Sales App is a well-adopted field-sales app for distributors. OZZO adds leads, deals and a WhatsApp inbox to the same order and collection flow.",
    keywords: ["OZZO vs Delta Sales App", "Delta Sales App alternative", "Delta Sales App alternative India", "field sales app for distributors", "CRM with field sales", "Delta Sales competitor"],
    tagline: "Delta Sales App is a solid field-sales app for distributors. OZZO covers the same ground and adds leads, deals and a WhatsApp inbox.",
    verdict:
      "Delta Sales App is a well-adopted field-sales automation app for manufacturers, wholesalers and distributors — order capture, GPS tracking, beat planning, attendance, payment collection, customer management and stock, used by 100,000+ reps across several countries. OZZO covers the same field-sales essentials and adds a full front-office CRM (leads, deals, pipelines) and a shared WhatsApp inbox with an AI assistant on the same customer record. Focused distributor field-sales app: Delta. One platform for CRM + field sales + WhatsApp: OZZO.",
    bestForThem: "Distributors/manufacturers wanting a focused field-sales app",
    bestForOzzo: "Teams wanting CRM + field sales + WhatsApp in one",
    theirStrengths: [
      "Purpose-built for distributor/manufacturer field sales, with strong order management",
      "Well-adopted and established — 100,000+ reps across multiple countries",
      "Solid beat planning, GPS tracking, attendance and payment-collection monitoring",
      "Customer management, stock taking and daily work logs for field teams",
    ],
    ozzoWins: [
      { title: "A full CRM on the same record", body: "Delta keeps customer details and visits; OZZO adds leads, deals and pipelines so the front office and the field share one customer record and one login." },
      { title: "WhatsApp shared inbox + AI assistant", body: "Reply to customers from a shared WhatsApp inbox with templates and an AI assistant — customer conversations alongside orders and visits." },
      { title: "Self-calculating outstanding & no accounting bolt-on", body: "Every order and collection updates outstanding and stock automatically, with credit limits on the counter — no separate accounting tool to reconcile." },
      { title: "Broader platform depth", body: "37 modules, 11 reports + a per-rep DSR, price-list engine, schemes, geo-fencing and granular roles with data-scoping — room to grow into." },
    ],
    table: deltaRows,
    chooseThemIf: [
      "You want a focused, proven field-sales app for a distributor/manufacturer setup",
      "Your core need is orders, tracking, attendance and collections — not leads and deals",
      "You don't need a WhatsApp shared inbox or front-office pipelines",
    ],
    chooseOzzoIf: [
      "You want a full CRM and WhatsApp inbox alongside field sales",
      "You want customer conversations, leads and orders on one record",
      "You want broader platform depth — reports, schemes, price lists, roles",
    ],
    pricingNote:
      "Both are per-user subscriptions aimed at field teams. Delta shares its price on request, while OZZO publishes every rate. OZZO's CRM + SFA plan includes leads, deals and the WhatsApp inbox, so there is no separate tool to add for those.",
    faqs: [
      { q: "Is OZZO a good Delta Sales App alternative?", a: "Yes. Delta Sales App is a strong, focused field-sales app for distributors; OZZO covers the same order, tracking and collection flow and adds leads, deals and a WhatsApp inbox in one platform." },
      { q: "Does OZZO handle distributors and secondary sales like Delta?", a: "Yes — classify customers into distributor/dealer/retailer trade levels with automatic primary/secondary tagging, outstanding at each level, plus schemes, price lists and multi-unit ordering." },
      { q: "When is Delta Sales App the better choice?", a: "If you want a focused, well-adopted field-sales app and don't need lead and deal pipelines or a WhatsApp inbox, Delta Sales App is a proven, straightforward option." },
    ],
  },

  // ─────────────────────────────────────────── MASSIST
  {
    slug: "ozzo-vs-massist",
    competitor: "mAssist",
    competitorCategory: "Enterprise SFA for FMCG & CPG",
    metaTitle: "OZZO vs mAssist — all-in-one for SMEs",
    metaDescription:
      "mAssist is enterprise sales-force automation for large FMCG distribution. OZZO is the affordable all-in-one CRM and field sales platform for SMEs.",
    keywords: ["OZZO vs mAssist", "mAssist alternative", "mAssist CRM alternative", "affordable SFA for SME", "all-in-one field sales platform", "mAssist competitor"],
    tagline: "mAssist is enterprise SFA for large distribution networks. OZZO is the affordable all-in-one CRM + field sales platform for SMEs.",
    verdict:
      "mAssist is a sales and distribution platform for large FMCG, pharma and other brands with many distributor levels. It includes field sales, distributor management, van sales, its own CRM and an AI assistant called mAIsy. Its website says 400+ enterprise customers and 125,000+ users. OZZO is for SMEs and MSMEs that want field sales, CRM and a shared WhatsApp inbox at a published price, without a large rollout.",
    bestForThem: "Large FMCG/CPG/pharma enterprises, complex distribution",
    bestForOzzo: "SMEs & MSMEs wanting CRM + field sales at a public price",
    theirStrengths: [
      "Built for large, multi-level Indian distribution networks",
      "mAIsy, an AI assistant that answers questions about live sales data",
      "Geo-fencing with face-detection attendance, and an app that works offline",
      "Its own CRM, plus links to ERP, Tally and HR systems",
    ],
    ozzoWins: [
      { title: "A shared WhatsApp inbox", body: "mAssist's CRM sends WhatsApp messages. OZZO gives your team one shared inbox on your official number, with an AI assistant, on the same record as leads, visits and orders." },
      { title: "Right-sized for SMEs", body: "OZZO can go live in days, and a small team can run it without a full-time admin." },
      { title: "Photo and voice entry for the salesman", body: "OZZO AI fills orders, expenses and other forms from a photo or from speech, and the salesman checks it before saving. It is an optional add-on." },
      { title: "A public price", body: "OZZO shows its per-user rates on the plans page. We did not see a price on mAssist's website." },
    ],
    table: massistRows,
    chooseThemIf: [
      "You are a large FMCG, consumer or pharma brand with many distributor levels",
      "You need van sales, distributor stock and ERP links",
      "You have the scale and team for an enterprise rollout",
    ],
    chooseOzzoIf: [
      "You are an SME/MSME with a field team of 5–200 reps",
      "You want a shared WhatsApp inbox with your CRM and field app",
      "You want to see the price first and go live in days",
    ],
    pricingNote:
      "We did not see a price on mAssist's website, so ask them for a quote. OZZO publishes its rates per user on the plans page, with no enterprise contract.",
    faqs: [
      { q: "Is OZZO a good mAssist alternative for smaller companies?", a: "Yes. mAssist is built for large brands. OZZO gives SMEs and MSMEs field sales, a CRM and a WhatsApp inbox at a published price, without a large rollout." },
      { q: "Does mAssist have a CRM?", a: "Yes. It has its own CRM and lead management product, with WhatsApp, email and SMS messages. OZZO has leads, deals, pipelines and quotations, plus a shared WhatsApp team inbox." },
      { q: "When is mAssist the better choice?", a: "For large companies with many distributor levels that need van sales, distributor stock and links to ERP and HR systems." },
    ],
  },

  // ─────────────────────────────────────────── KOOPS
  {
    slug: "ozzo-vs-koops",
    competitor: "Koops",
    competitorCategory: "All-in-one sales & distribution (SFA + CRM + DMS)",
    metaTitle: "OZZO vs Koops — all-in-one platforms",
    metaDescription:
      "Both are all-in-one platforms for Indian businesses. Koops is strong on Tally and distributor ordering; OZZO on WhatsApp inbox and AI entry.",
    keywords: ["OZZO vs Koops", "Koops alternative", "Koops alternative India", "all-in-one SFA CRM DMS", "sales distribution software SME", "Koops competitor"],
    tagline:
      "Koops and OZZO are both all-in-one. Koops is strong on Tally, inventory and van sales. OZZO is strong on WhatsApp chats, AI entry and workforce.",
    verdict:
      "Koops and OZZO are the closest match on this list. Both have field sales, CRM with pipelines, a distributor portal, schemes and price lists, and both publish a price. Koops adds two-way Tally sync, inventory, van sales, WhatsApp bot ordering and AI order suggestions. OZZO adds a shared WhatsApp team inbox with an AI assistant, photo and voice entry (an optional add-on), selfie attendance and outstanding that works without accounting software. This one comes down to what matters most to you, so try both.",
    bestForThem: "Businesses wanting Tally sync, inventory and van sales",
    bestForOzzo: "Businesses wanting a WhatsApp inbox, AI entry and workforce depth",
    theirStrengths: [
      "Genuinely all-in-one: field sales, CRM, distributor portal and inventory",
      "Two-way Tally sync, plus links to SAP and Zoho Books",
      "Distributors order by web portal, phone app or WhatsApp bot",
      "Van sales, AI order suggestions, a published starting price and a free start",
    ],
    ozzoWins: [
      { title: "A shared WhatsApp inbox with an AI assistant", body: "Koops automates WhatsApp follow-ups and takes orders through a bot. OZZO gives your team one shared inbox, with an AI assistant that answers from your own documents." },
      { title: "Photo and voice entry", body: "OZZO AI fills orders, expenses and other forms from a photo or from speech, and the salesman checks it before saving. It is an optional add-on." },
      { title: "Workforce depth", body: "Selfie and GPS attendance, live location, geo-fenced punch, a Tracking Health screen, shifts, leave and holidays." },
      { title: "Outstanding without accounting software", body: "OZZO works out outstanding and stock from every order and collection. You do not need Tally for the numbers to be right." },
    ],
    table: [
      { capability: "Built-in CRM — leads, deals & pipelines", ozzo: "yes", them: "yes" },
      { capability: "Offline order capture & field collections", ozzo: "yes", them: "yes" },
      { capability: "Distributor / dealer / retailer trade levels & schemes", ozzo: "yes", them: "yes" },
      { capability: "Customer-specific price lists", ozzo: "yes", them: "yes" },
      { capability: "WhatsApp shared inbox + AI assistant", ozzo: "yes", them: "partial", note: "Koops has WhatsApp follow-ups and bot ordering. We did not see a shared team inbox." },
      { capability: "GPS attendance, geo-fencing & live location", ozzo: "yes", them: "yes", note: "OZZO also takes a selfie at punch-in. We did not see that on Koops' website." },
      { capability: "Dealer self-service ordering portal (DMS)", ozzo: "yes", them: "yes", note: "In OZZO this is the DMS add-on." },
      { capability: "Tally accounting integration", ozzo: "no", them: "yes", note: "Koops syncs with Tally both ways. OZZO works out outstanding and stock by itself." },
      { capability: "Van sales", ozzo: "no", them: "yes" },
      { capability: "11 built-in reports + per-rep DSR", ozzo: "yes", them: "partial" },
      { capability: "Live in days, no heavy implementation", ozzo: "yes", them: "yes" },
      { capability: "Published price for the distributor portal", ozzo: "yes", them: "yes", note: "Both publish one. The plans are built differently, so compare them for your number of distributors." },
    ],
    chooseThemIf: [
      "You run your accounts in Tally and want two-way sync",
      "You need van sales or a full inventory module",
      "You want distributors to order through a WhatsApp bot",
    ],
    chooseOzzoIf: [
      "You want one shared WhatsApp inbox with an AI assistant",
      "You want salesmen to fill orders and expenses by photo or voice",
      "You want deep workforce tracking with selfie attendance",
    ],
    pricingNote:
      "Both Koops and OZZO publish prices, but the plans are built differently: Koops shows yearly plans with a set team size, and OZZO charges per user. Work out the yearly cost for your own team on both, including the distributor portal.",
    faqs: [
      { q: "How is OZZO different from Koops?", a: "Both cover field sales, CRM and distributor ordering. Koops adds two-way Tally sync, inventory, van sales and WhatsApp bot ordering. OZZO adds a shared WhatsApp inbox with an AI assistant, photo and voice entry as an add-on, and selfie attendance." },
      { q: "Does OZZO integrate with Tally like Koops?", a: "No. OZZO works out outstanding and stock from every order and collection instead. If Tally sync is essential to you, Koops offers it." },
      { q: "Which is better for my business?", a: "For Tally sync, inventory or van sales, consider Koops. For a shared WhatsApp inbox, AI entry and field-workforce depth, consider OZZO. A short demo of each is the fastest way to decide." },
    ],
  },

  // ─────────────────────────────────────────── CREATIO
  {
    slug: "ozzo-vs-creatio",
    competitor: "Creatio",
    competitorCategory: "Enterprise no-code CRM & BPM platform",
    metaTitle: "OZZO vs Creatio — for Indian field teams",
    metaDescription:
      "Creatio is a no-code CRM and workflow platform with a field sales add-on. OZZO is an India-built CRM and field sales app that is ready to use.",
    keywords: ["OZZO vs Creatio", "Creatio alternative", "Creatio alternative India", "affordable CRM for SME", "field sales CRM India", "Creatio competitor"],
    tagline:
      "Creatio is a powerful no-code CRM platform that you shape yourself. OZZO is an India-built field-sales app that is ready to use.",
    verdict:
      "Creatio is a no-code CRM and workflow platform with AI agents, made for companies that want to build their own processes. A Field Sales add-on on its marketplace brings visit plans, geo-tagged check-ins and offline orders. OZZO is a ready-made system for Indian SMEs: CRM, selfie-GPS attendance, beat routes, orders, collections, schemes and a WhatsApp inbox, priced in rupees. Building custom workflows across departments: Creatio. A field team that wants to start in days: OZZO.",
    bestForThem: "Mid-to-large orgs needing deep no-code automation",
    bestForOzzo: "Indian SMEs & MSMEs with field-sales teams",
    theirStrengths: [
      "A powerful no-code platform for building your own apps and workflows",
      "AI agents and deep process automation across sales, marketing and service",
      "A Field Sales add-on with visit plans, geo-tagged check-ins and offline orders",
      "Scales to complex mid-market and enterprise processes",
    ],
    ozzoWins: [
      { title: "Field sales in the normal plan", body: "In Creatio, field sales is a marketplace add-on on top of a Sales licence. In OZZO, attendance, visits, beat routes, orders and collections come with the SFA plan." },
      { title: "Made for Indian distribution", body: "Trade levels, slab schemes, customer price lists, collections and automatic outstanding are built in." },
      { title: "Ready to use", body: "You set up customers, products, routes and users, and start. There is no app to design first." },
      { title: "A price in rupees", body: "OZZO publishes per-user rates in rupees. The Creatio prices we saw are in US dollars." },
    ],
    table: [
      { capability: "Leads, deals & pipelines (CRM)", ozzo: "yes", them: "yes" },
      { capability: "No-code / low-code custom app & workflow building", ozzo: "partial", them: "yes", note: "Creatio's no-code depth is a genuine strength." },
      { capability: "GPS visits & selfie attendance", ozzo: "yes", them: "partial", note: "The Field Sales add-on has geo-tagged check-ins. We did not see selfie attendance." },
      { capability: "Offline order capture & field collections", ozzo: "yes", them: "partial", note: "The Field Sales add-on takes orders offline. We did not see payment collection." },
      { capability: "WhatsApp shared inbox + AI assistant", ozzo: "yes", them: "partial", note: "Creatio has AI agents. We did not see WhatsApp on the pages we read." },
      { capability: "Distributor / dealer / retailer trade levels & schemes", ozzo: "yes", them: "partial", note: "The add-on handles prices, discounts and contract terms. We did not see trade levels or slab schemes." },
      { capability: "Auto outstanding & stock (no accounting bolt-on)", ozzo: "yes", them: "partial", note: "Not mentioned on the pages we read." },
      { capability: "Published per-user pricing in rupees", ozzo: "yes", them: "partial", note: "Creatio's prices are in US dollars." },
      { capability: "Ready to use without specialist configuration", ozzo: "yes", them: "partial" },
      dmsPortalRow,
    ],
    chooseThemIf: [
      "You want to build custom workflows across many departments",
      "You have a team or partner to design and maintain them",
      "Process automation matters more to you than field-sales depth",
    ],
    chooseOzzoIf: [
      "You are an Indian SME/MSME that wants to go live in days",
      "You need attendance, orders and collections in the normal plan",
      "You sell through distributors and dealers with schemes and price lists",
    ],
    pricingNote:
      "Creatio publishes prices in US dollars, and field sales is a paid add-on on top of a Sales licence. Ask them about the minimum contract. OZZO publishes per-user rates in rupees, and field sales is part of the SFA plan.",
    faqs: [
      { q: "Is OZZO a good Creatio alternative for SMEs?", a: "Yes, if you want field sales that is ready to use. Creatio is a platform for building your own processes. OZZO comes with attendance, visits, orders, collections and WhatsApp already set up." },
      { q: "Can Creatio manage field sales?", a: "Yes, through a Field Sales add-on with visit plans, geo-tagged check-ins and offline orders. It needs at least one Sales Creatio licence." },
      { q: "When is Creatio the better choice?", a: "When you want custom no-code workflows across departments and have the people to build and maintain them." },
    ],
  },
  // ─────────────────────────────────────────── BOTREE
  {
    slug: "ozzo-vs-botree",
    competitor: "Botree Software",
    competitorCategory: "Enterprise FMCG distribution management (DMS)",
    metaTitle: "OZZO vs Botree — the SME alternative",
    metaDescription:
      "Botree is an FMCG distribution suite with distributor stock, claims and a field app. OZZO is CRM, field sales and an ordering portal at a public price.",
    keywords: ["OZZO vs Botree", "Botree alternative", "Botree Software alternative", "Botree DMS alternative", "distributor management software India", "affordable DMS software"],
    tagline: "Botree is a distribution specialist built for national FMCG networks. OZZO is trade ordering plus CRM and field sales in one system, priced per login.",
    verdict:
      "Botree Software is a dedicated FMCG distribution management vendor, and its DMS covers the hard half of this category: distributor stock, claims and scheme management, billing, and syncing secondary and inventory data out of distributors' own accounting software, such as Tally and Busy. It also has its own field sales app and a retailer app. OZZO DMS is deliberately narrower — it is a self-service ordering portal that sits on the same database as OZZO's CRM and field-sales product, so a distributor orders on their own price list and sees their own outstanding, and your reps, leads and WhatsApp conversations are in the same system. If distributor stock and claims decide your purchase, buy Botree. If your problem is that orders arrive on WhatsApp and somebody retypes them, OZZO solves that at a published per-login price.",
    bestForThem: "National FMCG brands with large distributor networks and a channel team",
    bestForOzzo: "Regional brands with 10–500 trade customers and no channel team",
    theirStrengths: [
      "Distributor stock, billing and replenishment, with alerts for low stock",
      "Claims and scheme management, a stated focus of the product",
      "FlexiDMS reads secondary sales and stock from distributors' own Tally or Busy",
      "Its own field sales app, with offline orders and AI product suggestions",
      "A retailer app in nine languages, and a mobile DMS for rural areas",
      "Years of focus on FMCG distribution",
    ],
    ozzoWins: [
      { title: "CRM, field sales and the trade portal on one database", body: "Botree covers distributors, retailers and your field team. OZZO also covers leads, deals, quotations and a shared WhatsApp inbox. In OZZO a distributor's portal order, a rep's geo-tagged visit, a lead and a WhatsApp conversation are all records in one system, so there is one customer record." },
      { title: "A published price, per login", body: "Enterprise distribution suites are quoted per deployment. OZZO DMS is ₹10,000 a year for 100 distributor and dealer logins as an add-on to a CRM or SFA plan — a number you can budget against before you take a call." },
      { title: "Nothing for the distributor to install", body: "OZZO DMS is a browser page. Trade adoption is the real risk in this category, and a link with a password gets used where an app that needs installing, updating and password resets often drifts back to WhatsApp." },
      { title: "Live in days, not a rollout", body: "DMS switches on against the customers, price lists and schemes already in your OZZO. There is no master-data project, because the masters are already there." },
    ],
    table: [
      { capability: "Distributor self-service ordering portal", ozzo: "yes", them: "yes" },
      { capability: "Per-customer price list & credit limit on the order", ozzo: "yes", them: "yes" },
      { capability: "Schemes applied automatically on a portal order", ozzo: "yes", them: "yes" },
      { capability: "Outstanding visible to the distributor themselves", ozzo: "yes", them: "yes" },
      { capability: "Distributor godown stock & inventory", ozzo: "no", them: "yes", note: "The core of the specialist DMS category. OZZO does not ship it, and says so on /products/dms." },
      { capability: "Auto-replenishment from reorder levels", ozzo: "no", them: "yes", note: "Follows from distributor stock. A genuine Botree strength." },
      { capability: "Claims — damage, scheme, freight, rate difference", ozzo: "no", them: "yes", note: "A real workload on a large network, and absent from OZZO DMS." },
      { capability: "Primary vs secondary stock reconciliation", ozzo: "no", them: "yes", note: "OZZO gives you the orders and dispatches, not a reconciled stock ledger." },
      { capability: "Sync from distributors' own accounting software", ozzo: "no", them: "yes", note: "Botree FlexiDMS is built for exactly this." },
      { capability: "Built-in CRM — leads, deals & pipelines", ozzo: "yes", them: "partial", note: "We did not find a CRM on Botree's website." },
      { capability: "WhatsApp shared inbox + AI knowledge-base assistant", ozzo: "yes", them: "partial", note: "Botree sends order and scheme updates on WhatsApp. We did not find a shared inbox." },
      { capability: "Your own field force — GPS attendance, geo-tagged visits, beats", ozzo: "yes", them: "partial", note: "Botree has a field sales app with outlet visits, location checks and offline orders. We did not find GPS attendance described." },
      { capability: "Nothing for the distributor to install", ozzo: "yes", them: "partial", note: "Botree has mobile and retailer apps as well as its DMS. OZZO DMS is a browser page only." },
      { capability: "Published per-login price", ozzo: "yes", them: "no", note: "Enterprise distribution suites are quoted per deployment. OZZO DMS is ₹10,000 a year for 100 logins, stated publicly." },
    ],
    chooseThemIf: [
      "Distributor stock, replenishment or claims are why you are buying",
      "You need secondary and inventory data pulled out of distributors' own accounting software",
      "You run a national FMCG network with a channel team to operate the system",
      "Your distributors work in Tally or Busy and you need their data",
    ],
    chooseOzzoIf: [
      "Your actual problem is orders arriving on WhatsApp and being retyped",
      "You want the trade portal, your CRM and your field team in one system",
      "You have 10–500 trade customers and nobody whose job is channel software",
      "You want a published price you can budget before a sales call",
    ],
    pricingNote:
      "Botree is an enterprise distribution suite, quoted per deployment — the right shape for a national network, and sized accordingly. OZZO DMS is published: ₹10,000 per year for 100 distributor and dealer logins plus GST, as an add-on to a CRM or SFA plan. The two are not really competing on price, because they are not selling the same depth: Botree's stock and claims engine is work OZZO has not built. Compare them on whether you need that engine.",
    faqs: [
      { q: "Is OZZO a Botree alternative?", a: "For trade ordering and visibility, yes. For distributor stock, auto-replenishment and claims, no — OZZO does not ship those, and Botree specialises in them. If your buying decision rests on stock and claims, Botree is the better product and we would say so on a call." },
      { q: "What does OZZO include that we did not find at Botree?", a: "A built-in CRM with leads, deals and pipelines, and a shared WhatsApp inbox with an AI knowledge-base assistant. Botree has its own field sales app, so compare the two apps on attendance, visits and collections." },
      { q: "Can I start with OZZO and move to a specialist later?", a: "Many regional brands do exactly that: start by removing the retyping and the balance calls, then move to a stock-and-claims suite if the network grows to the point where that is the bottleneck. Starting with ordering costs less and asks almost nothing of your distributors." },
    ],
  },

  // ─────────────────────────────────────────── MARG ERP
  {
    slug: "ozzo-vs-marg-erp",
    competitor: "Marg ERP",
    competitorCategory: "Accounting-led distribution ERP",
    metaTitle: "OZZO vs Marg ERP — portal or books?",
    metaDescription:
      "Marg ERP is accounting-led distribution software with GST billing. OZZO is a trade ordering portal plus CRM and field sales on one cloud system.",
    keywords: ["OZZO vs Marg ERP", "Marg ERP alternative", "Marg alternative India", "Marg ERP 9+ alternative", "distribution software with GST billing", "cloud distributor management software"],
    tagline: "Marg grew out of accounting and billing. OZZO grew out of field sales. They meet in the middle at distribution, from opposite directions.",
    verdict:
      "Marg ERP is one of India's most widely used distribution and accounting systems, strongest where it started: GST billing, inventory, taxation and the books, with real depth in pharmaceutical distribution. It also has eOrder for salesmen, eRetail for retailers, and GPS tracking and staff reporting apps. OZZO comes from the other end: it is a CRM and field-sales platform whose DMS gives your distributors and dealers a browser login to order on their own price list and see what they owe. The honest split is that Marg is the better answer if invoicing and the books must live in the same system, and OZZO is the better answer if what you need is your own field team plus a trade portal, with accounting left to your accountant.",
    bestForThem: "Distributors and businesses wanting billing, GST and inventory in one system",
    bestForOzzo: "Brands that want CRM, field sales and a trade portal together",
    theirStrengths: [
      "Accounting, GST billing and taxation in the same system as inventory — genuinely one less tool",
      "Very large installed base in Indian distribution, so staff are often already trained on it",
      "Real depth in pharmaceutical distribution, including the batch and expiry handling that trade needs",
      "eOrder and eRetail give salesmen and retailers an ordering app, with distributor-wise outstanding visible to the retailer",
      "ERP-to-ERP ordering, so distributors and customers can order and share invoices machine to machine",
      "Multi-location and multi-user support built up over many years in the market",
    ],
    ozzoWins: [
      { title: "The salesman's whole day in one app", body: "Marg has separate apps for salesman orders, GPS tracking and pharma staff reporting. OZZO puts selfie-and-GPS attendance, live location, visits, beat routes, offline orders and payment collection in one app, on Android and iPhone." },
      { title: "A CRM for business you have not won yet", body: "OZZO manages the business you are chasing: leads, deals, pipelines, quotations and follow-ups, plus a shared WhatsApp inbox with an AI assistant on the same customer record. We did not see a sales pipeline on Marg's website." },
      { title: "Cloud-first, and the portal is just a link", body: "OZZO is a browser product end to end: your managers use a dashboard, your reps use an app, your distributors use a web page. There is nothing to install at the distributor's end and no desktop to maintain." },
      { title: "A published per-login price for the trade portal", body: "OZZO DMS is ₹10,000 a year for 100 distributor and dealer logins, added to a CRM or SFA plan. You can size it before you talk to anyone." },
    ],
    table: [
      { capability: "Accounting, GST billing & the books in one system", ozzo: "no", them: "yes", note: "Marg's origin and its strongest ground. OZZO deliberately leaves accounting to your accountant." },
      { capability: "Pharmaceutical distribution depth — batch, expiry", ozzo: "no", them: "yes", note: "A long-standing Marg specialism." },
      { capability: "Trade-facing ordering app for retailers / distributors", ozzo: "yes", them: "yes", note: "Marg ships eRetail; OZZO ships the DMS portal. Both exist — see the rows below for how they differ." },
      { capability: "Distributor-wise outstanding visible to the buyer", ozzo: "yes", them: "yes" },
      { capability: "Per-customer price list enforced on the portal order", ozzo: "yes", them: "partial" },
      { capability: "Schemes detected & applied automatically on a portal order", ozzo: "yes", them: "partial" },
      { capability: "Your own field force — GPS attendance, geo-tagged visits, beats", ozzo: "yes", them: "partial", note: "Marg has a GPS tracking app with geo-fence, and SFAXpert for pharma staff with attendance, expenses and daily reports. We did not see beat routes." },
      { capability: "Offline order capture that syncs itself", ozzo: "yes", them: "partial" },
      { capability: "Built-in CRM — leads, deals & pipelines", ozzo: "yes", them: "partial", note: "Marg calls SFAXpert a CRM for pharma teams. We did not see leads and deals." },
      { capability: "WhatsApp shared inbox + AI knowledge-base assistant", ozzo: "yes", them: "partial", note: "Marg sends invoices and payment reminders on WhatsApp. We did not see a shared inbox." },
      { capability: "Cloud-native, nothing to install for any user", ozzo: "yes", them: "partial", note: "Marg offers its ERP on cloud servers, and MargBooks as a separate online product." },
      { capability: "Distributor godown stock & claims", ozzo: "no", them: "partial", note: "Marg covers stock, expiry and purchase and sale claims." },
      { capability: "Published per-login price for the trade portal", ozzo: "yes", them: "partial", note: "Marg publishes its licence prices. We did not see a price per trade login." },
    ],
    chooseThemIf: [
      "Billing, GST and your books must live in the same system as stock",
      "You are in pharmaceutical distribution and need batch and expiry handling",
      "Your team already runs Marg and retraining them is the real cost",
      "You want machine-to-machine ERP ordering with your own customers",
    ],
    chooseOzzoIf: [
      "You want attendance, visits, beats, orders and payments in one salesman app",
      "You want leads and deals, not only invoices",
      "You want your distributors on a browser link with nothing to install",
      "You are happy keeping accounting in your accountant's software",
    ],
    pricingNote:
      "The two are priced on different models. Marg publishes licence prices by edition, with extra users and companies charged on top. OZZO is per user per month for the platform plus ₹10,000 a year per 100 logins for the DMS add-on, plus GST. Many businesses end up running both, keeping the books in an accounting system and the field team and trade portal in OZZO. That is a legitimate answer, not a failure of either product.",
    faqs: [
      { q: "Can OZZO replace Marg ERP?", a: "Not for accounting. OZZO does not do GST invoicing, taxation or your books, and it is not trying to. It replaces the field-sales and trade-ordering half: your reps' attendance and visits, order capture, collections, outstanding against credit limits, and a distributor portal. Plenty of businesses run both." },
      { q: "Does OZZO integrate with Marg or Tally?", a: "No, and that is a deliberate design choice worth understanding. Outstanding and stock are calculated inside OZZO from your own orders, dispatches and collections, so there is no integration to buy or keep alive. If you need the two systems reconciled to the rupee in one place, an accounting-led ERP is the better single system." },
      { q: "Marg already has a retailer ordering app. Why would I add OZZO DMS?", a: "If retailer ordering is all you need, that is a fair question and Marg's eRetail may be enough. OZZO DMS is worth it when you also want attendance, visits and beats for your own team in the same system, plus per-customer price lists and automatic scheme application on the portal order, and a CRM for the business you have not closed yet." },
    ],
  },

  // ─────────────────────────────────────────── SALESDIARY
  {
    slug: "ozzo-vs-salesdiary",
    competitor: "SalesDiary",
    competitorCategory: "Field sales & distribution platform with DMS",
    metaTitle: "OZZO vs SalesDiary — how they differ",
    metaDescription:
      "SalesDiary has field sales, DMS, van sales and project quotes. OZZO has CRM, field sales and a WhatsApp inbox, with public prices for smaller teams.",
    keywords: ["OZZO vs SalesDiary", "SalesDiary alternative", "SalesDiary alternative India", "field sales software with DMS", "distributor management software for SMEs", "secondary sales software India"],
    tagline:
      "SalesDiary and OZZO overlap a lot. The differences are van sales, distributor stock, the WhatsApp inbox and how each is priced.",
    verdict:
      "SalesDiary is an Indian field-sales and distribution platform. It covers orders, distributor stock, claims, van sales, AI suggestions, a partner app for dealers and retailers, and a project pipeline with quotations. Its website says 100+ enterprises use it. OZZO covers field sales, CRM, a shared WhatsApp inbox and a distributor ordering portal, with published prices. OZZO does not have van sales, distributor stock or claims. If you need those, shortlist SalesDiary. If you want CRM, WhatsApp and field sales for a smaller team, look at OZZO.",
    bestForThem: "Larger teams needing van sales, distributor stock and claims",
    bestForOzzo: "Smaller teams wanting CRM, WhatsApp and field sales at a public price",
    theirStrengths: [
      "Distributor management with stock, reorder points and claims",
      "Van sales with billing at the shop and an end-of-day settlement",
      "AI suggestions for beats and products, and AI shelf checks",
      "Project pipeline and quotations for building-material companies",
      "A partner app for dealers and retailers, with WhatsApp alerts",
      "ERP and SAP integration",
    ],
    ozzoWins: [
      { title: "A CRM for every kind of enquiry", body: "SalesDiary has a project pipeline and quotations for project sales. OZZO's CRM handles any lead or deal, with quotations, branded PDFs and follow-up tasks." },
      { title: "A shared WhatsApp inbox with an AI assistant", body: "Chats on your official WhatsApp Business number land in one team inbox on the customer record, and an AI assistant answers routine questions from your documents. SalesDiary sends WhatsApp alerts. We did not see a shared inbox." },
      { title: "Published prices", body: "OZZO publishes its per-user rates, and OZZO DMS is ₹10,000 a year for 100 distributor and dealer logins plus GST. We did not see a price on SalesDiary's website." },
      { title: "Nothing for the trade to install", body: "OZZO DMS is a browser page, so your distributors only need a link and a password." },
    ],
    table: [
      { capability: "GPS attendance, geo-tagged visits & beat routes", ozzo: "yes", them: "yes" },
      { capability: "Offline order capture", ozzo: "yes", them: "yes" },
      { capability: "Distributor / dealer self-service ordering", ozzo: "yes", them: "yes", note: "SalesDiary has a partner app. OZZO has a browser portal." },
      { capability: "Per-customer price list & credit limit on the order", ozzo: "yes", them: "partial" },
      { capability: "Schemes applied automatically", ozzo: "yes", them: "yes" },
      { capability: "Primary & secondary sales as distinct flows", ozzo: "yes", them: "yes" },
      { capability: "Distributor godown stock tracking", ozzo: "no", them: "yes", note: "OZZO does not have it." },
      { capability: "Claims", ozzo: "no", them: "yes", note: "OZZO does not have it." },
      { capability: "Van sales — selling direct from a vehicle", ozzo: "no", them: "yes", note: "OZZO does not have van sales." },
      { capability: "Built-in CRM — leads, deals & pipelines", ozzo: "yes", them: "partial", note: "SalesDiary has a project pipeline with leads and quotations, made for project sales." },
      { capability: "WhatsApp shared inbox + AI knowledge-base assistant", ozzo: "yes", them: "partial", note: "SalesDiary sends WhatsApp alerts. We did not see a shared inbox." },
      { capability: "Field payment collection & outstanding", ozzo: "yes", them: "yes" },
      { capability: "Published per-login price for the trade portal", ozzo: "yes", them: "partial", note: "We did not see a price on its website." },
    ],
    chooseThemIf: [
      "Van sales is part of how you sell",
      "You need distributor stock and claims, not just orders and dispatches",
      "You sell to building projects with special price approvals",
      "You need ERP or SAP integration",
    ],
    chooseOzzoIf: [
      "You want the CRM and the field app and the trade portal in one subscription",
      "A shared WhatsApp inbox on the customer record would change your day",
      "You want your distributors on a link, with nothing to install",
      "You want to budget the portal from a published number",
    ],
    pricingNote:
      "We did not see a price on SalesDiary's website, so ask them for a quote. OZZO publishes its per-user rates, and prices the DMS add-on at ₹10,000 per year for 100 distributor and dealer logins plus GST. Compare the yearly cost of the parts you will really use.",
    faqs: [
      { q: "Is OZZO a good SalesDiary alternative?", a: "For a smaller team that wants CRM, WhatsApp and field sales at a published price, yes. If you need van sales, distributor stock or claims, SalesDiary covers those and OZZO does not." },
      { q: "What does OZZO not do that SalesDiary does?", a: "Van sales, distributor stock tracking, claims and AI shelf checks. If any of these is central to how you sell, shortlist SalesDiary." },
      { q: "Do both handle secondary sales?", a: "Yes. OZZO records the orders and dispatches a distributor raises for their own shops. A full stock view needs distributor stock tracking, which SalesDiary has and OZZO does not." },
    ],
  },

  // ─────────────────────────────────────────── BIZOM DMS
  {
    slug: "ozzo-vs-bizom-dms",
    competitor: "Bizom DMS",
    competitorCategory: "Enterprise distributor management (DMS)",
    metaTitle: "OZZO DMS vs Bizom DMS — per login",
    metaDescription:
      "Bizom DMS covers distributor billing, claims and trade promotions at enterprise scale. OZZO DMS is trade ordering on one platform, priced per login.",
    keywords: ["OZZO vs Bizom DMS", "Bizom DMS alternative", "Bizom distributor management alternative", "affordable distributor management system", "DMS software for SMEs India", "distributor portal per login pricing"],
    tagline: "Both give your trade a way to order. Bizom does the heavy distributor tier at enterprise scale; OZZO does ordering and visibility at a published price.",
    verdict:
      "This compares the distribution halves of the two products — for the field-sales comparison, see OZZO vs Bizom. Bizom DMS is built for the distributor tier of large brands: primary orders, billing and returns, load-in and load-out, collection management, claims management and trade promotions, with Tally integration for multi-brand distributors, plus a Retailer App and a WhatsApp ordering bot on the retail side. OZZO DMS is narrower and priced openly: any customer at any level gets a browser login, orders on their own price list with schemes applied and their credit limit enforced, sees their own outstanding, and dispatches what they sold onward. The dividing line is claims, load-in/load-out and stock. If you need those, Bizom. If you need the retyping and the balance calls to stop, OZZO at ₹10,000 a year per 100 logins.",
    bestForThem: "Large brands running a distributor tier with claims and trade promotions",
    bestForOzzo: "Regional brands who want trade ordering without an enterprise contract",
    theirStrengths: [
      "Claims management and trade promotions as first-class features at the distributor tier",
      "Load-in and load-out, distributor billing and returns — the full distributor operating cycle",
      "Collection management built into the distributor workflow",
      "Tally integration, which matters a lot to multi-brand distributors",
      "A Retailer App plus a WhatsApp ordering bot, giving outlets round-the-clock self-ordering",
      "Scale: Bizom publicly cites very large distributor and outlet numbers across its platform",
    ],
    ozzoWins: [
      { title: "One platform, one database, one login model", body: "Bizom DMS and Bizom SFA are modules of an enterprise suite. In OZZO the distributor's portal order, the rep's geo-tagged visit, the lead, the quotation and the WhatsApp conversation are records in one database — nothing is integrated because nothing is separate." },
      { title: "A published price, per login", body: "₹10,000 a year for 100 distributor and dealer logins plus GST, as an add-on to a CRM or SFA plan. Enterprise DMS is quoted per deployment, which makes budgeting a conversation rather than a calculation." },
      { title: "A login for any customer at any level", body: "Not a distributor tier and a separate retailer app. One portal, where a distributor, a stockist or a single dealer each sees itself and everyone below it — so a small dealer who orders directly is not a special case." },
      { title: "Live without a rollout", body: "The portal switches on against the customers, price lists and schemes already in your OZZO. An enterprise DMS deployment is a project with master data, integration and training phases." },
    ],
    table: [
      { capability: "Trade self-service ordering", ozzo: "yes", them: "yes", note: "Bizom via its Retailer App and WhatsApp bot; OZZO via a browser portal." },
      { capability: "A login for any customer at any level, one portal", ozzo: "yes", them: "partial", note: "Bizom separates the distributor tier from the retailer app; OZZO uses one portal for both." },
      { capability: "Per-customer price list & credit limit on the order", ozzo: "yes", them: "yes" },
      { capability: "Schemes applied automatically on a portal order", ozzo: "yes", them: "yes" },
      { capability: "Outstanding visible to the buyer themselves", ozzo: "yes", them: "yes" },
      { capability: "Distributor billing, returns, load-in & load-out", ozzo: "no", them: "yes", note: "The distributor operating cycle is Bizom's ground, not OZZO's." },
      { capability: "Claims management", ozzo: "no", them: "yes", note: "Not in OZZO DMS. Planned, not built, so not sold." },
      { capability: "Trade promotions management", ozzo: "no", them: "yes" },
      { capability: "Distributor godown stock & auto-replenishment", ozzo: "no", them: "yes" },
      { capability: "Tally / ERP integration at the distributor tier", ozzo: "no", them: "yes", note: "A real Bizom strength for multi-brand distributors." },
      { capability: "Built-in CRM — leads, deals & pipelines", ozzo: "yes", them: "partial", note: "Bizom has lead management for onboarding outlets and distributors. We did not see deals or quotations." },
      { capability: "WhatsApp shared team inbox + AI knowledge-base assistant", ozzo: "yes", them: "partial", note: "Bizom's WhatsApp bot takes retailer orders, which is a different job from a shared CRM inbox with an AI assistant on the customer record." },
      { capability: "Published per-login price", ozzo: "yes", them: "no" },
    ],
    chooseThemIf: [
      "Claims, trade promotions or load-in/load-out are part of the purchase",
      "You need distributor stock and auto-replenishment across a large network",
      "Your distributors are multi-brand and need Tally integration at their end",
      "You are an enterprise brand with a channel team and a rollout budget",
    ],
    chooseOzzoIf: [
      "Your problem is orders arriving on WhatsApp and being retyped by your staff",
      "You want one portal for distributors, stockists and dealers alike",
      "You want the CRM, the field app and the portal in one subscription",
      "You want to know the price before the first call",
    ],
    pricingNote:
      "Bizom is sold as an enterprise contract quoted per deployment, and we will not put a number on it — ask them. OZZO DMS is ₹10,000 per year for 100 distributor and dealer logins plus GST, on top of a CRM or SFA plan. The honest framing is that these are different depths of product: Bizom's claims, promotions and stock engine is work OZZO has not done. What OZZO offers is the ordering and visibility layer at a price a regional brand can approve without a committee.",
    faqs: [
      { q: "How is this different from the OZZO vs Bizom page?", a: "That page compares the field-sales products — attendance, visits, beats and rep order capture. This one compares the distribution side: the distributor portal, claims, stock and how each is priced. Most buyers end up reading both." },
      { q: "Is OZZO DMS a cheaper Bizom DMS?", a: "It is cheaper, but calling it the same thing cheaper would be misleading. Bizom covers distributor billing, returns, load-in and load-out, claims, trade promotions and stock. OZZO DMS covers ordering, pricing, schemes, outstanding and dispatch. It is a narrower product at a published price, not the same product discounted." },
      { q: "Does OZZO have a WhatsApp ordering bot like Bizom?", a: "No — and the distinction is worth being precise about. Bizom's WhatsApp bot lets a retailer place an order through WhatsApp. OZZO's WhatsApp is a shared team inbox on your official Business number, attached to the customer record, with an AI assistant answering routine questions from your own documents. Different jobs: theirs is order capture, ours is conversation." },
    ],
  },
];

export function getComparison(slug: string): Comparison | undefined {
  return comparisons.find((c) => c.slug === slug);
}

/**
 * The next few comparisons after this one, wrapping round the list.
 *
 * WHY a rotating window rather than a hand-picked "related" list: the
 * 2026-12-15 crawl found the same template producing an 18x spread in inbound
 * links — /compare/ozzo-vs-delta-sales-app had 36 while ozzo-vs-creatio,
 * ozzo-vs-salesdiary and ozzo-vs-bizom-dms had 2 each. The cause was that a few
 * comparisons are referenced from industry pages and the rest are referenced
 * from nothing. Walking the list gives every page exactly `count` sibling links
 * and receives exactly `count` back, so no page can be orphaned by an accident
 * of which one shipped first — the same failure the footer comment records for
 * the alternatives round-ups.
 *
 * Buyers also genuinely shop sideways here: someone reading "OZZO vs Bizom" is
 * usually still deciding which incumbents to shortlist at all.
 */
export function siblingComparisons(slug: string, count = 4): Comparison[] {
  const i = comparisons.findIndex((c) => c.slug === slug);
  if (i === -1) return comparisons.slice(0, count);
  return Array.from(
    { length: Math.min(count, comparisons.length - 1) },
    (_, n) => comparisons[(i + n + 1) % comparisons.length],
  );
}
