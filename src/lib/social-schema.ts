import { z } from "zod";

/**
 * The shape of one entry in the social topic bank.
 *
 * Same safety model as blog-topics.ts: a fixed, human-written queue means every
 * post still traces back to a decision someone made. Nothing here is generated.
 */

export const PRODUCT_LINES = ["CRM", "SFA", "DMS", "WFA", "FSM"] as const;
export type ProductLine = (typeof PRODUCT_LINES)[number];

export const TEMPLATE_NAMES = [
  "product-surface",
  "live-beat",
  "day-report",
  "before-after",
  "question-card",
  "switch-on",
] as const;
export type TemplateName = (typeof TEMPLATE_NAMES)[number];

/** Routes that exist on ozzo.co.in. A CTA may point nowhere else. */
export const VALID_CTA_ROUTES = [
  "/products/crm",
  "/products/sfa",
  "/products/dms",
  "/plans",
  "/whatsapp-crm",
  "/salesman-location-tracking-software",
  "/contact",
] as const;

/** These lines have no product page, so their posts link to /plans or /contact. */
export const LINE_WITHOUT_PRODUCT_PAGE = ["WFA", "FSM"] as const;

const kebab = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export const socialTopicSchema = z.object({
  id: z.string().regex(kebab, "id must be kebab-case: it becomes a filename"),
  line: z.enum(PRODUCT_LINES),
  template: z.enum(TEMPLATE_NAMES),
  sourceScript: z.string().min(1),
  headline: z.string().min(1),
  subhead: z.string().min(1),
  data: z.record(z.string(), z.unknown()),
  expect: z.record(z.string(), z.number()),
  caption: z.object({
    lead: z.string().min(1),
    body: z.string().min(1),
    cta: z.string().min(1),
    link: z
      .string()
      .startsWith("/", "link must be site-relative, so --check can verify it exists"),
  }),
  hashtags: z.object({
    linkedin: z.array(z.string().startsWith("#")),
    facebook: z.array(z.string().startsWith("#")),
    instagram: z.array(z.string().startsWith("#")),
  }),
  altText: z.string().min(1, "altText is free indexed text — never leave it empty"),
});

export type SocialTopic = z.infer<typeof socialTopicSchema>;
