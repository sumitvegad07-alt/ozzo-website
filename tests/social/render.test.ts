import { describe, expect, it } from "vitest";
import { join } from "node:path";
import { HEIGHT, JPEG_QUALITY, WIDTH, outputName, renderTopic } from "../../scripts/social/render";
import type { SocialTopic } from "../../src/lib/social-schema";

const topic = { id: "sfa-beat-coverage" } as SocialTopic;

describe("render constants", () => {
  it("is exactly 1080x1350 — the widest Facebook serves, in the tallest feed shape", () => {
    expect([WIDTH, HEIGHT]).toEqual([1080, 1350]);
  });

  it("writes JPEG quality 92, because Instagram rejects PNG", () => {
    expect(JPEG_QUALITY).toBe(92);
  });
});

describe("outputName", () => {
  it("is dated and slugged, and always .jpg", () => {
    expect(outputName(topic, "2026-12-22")).toBe("2026-12-22-sfa-beat-coverage.jpg");
  });
});

describe("the layout gates bite", () => {
  const templateDir = join(__dirname, "..", "..", "scripts", "social", "templates");
  const outDir = join(__dirname, "..", "..", ".social-preview");

  const base = {
    line: "SFA",
    sourceScript: "C1-take-an-order",
    caption: { lead: "L.", body: "b", cta: "c", link: "/products/sfa" },
    hashtags: { linkedin: ["#A", "#B", "#C"], facebook: ["#A", "#B", "#C", "#D", "#E"], instagram: ["#A", "#B", "#C"] },
    altText: "a",
  } as const;

  const features = [
    { name: "Order punching", on: true },
    { name: "Live tracking", on: true },
    { name: "Beat plans", on: false },
  ];

  it(
    "a headline long enough to run to three lines does not collide with the card",
    async () => {
      const t = {
        ...base,
        id: "gate-long-headline",
        template: "switch-on",
        headline: "You already paid for every one of these, so switch them on today.",
        subhead: "Settings · Plan features · Every module you are entitled to",
        data: { features, featureCount: 3, on: 2 },
        expect: { featureCount: 3, on: 2 },
      } as unknown as SocialTopic;

      await expect(renderTopic(t, { date: "2026-12-22", outDir, templateDir })).resolves.toContain(".jpg");
    },
    120_000,
  );

  it(
    "refuses an image whose count contradicts its own headline",
    async () => {
      const t = {
        ...base,
        id: "gate-wrong-count",
        template: "switch-on",
        headline: "Four modules on.",
        subhead: "Settings · Plan features",
        // The picture draws three features. The headline claims four.
        data: { features, featureCount: 4, on: 2 },
        expect: { featureCount: 4, on: 2 },
      } as unknown as SocialTopic;

      await expect(renderTopic(t, { date: "2026-12-22", outDir, templateDir })).rejects.toThrow(
        /picture contradicts headline/,
      );
    },
    120_000,
  );
});
