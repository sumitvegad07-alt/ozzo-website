import { describe, expect, it } from "vitest";
import { socialTopicSchema, type SocialTopic } from "../../src/lib/social-schema";

const valid: SocialTopic = {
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
    body: "Rajesh had nine outlets on today's beat plan.",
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

describe("socialTopicSchema", () => {
  it("accepts a complete topic", () => {
    expect(socialTopicSchema.parse(valid)).toEqual(valid);
  });

  it("rejects an empty alt text, because alt text is free indexed text", () => {
    const bad = { ...valid, altText: "" };
    expect(() => socialTopicSchema.parse(bad)).toThrow(/altText/);
  });

  it("rejects an unknown template", () => {
    const bad = { ...valid, template: "fancy-new-thing" };
    expect(() => socialTopicSchema.parse(bad)).toThrow();
  });

  it("rejects an id that is not kebab-case, because it is used as a filename", () => {
    const bad = { ...valid, id: "SFA Beat Coverage" };
    expect(() => socialTopicSchema.parse(bad)).toThrow(/id/);
  });

  it("rejects a link that is not site-relative", () => {
    const bad = { ...valid, caption: { ...valid.caption, link: "https://example.com" } };
    expect(() => socialTopicSchema.parse(bad)).toThrow(/link/);
  });
});
