/**
 * Every indexable URL on the site, in one place.
 *
 * WHY THIS EXISTS: sitemap.ts and llms.txt/route.ts each used to keep their
 * own hand-written list of pages, and they drifted. The 2026-10-25 audit
 * caught llms.txt missing all five /alternatives pages, the /fmcg-software
 * pillar and five of the six sector hubs — the newest, highest-intent
 * commercial pages were exactly the ones an AI engine could not see. The
 * sitemap had its own gap: /cookie-policy, linked from the footer of every
 * page, was never listed.
 *
 * Both files now derive from `siteRoutes()`, so a new page added here reaches
 * the sitemap AND llms.txt at once. A page cannot be in one and missing from
 * the other, which is a structural guarantee rather than a rule someone has
 * to remember.
 *
 * ADDING A PAGE: add it to `staticRoutes` below (or to the data file its
 * group is generated from) and both consumers pick it up.
 */
import type { MetadataRoute } from "next";
import { getAllPosts } from "./blog";
import { comparisons } from "./comparisons";
import { industries } from "./industries";
import { sectors } from "./sectors";
import { alternativesPages } from "./alternatives";
import { CHECKED_ON_ISO } from "./best-tracking-apps";

type Freq = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

export type RouteGroup =
  | "core"
  | "legal"
  | "blog"
  | "alternatives"
  | "compare"
  | "sector"
  | "industry";

/** The day these pages were really rewritten for OZZO AI. Change a page's date
 * only when its content changes, never on every deploy. */
const AI_LAUNCH = new Date("2026-12-28T00:00:00Z");

/** The day the AI Bundle got a price per plan, credits and top-ups. */
const AI_PRICES = new Date("2026-12-28T08:00:00Z");

export type SiteRoute = {
  path: string;
  priority: number;
  freq: Freq;
  /**
   * Only set where we track a genuine edit date. See the note in
   * `sitemap.ts` — stamping every URL with the build time tells Google that
   * every page changed on every deploy, which is false.
   */
  lastModified?: Date;
  group: RouteGroup;
  /** Human label, used in the generated page index in llms.txt. */
  label: string;
};

const staticRoutes: SiteRoute[] = [
  { path: "/", lastModified: AI_LAUNCH, priority: 1, freq: "weekly", group: "core", label: "Home" },
  { path: "/products", lastModified: AI_LAUNCH, priority: 0.9, freq: "weekly", group: "core", label: "Products overview" },
  // Workforce Automation is a tier of SFA, not a product, so
  // /products/wfa permanently redirects and is not listed here.
  { path: "/products/crm", lastModified: AI_PRICES, priority: 0.9, freq: "weekly", group: "core", label: "CRM" },
  { path: "/products/sfa", lastModified: AI_PRICES, priority: 0.9, freq: "weekly", group: "core", label: "Sales Force Automation (SFA)" },
  // The third product. DMS is an ADD-ON to a CRM or SFA plan rather than a
  // standalone purchase, but it is a product page in its own right because
  // "distributor management system" is a search people make by name.
  { path: "/products/dms", lastModified: AI_LAUNCH, priority: 0.9, freq: "weekly", group: "core", label: "Distributor Management System (DMS)" },
  { path: "/ai", lastModified: AI_PRICES, priority: 0.9, freq: "weekly", group: "core", label: "OZZO AI: voice and photo entry" },
  { path: "/plans", lastModified: AI_PRICES, priority: 0.9, freq: "weekly", group: "core", label: "Plans & packages" },
  // Hub for the site's primary target term. The 27 industry pages that
  // mention "salesman location tracking" all link up to this page.
  {
    path: "/salesman-location-tracking-software", lastModified: AI_LAUNCH,
    priority: 0.9,
    freq: "monthly",
    group: "core",
    label: "Salesman location tracking software",
  },
  // Neutral "best X" list. Buyers and AI assistants look for this format.
  {
    path: "/best-salesman-tracking-apps-india", lastModified: new Date(`${CHECKED_ON_ISO}T00:00:00Z`),
    priority: 0.9,
    freq: "monthly",
    group: "core",
    label: "Best salesman tracking apps in India (8 apps compared)",
  },
  // Category pillar for the site's strongest non-brand search theme.
  { path: "/fmcg-software", lastModified: AI_LAUNCH, priority: 0.9, freq: "monthly", group: "core", label: "FMCG software (category guide)" },
  // Category pillar for "distributor management software" — a phrase this site
  // declared as a target keyword in layout.tsx, on /fmcg-software and on 16
  // industry and sector pages while NO page owned it. Same failure, and same
  // fix, as /fmcg-software and /whatsapp-crm below.
  {
    path: "/distributor-management-software", lastModified: AI_LAUNCH,
    priority: 0.9,
    freq: "monthly",
    group: "core",
    label: "Distributor management software (features and price)",
  },
  // The one category no large Indian SFA vendor can claim — a shared WhatsApp
  // inbox and an AI knowledge-base assistant on the same customer record as
  // the leads, deals and quotations. See docs/SEO-STRATEGY.md section B4.
  { path: "/whatsapp-crm", lastModified: AI_LAUNCH, priority: 0.9, freq: "monthly", group: "core", label: "WhatsApp CRM (category guide)" },
  { path: "/compare", priority: 0.8, freq: "weekly", group: "core", label: "Compare (OZZO vs alternatives)" },
  { path: "/alternatives", priority: 0.8, freq: "weekly", group: "core", label: "Alternatives to the tools you are shortlisting" },
  { path: "/industries", priority: 0.8, freq: "weekly", group: "core", label: "Industries" },
  { path: "/blog", priority: 0.7, freq: "weekly", group: "core", label: "Blog" },
  { path: "/book-demo", priority: 0.8, freq: "monthly", group: "core", label: "Book a demo" },
  { path: "/about", priority: 0.7, freq: "monthly", group: "core", label: "About OZZO and its founder" },
  { path: "/contact", priority: 0.7, freq: "monthly", group: "core", label: "Contact" },
  { path: "/privacy", lastModified: AI_LAUNCH, priority: 0.3, freq: "yearly", group: "legal", label: "Privacy Policy" },
  { path: "/terms", priority: 0.3, freq: "yearly", group: "legal", label: "Terms of Service" },
  // Footer-linked on every page, so it was always crawlable — it was simply
  // missing from the sitemap until the 2026-10-25 audit.
  { path: "/cookie-policy", priority: 0.3, freq: "yearly", group: "legal", label: "Cookie Policy" },
];

/** Every indexable URL, in the order the sitemap should list them. */
export function siteRoutes(): SiteRoute[] {
  const blog: SiteRoute[] = getAllPosts().map((post) => ({
    path: `/blog/${post.slug}`,
    priority: 0.6,
    freq: "monthly",
    lastModified: new Date(`${post.date}T00:00:00`),
    group: "blog",
    label: post.title,
  }));

  // "<Competitor> alternatives" — same buyer intent as /compare, without our
  // brand name in the query, which is the version people actually search.
  const alternatives: SiteRoute[] = alternativesPages.map((p) => ({
    path: `/alternatives/${p.slug}`,
    priority: 0.8,
    freq: "monthly",
    group: "alternatives",
    label: `${p.target} alternatives`,
  }));

  const compare: SiteRoute[] = comparisons.map((c) => ({
    path: `/compare/${c.slug}`,
    priority: 0.75,
    freq: "monthly",
    group: "compare",
    label: `OZZO vs ${c.competitor}`,
  }));

  // Sector overview pages (parent-category hubs above the sub-industries).
  const sector: SiteRoute[] = sectors.map((s) => ({
    path: `/industries/${s.slug}`,
    priority: 0.8,
    freq: "monthly",
    group: "sector",
    label: s.name,
  }));

  const industry: SiteRoute[] = industries.map((i) => ({
    path: `/industries/${i.slug}`,
    priority: 0.75,
    freq: "monthly",
    group: "industry",
    label: i.name,
  }));

  return [...staticRoutes, ...blog, ...alternatives, ...compare, ...sector, ...industry];
}

/** Routes in one group, for the grouped index in llms.txt. */
export function routesInGroup(group: RouteGroup): SiteRoute[] {
  return siteRoutes().filter((r) => r.group === group);
}
