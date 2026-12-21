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
  {
    id: "sfa-four-apps-or-one",
    line: "SFA",
    template: "before-after",
    sourceScript: "A1-what-ozzo-is",
    headline: "Four apps, or one.",
    subhead: "What your field team carries today.",
    data: {
      beforeTitle: "Four separate things",
      afterTitle: "One app",
      before: [
        { icon: "phone", text: "Orders on WhatsApp" },
        { icon: "note", text: "Attendance in a register" },
        { icon: "file", text: "Bills in another app" },
        { icon: "question", text: "Reports nowhere" },
      ],
      after: [
        { icon: "box", text: "Orders" },
        { icon: "clock", text: "Attendance" },
        { icon: "wallet", text: "Collections" },
        { icon: "chart", text: "Reports" },
      ],
      beforePoints: 4, afterPoints: 4, columnsEqual: 1,
      repName: "Rajesh Patel", repNote: "Field sales rep",
    },
    expect: { beforePoints: 4, afterPoints: 4, columnsEqual: 1 },
    caption: {
      lead: "Most field teams are running four separate things, and none of them talk to each other.",
      body:
        "Orders on WhatsApp. Attendance in a register. Bills somewhere else. And the report " +
        "that ties them together does not exist, so somebody makes it on Sunday.\n\n" +
        "One app is not about having fewer icons. It is about the order, the attendance and " +
        "the payment being the same record.",
      cta: "See what OZZO covers",
      link: "/plans",
    },
    hashtags: {
      linkedin: ["#FieldSales", "#SalesForceAutomation", "#SFA", "#Distribution"],
      facebook: ["#FieldSales", "#SFA", "#Distributors", "#SalesApp", "#SmallBusinessIndia"],
      instagram: ["#FieldSales", "#SFA", "#SalesApp"],
    },
    altText:
      "A comparison showing four disconnected tools against a single app covering orders, attendance, collections and reports.",
  },
  {
    id: "crm-what-the-crm-covers",
    line: "CRM",
    template: "switch-on",
    sourceScript: "A2-crm-line",
    headline: "Lead to payment, in one place.",
    subhead: "CRM \u00b7 What is included",
    data: {
      featureCount: 6, on: 6,
      features: [
        { icon: "users", name: "Leads", on: true },
        { icon: "file", name: "Quotations", on: true },
        { icon: "box", name: "Orders", on: true },
        { icon: "tag", name: "Invoices", on: true },
        { icon: "wallet", name: "Payments", on: true },
        { icon: "chart", name: "Outstanding", on: true },
      ],
      repName: "Kiran Desai", repNote: "Sales \u00b7 Rajkot",
    },
    expect: { featureCount: 6, on: 6 },
    caption: {
      lead: "A CRM earns its place when the lead and the payment are the same record.",
      body:
        "Lead, quotation, order, invoice, payment, outstanding. Six steps that most offices " +
        "keep in six different places.\n\n" +
        "When they sit in one, nobody has to ask which quotation became which bill, or why " +
        "the outstanding does not match.",
      cta: "See the CRM",
      link: "/products/crm",
    },
    hashtags: {
      linkedin: ["#CRM", "#SalesProcess", "#SmallBusiness", "#Receivables"],
      facebook: ["#CRM", "#SalesProcess", "#Invoicing", "#Collections", "#SmallBusinessIndia"],
      instagram: ["#CRM", "#SalesProcess", "#Invoicing"],
    },
    altText:
      "Six CRM features switched on: leads, quotations, orders, invoices, payments and outstanding.",
  },
  {
    id: "wfa-what-workforce-covers",
    line: "WFA",
    template: "question-card",
    sourceScript: "A3-workforce-line",
    headline: "Who worked, where, and for how long.",
    subhead: "Attendance \u00b7 Tracking \u00b7 Claims",
    data: {
      question: "What does the workforce line actually do?",
      answerPoints: [
        { icon: "clock", text: "Punch in, with the place" },
        { icon: "pin", text: "Where the day was spent" },
        { icon: "wallet", text: "Leave and expense claims" },
      ],
      answerPointsCount: 3,
      repName: "Mehul Trivedi", repNote: "Field staff",
    },
    expect: { answerPointsCount: 3 },
    caption: {
      lead: "Workforce management answers three questions, and most registers answer none of them.",
      body:
        "Did he start the day, and from where. Where did the day actually go. And what is he " +
        "owed at the end of the month.\n\n" +
        "A register answers the first one, badly, and only if somebody signs it.",
      cta: "See what each plan includes",
      link: "/plans",
    },
    hashtags: {
      linkedin: ["#WorkforceManagement", "#Attendance", "#FieldForce"],
      facebook: ["#WorkforceManagement", "#Attendance", "#FieldForce", "#TeamManagement", "#EmployeeTracking"],
      instagram: ["#WorkforceManagement", "#Attendance", "#FieldForce"],
    },
    altText:
      "A card answering what workforce management covers: punch in with location, where the day was spent, and leave and expense claims.",
  },
  {
    id: "sfa-what-sales-covers",
    line: "SFA",
    template: "switch-on",
    sourceScript: "A4-sales-line",
    headline: "Everything a salesman does in a day.",
    subhead: "Sales force automation \u00b7 What is included",
    data: {
      featureCount: 6, on: 6,
      features: [
        { icon: "map", name: "Beat plans", on: true },
        { icon: "pin", name: "Visits", on: true },
        { icon: "box", name: "Order punching", on: true },
        { icon: "tag", name: "Price lists", on: true },
        { icon: "wallet", name: "Collections", on: true },
        { icon: "chart", name: "Reports", on: true },
      ],
      repName: "Nilesh Joshi", repNote: "Rajkot beat",
    },
    expect: { featureCount: 6, on: 6 },
    caption: {
      lead: "Sales force automation is simply the salesman's day, recorded as it happens.",
      body:
        "The beat he is on. The shops he walks into. The order he takes, at the right rate. " +
        "The money he collects.\n\n" +
        "Record those four as they happen and the report at the end writes itself. That is the " +
        "whole idea.",
      cta: "See sales force automation",
      link: "/products/sfa",
    },
    hashtags: {
      linkedin: ["#SalesForceAutomation", "#FieldSales", "#SFA", "#BeatPlan"],
      facebook: ["#SFA", "#FieldSales", "#BeatPlan", "#OrderPunching", "#Distributors"],
      instagram: ["#SFA", "#FieldSales", "#BeatPlan"],
    },
    altText:
      "Six sales features switched on: beat plans, visits, order punching, price lists, collections and reports.",
  },
  {
    id: "sfa-which-plan-do-i-need",
    line: "SFA",
    template: "question-card",
    sourceScript: "A5-how-plans-fit",
    headline: "Start with what the day looks like.",
    subhead: "Plans \u00b7 How they fit",
    data: {
      question: "Which plan do I actually need?",
      answerPoints: [
        { icon: "users", text: "Office team only \u2192 CRM" },
        { icon: "map", text: "Men on a beat \u2192 Sales" },
        { icon: "clock", text: "Staff to account for \u2192 Workforce" },
      ],
      answerPointsCount: 3,
      repName: "Rajesh Patel", repNote: "Field sales rep",
    },
    expect: { answerPointsCount: 3 },
    caption: {
      lead: "The right plan follows from what your day looks like, not from a feature list.",
      body:
        "If the work happens in the office, you need the CRM. If men are out on a beat, you " +
        "need the sales line. If you have staff to account for, you need workforce.\n\n" +
        "Most distributors need two of the three. Very few need everything on day one.",
      cta: "Compare the plans",
      link: "/plans",
    },
    hashtags: {
      linkedin: ["#SalesForceAutomation", "#CRM", "#SmallBusiness", "#SFA"],
      facebook: ["#SFA", "#CRM", "#Plans", "#Distributors", "#SmallBusinessIndia"],
      instagram: ["#SFA", "#CRM", "#Plans"],
    },
    altText:
      "A card matching three kinds of business day to the CRM, sales and workforce plans.",
  },
  {
    id: "crm-is-our-data-safe",
    line: "CRM",
    template: "question-card",
    sourceScript: "A7-is-our-data-safe",
    headline: "Your data, and only the people you allow.",
    subhead: "Rights \u00b7 Separation \u00b7 India",
    data: {
      question: "Is our customer data safe in there?",
      answerPoints: [
        { icon: "lock", text: "Your company's data is separate" },
        { icon: "key", text: "Rights decide who sees what" },
        { icon: "shield", text: "Held on servers in India" },
      ],
      answerPointsCount: 3,
      repName: "Kiran Desai", repNote: "Admin",
    },
    expect: { answerPointsCount: 3 },
    caption: {
      lead: "The first question a distributor asks about any CRM is who else can see the customer list.",
      body:
        "Your company's data is separate from every other company's. Inside your own account, " +
        "rights decide who sees what \u2014 a salesman does not get the whole book.\n\n" +
        "And it is held on servers in India, not somewhere you would have to ask about.",
      cta: "See the CRM",
      link: "/products/crm",
    },
    hashtags: {
      linkedin: ["#CRM", "#DataSecurity", "#SmallBusiness"],
      facebook: ["#CRM", "#DataSecurity", "#Distributors", "#SmallBusinessIndia", "#MadeInIndia"],
      instagram: ["#CRM", "#DataSecurity", "#MadeInIndia"],
    },
    altText:
      "A card answering whether customer data is safe: separate company data, rights deciding access, and servers in India.",
  },
  {
    id: "sfa-the-whole-thing-on-a-phone",
    line: "SFA",
    template: "product-surface",
    sourceScript: "A8-ozzo-on-the-phone",
    headline: "The whole thing fits in his hand.",
    subhead: "Android and iPhone \u00b7 Works without signal",
    data: {
      shopName: "Ambica Stores",
      repName: "Jatin Vora", repNote: "Jamnagar beat",
      items: [
        { icon: "box", name: "Wheat flour 10kg", qty: 20, amount: 9600 },
        { icon: "box", name: "Rice 25kg", qty: 8, amount: 14400 },
        { icon: "box", name: "Salt 1kg", qty: 50, amount: 1100 },
        { icon: "box", name: "Masala pack", qty: 30, amount: 3900 },
      ],
      total: 29000,
      moneyLine: "\u20b929,000 \u00b7 taken offline",
    },
    expect: { items: 4, total: 29000 },
    caption: {
      lead: "A field sales app is only useful if it works in the shop where the signal does not.",
      body:
        "Jatin took this order in a basement godown with one bar. The app did not argue \u2014 it " +
        "saved the order and sent it the moment he walked out.\n\n" +
        "Android and iPhone both. Nothing is lost because a shop has thick walls.",
      cta: "See it on the phone",
      link: "/products/sfa",
    },
    hashtags: {
      linkedin: ["#FieldSales", "#SalesForceAutomation", "#MobileApp", "#SFA"],
      facebook: ["#SFA", "#FieldSales", "#SalesApp", "#OfflineFirst", "#Distributors"],
      instagram: ["#SFA", "#FieldSales", "#SalesApp"],
    },
    altText:
      "An order for Ambica Stores on a phone, four items totalling 29,000 rupees, taken without a signal.",
  },
  {
    id: "sfa-a-visit-start-to-finish",
    line: "SFA",
    template: "live-beat",
    sourceScript: "C7-a-visit-start-to-finish",
    headline: "Seven shops. Five done, two to go.",
    subhead: "Every visit opened and closed where it happened.",
    data: {
      town: "Jamnagar",
      streets: ["BEDI ROAD", "LAL BUNGLOW", "PANCHESHWAR", "SUMMAIR CLUB", "INDIRA MARG", "RANJIT NAGAR"],
      repName: "Jatin Vora", repNote: "Jamnagar beat \u00b7 Thursday",
      stops: 7, done: 5,
      shopName: "Shiv Shakti Traders",
      items: [
        { icon: "box", name: "Bearing 6204", qty: 30, amount: 5400 },
        { icon: "box", name: "V-belt A-42", qty: 24, amount: 3600 },
        { icon: "box", name: "Grease 1kg", qty: 12, amount: 2280 },
        { icon: "box", name: "Oil seal", qty: 40, amount: 2000 },
      ],
      moneyLine: "\u20b91,84,500 collected today",
    },
    expect: { stops: 7, done: 5 },
    caption: {
      lead: "A visit in a field sales app opens where the salesman stands and closes before he leaves.",
      body:
        "Seven shops on Jatin's beat today. Five are closed, two are still waiting, and you can " +
        "see which two without ringing him.\n\n" +
        "Each one opened at the shop and closed at the shop. Not reconstructed at six o'clock " +
        "from memory.",
      cta: "See how visits work",
      link: "/products/sfa",
    },
    hashtags: {
      linkedin: ["#FieldSales", "#SalesForceAutomation", "#OutletCoverage", "#SFA"],
      facebook: ["#SFA", "#FieldSales", "#BeatPlan", "#OutletCoverage", "#SalesmanTrackingApp"],
      instagram: ["#SFA", "#FieldSales", "#BeatPlan"],
    },
    altText:
      "A Jamnagar beat map with seven shop stops, five marked done and two still to go.",
  },
  {
    id: "sfa-territory-is-not-a-route",
    line: "SFA",
    template: "question-card",
    sourceScript: "B2-territories",
    headline: "A territory is who he owns. A beat is where he goes.",
    subhead: "Territory \u00b7 Beat \u00b7 Visibility",
    data: {
      question: "Is a territory the same as a beat?",
      answerPoints: [
        { icon: "map", text: "Territory: the shops he owns" },
        { icon: "pin", text: "Beat: the shops he walks today" },
        { icon: "key", text: "Territory decides what he sees" },
      ],
      answerPointsCount: 3,
      repName: "Amit Shah", repNote: "Area in charge",
    },
    expect: { answerPointsCount: 3 },
    caption: {
      lead: "Territory and beat get mixed up constantly, and the difference is what decides who can see a customer.",
      body:
        "A territory is the set of shops a man is responsible for. A beat is the shops he is " +
        "walking into today.\n\n" +
        "Get the territory wrong and he cannot see a customer at all. Get the beat wrong and he " +
        "just walks the wrong street.",
      cta: "See territories",
      link: "/products/sfa",
    },
    hashtags: {
      linkedin: ["#FieldSales", "#SalesForceAutomation", "#SFA", "#BeatPlan"],
      facebook: ["#SFA", "#FieldSales", "#BeatPlan", "#Territory", "#Distributors"],
      instagram: ["#SFA", "#FieldSales", "#BeatPlan"],
    },
    altText:
      "A card distinguishing a territory, the shops a salesman owns, from a beat, the shops he walks today.",
  },
  {
    id: "dms-one-product-three-units",
    line: "DMS",
    template: "product-surface",
    sourceScript: "B5-products-units-tax",
    headline: "Tin, pouch or carton. One product.",
    subhead: "Multi unit \u00b7 Rate per unit \u00b7 Tax that follows",
    data: {
      shopName: "Jalaram Enterprise",
      repName: "Amit Shah", repNote: "Dispatch \u00b7 Rajkot",
      items: [
        { icon: "box", name: "Oil tin 15L", qty: 12, amount: 19200 },
        { icon: "box", name: "Oil pouch 1L", qty: 144, amount: 17280 },
        { icon: "box", name: "Ghee 5kg", qty: 6, amount: 15600 },
        { icon: "truck", name: "Vanaspati 15kg", qty: 4, amount: 7200 },
      ],
      total: 59280,
      moneyLine: "\u20b959,280 \u00b7 one order, three units",
    },
    expect: { items: 4, total: 59280 },
    caption: {
      lead: "In distribution the same product sells as a tin, a pouch and a carton, and the rate changes with it.",
      body:
        "One product, three units, and a conversion between them so your stock does not need " +
        "three separate entries.\n\n" +
        "The rate follows the unit. The tax follows the product. Nobody is doing the arithmetic " +
        "twice.",
      cta: "See the DMS",
      link: "/products/dms",
    },
    hashtags: {
      linkedin: ["#DistributionManagement", "#DMS", "#Inventory", "#SupplyChain"],
      facebook: ["#DMS", "#Distribution", "#Inventory", "#GST", "#Distributors"],
      instagram: ["#DMS", "#Distribution", "#Inventory"],
    },
    altText:
      "An order for Jalaram Enterprise showing one product sold in tins, pouches and cartons, totalling 59,280 rupees.",
  },
  {
    id: "sfa-one-price-or-his-price",
    line: "SFA",
    template: "before-after",
    sourceScript: "B6-price-lists-and-discounts",
    headline: "One price for everyone, or his price.",
    subhead: "How a rate reaches the counter.",
    data: {
      beforeTitle: "One rate list",
      afterTitle: "Price lists",
      before: [
        { icon: "file", text: "One printed rate list" },
        { icon: "call", text: "Special rates by phone" },
        { icon: "edit", text: "Discount written by hand" },
        { icon: "cross", text: "Argued at billing" },
      ],
      after: [
        { icon: "tag", text: "His own price list" },
        { icon: "phone", text: "Rate fills itself" },
        { icon: "lock", text: "Discount capped by right" },
        { icon: "check", text: "Bill matches the order" },
      ],
      beforePoints: 4, afterPoints: 4, columnsEqual: 1,
      repName: "Nilesh Joshi", repNote: "Rajkot beat",
    },
    expect: { beforePoints: 4, afterPoints: 4, columnsEqual: 1 },
    caption: {
      lead: "Most rate arguments at billing started as a special price somebody agreed on the phone.",
      body:
        "When every customer has his own price list, the rate is already right when the order " +
        "is punched. The discount a salesman may give is a right, not a conversation.\n\n" +
        "The bill then matches the order, because they were never two different numbers.",
      cta: "See price lists",
      link: "/products/sfa",
    },
    hashtags: {
      linkedin: ["#SalesForceAutomation", "#Pricing", "#FieldSales", "#SFA"],
      facebook: ["#SFA", "#Pricing", "#PriceList", "#Distributors", "#FieldSales"],
      instagram: ["#SFA", "#Pricing", "#PriceList"],
    },
    altText:
      "A comparison of one printed rate list against customer price lists that fill the rate automatically.",
  },
  {
    id: "wfa-attendance-that-proves-itself",
    line: "WFA",
    template: "switch-on",
    sourceScript: "B8-attendance-shifts-punch-locations",
    headline: "Punched in. From where, and when.",
    subhead: "Attendance \u00b7 Shifts \u00b7 Punch locations",
    data: {
      featureCount: 6, on: 5,
      features: [
        { icon: "clock", name: "Punch in and out", on: true },
        { icon: "pin", name: "Punch location", on: true },
        { icon: "calendar", name: "Shifts", on: true },
        { icon: "camera", name: "Punch selfie", on: true },
        { icon: "shield", name: "Geo-fence", on: true },
        { icon: "users", name: "Shared devices", on: false },
      ],
      repName: "Mehul Trivedi", repNote: "Field staff",
    },
    expect: { featureCount: 6, on: 5 },
    caption: {
      lead: "An attendance register records that somebody wrote a time, not that somebody was there.",
      body:
        "A punch carries the place it was made, the shift it belongs to, and a selfie if you " +
        "want one. A geo-fence can refuse a punch from the wrong place entirely.\n\n" +
        "Nobody is being watched. The day is simply recorded once, properly, instead of argued " +
        "about at month end.",
      cta: "See what each plan includes",
      link: "/plans",
    },
    hashtags: {
      linkedin: ["#Attendance", "#WorkforceManagement", "#FieldForce"],
      facebook: ["#Attendance", "#WorkforceManagement", "#FieldForce", "#EmployeeTracking", "#TeamManagement"],
      instagram: ["#Attendance", "#WorkforceManagement", "#FieldForce"],
    },
    altText:
      "Six attendance features, five switched on: punch in and out, punch location, shifts, punch selfie and geo-fence.",
  },
  {
    id: "sfa-first-order-end-to-end",
    line: "SFA",
    template: "before-after",
    sourceScript: "B10-first-order-end-to-end",
    headline: "Your first order, start to finish.",
    subhead: "What happens between the counter and the bill.",
    data: {
      beforeTitle: "Four days",
      afterTitle: "Same day",
      before: [
        { icon: "camera", text: "Order sent as a photo" },
        { icon: "clock", text: "Typed when there is time" },
        { icon: "call", text: "Stock checked by call" },
        { icon: "file", text: "Billed days later" },
      ],
      after: [
        { icon: "phone", text: "Punched at the counter" },
        { icon: "check", text: "Stock confirmed live" },
        { icon: "truck", text: "Dispatched the same day" },
        { icon: "tag", text: "Billed from the order" },
      ],
      beforePoints: 4, afterPoints: 4, columnsEqual: 1,
      repName: "Rajesh Patel", repNote: "Rajkot beat",
    },
    expect: { beforePoints: 4, afterPoints: 4, columnsEqual: 1 },
    caption: {
      lead: "The distance between an order and its bill is where most distributors lose their week.",
      body:
        "Photographed, typed when somebody has time, stock checked by phone, billed days " +
        "later. Every step is a place the order can stop.\n\n" +
        "Punched once at the counter, it reaches dispatch and billing as the same record. " +
        "Nobody retypes it, so nobody can mistype it.",
      cta: "See how an order flows",
      link: "/products/sfa",
    },
    hashtags: {
      linkedin: ["#SalesForceAutomation", "#OrderManagement", "#Distribution", "#SFA"],
      facebook: ["#SFA", "#OrderPunching", "#Distribution", "#Dispatch", "#Distributors"],
      instagram: ["#SFA", "#OrderPunching", "#Distribution"],
    },
    altText:
      "A comparison of an order taking four days by photo and retyping, against the same order billed the same day.",
  },
  {
    id: "sfa-reading-your-dashboard",
    line: "SFA",
    template: "day-report",
    sourceScript: "B11-reading-your-dashboard",
    headline: "Who is carrying the month.",
    subhead: "Six salesmen, side by side, today.",
    data: {
      reps: 6, visits: 54, orders: 36, collected: 259000,
      moneyLine: "\u20b92,59,000 collected today",
      rows: [
        { name: "Hiren Mehta", visits: 11, orders: 8, collected: 61500 },
        { name: "Paresh Shah", visits: 9, orders: 6, collected: 44200 },
        { name: "Bhavesh Rana", visits: 10, orders: 7, collected: 50300 },
        { name: "Dinesh Oza", visits: 8, orders: 5, collected: 33100 },
        { name: "Sanjay Dave", visits: 9, orders: 6, collected: 41900 },
        { name: "Vipul Parmar", visits: 7, orders: 4, collected: 28000 },
      ],
    },
    expect: { reps: 6, visits: 54, orders: 36, collected: 259000 },
    caption: {
      lead: "A sales dashboard is only useful if you can tell in five seconds who is carrying the month.",
      body:
        "Six men beside each other: visits, orders, and what each one actually collected. " +
        "Vipul is behind, and you can see it without opening anything.\n\n" +
        "That is not a judgement on Vipul. It is a question worth asking him on Monday.",
      cta: "See the dashboards",
      link: "/products/sfa",
    },
    hashtags: {
      linkedin: ["#SalesForceAutomation", "#SalesReporting", "#Dashboard", "#SFA"],
      facebook: ["#SFA", "#SalesReport", "#Dashboard", "#FieldSales", "#Distributors"],
      instagram: ["#SFA", "#SalesReport", "#Dashboard"],
    },
    altText:
      "A bar chart of six salesmen's collections for the day, totalling 2,59,000 rupees across fifty-four visits.",
  },
  {
    id: "crm-record-a-payment",
    line: "CRM",
    template: "product-surface",
    sourceScript: "C3-record-a-payment",
    headline: "One receipt. Three bills closed.",
    subhead: "Payments \u00b7 Allocation \u00b7 Outstanding moves",
    data: {
      shopName: "Krishna Super Mart \u00b7 Receipt",
      repName: "Kiran Desai", repNote: "Accounts \u00b7 Rajkot",
      items: [
        { icon: "file", name: "Invoice 1042", qty: 1, amount: 18400 },
        { icon: "file", name: "Invoice 1061", qty: 1, amount: 12250 },
        { icon: "file", name: "Invoice 1078", qty: 1, amount: 9800 },
        { icon: "wallet", name: "On account", qty: 1, amount: 4550 },
      ],
      total: 45000,
      moneyLine: "\u20b945,000 received",
    },
    expect: { items: 4, total: 45000 },
    caption: {
      lead: "A payment only reduces the outstanding when it is allocated to the bills it pays.",
      body:
        "Forty-five thousand came in from Krishna Super Mart. Three invoices are closed by it " +
        "and the rest sits on account, visible, against the next bill.\n\n" +
        "That is why the outstanding moves the moment you record it, instead of at month end " +
        "when somebody reconciles.",
      cta: "See payments",
      link: "/products/crm",
    },
    hashtags: {
      linkedin: ["#CRM", "#Receivables", "#Collections", "#Accounting"],
      facebook: ["#CRM", "#Payments", "#Collections", "#Outstanding", "#SmallBusinessIndia"],
      instagram: ["#CRM", "#Payments", "#Collections"],
    },
    altText:
      "A receipt for Krishna Super Mart of 45,000 rupees, closing three invoices with the balance left on account.",
  },
  {
    id: "wfa-leave-apply-and-approve",
    line: "WFA",
    template: "before-after",
    sourceScript: "C5-leave-apply-and-approve",
    headline: "He asked. You answered. It is written down.",
    subhead: "How a day off gets agreed.",
    data: {
      beforeTitle: "A phone call",
      afterTitle: "A request",
      before: [
        { icon: "call", text: "Asked on the phone" },
        { icon: "question", text: "Agreed, vaguely" },
        { icon: "note", text: "Nobody wrote it down" },
        { icon: "cross", text: "Argued at salary" },
      ],
      after: [
        { icon: "calendar", text: "Raised in the app" },
        { icon: "check", text: "Approved, with a date" },
        { icon: "file", text: "On his record" },
        { icon: "wallet", text: "Salary already knows" },
      ],
      beforePoints: 4, afterPoints: 4, columnsEqual: 1,
      repName: "Mehul Trivedi", repNote: "Field staff",
    },
    expect: { beforePoints: 4, afterPoints: 4, columnsEqual: 1 },
    caption: {
      lead: "Most leave disputes are not about the leave, they are about nobody writing it down.",
      body:
        "He asked on the phone. You said yes while doing something else. Four weeks later the " +
        "salary is short and neither of you remembers the date.\n\n" +
        "Raised, approved, dated, on his record. The argument has nowhere to start.",
      cta: "See what each plan includes",
      link: "/plans",
    },
    hashtags: {
      linkedin: ["#WorkforceManagement", "#HR", "#FieldForce"],
      facebook: ["#WorkforceManagement", "#LeaveManagement", "#HR", "#TeamManagement", "#SmallBusinessIndia"],
      instagram: ["#WorkforceManagement", "#LeaveManagement", "#HR"],
    },
    altText:
      "A comparison of leave agreed on a phone call against a dated request approved on the employee's record.",
  },
  {
    id: "crm-import-without-breaking",
    line: "CRM",
    template: "question-card",
    sourceScript: "C9-import-without-breaking",
    headline: "Check the file before it becomes your data.",
    subhead: "Import \u00b7 Duplicates \u00b7 Blank fields",
    data: {
      question: "How do I bring in my old customer list?",
      answerPoints: [
        { icon: "file", text: "Start from the sample file" },
        { icon: "users", text: "Duplicates flagged, not merged" },
        { icon: "pin", text: "Blank city breaks territory" },
      ],
      answerPointsCount: 3,
      repName: "Kiran Desai", repNote: "Admin",
    },
    expect: { answerPointsCount: 3 },
    caption: {
      lead: "An import is the fastest way to fill a CRM, and the fastest way to fill it with rubbish.",
      body:
        "Start from the sample file so the columns are right. Duplicates get flagged rather " +
        "than silently merged, because two shops really can share a name.\n\n" +
        "And fill the city. A blank one leaves the customer outside every territory, which " +
        "means nobody can see him.",
      cta: "See the CRM",
      link: "/products/crm",
    },
    hashtags: {
      linkedin: ["#CRM", "#DataQuality", "#SmallBusiness"],
      facebook: ["#CRM", "#DataImport", "#DataQuality", "#Distributors", "#SmallBusinessIndia"],
      instagram: ["#CRM", "#DataImport", "#DataQuality"],
    },
    altText:
      "A card on importing a customer list: use the sample file, duplicates are flagged, and a blank city breaks territory.",
  },
  {
    id: "crm-print-and-share",
    line: "CRM",
    template: "question-card",
    sourceScript: "C11-print-and-share",
    headline: "A4, A5, or straight to his WhatsApp.",
    subhead: "Print \u00b7 PDF \u00b7 Share",
    data: {
      question: "Can I send him the bill right now?",
      answerPoints: [
        { icon: "file", text: "A4 or A5, your letterhead" },
        { icon: "phone", text: "PDF to his WhatsApp" },
        { icon: "check", text: "The same copy you kept" },
      ],
      answerPointsCount: 3,
      repName: "Rajesh Patel", repNote: "Rajkot beat",
    },
    expect: { answerPointsCount: 3 },
    caption: {
      lead: "The bill a customer gets on WhatsApp should be the same bill you have on file.",
      body:
        "A4 for the office, A5 for the counter printer, both on your own letterhead. Or send " +
        "it as a PDF without printing anything.\n\n" +
        "One record, three ways out of it. Not three documents that have to agree with each " +
        "other.",
      cta: "See the CRM",
      link: "/products/crm",
    },
    hashtags: {
      linkedin: ["#CRM", "#Invoicing", "#SmallBusiness"],
      facebook: ["#CRM", "#Invoicing", "#WhatsAppCRM", "#Billing", "#SmallBusinessIndia"],
      instagram: ["#CRM", "#Invoicing", "#Billing"],
    },
    altText:
      "A card on sharing a bill: A4 or A5 on your letterhead, a PDF to WhatsApp, and the same copy kept on file.",
  },
  {
    id: "sfa-my-report-is-empty",
    line: "SFA",
    template: "question-card",
    sourceScript: "C14-my-report-is-empty",
    headline: "The report is fine. The filter is not.",
    subhead: "Dates \u00b7 Scope \u00b7 Rights",
    data: {
      question: "Why is my report showing nothing?",
      answerPoints: [
        { icon: "calendar", text: "Date range has no days in it" },
        { icon: "users", text: "Scoped to a man with no entries" },
        { icon: "key", text: "A column his role cannot see" },
      ],
      answerPointsCount: 3,
      repName: "Amit Shah", repNote: "Area in charge",
    },
    expect: { answerPointsCount: 3 },
    caption: {
      lead: "An empty report almost always means the filter is right and the question was wrong.",
      body:
        "Check the dates first \u2014 a range that ends before it starts returns nothing, politely. " +
        "Then check whose data you asked for.\n\n" +
        "And if a column is missing rather than empty, that is rights doing their job, not a " +
        "fault.",
      cta: "See the reports",
      link: "/products/sfa",
    },
    hashtags: {
      linkedin: ["#SalesForceAutomation", "#SalesReporting", "#SFA"],
      facebook: ["#SFA", "#SalesReport", "#FieldSales", "#Distributors", "#SalesApp"],
      instagram: ["#SFA", "#SalesReport", "#FieldSales"],
    },
    altText:
      "A card explaining an empty report: an impossible date range, a scope with no entries, and a column hidden by rights.",
  },
  {
    id: "dms-what-the-dms-covers",
    line: "DMS",
    template: "switch-on",
    sourceScript: "B5-products-units-tax",
    headline: "Godown to counter, without a notebook.",
    subhead: "Distribution \u00b7 What is included",
    data: {
      featureCount: 6, on: 6,
      features: [
        { icon: "box", name: "Stock by godown", on: true },
        { icon: "tag", name: "Multi unit rates", on: true },
        { icon: "file", name: "Orders from shops", on: true },
        { icon: "truck", name: "Dispatch", on: true },
        { icon: "check", name: "Part delivery", on: true },
        { icon: "wallet", name: "Outstanding", on: true },
      ],
      repName: "Amit Shah", repNote: "Dispatch \u00b7 Rajkot godown",
    },
    expect: { featureCount: 6, on: 6 },
    caption: {
      lead: "A distribution management system is the godown, the order and the dispatch kept as one record.",
      body:
        "Stock sits against a godown, not in somebody's head. An order reserves it. A dispatch " +
        "reduces it, and what went short stays open against the shop.\n\n" +
        "The notebook at the loading door exists because those four things normally live apart.",
      cta: "See the DMS",
      link: "/products/dms",
    },
    hashtags: {
      linkedin: ["#DistributionManagement", "#DMS", "#SupplyChain", "#Inventory"],
      facebook: ["#DMS", "#Distribution", "#Inventory", "#Dispatch", "#Distributors"],
      instagram: ["#DMS", "#Distribution", "#Inventory"],
    },
    altText:
      "Six distribution features switched on: stock by godown, multi unit rates, shop orders, dispatch, part delivery and outstanding.",
  },
  {
    id: "dms-let-the-shop-order",
    line: "DMS",
    template: "question-card",
    sourceScript: "B7-bring-customers-in",
    headline: "The shop can place it himself.",
    subhead: "Shop ordering \u00b7 His rates \u00b7 Your stock",
    data: {
      question: "Must my salesman take every order?",
      answerPoints: [
        { icon: "phone", text: "The shop orders on his own phone" },
        { icon: "tag", text: "He sees his own rates" },
        { icon: "check", text: "It lands in your dispatch" },
      ],
      answerPointsCount: 3,
      repName: "Amit Shah", repNote: "Dispatch \u00b7 Rajkot",
    },
    expect: { answerPointsCount: 3 },
    caption: {
      lead: "A repeat order does not need a salesman standing in the shop to place it.",
      body:
        "The shop opens his own phone, sees his own rates, and sends the order straight into " +
        "your dispatch list.\n\n" +
        "Your salesman then spends his beat on the shops that actually need him, instead of " +
        "writing down the same twelve items every week.",
      cta: "See the DMS",
      link: "/products/dms",
    },
    hashtags: {
      linkedin: ["#DistributionManagement", "#DMS", "#OrderManagement", "#B2B"],
      facebook: ["#DMS", "#Distribution", "#OrderManagement", "#Retailers", "#Distributors"],
      instagram: ["#DMS", "#Distribution", "#OrderManagement"],
    },
    altText:
      "A card on shop ordering: the retailer orders from his own phone at his own rates, landing in the distributor's dispatch.",
  },
  {
    id: "fsm-the-engineers-day",
    line: "FSM",
    template: "switch-on",
    sourceScript: "B4-employees-and-the-app",
    headline: "The job card travels with him.",
    subhead: "Field service \u00b7 What is included",
    data: {
      featureCount: 6, on: 5,
      features: [
        { icon: "file", name: "Job cards", on: true },
        { icon: "pin", name: "Site check-in", on: true },
        { icon: "camera", name: "Photos of the work", on: true },
        { icon: "box", name: "Parts used", on: true },
        { icon: "check", name: "Customer sign-off", on: true },
        { icon: "calendar", name: "Service contracts", on: false },
      ],
      repName: "Jatin Vora", repNote: "Service engineer",
    },
    expect: { featureCount: 6, on: 5 },
    caption: {
      lead: "In field service the job card is the record, and on paper it reaches the office a week late.",
      body:
        "The engineer opens it at the site, photographs the work, records the parts he used, " +
        "and the customer signs it off on his phone.\n\n" +
        "By the time he is back in the van, the office can raise the bill. Nothing is waiting " +
        "in a pocket.",
      cta: "Talk to us about field service",
      link: "/contact",
    },
    hashtags: {
      linkedin: ["#FieldService", "#FSM", "#ServiceManagement", "#FieldOperations"],
      facebook: ["#FieldService", "#FSM", "#ServiceManagement", "#JobCard", "#Engineers"],
      instagram: ["#FieldService", "#FSM", "#ServiceManagement"],
    },
    altText:
      "Six field service features, five switched on: job cards, site check-in, photos of the work, parts used and customer sign-off.",
  },
  // 34 topics: about five weeks before anything repeats. The next sixty follow
  // once these have run a month and the founder has seen which ones landed.
];
