import { nextForLine, pickNext, type PublishedRecord } from "./social-rotation";
import type { SocialTopic } from "./social-schema";

/**
 * How many pictures the daily job draws. Slot 0 is the pick; 1 and 2 sit behind
 * "Show me another".
 *
 * Three, not one, because the review page cannot render. The renderer needs
 * Playwright and Chromium and lives in this repo; the review page is a separate
 * Next.js app on a separate Vercel project, where a serverless function cannot
 * drive a browser. So the alternates are drawn up front, at a cost of about
 * twenty seconds of a free CI minute each.
 */
export const CANDIDATES_PER_DAY = 3;

/**
 * Today's candidates, in slot order.
 *
 * Slot 0 obeys the full rotation (never repeat, force an A-series post every
 * fortnight, no third consecutive day on one product line). Slots 1 and 2 are
 * the next unused topics of SLOT 0'S OWN LINE — "Show me another" means another
 * way of saying the same thing, not a different product. That is what makes the
 * button safe to press: it cannot quietly undo the rotation's rule 3.
 *
 * Returns fewer than three when the line is nearly spent, and an empty array
 * when the bank is spent. Both are real states the page must show rather than
 * errors: an imperfect rotation beats a silent day, and a spent bank is a
 * message to the founder, not a crash.
 *
 * Pure. `bank` is `socialTopics` itself, the module-level editorial running
 * order, so nothing here may sort or splice it in place.
 */
export function pickCandidates(
  bank: SocialTopic[],
  history: PublishedRecord[],
): SocialTopic[] {
  const first = pickNext(bank, history);
  if (!first) return [];

  const chosen = [first];

  while (chosen.length < CANDIDATES_PER_DAY) {
    // Each alternate is chosen as if the ones before it were already spent, so
    // one topic can never occupy two slots.
    //
    // nextForLine reads ONLY topicId off these records, so `date` is a
    // placeholder standing in for "already taken" and no date rule sees it. If
    // nextForLine ever grows date-aware, this call has to be revisited —
    // hence the sentinel rather than a plausible-looking real date.
    const alreadyTaken: PublishedRecord[] = [
      ...history,
      ...chosen.map((t) => ({
        topicId: t.id,
        line: t.line,
        sourceScript: t.sourceScript,
        date: "9999-12-31",
      })),
    ];

    const alt = nextForLine(bank, alreadyTaken, first.line);
    if (!alt) break;
    chosen.push(alt);
  }

  return chosen;
}
