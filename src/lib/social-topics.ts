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
        { icon: "box", name: "Pipe clamp 2in", qty: 24, amount: 1680 },
        { icon: "box", name: "PVC elbow 1in", qty: 50, amount: 1250 },
        { icon: "box", name: "Teflon tape", qty: 60, amount: 900 },
        { icon: "box", name: "Brass nipple", qty: 18, amount: 666 },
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
  {
    id: "crm-whatsapp-and-excel",
    line: "CRM",
    template: "before-after",
    sourceScript: "A6-whatsapp-and-excel",
    headline: "WhatsApp and Excel, or one app.",
    subhead: "How an order reaches your office today.",
    data: {
      beforeTitle: "WhatsApp + Excel",
      afterTitle: "OZZO",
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
      beforePoints: 4,
      afterPoints: 4,
      columnsEqual: 1,
      repName: "Rajesh Patel",
      repNote: "Rajkot beat \u00b7 Tuesday",
    },
    expect: { beforePoints: 4, afterPoints: 4, columnsEqual: 1 },
    caption: {
      lead: "Most distributors run their orders on WhatsApp and Excel, and it works right up until it does not.",
      body:
        "The order arrives as a photo. Somebody types it in at night. The rate gets confirmed " +
        "by a phone call, and the stock is a guess.\n\n" +
        "None of those steps are wrong on their own. Together they are why your office is still " +
        "working at nine, and why a wrong rate is only found at billing.",
      cta: "See the WhatsApp CRM",
      link: "/whatsapp-crm",
    },
    hashtags: {
      linkedin: ["#WhatsAppCRM", "#Distribution", "#OrderManagement"],
      facebook: ["#WhatsAppCRM", "#CRM", "#Distributors", "#OrderPunching", "#SmallBusinessIndia"],
      instagram: ["#WhatsAppCRM", "#CRM", "#Distributors"],
    },
    altText:
      "A comparison showing an order reaching the office by WhatsApp and Excel in four slow steps, against the same order punched once in OZZO.",
  },
  {
    id: "sfa-order-at-the-counter",
    line: "SFA",
    template: "product-surface",
    sourceScript: "C1-take-an-order",
    headline: "The order is in the system before he leaves the shop.",
    subhead: "Order punching \u00b7 Customer rate applied \u00b7 Stock checked live",
    data: {
      shopName: "Shreeji Provision",
      repName: "Nilesh Joshi",
      repNote: "Rajkot beat \u00b7 Tuesday",
      items: [
        { icon: "box", name: "Refined oil 15L", qty: 6, amount: 9540 },
        { icon: "box", name: "Toor dal 5kg", qty: 10, amount: 6200 },
        { icon: "box", name: "Sugar 50kg", qty: 2, amount: 4100 },
        { icon: "box", name: "Tea 1kg", qty: 15, amount: 5250 },
      ],
      total: 25090,
      moneyLine: "\u20b925,090 in one minute",
    },
    expect: { items: 4, total: 25090 },
    caption: {
      lead: "In a field sales app, an order is punched at the counter rather than written down and typed again later.",
      body:
        "Nilesh is standing in Shreeji Provision. He picks the items, the customer's own price " +
        "list fills the rates, and the stock shows as he goes.\n\n" +
        "By the time he walks out, your office already has the order. Nobody will type it again " +
        "tonight, and nobody will argue about the rate at billing.",
      cta: "See order punching",
      link: "/products/sfa",
    },
    hashtags: {
      linkedin: ["#SalesForceAutomation", "#FieldSales", "#OrderPunching", "#SFA"],
      facebook: ["#SFA", "#FieldSales", "#OrderPunching", "#Distributors", "#SalesApp"],
      instagram: ["#SFA", "#FieldSales", "#OrderPunching"],
    },
    altText:
      "An order screen for Shreeji Provision showing four items and a total of 25,090 rupees, punched by the salesman at the counter.",
  },
  {
    id: "sfa-the-six-pm-report",
    line: "SFA",
    template: "day-report",
    sourceScript: "C10-build-the-report",
    headline: "Six men. Fifty-two visits. One report at 6pm.",
    subhead: "Nobody built this by hand on Sunday.",
    data: {
      reps: 6,
      visits: 52,
      orders: 33,
      collected: 231200,
      moneyLine: "\u20b92,31,200 collected today",
      rows: [
        { name: "Rajesh Patel", visits: 9, orders: 6, collected: 48200 },
        { name: "Nilesh Joshi", visits: 10, orders: 7, collected: 52400 },
        { name: "Amit Shah", visits: 8, orders: 5, collected: 31600 },
        { name: "Kiran Desai", visits: 9, orders: 6, collected: 39800 },
        { name: "Mehul Trivedi", visits: 8, orders: 4, collected: 27300 },
        { name: "Jatin Vora", visits: 8, orders: 5, collected: 31900 },
      ],
    },
    expect: { reps: 6, visits: 52, orders: 33, collected: 231200 },
    caption: {
      lead: "A sales force automation report is built from the day itself, not from what everybody remembers on Sunday.",
      body:
        "Six salesmen, fifty-two outlets covered, thirty-three orders, and what each of them " +
        "actually collected.\n\n" +
        "You are not reading this because somebody sat down and made it. You are reading it " +
        "because the work was recorded as it happened.",
      cta: "See the reports",
      link: "/products/sfa",
    },
    hashtags: {
      linkedin: ["#SalesForceAutomation", "#SalesReporting", "#FieldSales", "#SFA"],
      facebook: ["#SFA", "#SalesReport", "#FieldSales", "#Distributors", "#SalesmanTrackingApp"],
      instagram: ["#SFA", "#SalesReport", "#FieldSales"],
    },
    altText:
      "A day report listing six salesmen with their visits, orders and collections, totalling fifty-two visits and 2,31,200 rupees.",
  },
  {
    id: "wfa-switch-on-what-you-paid-for",
    line: "WFA",
    template: "switch-on",
    sourceScript: "B9-switch-on-what-you-paid-for",
    headline: "You paid for it. Switch it on.",
    subhead: "Settings \u00b7 Plan features",
    data: {
      featureCount: 6,
      on: 4,
      features: [
        { icon: "clock", name: "Punch in", on: true },
        { icon: "pin", name: "Live tracking", on: true },
        { icon: "calendar", name: "Leave requests", on: true },
        { icon: "map", name: "Beat plans", on: true },
        { icon: "wallet", name: "Expense claims", on: false },
        { icon: "shield", name: "Geo-fenced punch", on: false },
      ],
      repName: "Rajesh Patel",
      repNote: "Rajkot beat",
    },
    expect: { featureCount: 6, on: 4 },
    caption: {
      lead: "Most of what a workforce plan includes is sitting switched off in Settings.",
      body:
        "Expense claims, geo-fenced punch, leave approvals \u2014 they are in the plan you already " +
        "pay for, and they stay off until somebody turns them on.\n\n" +
        "It takes a minute. Open Settings, look down the list, and switch on the ones you " +
        "actually need.",
      cta: "See what each plan includes",
      link: "/plans",
    },
    hashtags: {
      linkedin: ["#WorkforceManagement", "#Attendance", "#FieldForce"],
      facebook: ["#WorkforceManagement", "#Attendance", "#FieldForce", "#EmployeeTracking", "#TeamManagement"],
      instagram: ["#WorkforceManagement", "#Attendance", "#FieldForce"],
    },
    altText:
      "A settings list of six workforce features with four switched on and two, expense claims and geo-fenced punch, still off.",
  },
  {
    id: "sfa-why-cant-my-rep-see-this",
    line: "SFA",
    template: "question-card",
    sourceScript: "C13-why-cant-my-rep-see-this",
    headline: "His rights decide it, not the app.",
    subhead: "Rights \u00b7 Territory \u00b7 Hierarchy",
    data: {
      question: "Why can't my rep see this customer?",
      answerPoints: [
        { icon: "pin", text: "Not his assigned area" },
        { icon: "key", text: "Right not held by his role" },
        { icon: "users", text: "Below the owner in hierarchy" },
      ],
      answerPointsCount: 3,
      repName: "Rajesh Patel",
      repNote: "Field sales rep",
    },
    expect: { answerPointsCount: 3 },
    caption: {
      lead: "When a salesman cannot see a customer in the app, it is almost never a fault.",
      body:
        "Three things decide what he sees: the areas he is assigned, the rights his role holds, " +
        "and where he sits in the hierarchy.\n\n" +
        "Check them in that order and you will find it every time. It is working exactly as " +
        "somebody set it up \u2014 the question is whether that is still what you want.",
      cta: "See how rights work",
      link: "/products/sfa",
    },
    hashtags: {
      linkedin: ["#SalesForceAutomation", "#FieldSales", "#SFA", "#DataSecurity"],
      facebook: ["#SFA", "#FieldSales", "#SalesApp", "#Distributors", "#TeamManagement"],
      instagram: ["#SFA", "#FieldSales", "#SalesApp"],
    },
    altText:
      "A card answering why a sales rep cannot see a customer, listing area assignment, role rights and hierarchy.",
  },
  {
    id: "dms-part-delivery",
    line: "DMS",
    template: "product-surface",
    sourceScript: "C2-part-delivery",
    headline: "Half the order went out. The other half is still owed.",
    subhead: "Part delivery \u00b7 Pending quantity \u00b7 Nothing written on a pad",
    data: {
      shopName: "Nilkanth Agency",
      repName: "Amit Shah",
      repNote: "Dispatch \u00b7 Rajkot godown",
      items: [
        { icon: "truck", name: "Cement 50kg", qty: 40, amount: 15200 },
        { icon: "truck", name: "Steel rod 8mm", qty: 25, amount: 18750 },
        { icon: "box", name: "Binding wire 25kg", qty: 4, amount: 6400 },
        { icon: "truck", name: "White cement", qty: 10, amount: 3900 },
      ],
      total: 44250,
      moneyLine: "\u20b944,250 dispatched today",
    },
    expect: { items: 4, total: 44250 },
    caption: {
      lead: "In a distribution management system, a part delivery leaves the balance open instead of closing the order.",
      body:
        "Four lines went out to Nilkanth Agency today. What was short stays on the order as " +
        "pending, against that shop, with the date it was promised.\n\n" +
        "That is the difference between a DMS and a delivery book. Nobody has to remember what " +
        "is still owed, because the order has not closed.",
      cta: "See the DMS",
      link: "/products/dms",
    },
    hashtags: {
      linkedin: ["#DistributionManagement", "#DMS", "#SupplyChain", "#Inventory"],
      facebook: ["#DMS", "#Distribution", "#Dispatch", "#Inventory", "#Distributors"],
      instagram: ["#DMS", "#Distribution", "#Inventory"],
    },
    altText:
      "A dispatch screen for Nilkanth Agency showing four delivered lines totalling 44,250 rupees, with the balance still open.",
  },
  {
    id: "crm-paid-but-outstanding-unchanged",
    line: "CRM",
    template: "question-card",
    sourceScript: "C15-paid-but-outstanding-unchanged",
    headline: "The payment is in. It just is not against that bill.",
    subhead: "Payments \u00b7 Allocation \u00b7 Outstanding",
    data: {
      question: "He paid, so why is the outstanding the same?",
      answerPoints: [
        { icon: "wallet", text: "Received, not allocated" },
        { icon: "file", text: "Sitting on another bill" },
        { icon: "clock", text: "Invoice raised after it" },
      ],
      answerPointsCount: 3,
      repName: "Kiran Desai",
      repNote: "Accounts \u00b7 Rajkot",
    },
    expect: { answerPointsCount: 3 },
    caption: {
      lead: "A payment that does not move the outstanding has almost always landed somewhere else.",
      body:
        "Money received and money applied are two different things. A receipt can sit " +
        "unallocated, or go against an older bill of the same party.\n\n" +
        "Open the customer, look at the payment, and see which invoice it is sitting on. It is " +
        "a two-minute fix once you know where to look.",
      cta: "See payments and outstanding",
      link: "/products/crm",
    },
    hashtags: {
      linkedin: ["#CRM", "#Receivables", "#Collections", "#SmallBusiness"],
      facebook: ["#CRM", "#Payments", "#Outstanding", "#Collections", "#Distributors"],
      instagram: ["#CRM", "#Payments", "#Collections"],
    },
    altText:
      "A card explaining why an outstanding balance has not moved after a payment, listing unallocated receipts and misapplied bills.",
  },
  {
    id: "wfa-app-isnt-tracking-him",
    line: "WFA",
    template: "question-card",
    sourceScript: "C16-app-isnt-tracking-him",
    headline: "The phone stopped sending, not the app.",
    subhead: "Tracking \u00b7 Battery \u00b7 Permissions",
    data: {
      question: "Why is his location not updating?",
      answerPoints: [
        { icon: "battery", text: "Battery saver slept the app" },
        { icon: "lock", text: "Location set to \u2018while using\u2019" },
        { icon: "clock", text: "He has not punched in" },
      ],
      answerPointsCount: 3,
      repName: "Mehul Trivedi",
      repNote: "Field staff",
    },
    expect: { answerPointsCount: 3 },
    caption: {
      lead: "When a salesman tracking app goes quiet, the phone is usually the reason.",
      body:
        "Battery saver puts apps to sleep. Location permission set to 'only while using' stops " +
        "the moment the screen locks. And tracking does not begin at all until he punches in.\n\n" +
        "Three settings on his phone, in that order. Check them before you check the man.",
      cta: "See location tracking",
      link: "/salesman-location-tracking-software",
    },
    hashtags: {
      linkedin: ["#FieldForce", "#EmployeeTracking", "#WorkforceManagement"],
      facebook: ["#SalesmanTrackingApp", "#FieldForce", "#EmployeeTracking", "#Attendance", "#TeamManagement"],
      instagram: ["#SalesmanTrackingApp", "#FieldForce", "#EmployeeTracking"],
    },
    altText:
      "A card explaining why a field staff member's location is not updating, listing battery saver, location permission and not punching in.",
  },
  {
    id: "fsm-did-he-reach-the-site",
    line: "FSM",
    template: "question-card",
    sourceScript: "C7-a-visit-start-to-finish",
    headline: "The visit proves itself.",
    subhead: "Check-in \u00b7 Geo-fence \u00b7 Customer feedback",
    data: {
      question: "How do I know the engineer actually reached the site?",
      answerPoints: [
        { icon: "pin", text: "Check-in stamped at the site" },
        { icon: "shield", text: "Geo-fence refuses elsewhere" },
        { icon: "check", text: "Customer feedback closes it" },
      ],
      answerPointsCount: 3,
      repName: "Jatin Vora",
      repNote: "Service engineer",
    },
    expect: { answerPointsCount: 3 },
    caption: {
      lead: "In field service management, a visit is closed by evidence rather than by a phone call saying it is done.",
      body:
        "The engineer checks in at the site and the location is stamped on it. A geo-fence can " +
        "refuse a check-in from anywhere but the site itself.\n\n" +
        "And the visit does not close on his word \u2014 the customer's own feedback closes it. You " +
        "are not trusting a report; you are reading what happened.",
      cta: "Talk to us about field service",
      link: "/contact",
    },
    hashtags: {
      linkedin: ["#FieldService", "#FSM", "#ServiceManagement", "#FieldOperations"],
      facebook: ["#FieldService", "#FSM", "#ServiceManagement", "#Engineers", "#FieldOperations"],
      instagram: ["#FieldService", "#FSM", "#ServiceManagement"],
    },
    altText:
      "A card explaining how a service visit proves itself, listing site check-in, geo-fence and customer feedback.",
  },
  {
    id: "crm-quote-and-revise",
    line: "CRM",
    template: "product-surface",
    sourceScript: "C8-quote-and-revise",
    headline: "Version three, and you can still see version one.",
    subhead: "Quotations \u00b7 Revisions kept \u00b7 Nothing overwritten",
    data: {
      shopName: "Patel Trading Co \u00b7 Quotation v3",
      repName: "Rajesh Patel",
      repNote: "Rajkot \u00b7 Revised today",
      items: [
        { icon: "tag", name: "Modular switch 6A", qty: 120, amount: 8400 },
        { icon: "tag", name: "LED panel 18W", qty: 60, amount: 14400 },
        { icon: "box", name: "Wire 90m coil", qty: 20, amount: 23000 },
        { icon: "shield", name: "MCB 32A", qty: 45, amount: 10350 },
      ],
      total: 56150,
      moneyLine: "\u20b956,150 \u00b7 revision 3",
    },
    expect: { items: 4, total: 56150 },
    caption: {
      lead: "A quotation that gets revised three times should still show you what you quoted the first time.",
      body:
        "Each revision is kept as its own version against the same customer. Nothing is typed " +
        "over, and nothing is lost.\n\n" +
        "So when he asks six weeks later what the original price was, you can answer him \u2014 " +
        "instead of hunting for the file somebody saved as final-2.",
      cta: "See quotations",
      link: "/products/crm",
    },
    hashtags: {
      linkedin: ["#CRM", "#Quotations", "#SalesProcess", "#SmallBusiness"],
      facebook: ["#CRM", "#Quotation", "#SalesProcess", "#Distributors", "#SmallBusinessIndia"],
      instagram: ["#CRM", "#Quotation", "#SalesProcess"],
    },
    altText:
      "A quotation screen for Patel Trading Company, revision three, showing four lines totalling 56,150 rupees with earlier versions kept.",
  },
  {
    id: "wfa-expense-claim-and-approval",
    line: "WFA",
    template: "before-after",
    sourceScript: "C4-expense-claim-and-approval",
    headline: "Bills in a pocket, or a claim with a photo.",
    subhead: "How an expense gets reimbursed.",
    data: {
      beforeTitle: "Loose bills",
      afterTitle: "OZZO",
      before: [
        { icon: "file", text: "Bills in a pocket" },
        { icon: "calendar", text: "Handed in month end" },
        { icon: "question", text: "Approved on memory" },
        { icon: "wallet", text: "Paid, unexplained" },
      ],
      after: [
        { icon: "camera", text: "Photo of the bill" },
        { icon: "clock", text: "Raised the same day" },
        { icon: "check", text: "Approved with a reason" },
        { icon: "wallet", text: "Paid on approval" },
      ],
      beforePoints: 4,
      afterPoints: 4,
      columnsEqual: 1,
      repName: "Amit Shah",
      repNote: "Field staff",
    },
    expect: { beforePoints: 4, afterPoints: 4, columnsEqual: 1 },
    caption: {
      lead: "Expense claims go wrong at the end of the month because they were never recorded at the start of it.",
      body:
        "A bill photographed the day it was spent is a claim. The same bill found in a pocket " +
        "four weeks later is an argument.\n\n" +
        "Raised, approved or sent back with a reason, then paid. Your staff know where their " +
        "money is, and you know what you approved.",
      cta: "See what each plan includes",
      link: "/plans",
    },
    hashtags: {
      linkedin: ["#WorkforceManagement", "#ExpenseManagement", "#FieldForce"],
      facebook: ["#ExpenseClaims", "#WorkforceManagement", "#FieldForce", "#TeamManagement", "#SmallBusinessIndia"],
      instagram: ["#ExpenseClaims", "#WorkforceManagement", "#FieldForce"],
    },
    altText:
      "A comparison of expense reimbursement: loose bills handed in at month end, against a claim raised with a photo on the day.",
  },
  // Entries 13-30 follow once the founder has judged the tone.
];
