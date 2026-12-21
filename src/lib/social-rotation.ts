import type { ProductLine, SocialTopic } from "./social-schema";

export type PublishedRecord = {
  topicId: string;
  line: ProductLine;
  sourceScript: string;
  date: string; // YYYY-MM-DD
};

/** An "A" script is a positioning post — what OZZO is, for strangers. */
const isAseries = (sourceScript: string) => /^A\d/.test(sourceScript);

const A_SERIES_EVERY_DAYS = 14;
const MAX_CONSECUTIVE_SAME_LINE = 2;

function byDateDesc(history: PublishedRecord[]): PublishedRecord[] {
  return [...history].sort((a, b) => b.date.localeCompare(a.date));
}

/**
 * The next topic to draw, or null when the bank is spent.
 *
 * Rules, in priority order:
 *   1. Never repeat a published topic.
 *   2. If no A-series post has run in 14 days, force one.
 *   3. Don't run the same product line a third day running.
 *   4. Otherwise take the first unused entry — bank order IS the editorial order.
 *
 * Rules 2 and 3 are preferences, not laws. If honouring them would mean posting
 * nothing, we post anyway: an imperfect rotation beats a silent day.
 */
export function pickNext(
  bank: SocialTopic[],
  history: PublishedRecord[],
): SocialTopic | null {
  const used = new Set(history.map((h) => h.topicId));
  const unused = bank.filter((t) => !used.has(t.id));
  if (unused.length === 0) return null;

  const recent = byDateDesc(history);

  const lastA = recent.find((h) => isAseries(h.sourceScript));
  const daysSinceA = lastA
    ? Math.round((Date.now() - Date.parse(lastA.date)) / 86_400_000)
    : Number.POSITIVE_INFINITY;
  if (daysSinceA >= A_SERIES_EVERY_DAYS) {
    const a = unused.find((t) => isAseries(t.sourceScript));
    if (a) return a;
  }

  const lastTwo = recent.slice(0, MAX_CONSECUTIVE_SAME_LINE);
  const blockedLine =
    lastTwo.length === MAX_CONSECUTIVE_SAME_LINE &&
    lastTwo.every((h) => h.line === lastTwo[0].line)
      ? lastTwo[0].line
      : null;

  return unused.find((t) => t.line !== blockedLine) ?? unused[0];
}

/** Backs the "Show me another" button: same line, or nothing. */
export function nextForLine(
  bank: SocialTopic[],
  history: PublishedRecord[],
  line: ProductLine,
): SocialTopic | null {
  const used = new Set(history.map((h) => h.topicId));
  return bank.find((t) => t.line === line && !used.has(t.id)) ?? null;
}
