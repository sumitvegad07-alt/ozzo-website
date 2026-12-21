import { describe, expect, it } from "vitest";
import { pickNext, nextForLine, type PublishedRecord } from "../../src/lib/social-rotation";
import type { ProductLine, SocialTopic } from "../../src/lib/social-schema";

function topic(id: string, line: ProductLine, sourceScript = "C1-take-an-order"): SocialTopic {
  return {
    id,
    line,
    template: "product-surface",
    sourceScript,
    headline: "h",
    subhead: "s",
    data: {},
    expect: {},
    caption: { lead: "l", body: "b", cta: "c", link: "/plans" },
    hashtags: { linkedin: [], facebook: [], instagram: [] },
    altText: "a",
  };
}

function published(topicId: string, line: ProductLine, date: string, sourceScript = "C1-take-an-order"): PublishedRecord {
  return { topicId, line, sourceScript, date };
}

describe("pickNext", () => {
  it("returns null when every topic has been published", () => {
    const bank = [topic("a", "CRM")];
    expect(pickNext(bank, [published("a", "CRM", "2026-12-20")])).toBeNull();
  });

  it("never returns a topic already published", () => {
    const bank = [topic("a", "CRM"), topic("b", "SFA")];
    const next = pickNext(bank, [published("a", "CRM", "2026-12-20")]);
    expect(next?.id).toBe("b");
  });

  it("refuses a third consecutive day of the same line", () => {
    const bank = [topic("c3", "CRM"), topic("s1", "SFA")];
    const history = [
      published("c1", "CRM", "2026-12-19"),
      published("c2", "CRM", "2026-12-20"),
    ];
    expect(pickNext(bank, history)?.line).toBe("SFA");
  });

  it("forces an A-series post when none has run in fourteen days", () => {
    const bank = [topic("c9", "CRM"), topic("a1", "CRM", "A1-what-ozzo-is")];
    const history = Array.from({ length: 14 }, (_, i) =>
      published(`x${i}`, "SFA", `2026-12-${String(i + 1).padStart(2, "0")}`, "C1-take-an-order"),
    );
    expect(pickNext(bank, history)?.sourceScript).toBe("A1-what-ozzo-is");
  });

  it("falls back to any unused topic rather than returning null when a rule cannot be met", () => {
    // Only CRM topics are left and CRM ran twice. Posting beats not posting.
    const bank = [topic("c3", "CRM")];
    const history = [
      published("c1", "CRM", "2026-12-19"),
      published("c2", "CRM", "2026-12-20"),
    ];
    expect(pickNext(bank, history)?.id).toBe("c3");
  });
});

describe("nextForLine", () => {
  it("returns the next unused topic of that line only", () => {
    const bank = [topic("a", "CRM"), topic("b", "SFA"), topic("c", "SFA")];
    const next = nextForLine(bank, [published("b", "SFA", "2026-12-20")], "SFA");
    expect(next?.id).toBe("c");
  });

  it("returns null when that line has nothing left, rather than another line's post", () => {
    const bank = [topic("a", "CRM"), topic("b", "SFA")];
    expect(nextForLine(bank, [published("b", "SFA", "2026-12-20")], "SFA")).toBeNull();
  });
});
