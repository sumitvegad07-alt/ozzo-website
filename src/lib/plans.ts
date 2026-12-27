/**
 * Plans & Packages — the five sellable OZZO plans, module by module.
 *
 * Mirrors the app's canonical plan catalog (wacrm-web/src/lib/plans/catalog.ts):
 *   Three product lines — CRM, WFA (Workforce Automation), SFA (Sales Force
 *   Automation). SFA always includes WFA. The five plans are combinations:
 *   CRM · WFA · CRM + WFA · SFA · CRM + SFA.
 *
 * ONE price is public: the entry price, below. Per-user rates stay off the site —
 * every "what would it cost us" question still routes to a demo, because the
 * answer depends on team size and plan. Each comparison row is tagged with the
 * product LINE that owns it, so every plan column is derived from the real
 * entitlement map and can never drift from the app.
 */

import { DMS_PRICE_INR, DMS_SEATS } from "./site";
import { AI_BUNDLE, aiForms, aiPriceLine } from "./ai-features";

export type PlanId = "CRM" | "WFA" | "CRM_WFA" | "SFA" | "CRM_SFA";
export type ProductLine = "crm" | "wfa" | "sfa";

/** Display order across cards and the comparison table. */
export const planOrder: PlanId[] = ["CRM", "WFA", "CRM_WFA", "SFA", "CRM_SFA"];

/** Which product lines each plan turns on (SFA includes WFA). */
export const PLAN_LINES: Record<PlanId, Record<ProductLine, boolean>> = {
  CRM: { crm: true, wfa: false, sfa: false },
  WFA: { crm: false, wfa: true, sfa: false },
  CRM_WFA: { crm: true, wfa: true, sfa: false },
  SFA: { crm: false, wfa: true, sfa: true },
  CRM_SFA: { crm: true, wfa: true, sfa: true },
};

/**
 * Public per-user, per-month rates.
 *
 * INR mirrors the app's source of truth — PLAN_PRICE in
 * wacrm-web/src/lib/plans/catalog.ts (the yearly base) with TERM_UPLIFT from
 * pricing.ts already applied (half-yearly +20%, quarterly +40%). Change a base
 * rate there and this table must be re-derived.
 *
 * USD is NOT a conversion of the INR table. It is a separate international
 * price list set by the founder on 11 October 2026 in flat whole dollars. Its
 * term uplifts are steeper and intentionally uneven, so neither currency can be
 * derived from the other — they are two independent lists.
 *
 * Recommended user counts are deliberately NOT published. pricing.ts documents
 * them as a sales guideline that must never block a deal; printing them would
 * turn an internal guideline into a public barrier and turn away the small
 * buyer the entry plans exist for.
 */
export type Currency = "INR" | "USD";

export const CURRENCY_SYMBOL: Record<Currency, string> = { INR: "₹", USD: "$" };

/** GST is charged on top of every INR rate below, and must be stated on the page. */
export const GST_RATE_PCT = 18;

/** Per user, per month. INR rates exclude GST. */
/**
 * The published rate per user per month — one number per plan, per currency.
 *
 * Founder's decision, 1 November 2026: publish these five INR rates and
 * nothing else. The half-yearly and quarterly rates (+20% and +40%) are real
 * and still live in the app's quoting engine, but they are no longer stated
 * on this site. Sales quotes the term.
 *
 * Why this changed. <PlanPrice/> rendered every currency and every term into
 * the HTML and revealed one with CSS, so a crawler read all thirty numbers at
 * once. Asked what OZZO costs, Perplexity answered that the pricing was
 * "incomplete and inconsistent across OZZO's own pages" and advised readers
 * to treat it as quote-based — which is the single most common reason an AI
 * drops a vendor from an answer. Fewer, firmer numbers beat more of them.
 *
 * INR is the canonical set and matches wacrm-web/src/lib/plans/catalog.ts
 * (PLAN_PRICE) exactly. Change it there first, then mirror it here.
 *
 * USD CAVEAT: these dollar rates exist only on this website. They are not in
 * the app's catalog, not in the proposal builder, and not in the pricing spec
 * — they were introduced with the public pricing page and have never had a
 * source of truth behind them. They are kept because the founder asked for
 * international pricing to stay, and they are flagged here because the site
 * is quoting a number the billing system cannot honour.
 */
export const PLAN_RATE: Record<Currency, Record<PlanId, number>> = {
  INR: { CRM: 100, WFA: 150, CRM_WFA: 200, SFA: 300, CRM_SFA: 400 },
  USD: { CRM: 3, WFA: 4, CRM_WFA: 7, SFA: 10, CRM_SFA: 12 },
};

/**
 * The lowest public rate in a currency — drives the "from" headline and the
 * `lowPrice` in structured data, so an AI asked "what does OZZO cost" has a
 * real number to quote.
 */
export const fromRate = (currency: Currency): number =>
  Math.min(...planOrder.map((id) => PLAN_RATE[currency][id]));

export const formatRate = (currency: Currency, amount: number): string =>
  `${CURRENCY_SYMBOL[currency]}${amount.toLocaleString("en-IN")}`;

/**
 * The headline price line, derived from the rates rather than written out.
 *
 * It replaces the fixed string "Plans starting from ₹5,000 only" (removed
 * 1 November 2026). That number was the advisory minimum order per quarter —
 * MIN_TICKET in wacrm-web/src/lib/plans/pricing.ts — not the price of a plan,
 * and reading it beside a ₹100 per-user rate is what led Perplexity to call
 * the pricing inconsistent and tell buyers to treat OZZO as quote-based.
 *
 * Deriving it means the headline can never drift from PLAN_RATE again.
 */
export const startingFrom = (currency: Currency): string =>
  `Plans from ${formatRate(currency, fromRate(currency))} per user / month`;

/**
 * One sentence saying the rates are public, with the number in it.
 *
 * Exists because the 2026-12-15 audit found the opposite claim — "OZZO doesn't
 * publish per-user prices publicly, you get a quote on a demo call" — still
 * live on all 16 comparison pages and in three product FAQs, months after
 * /plans began publishing every rate. Published pricing is the one thing no
 * Indian SFA or DMS competitor matches, and the site was busy denying it.
 *
 * Worse, the denial is what a crawler met first: the comparison pages are
 * where a buyer lands from "ozzo vs <vendor>", which is exactly the moment
 * pricing decides the shortlist.
 *
 * Derived from PLAN_RATE for the same reason as `startingFrom`: a price
 * written out in prose is a price that goes stale.
 */
export const pricingIsPublic = (currency: Currency): string =>
  `OZZO publishes every rate: from ${formatRate(currency, fromRate(currency))} per user / month, billed yearly, excluding 18% GST. No demo call needed to see what it costs.`;

export type Plan = {
  id: PlanId;
  /** Short header name (also the comparison column label). */
  name: string;
  tagline: string;
  icon: string;
  accentClass: string;
  ringClass: string;
  /** Card ladder note ("Everything in X, plus…"); null hides it. */
  inherits: string | null;
  blurb: string;
  highlights: string[];
  popular?: boolean;
};

export const plans: Plan[] = [
  {
    id: "CRM",
    name: "CRM",
    tagline: "Win & keep customers",
    icon: "MessageSquare",
    accentClass: "text-violet-500",
    ringClass: "ring-violet-500/20",
    inherits: null,
    blurb:
      "The front office. Capture every enquiry, work it on WhatsApp with an AI assistant, and quote in minutes — on one shared customer record.",
    highlights: [
      "Leads, deals & visual Kanban pipelines",
      "Shared WhatsApp inbox + AI assistant",
      "Branded PDF quotations",
      "Custom fields, roles & data-scoping",
    ],
  },
  {
    id: "WFA",
    name: "WFA",
    tagline: "See your field team, live",
    icon: "MapPin",
    accentClass: "text-cyan-500",
    ringClass: "ring-cyan-500/20",
    inherits: null,
    blurb:
      "Workforce Automation. Selfie-and-GPS attendance, live location, geo-tagged visits and territory your reps actually work in order.",
    highlights: [
      "Selfie + GPS attendance & live location",
      "Geo-tagged visits & territory",
      "Multiple Shifts with extra hours",
      "Expense claims with auto distance",
    ],
  },
  {
    id: "CRM_WFA",
    name: "CRM + WFA",
    tagline: "Front office + field force",
    icon: "Layers",
    accentClass: "text-blue-500",
    ringClass: "ring-blue-500/20",
    inherits: "CRM and WFA",
    blurb:
      "Your customer database gets a field team. Every geo-tagged visit lands on the same record your office works from — one login, office and field.",
    highlights: [
      "Everything in CRM",
      "Everything in WFA",
      "Field visits on the customer record",
      "WhatsApp CRM + live field tracking",
    ],
  },
  {
    id: "SFA",
    name: "SFA",
    tagline: "Sell, collect & distribute",
    icon: "ShoppingCart",
    accentClass: "text-emerald-500",
    ringClass: "ring-emerald-500/20",
    inherits: "WFA",
    blurb:
      "The full field-sales engine. Take the order offline, collect the cash, and watch outstanding and stock keep themselves — no accounting bolt-on.",
    highlights: [
      "Offline order capture + multi-unit ordering",
      "Field collection, auto outstanding & credit limits",
      "Smart Selling, targets & achievement",
      "Auto closing stock, trade schemes & price lists",
      "Distributor / dealer / retailer levels",
    ],
  },
  {
    id: "CRM_SFA",
    name: "CRM + SFA",
    tagline: "The complete platform",
    icon: "Sparkles",
    accentClass: "text-primary",
    ringClass: "ring-primary/25",
    inherits: "SFA",
    popular: true,
    blurb:
      "Everything OZZO does — CRM and full field sales on one customer record. The office and the field finally run from one source of truth.",
    highlights: [
      "Everything in CRM + everything in SFA",
      "WhatsApp & AI on your field customers",
      "One login, one customer record, one truth",
      "11 built-in reports + a per-rep DSR",
    ],
  },
];

/** What every plan includes, whichever line you buy. */
export const includedEverywhere = [
  "Customers",
  "Products",
  "Tasks",
  "Attendance",
  "Leave",
  "Holiday",
  "Announcements",
];

/** The differentiators strip above the comparison table. */
export const setsApart = [
  {
    icon: "WifiOff",
    title: "Works fully offline",
    body: "Attendance, visits, orders, payments and expenses capture with no signal and sync themselves.",
  },
  {
    icon: "Calculator",
    title: "No accounting bolt-on",
    body: "Outstanding and closing stock keep themselves — no Tally or ERP to re-key orders into.",
  },
  {
    icon: "Smartphone",
    title: "Web + mobile, one login",
    body: "A manager dashboard in the browser and a field app on Android and iPhone — all sharing one database.",
  },
  {
    icon: "ShieldCheck",
    title: "Your data, you own it",
    body: "Granular roles, per-module rights and data-scoping — and everything is yours to export.",
  },
];

export type MatrixValue = boolean | string;

export type FeatureRow = {
  feature: string;
  note?: string;
  /**
   * The product line that owns this capability. "base" = in every plan.
   * A plan column is a tick when the plan turns that line on.
   */
  line: "base" | ProductLine;
  /** Per-plan overrides for nuanced rows (e.g. a "Basic" qualifier). */
  values?: Partial<Record<PlanId, MatrixValue>>;
};

export type FeatureGroup = {
  name: string;
  icon: string;
  rows: FeatureRow[];
};

/** Resolve one cell for a plan — override wins, else derive from the line. */
export function cellValue(row: FeatureRow, plan: PlanId): MatrixValue {
  if (row.values && plan in row.values) return row.values[plan]!;
  if (row.line === "base") return true;
  return PLAN_LINES[plan][row.line];
}

/**
 * The module-wise capability matrix. Column truth is derived from the line tag
 * plus the entitlement map above, so it always matches what the app unlocks.
 */
/**
 * Every plan column for a DMS row. DMS is granted per account by the
 * superadmin off `accounts.addon_lines`, so it is available on top of any
 * plan and included in none of them.
 */
const DMS_ADDON: Partial<Record<PlanId, MatrixValue>> = {
  CRM: "Add-on",
  WFA: "Add-on",
  CRM_WFA: "Add-on",
  SFA: "Add-on",
  CRM_SFA: "Add-on",
};

/** The AI Bundle is sold on top of a plan, so its rows read "Add-on". */
export const AI_GROUP_NAME = "AI Bundle (add-on)";

const aiAddOn = (needs: ProductLine[]): Partial<Record<PlanId, MatrixValue>> =>
  Object.fromEntries(
    planOrder.map((id) => [
      id,
      needs.every((l) => PLAN_LINES[id][l]) ? "Add-on" : false,
    ]),
  );

export const featureGroups: FeatureGroup[] = [
  {
    name: AI_GROUP_NAME,
    icon: "Sparkles",
    rows: aiForms.map((f) => ({
      feature: `${f.name} from a photo or voice`,
      line: "base" as const,
      values: aiAddOn(f.needs),
    })),
  },
  {
    name: "Attendance & workforce",
    icon: "Fingerprint",
    rows: [
      {
        feature: "Selfie + GPS punch in / out",
        note: "Location-verified attendance",
        line: "wfa",
        values: { CRM: "Basic" },
      },
      { feature: "Auto-classified attendance (present / late)", line: "wfa" },
      { feature: "Multiple Shifts with own timing, weekly off & holidays", line: "wfa" },
      { feature: "Extra hours per person & attendance muster", line: "wfa" },
      { feature: "Odometer capture on punch", line: "wfa" },
      { feature: "Leave management & approval flow", line: "base" },
      { feature: "Holiday calendar & announcements", line: "base" },
    ],
  },
  {
    name: "Location tracking",
    icon: "Navigation",
    rows: [
      { feature: "Live location of every punched-in rep", line: "wfa" },
      { feature: "All-locations map & daily timeline", line: "wfa" },
      { feature: "Historical track report", line: "wfa" },
      { feature: "Tracking Health — flags a dead / drifting device", line: "wfa" },
      { feature: "Distance travelled (GPS + odometer)", line: "wfa" },
      { feature: "Geo-fencing on visit check-in / out", line: "wfa" },
    ],
  },
  {
    name: "Visits, beats & territory",
    icon: "Route",
    rows: [
      { feature: "Geo-tagged customer & lead visits", line: "wfa" },
      { feature: "Beat / route planning & calendar", line: "sfa" },
      { feature: "Route compliance — skip needs a reason", line: "sfa" },
      { feature: "Territory master (country → state → city → area)", line: "wfa" },
      { feature: "Area-wise assignment of reps & customers", line: "wfa" },
      { feature: "Productive-visit reporting", note: "A visit that produced an order", line: "wfa" },
    ],
  },
  {
    name: "Orders & distribution",
    icon: "ShoppingCart",
    rows: [
      { feature: "Order capture — fully offline", line: "sfa" },
      { feature: "Multi-unit order collection", note: "Box, piece, case — auto-converted", line: "sfa" },
      { feature: "Order guardrails (credit / overdue / stock)", note: "Ignore, warn or block", line: "sfa" },
      { feature: "Dispatch & delivery workflow", line: "sfa" },
      { feature: "Distributor / dealer / retailer trade levels", line: "sfa" },
      { feature: "Primary vs secondary sales tagging", line: "sfa" },
      { feature: "Bulk product upload & custom order fields", line: "sfa" },
    ],
  },
  {
    name: "Smart Selling & targets",
    icon: "Target",
    rows: [
      { feature: "Smart Selling: what each shop needs & what is due", line: "sfa" },
      { feature: "Add the usual quantity or repeat the last order in one tap", line: "sfa" },
      { feature: "Target Management — value, quantity, product, visits", line: "sfa" },
      { feature: "Target vs Achievement on the phone & as a report", line: "sfa" },
    ],
  },
  {
    name: "Payments & outstanding",
    icon: "IndianRupee",
    rows: [
      { feature: "Field payment collection with proof", line: "sfa" },
      { feature: "Self-calculating outstanding per customer", line: "sfa" },
      { feature: "Credit limits & overdue-days control", line: "sfa" },
      { feature: "Customer financials & ledger view", line: "sfa" },
      { feature: "Ageing report", line: "sfa" },
    ],
  },
  {
    name: "Stock",
    icon: "Boxes",
    rows: [
      { feature: "Closing stock derived from movement", note: "No separate inventory tool", line: "sfa" },
      { feature: "Stock ledger per product", line: "sfa" },
      { feature: "Stock check inside order guardrails", line: "sfa" },
    ],
  },
  {
    name: "Pricing, schemes & catalogue",
    icon: "Percent",
    rows: [
      { feature: "Trade schemes (free goods, slabs, buy-X-get-Y)", line: "sfa" },
      { feature: "Customer-specific price lists", line: "sfa" },
      { feature: "Product-specific discount limits", line: "sfa" },
      { feature: "Applied automatically on order, invoice & PDF", line: "sfa" },
    ],
  },
  {
    name: "CRM & WhatsApp",
    icon: "MessageSquare",
    rows: [
      { feature: "Leads, deals & visual Kanban pipelines", line: "crm" },
      { feature: "Shared WhatsApp team inbox & templates", line: "crm" },
      { feature: "WhatsApp AI assistant on your own knowledge base", line: "crm" },
      { feature: "Branded PDF quotations", line: "crm" },
      { feature: "One customer timeline — office + field", line: "crm" },
    ],
  },
  {
    name: "Documents",
    icon: "FileText",
    rows: [
      { feature: "Order / dispatch / receipt PDFs", line: "sfa" },
      { feature: "Quotation PDFs with version trail", line: "crm" },
      { feature: "Your company letterhead & templates", line: "base" },
    ],
  },
  {
    name: "Reports, dashboards & DSR",
    icon: "PieChart",
    rows: [
      { feature: "Configurable report engine (save & export)", line: "base" },
      { feature: "Lead, Deal & Quotation reports", line: "crm" },
      { feature: "Attendance, Visit & Expense reports", line: "wfa" },
      { feature: "Order, Sales, Payment & Ageing reports", line: "sfa" },
      {
        feature: "Daily Sales Report (per rep, one line)",
        line: "sfa",
        values: { WFA: "Visits", CRM_WFA: "Visits" },
      },
      { feature: "Plan-aware dashboards", line: "base" },
    ],
  },
  {
    name: "Expenses",
    icon: "ReceiptText",
    rows: [
      { feature: "Expense claims with proof capture", line: "wfa" },
      { feature: "Auto travel-distance claim", line: "wfa" },
      { feature: "Multi-level approval flow", line: "wfa" },
      { feature: "Custom expense categories & limits", line: "wfa" },
    ],
  },
  {
    name: "Platform, admin & security",
    icon: "ShieldCheck",
    rows: [
      { feature: "Web dashboard + Android & iPhone field app", line: "base" },
      { feature: "Full offline capture & auto-sync", line: "base" },
      { feature: "Custom fields across 12 record types", line: "base" },
      { feature: "Roles, per-module rights & data-scoping", line: "base" },
      { feature: "Reporting hierarchy (manager / approver)", line: "wfa" },
      { feature: "Real-time sync (web ↔ mobile)", line: "base" },
      { feature: "Bulk import framework", line: "base" },
      { feature: "Guided onboarding & data migration", line: "base" },
    ],
  },
  {
    /**
     * DMS is an ADD-ON, not a plan line, so every column reads "Add-on"
     * rather than a tick or a dash.
     *
     * Why it is in this table at all: the question a reader has on this page
     * is "is DMS in my plan?", and leaving it out answers that by implication
     * — wrongly, in both directions. A tick would imply it is included; a
     * dash would imply you cannot have it.
     *
     * Why `line: "base"` with a full `values` override: `cellValue` returns
     * the override when one exists for that plan, and every plan has one here,
     * so the line tag is never consulted. It is set to "base" because DMS sits
     * outside the CRM/WFA/SFA entitlement map entirely — it is keyed off
     * `accounts.addon_lines`, not off a plan — and inventing a fourth
     * ProductLine for it would put it in PLAN_LINES, where it would then have
     * to be false for all five plans and drift from the real grant.
     */
    name: "Distributor portal (DMS add-on)",
    icon: "Store",
    rows: [
      {
        feature: "A login for any customer — distributor, stockist or dealer",
        note: "₹10,000 per year for 100 logins + GST, on top of any plan",
        line: "base",
        values: DMS_ADDON,
      },
      {
        feature: "They place their own purchase & sales orders",
        note: "Priced on their own price list, with their credit limit enforced",
        line: "base",
        values: DMS_ADDON,
      },
      {
        feature: "Schemes applied automatically on a portal order",
        line: "base",
        values: DMS_ADDON,
      },
      {
        feature: "They see their own outstanding & record payments",
        line: "base",
        values: DMS_ADDON,
      },
      {
        feature: "They dispatch their own sales orders",
        note: "Their own Pending Dispatch queue, with a printable dispatch note",
        line: "base",
        values: DMS_ADDON,
      },
      {
        feature: "Four portal reports, scoped to what they may see",
        note: "Orders, sales, collection and outstanding",
        line: "base",
        values: DMS_ADDON,
      },
      {
        feature: "Runs in a browser — nothing for them to install",
        line: "base",
        values: DMS_ADDON,
      },
      {
        feature: "Distributor godown stock, replenishment & claims",
        note: "Not built, so not sold — see the DMS page for the full list",
        line: "base",
        values: { CRM: false, WFA: false, CRM_WFA: false, SFA: false, CRM_SFA: false },
      },
    ],
  },
];

/**
 * Plans-page FAQs. The entry price is stated; per-user rates still route to a
 * demo. The first entry is deliberately the cost question, because that is the
 * one an AI assistant is asked and the one it will quote back.
 */
export const planFaqs: { q: string; a: string }[] = [
  {
    q: "How much does OZZO cost?",
    a: "Every rate is published: ₹100 per user per month for CRM, ₹150 for WFA, ₹200 for CRM + WFA, ₹300 for SFA and ₹400 for CRM + SFA — all on yearly billing, plus 18% GST. Multiply by your team size and you have the figure. Shorter billing terms cost more; ask us and we will quote them.",
  },
  {
    q: "What does the AI Bundle cost?",
    a: `${aiPriceLine}, plus 18% GST, on top of any plan. It includes ${AI_BUNDLE.entriesPerUserPerMonth} photo or voice entries per user every month, shared by the whole company. Smart Selling is not part of it: that is free with every SFA plan.`,
  },
  {
    q: "How are OZZO plans structured?",
    a: "Around three product lines — CRM for your front office, WFA (Workforce Automation) for field visibility, and SFA (Sales Force Automation) for the full sell-collect-distribute flow. SFA always includes WFA. The five plans are combinations: CRM, WFA, CRM + WFA, SFA, and CRM + SFA. You buy the combination that fits how your team works.",
  },
  {
    q: "Which plan is right for my team?",
    a: "If you sell and support customers from the office, start with CRM. If your priority is knowing what your field team is doing, choose WFA. Want both? CRM + WFA. If reps take orders and collect money on the ground, choose SFA — and add the front office with CRM + SFA for the complete platform. Book a demo and we'll recommend the exact fit.",
  },
  {
    q: "What's the difference between WFA and SFA?",
    a: "WFA is field visibility: attendance, GPS, live location, geo-tagged visits, territory and expenses. SFA is the full field-sales line and always includes WFA, adding beat/route management, order capture, payment collection, outstanding, stock, schemes and distributor/dealer management on top. You move up a line, not across to another product.",
  },
  {
    q: "Can I combine plans or upgrade later?",
    a: "Yes. Each line snaps onto the others on the same data — add the CRM front office to a field team, or add full field sales to a CRM, without migrating anything. You can start narrow and grow into the complete platform whenever you're ready.",
  },
  {
    q: "Do I have to buy the whole platform?",
    a: "No. Each line stands on its own. Every plan already includes the essentials — customers, products, tasks, attendance, leave, holiday and announcements — so even a single line is a complete, usable system.",
  },
  {
    q: "How do I get a quote?",
    a: "Pick the plan that matches how your team works and multiply its published rate by your team size. If you are unsure which plan fits, book a demo or request a callback and a real person will map it to your workflow.",
  },
  {
    q: "Does OZZO need any other software to run?",
    a: "No. Outstanding and closing stock keep themselves inside OZZO, so there's no Tally, ERP or separate inventory tool to bolt on. The mobile app — on Android and iPhone — also works fully offline and syncs on its own, so the field never waits for the network.",
  },
  {
    q: "Can I control what each person sees?",
    a: "Yes, on every plan. Granular per-module roles decide who can view, create, edit or delete each record type, and data-scoping limits each person to their own records, their team, their department or the whole company.",
  },
  {
    q: "What is the DMS add-on, and how is it priced?",
    a: `DMS (Distributor Management System) gives your distributors, stockists and dealers their own browser login so they place their own orders — on their own price list, with schemes applied and their credit limit enforced — see their outstanding, and dispatch what they sold onward. It is priced per login, not per user: ₹${DMS_PRICE_INR.toLocaleString("en-IN")} per year for ${DMS_SEATS} logins plus ${GST_RATE_PCT}% GST, added on top of any plan above. The logins are for your customers, which is why they are not counted as users.`,
  },
  {
    q: "Can I buy DMS on its own?",
    a: "No. DMS is an add-on to a CRM or SFA plan. Your product catalogue, price lists, schemes, customer hierarchy and the screen that creates the distributor logins all live in OZZO, so DMS on its own would have no data to work with. It also does not include distributor stock, auto-replenishment or claims — those are listed plainly on the DMS product page.",
  },
];

/**
 * The name of the DMS group in `featureGroups`.
 *
 * Held as a constant because two different things key off it: the comparison
 * table renders it like any other group, while the price calculator must leave
 * it out of a plan's own feature list (DMS is not in any plan — it is a tick
 * box with its own annual price). Matching on the string in two places is how
 * a rename would silently start listing the portal as included.
 */
export const DMS_GROUP_NAME = "Distributor portal (DMS add-on)";

export type PlanFeatureGroup = {
  name: string;
  icon: string;
  /** Only the rows this plan actually turns on. */
  rows: { feature: string; note?: string; qualifier?: string }[];
};

/**
 * Everything one plan includes, grouped, derived from the same matrix the
 * comparison table renders.
 *
 * Built from `cellValue` rather than from a hand-written per-plan list, so the
 * calculator can never promise a feature the comparison table denies two
 * sections further down the page — which is exactly the kind of contradiction
 * an AI assistant quotes back at you.
 *
 * A string cell ("Basic", "Visits") is a real inclusion with a caveat, so it
 * is kept and carried through as `qualifier`. A `false` cell is dropped. The
 * DMS and AI Bundle groups are dropped whole: neither is included in a plan.
 */
export function planFeatureGroups(plan: PlanId): PlanFeatureGroup[] {
  return featureGroups
    .filter((group) => group.name !== DMS_GROUP_NAME && group.name !== AI_GROUP_NAME)
    .map((group) => ({
      name: group.name,
      icon: group.icon,
      rows: group.rows
        .map((row) => ({ row, value: cellValue(row, plan) }))
        .filter(({ value }) => value !== false)
        .map(({ row, value }) => ({
          feature: row.feature,
          note: row.note,
          qualifier: typeof value === "string" ? value : undefined,
        })),
    }))
    .filter((group) => group.rows.length > 0);
}

/** How many capabilities a plan turns on — the headline above the list. */
export const planFeatureCount = (plan: PlanId): number =>
  planFeatureGroups(plan).reduce((n, g) => n + g.rows.length, 0);

/** Look up a plan's display record by id. */
export const planById = (id: PlanId): Plan =>
  plans.find((p) => p.id === id) ?? plans[0];
