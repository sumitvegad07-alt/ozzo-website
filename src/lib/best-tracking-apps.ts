import { aiLanguages, aiPriceLine } from "./ai-features";
import { PLAN_RATE, formatRate } from "./plans";

/**
 * Content for /best-salesman-tracking-apps-india.
 *
 * WHERE THE FACTS COME FROM: each vendor's own website, read on CHECKED_ON.
 * We have not used the other apps, and the page says so. "Not stated" means the
 * pages we read did not say it. Never turn "not stated" into "no".
 *
 * RULES: OZZO is one entry, labelled as ours, with a real limitation. No
 * competitor prices (they change) and no links out to competitors.
 *
 * TO UPDATE: re-read the vendor sites, edit here, then change both dates.
 */
export const CHECKED_ON = "28 December 2026";
export const CHECKED_ON_ISO = "2026-12-28";

const NS = "Not stated";

export type TrackingApp = {
  name: string;
  group: string;
  bestFor: string;
  good: string;
  watchOut: string;
  compareSlug?: string;
  isOzzo?: boolean;
  facts: {
    ai: string;
    live: string;
    attendance: string;
    orders: string;
    payments: string;
    crm: string;
    offline: string;
    price: string;
    trial: string;
  };
};

export const factColumns: { key: keyof TrackingApp["facts"]; label: string }[] = [
  { key: "ai", label: "AI features" },
  { key: "live", label: "Live location" },
  { key: "attendance", label: "Attendance" },
  { key: "orders", label: "Order booking" },
  { key: "payments", label: "Payment collection" },
  { key: "crm", label: "CRM or leads" },
  { key: "offline", label: "Works offline" },
  { key: "price", label: "Price on website" },
  { key: "trial", label: "Free trial" },
];

export const trackingApps: TrackingApp[] = [
  {
    name: "Unolo",
    group: "Tracking first",
    bestFor: "Teams that mainly need location, attendance and proof of visits",
    good: "Real-time location, selfie attendance that can be locked to a place, geo-verified client visits and an order booking feature. It works offline.",
    watchOut:
      "We found no CRM of its own on the pages we read. It connects to outside CRMs such as Zoho CRM, so check the cost of both together.",
    compareSlug: "ozzo-vs-unolo",
    facts: { ai: "Face recognition for attendance", live: "Yes", attendance: "Selfie and geo-fence", orders: "Yes", payments: NS, crm: "Connects to other CRMs", offline: "Yes", price: "No amount seen", trial: "7 days" },
  },
  {
    name: "Lystloc",
    group: "Tracking first",
    bestFor: "Teams that want location, visit logs and a simple lead CRM from one company",
    good: "Live team location, location-based attendance and real-time visit logs, with a separate CRM product for capturing leads.",
    watchOut:
      "Orders sit in its separate CRM product, and we did not see payment collection from customers. Ask for a demo of both if your salesmen take orders.",
    facts: { ai: "AI in its CRM, route suggestions", live: "Yes", attendance: "Location-based", orders: "In its CRM", payments: NS, crm: "Yes", offline: "Yes", price: "No amount seen", trial: "7 days" },
  },
  {
    name: "FieldSense",
    group: "Tracking first",
    bestFor: "Very small teams that want to start free",
    good: "A free plan for up to 10 users, with prices for bigger teams shown on its website. It covers location, attendance, visits and expenses.",
    watchOut:
      "Order booking, payment collection and CRM are not mentioned on the pages we read. Its pricing page also lists a one-time setup fee.",
    compareSlug: "ozzo-vs-fieldsense",
    facts: { ai: NS, live: "Yes", attendance: "Yes", orders: NS, payments: NS, crm: NS, offline: "Yes", price: "Yes", trial: "Free for 10 users" },
  },
  {
    name: "TrackOlap",
    group: "Tracking with HR",
    bestFor: "Companies that want staff monitoring, HR and a sales CRM together",
    good: "Live location sits beside attendance, order booking, a sales CRM and a WhatsApp CRM. It suits a company tracking office staff as well as field staff.",
    watchOut:
      "We did not see trade schemes, price lists or automatic outstanding on its website. Ask about them if you sell through distributors.",
    compareSlug: "ozzo-vs-trackolap",
    facts: { ai: "Face recognition for attendance, work insights", live: "Yes", attendance: "Face and geo-fence", orders: "Yes", payments: "Payment follow-ups", crm: "Yes", offline: "Some features", price: "Yes", trial: "7 days" },
  },
  {
    name: "OZZO",
    group: "Tracking with sales",
    bestFor: "Small and mid-sized Indian companies whose salesmen also take orders and collect payments",
    good: `Selfie and GPS attendance, live location, geo-tagged visits and beat routes. The SFA plan adds offline orders and payment collection. OZZO AI fills orders, expenses and other forms from a photo or from speech in ${aiLanguages}; it is an optional add-on ${aiPriceLine}, plus GST. Prices are public: tracking is ${formatRate("INR", PLAN_RATE.INR.WFA)} and the full SFA plan ${formatRate("INR", PLAN_RATE.INR.SFA)} per user a month, billed yearly, plus 18% GST.`,
    watchOut:
      "OZZO is a young product, started in 2026, with few public reviews so far. It has no payroll and no AI shelf-photo checking. The CRM comes with the CRM plans, not with the tracking plan.",
    isOzzo: true,
    facts: { ai: `OZZO AI: fills forms by photo or voice in ${aiLanguages} (add-on)`, live: "Yes", attendance: "Selfie and geo-fence", orders: "Yes (SFA plan)", payments: "Yes (SFA plan)", crm: "Yes (CRM plans)", offline: "Yes", price: "Yes", trial: "7 days" },
  },
  {
    name: "Delta Sales App",
    group: "Tracking with sales",
    bestFor: "Manufacturers, wholesalers and distributors whose salesmen book orders",
    good: "Covers location during visits, attendance, beat plans, orders, payment collection and customer management, and it works offline.",
    watchOut:
      "You must contact the company for a price, and its website does not mention leads or deals.",
    compareSlug: "ozzo-vs-delta-sales-app",
    facts: { ai: NS, live: "Yes, during visits", attendance: "Yes", orders: "Yes", payments: "Yes", crm: "Customer management", offline: "Yes", price: "On request", trial: "Yes" },
  },
  {
    name: "Bizom",
    group: "For large brands",
    bestFor: "FMCG and consumer brands with 100 or more field users",
    good: "Selfie and GPS attendance, beat optimisation, orders with schemes and payment collection, all built for large distribution networks.",
    watchOut:
      "Its pricing page starts at 100 users and the price is on request, so it is a big step for a small company.",
    compareSlug: "ozzo-vs-bizom",
    facts: { ai: "Order suggestions, shelf photo checks", live: "GPS at visits; background optional", attendance: "Selfie and GPS", orders: "Yes", payments: "Yes", crm: "Lead management", offline: "Yes", price: "On request", trial: NS },
  },
  {
    name: "FieldAssist",
    group: "For large brands",
    bestFor: "FMCG and consumer brands that want market coverage and trade schemes managed closely",
    good: "Attendance, beat planning, orders and collections in its first plan, with route optimisation and scheme control in the higher ones. The app is built to work offline.",
    watchOut:
      "The price is on request. The pages we read talk about geo-verified visits rather than all-day live tracking.",
    compareSlug: "ozzo-vs-fieldassist",
    facts: { ai: "AI assistant, shelf photo checks, forecasts", live: "Geo-verified visits", attendance: "Yes", orders: "Yes", payments: "Yes", crm: "Lead tracking", offline: "Yes", price: "On request", trial: NS },
  },
];

export const quickPicks: { need: string; answer: string }[] = [
  { need: "Only location and attendance", answer: "Unolo or Lystloc" },
  { need: "Up to 10 people and no budget", answer: "FieldSense (free plan)" },
  { need: "Tracking, HR and staff monitoring", answer: "TrackOlap" },
  { need: "Tracking, orders, payments and a public price", answer: "OZZO" },
  { need: "Distributor team that books orders", answer: "Delta Sales App or OZZO" },
  { need: "Large FMCG brand, 100+ field users", answer: "Bizom or FieldAssist" },
];

export const buyingChecks: { title: string; body: string }[] = [
  { title: "Test it in your weakest signal area", body: "Send one salesman out for a full day. Check that the visits and orders made without internet reach the office later." },
  { title: "Look at the phone battery at 6 pm", body: "Every live tracking app uses battery. Try it on the cheapest phone in your team, not on the newest one." },
  { title: "Ask what happens after punch-out", body: "Tracking should stop when the working day ends. Tell your team this before you start, in writing." },
  { title: "Try to fake a visit", body: "Mark a visit from your home. If the app accepts it, ask how the location limit is switched on." },
  { title: "Ask for the full yearly cost", body: "Include GST, setup fee, minimum users and any second software you still need for orders or CRM." },
];

export const bestAppsFaqs: { q: string; a: string }[] = [
  {
    q: "Which salesman tracking apps have AI features?",
    a: `Several do, and the AI does different jobs. OZZO AI fills orders, expenses and other forms from a photo or from speech in ${aiLanguages}, as an optional add-on. TrackOlap and Unolo use face recognition for attendance. Bizom and FieldAssist check shelf photos and suggest orders or products. Lystloc has AI in its CRM.`,
  },
  {
    q: "Which is the best salesman tracking app in India?",
    a: "It depends on the job. For location and attendance only, look at Unolo or Lystloc. FieldSense has a free plan for up to 10 users. If salesmen also take orders and collect payments, compare OZZO and Delta Sales App. Large FMCG brands usually compare Bizom and FieldAssist.",
  },
  {
    q: "Is there a free salesman tracking app?",
    a: "Yes. FieldSense lists a free plan for up to 10 users. Unolo, Lystloc, TrackOlap and OZZO each offer a 7-day free trial, and Delta Sales App also has a free trial. Check what stays free after the trial ends.",
  },
  {
    q: "How much does a salesman tracking app cost in India?",
    a: `Many companies share the price only on request. FieldSense, TrackOlap and OZZO show prices on their websites. OZZO's rates are ${formatRate("INR", PLAN_RATE.INR.WFA)} per user a month for tracking and attendance, and ${formatRate("INR", PLAN_RATE.INR.SFA)} with orders and payment collection, billed yearly, plus 18% GST.`,
  },
  {
    q: "Can an employer track a salesman's location?",
    a: "Companies commonly track field staff during working hours. Tell the team clearly, take their consent, and track only between punch-in and punch-out. Rules can change, so ask your legal adviser about your own case.",
  },
  {
    q: "Do these apps work without internet?",
    a: "Unolo, Lystloc, FieldSense, OZZO, Delta Sales App, Bizom and FieldAssist say they work offline. TrackOlap mentions offline use for some features, so ask which ones.",
  },
];
