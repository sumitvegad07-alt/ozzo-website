import { join } from "node:path";
import { renderTopic } from "./render";
import type { SocialTopic } from "../../src/lib/social-schema";

const stub = {
  sourceScript: "C1-take-an-order",
  caption: { lead: "L.", body: "b", cta: "c", link: "/products/sfa" },
  hashtags: { linkedin: ["#A","#B","#C"], facebook: ["#A","#B","#C","#D","#E"], instagram: ["#A","#B","#C"] },
  altText: "a",
};

// Every list carries a glyph name: the templates DRAW these, they do not
// print sentences. Icon names come from templates/_icons.html.
const items = [
  { icon: "box", name: "Pipe clamp 2in", qty: 24, amount: 1680 },
  { icon: "box", name: "PVC elbow 1in", qty: 50, amount: 1250 },
  { icon: "box", name: "Teflon tape", qty: 60, amount: 900 },
  { icon: "box", name: "Brass nipple", qty: 18, amount: 666 },
];

const cases: SocialTopic[] = [
  { ...stub, id: "t-product-surface", line: "SFA", template: "product-surface",
    headline: "The order is in the system before he leaves the shop.",
    subhead: "Order punching · Customer rate applied · Stock checked live",
    data: { shopName: "Gujarat Hardware Centre", repName: "Nilesh Joshi", repNote: "Rajkot beat · Tuesday",
            items, total: 4496, moneyLine: "₹2,31,200 collected today" },
    expect: { items: 4, total: 4496 } },

  { ...stub, id: "t-live-beat", line: "SFA", template: "live-beat",
    headline: "Nine shops planned. Four done by lunch.",
    subhead: "His beat, his orders, his collection — on one screen.",
    data: { town: "Rajkot", streets: ["GONDAL RD","KALAWAD RD","YAGNIK RD","AJI RING RD","150 FT RD","MAVDI"],
            repName: "Rajesh Patel", repNote: "Rajkot beat · Tuesday", stops: 9, done: 4,
            shopName: "Gujarat Hardware Centre", items, moneyLine: "₹2,31,200 collected today" },
    expect: { stops: 9, done: 4 } },

  { ...stub, id: "t-day-report", line: "SFA", template: "day-report",
    headline: "Six men. Fifty-two visits. One report at 6pm.",
    subhead: "Nobody built this by hand on Sunday.",
    data: { reps: 6, visits: 52, orders: 33, collected: 231200, moneyLine: "₹2,31,200 collected today",
      rows: [
        { name: "Rajesh Patel", visits: 9, orders: 6, collected: 48200 },
        { name: "Nilesh Joshi", visits: 10, orders: 7, collected: 52400 },
        { name: "Amit Shah", visits: 8, orders: 5, collected: 31600 },
        { name: "Kiran Desai", visits: 9, orders: 6, collected: 39800 },
        { name: "Mehul Trivedi", visits: 8, orders: 4, collected: 27300 },
        { name: "Jatin Vora", visits: 8, orders: 5, collected: 31900 },
      ] },
    expect: { reps: 6, visits: 52, orders: 33, collected: 231200 } },

  { ...stub, id: "t-before-after", line: "CRM", template: "before-after",
    sourceScript: "A6-whatsapp-and-excel", caption: { lead: "L.", body: "b", cta: "c", link: "/whatsapp-crm" },
    headline: "WhatsApp and Excel, or one app.",
    subhead: "How an order reaches your office today.",
    data: { beforeTitle: "WhatsApp + Excel", afterTitle: "OZZO",
      before: [
        { icon: "camera", text: "Photo of the order" },
        { icon: "note", text: "Typed again at night" },
        { icon: "call", text: "Rate by phone call" },
        { icon: "question", text: "Stock guessed" },
      ],
      after: [
        { icon: "phone", text: "Punched at the counter" },
        { icon: "cloud", text: "In the system" },
        { icon: "tag", text: "His own rate" },
        { icon: "check", text: "Stock shown live" },
      ],
      beforePoints: 4, afterPoints: 4, columnsEqual: 1,
      repName: "Rajesh Patel", repNote: "Rajkot beat · Tuesday" },
    expect: { beforePoints: 4, afterPoints: 4, columnsEqual: 1 } },

  { ...stub, id: "t-question-card", line: "SFA", template: "question-card",
    sourceScript: "C13-why-cant-my-rep-see-this",
    headline: "His rights decide it, not the app.",
    subhead: "Rights · Territory · Hierarchy",
    data: { question: "Why can't my rep see this customer?",
      answerPoints: [
        { icon: "pin", text: "Not his assigned area" },
        { icon: "key", text: "Right not held by his role" },
        { icon: "users", text: "Below the owner in hierarchy" },
      ],
      answerPointsCount: 3, repName: "Rajesh Patel", repNote: "Field sales rep" },
    expect: { answerPointsCount: 3 } },

  { ...stub, id: "t-switch-on", line: "WFA", template: "switch-on",
    sourceScript: "B9-switch-on-what-you-paid-for", caption: { lead: "L.", body: "b", cta: "c", link: "/plans" },
    headline: "You paid for it. Switch it on.",
    subhead: "Settings · Plan features",
    data: { featureCount: 6, on: 4,
      features: [
        { icon: "phone", name: "Order punching", on: true },
        { icon: "pin", name: "Live tracking", on: true },
        { icon: "wallet", name: "Payment collection", on: true },
        { icon: "map", name: "Beat plans", on: true },
        { icon: "file", name: "Expense claims", on: false },
        { icon: "tag", name: "Price lists", on: false },
      ], repName: "Rajesh Patel", repNote: "Rajkot beat" },
    expect: { featureCount: 6, on: 4 } },
];

(async () => {
  let bad = 0;
  for (const t of cases) {
    try {
      await renderTopic(t, { date: "2026-12-22", outDir: join(__dirname, "..", "..", ".social-preview"), templateDir: join(__dirname, "templates") });
      console.log("OK   " + t.template);
    } catch (e) { bad++; console.error("FAIL " + t.template + "\n" + (e as Error).message); }
  }
  process.exit(bad ? 1 : 0);
})();
