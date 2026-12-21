import { describe, expect, it } from "vitest";
import { buildCaption, buildLink } from "../../src/lib/social-caption";
import type { SocialTopic } from "../../src/lib/social-schema";

const topic: SocialTopic = {
  id: "sfa-beat-coverage",
  line: "SFA",
  template: "live-beat",
  sourceScript: "C6-plan-a-beat",
  headline: "Nine stops planned. Four done by lunch.",
  subhead: "Rajesh Patel, Rajkot beat",
  data: { stops: 9, done: 4 },
  expect: { stops: 9, done: 4 },
  caption: {
    lead: "A beat plan in a field sales app shows outlet coverage as it happens.",
    body: "Rajesh had nine outlets on today's beat plan. By lunch, four were done.",
    cta: "See how beat plans work",
    link: "/products/sfa",
  },
  hashtags: {
    linkedin: ["#FieldSales", "#SFA", "#BeatPlan"],
    facebook: ["#FieldSales", "#SFA", "#BeatPlan", "#SalesmanTracking", "#OutletCoverage"],
    instagram: ["#FieldSales", "#SFA", "#BeatPlan"],
  },
  altText: "A map of nine shop stops on a salesman's beat, four marked done.",
};

describe("buildLink", () => {
  it("tags the link with the platform so GA4 can attribute it", () => {
    expect(buildLink(topic, "linkedin")).toBe(
      "https://ozzo.co.in/products/sfa?utm_source=linkedin&utm_medium=social&utm_campaign=daily",
    );
  });
});

describe("buildCaption", () => {
  it("opens with the keyword lead, never the hook", () => {
    // Google often takes the first sentence as the search-result title.
    for (const p of ["linkedin", "facebook", "instagram"] as const) {
      expect(buildCaption(topic, p).startsWith(topic.caption.lead)).toBe(true);
    }
  });

  it("puts facebook hashtags in the caption body", () => {
    expect(buildCaption(topic, "facebook")).toContain("#OutletCoverage");
  });

  it("keeps instagram hashtags OUT of the caption, for the first comment", () => {
    const ig = buildCaption(topic, "instagram");
    expect(ig).not.toContain("#BeatPlan");
  });

  it("includes the cta and the tagged link on every platform", () => {
    for (const p of ["linkedin", "facebook", "instagram"] as const) {
      const text = buildCaption(topic, p);
      expect(text).toContain(topic.caption.cta);
      expect(text).toContain(`utm_source=${p}`);
    }
  });

  it("gives instagram a shorter caption than linkedin", () => {
    expect(buildCaption(topic, "instagram").length).toBeLessThan(
      buildCaption(topic, "linkedin").length,
    );
  });
});
