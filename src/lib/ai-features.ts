/**
 * The AI Bundle and the other December 2026 features, in one place.
 *
 * Pages, FAQs, structured data and /llms.txt all read from here, so a price or
 * a limit is written once. Plan lines mirror the app (ai_bundle_reserve and
 * wacrm-web/src/lib/plans/catalog.ts).
 *
 * WORDING RULES
 *  - OZZO fills the form, the person checks it and presses Save. Never write
 *    that it saves by itself.
 *  - Never write "first AI SFA": other Indian products sell voice orders too.
 *  - Smart Selling works from the shop's past orders. It is free with SFA and
 *    is not part of the AI Bundle, so it is not called AI.
 *  - The WhatsApp AI assistant is a different feature, included in CRM.
 */
import type { ProductLine } from "./plans";

export type ClipId =
  | "order-voice"
  | "order-photo"
  | "expense-photo"
  | "expense-voice"
  | "customer-photo"
  | "lead-photo"
  | "quotation-photo"
  | "payment-voice"
  | "smart-selling"
  | "targets"
  | "shifts"
  | "live-field"
  | "visits"
  | "travel"
  | "feedback"
  | "tracking-health"
  | "navigate"
  | "route-plan"
  | "plan-actual"
  | "nearest"
  | "secondary-sales"
  | "expenses"
  | "products"
  | "leads"
  | "pipeline"
  | "quotation"
  | "timeline"
  | "inbox"
  | "assistant"
  | "chat-deal"
  | "dms-order"
  | "dms-customers"
  | "dms-dispatch"
  | "dms-balance";

/** Read out by screen readers. */
export const CLIP_ALT: Record<ClipId, string> = {
  "order-voice": "A spoken Hindi order fills the order form on the phone, and the order is booked",
  "order-photo": "A photo of a handwritten list fills the order form, and the order is booked",
  "expense-photo": "A photo of a petrol bill fills the expense form",
  "expense-voice": "A spoken sentence about petrol fills the expense form",
  "customer-photo": "A photo of a shop board fills the new customer form",
  "lead-photo": "A photo of a visiting card fills the new lead form",
  "quotation-photo": "A screenshot of a customer's message fills the quotation form",
  "payment-voice": "A spoken sentence about cash received fills the payment form",
  "smart-selling": "The order screen shows what a shop usually buys and what is due, and the usual quantity is added in one tap",
  targets: "A target ring fills to 100 percent while the salesman's targets move up on the phone",
  shifts: "Day, evening and night shifts take turns, each with its own times and extra hours",
  "live-field": "Four people move on a live map while the phone shows each one's battery, distance and visits",
  visits: "Shops on a route turn to visited, skipped or not visited, and the counts add up",
  travel: "A route draws itself on the map while the distance and the phone battery update",
  feedback: "A salesman picks a rating, adds a note and a shop photo, and the visit is saved",
  "tracking-health": "A phone with GPS turned off is flagged, and returns to healthy once it is fixed",
  navigate: "One tap on the map button beside a customer draws the way to the shop",
  "route-plan": "A route is set for each weekday and the whole month fills in",
  "plan-actual": "Planned stops on the left join the order they were really visited in, with one skipped",
  nearest: "The app points to the nearest shop still to visit, one after another",
  "secondary-sales": "Orders sort themselves into primary sales to the distributor and secondary sales to the shop",
  expenses: "Start and end kilometres work out the travel amount while other expenses are approved",
  products: "SFA, CRM and DMS take turns, each with its own screen on the phone",
  leads: "New leads arrive with their source and each one is given to a person",
  pipeline: "A deal card moves across the board from new to won while the phone shows its value",
  quotation: "Two products add up with tax on a quotation, and the PDF is ready",
  timeline: "A chat, call, visit, quotation and order line up on one customer timeline",
  inbox: "Customer messages land in one shared inbox and each gets a person who will reply",
  assistant: "A customer asks two questions and the assistant answers from the company price list",
  "chat-deal": "A customer message becomes a deal with a person, a follow-up and a quotation",
  "dms-order": "A distributor adds products on a laptop, the scheme adds free boxes and the order is placed",
  "dms-customers": "A distributor sees only their own shops",
  "dms-dispatch": "Four pending shop orders are dispatched one after another",
  "dms-balance": "Payments come in and the outstanding and credit used go down",
};

export type AiForm = {
  id: "order" | "expense" | "payment" | "customer" | "lead" | "quotation";
  name: string;
  /** Lines that must be on for this form to exist in the app. Empty = any plan. */
  needs: ProductLine[];
  plansLabel: string;
  photo: string;
  voice: string;
  clips: { id: ClipId; mode: "photo" | "voice"; line: string }[];
};

export const aiForms: AiForm[] = [
  {
    id: "order",
    name: "Order",
    needs: ["sfa"],
    plansLabel: "SFA",
    photo: "Handwritten list, WhatsApp screenshot",
    voice: "“8 peti sabun bhej do”",
    clips: [
      { id: "order-voice", mode: "voice", line: "Say the order." },
      { id: "order-photo", mode: "photo", line: "Snap the list." },
    ],
  },
  {
    id: "expense",
    name: "Expense",
    needs: ["wfa"],
    plansLabel: "WFA and SFA",
    photo: "Petrol, food or hotel bill",
    voice: "“Aaj petrol ke 350 rupees diye”",
    clips: [
      { id: "expense-photo", mode: "photo", line: "Snap the bill." },
      { id: "expense-voice", mode: "voice", line: "Say what you spent." },
    ],
  },
  {
    id: "payment",
    name: "Payment",
    needs: ["sfa"],
    plansLabel: "SFA",
    photo: "Cheque, UPI screenshot",
    voice: "“5,000 rupees cash mila”",
    clips: [{ id: "payment-voice", mode: "voice", line: "Say what you collected." }],
  },
  {
    id: "customer",
    name: "Customer",
    needs: [],
    plansLabel: "Every plan",
    photo: "Shop board, GST certificate",
    voice: "Shop name, area and number",
    clips: [{ id: "customer-photo", mode: "photo", line: "Snap the shop board." }],
  },
  {
    id: "lead",
    name: "Lead",
    needs: ["crm"],
    plansLabel: "CRM",
    photo: "Visiting card",
    voice: "Name, company and number",
    clips: [{ id: "lead-photo", mode: "photo", line: "Snap the visiting card." }],
  },
  {
    id: "quotation",
    name: "Quotation",
    needs: ["crm"],
    plansLabel: "CRM",
    photo: "Handwritten list, WhatsApp screenshot",
    voice: "Products and quantities",
    clips: [{ id: "quotation-photo", mode: "photo", line: "Snap the customer's message." }],
  },
];

/** The AI Bundle is a paid add-on to any plan. Change the price here only. */
export const AI_BUNDLE = {
  name: "AI Bundle",
  priceInr: 2000,
  entriesPerUserPerMonth: 150,
  maxVoiceSeconds: 60,
  languages: ["Hindi", "Gujarati", "English"],
} as const;

export const aiPriceLine = `₹${AI_BUNDLE.priceInr.toLocaleString("en-IN")} per user per year`;
export const aiLanguages = "Hindi, Gujarati and English";

export const aiFaqs: { q: string; a: string }[] = [
  {
    q: "What does the OZZO AI Bundle do?",
    a: "It fills forms from a photo or from speech in the OZZO SALES app. It works on six forms: order, quotation, expense, payment, customer and lead. OZZO fills the form, the person checks it and presses Save.",
  },
  {
    q: "Which languages does voice entry understand?",
    a: `${aiLanguages}. You can mix them in one sentence, the way people really speak.`,
  },
  {
    q: "Does the AI save anything on its own?",
    a: "No. It only fills the form. Anything it is not sure about is marked for checking, and nothing is saved until the person presses Save.",
  },
  {
    q: "How much does the AI Bundle cost?",
    a: `${aiPriceLine}, plus 18% GST, on top of your plan. It includes ${AI_BUNDLE.entriesPerUserPerMonth} photo or voice entries per user every month, shared by the whole company.`,
  },
  {
    q: "Does photo and voice entry work without internet?",
    a: "Reading a photo or a recording needs internet. Without a signal, the photo or recording waits on the phone and you read it later with one tap. Typing an order by hand works fully offline, as always.",
  },
  {
    q: "Can the AI change my prices?",
    a: "No. Prices, discounts and schemes always come from your own OZZO settings, never from the photo or the voice note.",
  },
];

export const newSfaFaqs: { q: string; a: string }[] = [
  {
    q: "Can a salesman book an order by voice or photo?",
    a: `Yes, with the AI Bundle. The salesman speaks in ${aiLanguages}, or takes a photo of a handwritten list, and OZZO fills the order. They check it and press Save. The bundle is ${aiPriceLine}.`,
  },
  {
    q: "What is Smart Selling?",
    a: "Smart Selling tells the salesman what a shop needs. From the shop's past orders, OZZO shows when the next order is due, which products it usually buys, how much, and whether its buying is going up or down. The usual quantity is added in one tap. It is free with every SFA plan.",
  },
  {
    q: "Can I set targets and see target vs achievement?",
    a: "Yes. Set monthly, quarterly or yearly targets on order value, quantity, a product, a category, delivered sales, secondary sales, visits and more. Each salesman sees their own progress on the phone's home screen, and managers get a Target vs Achievement report.",
  },
  {
    q: "Does OZZO support multiple shifts?",
    a: "Yes. Create as many shifts as you need, each with its own start and end time, break, grace time, weekly off and holiday list. Night shifts that end the next day are counted correctly, and extra hours are shown for each person.",
  },
];
