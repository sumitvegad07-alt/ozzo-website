import type { SocialTopic } from "./social-schema";

/**
 * The approved topic bank for the daily social post.
 *
 * `scripts/social/render.ts` draws ONE post a day from here, in order, skipping
 * anything already published. It cannot invent a subject: when this list runs
 * out the job stops and opens a GitHub issue rather than producing filler.
 *
 * That restriction is the whole safety model, and it is the same one
 * blog-topics.ts uses. A fixed queue that a person wrote means every post still
 * traces back to a decision someone made. Adding a topic here IS the editorial
 * act.
 *
 * Every entry obeys the rules the founder set on 2026-10-12, after rejecting a
 * set of images that were charts about problems:
 *   - show a product surface, REDRAWN, never a live screenshot
 *   - put a named person with a drawn face in it
 *   - invent no numbers: `expect` is measured from the page, not asserted by hand
 *   - never show another line's screen on a line's post
 *
 * `caption.lead` is the FIRST sentence and carries the keywords, not the shock.
 * Google indexes public posts from professional accounts and often takes that
 * sentence as the result title. The image carries the hook instead.
 *
 * To add a topic: append. To retire one: delete it — published posts are
 * unaffected, because they live in the database, not here.
 */
export const socialTopics: SocialTopic[] = [
  {
    id: "sfa-beat-coverage",
    line: "SFA",
    template: "live-beat",
    sourceScript: "C6-plan-a-beat",
    headline: "Nine stops planned. Four done by lunch.",
    subhead: "His beat, his orders, his collection \u2014 on one screen.",
    data: {
      town: "Rajkot",
      streets: ["GONDAL RD", "KALAWAD RD", "YAGNIK RD", "AJI RING RD", "150 FT RD", "MAVDI"],
      repName: "Rajesh Patel",
      repNote: "Rajkot beat \u00b7 Tuesday",
      stops: 9,
      done: 4,
      shopName: "Gujarat Hardware Centre",
      items: [
        { name: "Pipe clamp 2in", qty: 24, amount: 1680 },
        { name: "PVC elbow 1in", qty: 50, amount: 1250 },
        { name: "Teflon tape", qty: 60, amount: 900 },
        { name: "Brass nipple", qty: 18, amount: 666 },
      ],
      moneyLine: "\u20b92,31,200 collected today",
    },
    expect: { stops: 9, done: 4 },
    caption: {
      lead: "A beat plan in a field sales app shows outlet coverage while the day is still running.",
      body:
        "Rajesh had nine outlets on today's beat. By lunch four were done, and his manager " +
        "could see which five were left without ringing him once.\n\n" +
        "That is the whole point of a beat plan: not watching a man, but knowing which shops " +
        "still have no one walking into them today.",
      cta: "See how beat plans work",
      link: "/products/sfa",
    },
    hashtags: {
      linkedin: ["#FieldSales", "#SalesForceAutomation", "#BeatPlan"],
      facebook: ["#FieldSales", "#SFA", "#BeatPlan", "#OutletCoverage", "#SalesmanTrackingApp"],
      instagram: ["#FieldSales", "#SFA", "#BeatPlan"],
    },
    altText:
      "A salesman's beat plan for Rajkot showing nine shop stops, four of them marked done by lunch.",
  },
  // Entries 2-30 are added in Task 8.
];
