import { describe, expect, it } from "vitest";
import { socialTopics } from "../../src/lib/social-topics";
import { pickNext, type PublishedRecord } from "../../src/lib/social-rotation";

/**
 * The bank and the rotation are tested apart from each other elsewhere. This
 * checks the thing that actually matters: run the real bank through the real
 * rotation, day after day, and see what a month of posts looks like.
 */
function run(days: number): PublishedRecord[] {
  const history: PublishedRecord[] = [];
  const start = Date.parse("2027-01-01");
  for (let i = 0; i < days; i++) {
    const pick = pickNext(socialTopics, history);
    if (!pick) break;
    history.push({
      topicId: pick.id,
      line: pick.line,
      sourceScript: pick.sourceScript,
      date: new Date(start + i * 86_400_000).toISOString().slice(0, 10),
    });
  }
  return history;
}

describe("a month of posting, from the real bank", () => {
  it("has enough topics for a full month without repeating", () => {
    const month = run(30);
    expect(month).toHaveLength(30);
    expect(new Set(month.map((h) => h.topicId)).size).toBe(30);
  });

  it("runs dry only after the whole bank is spent, and says so", () => {
    const all = run(socialTopics.length + 5);
    expect(all).toHaveLength(socialTopics.length);
    expect(pickNext(socialTopics, all)).toBeNull();
  });

  it("covers every product line within the first month", () => {
    const lines = new Set(run(30).map((h) => h.line));
    for (const line of ["CRM", "SFA", "DMS", "WFA", "FSM"]) {
      expect(lines).toContain(line);
    }
  });

  it("never runs one product line three days running", () => {
    const month = run(30);
    for (let i = 2; i < month.length; i++) {
      const three = [month[i - 2].line, month[i - 1].line, month[i].line];
      expect(new Set(three).size).toBeGreaterThan(1);
    }
  });

  it("no single line takes more than half the month", () => {
    // SFA is the flagship and should lead, but a month that is mostly one
    // line tells a stranger OZZO sells one thing.
    const month = run(30);
    const count = new Map<string, number>();
    for (const h of month) count.set(h.line, (count.get(h.line) ?? 0) + 1);
    for (const [, n] of count) expect(n).toBeLessThanOrEqual(15);
  });
});
