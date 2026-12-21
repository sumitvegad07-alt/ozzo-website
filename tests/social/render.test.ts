import { describe, expect, it } from "vitest";
import { HEIGHT, JPEG_QUALITY, WIDTH, outputName } from "../../scripts/social/render";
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
