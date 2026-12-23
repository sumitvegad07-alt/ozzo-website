import { describe, expect, it } from "vitest";

import { CANDIDATES_PER_DAY, pickCandidates } from "../../src/lib/social-candidates";
import type { PublishedRecord } from "../../src/lib/social-rotation";
import type { SocialTopic } from "../../src/lib/social-schema";

/** A topic carrying only the fields the picker actually reads. */
function topic(
  id: string,
  line: SocialTopic["line"],
  sourceScript = "B1",
): SocialTopic {
  return {
    id,
    line,
    template: "question-card",
    sourceScript,
    headline: "h",
    subhead: "s",
    data: {},
    expect: {},
    caption: { lead: "l", body: "b", cta: "c", link: "/" },
    hashtags: { linkedin: [], facebook: [], instagram: [] },
    altText: "a",
  };
}

describe("pickCandidates", () => {
  it("returns three candidates, all from the same product line", () => {
    // "Show me another" must mean another way of saying the SAME thing, not a
    // different product — otherwise the button quietly undoes the rotation's
    // no-third-consecutive-line rule.
    const bank = [
      topic("sfa-1", "SFA"),
      topic("sfa-2", "SFA"),
      topic("sfa-3", "SFA"),
      topic("crm-1", "CRM"),
    ];

    const out = pickCandidates(bank, []);

    expect(out.map((t) => t.id)).toEqual(["sfa-1", "sfa-2", "sfa-3"]);
  });

  it("never offers a topic that has already been published", () => {
    const bank = [topic("sfa-1", "SFA"), topic("sfa-2", "SFA"), topic("sfa-3", "SFA")];
    const history: PublishedRecord[] = [
      { topicId: "sfa-2", line: "SFA", sourceScript: "B1", date: "2026-12-01" },
    ];

    const out = pickCandidates(bank, history);

    expect(out.map((t) => t.id)).not.toContain("sfa-2");
  });

  it("returns fewer than three when the line is nearly spent", () => {
    // The day still ships — one candidate, no alternates — and the page tells
    // him there is nothing else for this line. An imperfect rotation beats a
    // silent day.
    const bank = [topic("sfa-1", "SFA"), topic("crm-1", "CRM"), topic("crm-2", "CRM")];

    const out = pickCandidates(bank, []);

    expect(out).toHaveLength(1);
    expect(out[0].id).toBe("sfa-1");
  });

  it("returns nothing when the whole bank is spent", () => {
    const bank = [topic("sfa-1", "SFA")];
    const history: PublishedRecord[] = [
      { topicId: "sfa-1", line: "SFA", sourceScript: "B1", date: "2026-12-01" },
    ];

    expect(pickCandidates(bank, history)).toEqual([]);
  });

  it("never returns the same topic twice", () => {
    const bank = [topic("sfa-1", "SFA"), topic("sfa-2", "SFA"), topic("sfa-3", "SFA")];

    const ids = pickCandidates(bank, []).map((t) => t.id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  it("honours the rotation rules for slot 0", () => {
    // Two CRM days running, so rule 3 blocks a third. Slot 0 must not be CRM,
    // and the alternates follow slot 0's line rather than reintroducing it.
    const bank = [topic("crm-1", "CRM"), topic("sfa-1", "SFA"), topic("sfa-2", "SFA")];
    const history: PublishedRecord[] = [
      { topicId: "crm-a", line: "CRM", sourceScript: "B1", date: "2026-12-02" },
      { topicId: "crm-b", line: "CRM", sourceScript: "B2", date: "2026-12-01" },
    ];

    const out = pickCandidates(bank, history);

    expect(out[0].line).toBe("SFA");
    expect(out.every((t) => t.line === "SFA")).toBe(true);
  });

  it("never offers more than CANDIDATES_PER_DAY, however big the line", () => {
    const bank = Array.from({ length: 12 }, (_, i) => topic(`sfa-${i}`, "SFA"));

    expect(pickCandidates(bank, [])).toHaveLength(CANDIDATES_PER_DAY);
  });

  it("does not mutate the bank or the history it was given", () => {
    // The caller passes socialTopics itself, the module-level bank. Sorting or
    // splicing it in place would reorder the editorial running order for every
    // later call in the same process.
    const bank = [topic("sfa-1", "SFA"), topic("sfa-2", "SFA"), topic("crm-1", "CRM")];
    const history: PublishedRecord[] = [
      { topicId: "old", line: "DMS", sourceScript: "B9", date: "2026-11-01" },
    ];
    const bankBefore = bank.map((t) => t.id);
    const historyBefore = history.length;

    pickCandidates(bank, history);

    expect(bank.map((t) => t.id)).toEqual(bankBefore);
    expect(history).toHaveLength(historyBefore);
  });
});
