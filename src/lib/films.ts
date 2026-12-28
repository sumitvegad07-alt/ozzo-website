/**
 * The films that open a page. Each has a wide and an upright cut with sound,
 * plus a still for both, in public/film/<id>-*.
 *
 * The big words are page text, not part of the picture, so they stay sharp and
 * fit every screen. Times are seconds in the film: re-time them when a film is
 * cut again. The source of the films is in
 * C:/Wacrm/docs/marketing/video/brand-film-3d/source.
 */
export type FilmId = "home" | "sfa" | "crm" | "dms" | "fmcg" | "tracking" | "whatsapp" | "all";

export type Film = {
  /** What happens in it, for screen readers. */
  alt: string;
  words: { from: number; to: number; text: string }[];
  /** The headline shows until, and again from, these times. */
  headlineUntil: number;
  headlineFrom: number;
};

/**
 * The page films share one rhythm: an opening, four scenes, the name. A line
 * break in a word applies on wide screens only, where the panels in the film
 * start a third of the way across.
 */
const scenes = (a: string, b: string, c: string, d: string) =>
  [a, b, c, d].map((text, i) => ({ from: 4.15 + i * 4, to: 7.75 + i * 4, text }));

export const FILMS: Record<FilmId, Film> = {
  home: {
    alt: "OZZO film: a spoken order fills a form on the phone and is booked, a photo of a handwritten order list becomes an order, routes light up a city and a sales target reaches 100%",
    words: [
      { from: 6.0, to: 7.7, text: "Say it." },
      { from: 10.5, to: 11.9, text: "Booked." },
      { from: 14.0, to: 15.8, text: "Sold." },
      { from: 16.5, to: 19.8, text: "Snap it." },
      { from: 23.0, to: 25.6, text: "Hit it." },
    ],
    headlineUntil: 5.7,
    headlineFrom: 28,
  },
  sfa: {
    alt: "OZZO SFA film: a day in the field, from the selfie punch-in and the route to a spoken order and a finished target",
    words: scenes("Punch in.", "Go.", "Sell.", "Win."),
    headlineUntil: 3.8,
    headlineFrom: 20.6,
  },
  crm: {
    alt: "OZZO CRM film: new leads arrive, a deal moves through the pipeline, a quotation goes out and every touch lands on one timeline",
    words: scenes("Catch it.", "Move it.", "Quote it.", "Win it."),
    headlineUntil: 3.8,
    headlineFrom: 20.6,
  },
  dms: {
    alt: "OZZO DMS film: a distributor places an order, the free box is added, the shop orders are dispatched and the balance is on screen",
    words: scenes("They\norder.", "Plus 1\nfree.", "Dispatched.", "All in\nview."),
    headlineUntil: 3.8,
    headlineFrom: 20.6,
  },
  fmcg: {
    alt: "OZZO for FMCG film: the app suggests what a shop needs, a scheme adds the free boxes, and sales are seen from company to distributor to shop",
    words: scenes("Every\nshop.", "Every\noffer.", "Every\nsale.", "On\ntarget."),
    headlineUntil: 3.8,
    headlineFrom: 20.6,
  },
  tracking: {
    alt: "OZZO location tracking film: people move on a live map, a day is replayed with kilometres and battery, visits are counted and a silent phone is flagged",
    words: scenes("Live.", "Every\nkm.", "Every\nvisit.", "You\nknow why."),
    headlineUntil: 3.8,
    headlineFrom: 20.6,
  },
  whatsapp: {
    alt: "OZZO WhatsApp CRM film: chats arrive in one shared inbox, an assistant answers from the company's own documents and the chat becomes a deal",
    words: scenes("One\ninbox.", "Answered.", "Real\ndeals.", "One\nrecord."),
    headlineUntil: 3.8,
    headlineFrom: 20.6,
  },
  all: {
    alt: "OZZO film: a deal moves to won in CRM, a spoken order is booked in SFA, a distributor places an order in DMS, and it all lands on one customer timeline",
    words: scenes("CRM.", "SFA.", "DMS.", "One\nrecord."),
    headlineUntil: 3.8,
    headlineFrom: 20.6,
  },
};
