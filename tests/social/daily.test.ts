import { describe, expect, it } from "vitest";

import { buildRow, istDate, storagePath } from "../../scripts/social/daily";
import { socialTopics } from "../../src/lib/social-topics";

describe("istDate", () => {
  it("is the IST date, not the UTC one", () => {
    // 22:30 UTC on the 23rd is 04:00 IST on the 24th. A job stamping the UTC
    // date would file the post under yesterday.
    expect(istDate(new Date("2026-12-23T22:30:00Z"))).toBe("2026-12-24");
  });

  it("is still yesterday's IST date just before 18:30 UTC", () => {
    expect(istDate(new Date("2026-12-23T18:29:00Z"))).toBe("2026-12-23");
  });

  it("rolls over exactly at 18:30 UTC", () => {
    expect(istDate(new Date("2026-12-23T18:30:00Z"))).toBe("2026-12-24");
  });

  it("matches UTC at the job's own run time", () => {
    // The cron fires at 02:30 UTC = 08:00 IST, the same calendar day.
    expect(istDate(new Date("2026-12-24T02:30:00Z"))).toBe("2026-12-24");
  });

  it("handles a year boundary", () => {
    expect(istDate(new Date("2026-12-31T20:00:00Z"))).toBe("2027-01-01");
  });
});

describe("storagePath", () => {
  it("puts the day's images in a folder of their own", () => {
    expect(storagePath("2026-12-24", "stock-shown-live")).toBe(
      "2026-12-24/stock-shown-live.jpg",
    );
  });
});

describe("buildRow", () => {
  const topic = socialTopics[0];

  it("carries a caption for each platform", () => {
    const row = buildRow(topic, 0, "2026-12-24");

    expect(row.caption_li).toContain("ozzo.co.in");
    expect(row.caption_fb).toContain("utm_source=facebook");
    expect(row.caption_ig.length).toBeGreaterThan(0);
  });

  it("tags each caption's link with its own platform", () => {
    // One shared link would make every click look like it came from Facebook.
    const row = buildRow(topic, 0, "2026-12-24");

    expect(row.caption_li).toContain("utm_source=linkedin");
    expect(row.caption_ig).toContain("utm_source=instagram");
  });

  it("starts pending, at the slot it was given", () => {
    const row = buildRow(topic, 2, "2026-12-24");

    expect(row.status).toBe("pending");
    expect(row.slot).toBe(2);
    expect(row.scheduled_for).toBe("2026-12-24");
  });

  it("points at the image this job will upload", () => {
    const row = buildRow(topic, 0, "2026-12-24");

    expect(row.image_path).toBe(storagePath("2026-12-24", topic.id));
  });

  it("copies the alt text, which is free indexed text", () => {
    const row = buildRow(topic, 0, "2026-12-24");

    expect(row.alt_text).toBe(topic.altText);
    expect(row.alt_text.length).toBeGreaterThan(0);
  });

  it("writes only columns the social_posts table actually has", () => {
    // The two repos share no TypeScript. A column invented here is rejected by
    // PostgREST at 8am, in a job nobody is watching, so the key list is pinned.
    const row = buildRow(topic, 0, "2026-12-24");

    expect(Object.keys(row).sort()).toEqual(
      [
        "alt_text",
        "caption_fb",
        "caption_ig",
        "caption_li",
        "image_path",
        "line",
        "scheduled_for",
        "slot",
        "status",
        "template",
        "topic_id",
      ].sort(),
    );
  });

  it("records the line and template so the review page can label the post", () => {
    const row = buildRow(topic, 0, "2026-12-24");

    expect(row.line).toBe(topic.line);
    expect(row.template).toBe(topic.template);
  });
});
