import Link from "next/link";
import {
  ArrowRight,
  Check,
  Fingerprint,
  MapPin,
  ShoppingCart,
  IndianRupee,
  WifiOff,
} from "lucide-react";
import { Container, SectionHeading, PrimaryCTA, SecondaryCTA } from "@/components/ui";
import { TrialNote } from "@/components/trial-note";
import { LeadSection } from "@/components/lead-section";
import { Reveal } from "@/components/reveal";
import { TiltCard } from "@/components/motion/tilt-card";
import { Clip } from "@/components/clip";
import { ClipBand } from "@/components/clip-band";
import { AiForms } from "@/components/ai-forms";
import { aiLanguages, aiPriceLine } from "@/lib/ai-features";
import { Icon } from "@/components/icon";
import { FaqSection } from "@/components/faq-section";
import { BeatItinerary } from "@/components/motion/beat-itinerary";
import { LiveActivityFeed } from "@/components/motion/live-activity-feed";
import { OrderGuards } from "@/components/motion/order-guards";
import { SchemeCalc } from "@/components/motion/scheme-calc";
import { TradeNetwork } from "@/components/motion/trade-network";
import {
  JsonLd,
  breadcrumbSchema,
  faqSchema,
  mobileAppSchema,
  productSchema,
} from "@/lib/seo";
import { brand, includedInEveryPlan } from "@/lib/site";
import {
  sfaManagerViews,
  sfaStories,
  sfaReports,
  sfaMobile,
  sfaFaqs,
} from "@/lib/sfa-page";

/* ─────────────────────────── Reports mock ─────────────────────────── */

function SfaReportsVisual() {
  const bars = [55, 72, 48, 83, 61, 94, 70, 66];
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-primary/15 to-transparent blur-2xl" />
      <div className="overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-2xl shadow-black/[0.08] md:p-8">
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Visits", value: "312" },
            { label: "Orders", value: "₹18.6L" },
            { label: "Collected", value: "₹11.2L" },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-border bg-card-2 p-3">
              <p className="text-xs font-semibold text-muted-foreground">{s.label}</p>
              <p className="ozzo-display mt-1 text-xl text-foreground">{s.value}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 rounded-2xl border border-border bg-card-2 p-4">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold text-foreground">Daily Sales Report · this week</p>
            <span className="rounded-full bg-primary-soft px-2 py-0.5 text-[9px] font-bold text-primary">DSR</span>
          </div>
          <div className="mt-4 flex h-28 items-end gap-2">
            {bars.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-gradient-to-t from-primary/40 to-primary"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────── Mobile showcase phone ─────────────────────────── */

function MobileShowcaseVisual() {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-xs">
      <div className="pointer-events-none absolute inset-0 -z-10 rounded-[2.5rem] bg-gradient-to-br from-primary/20 to-transparent blur-2xl" />
      <div className="absolute inset-x-6 inset-y-2 rounded-[2.4rem] border border-border bg-card shadow-2xl shadow-black/[0.1]">
        <div className="mx-auto mt-3 h-1.5 w-16 rounded-full bg-border" />
        <div className="space-y-3 p-4">
          <div className="ozzo-grid relative h-24 overflow-hidden rounded-2xl bg-primary-soft text-primary/25">
            <span className="absolute left-4 top-6 flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-primary/50 [animation:ozzo-pulse-ring_2s_ease-out_infinite]" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
            </span>
            <MapPin className="absolute bottom-4 right-6 h-5 w-5 text-primary" />
            <span className="absolute bottom-3 left-4 rounded-full bg-card px-2 py-0.5 text-[10px] font-semibold text-foreground shadow-sm">
              My route · 6 of 9
            </span>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-border bg-card-2 p-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-success/15 text-success">
              <Fingerprint className="h-4 w-4" />
            </span>
            <div className="flex-1">
              <p className="text-xs font-semibold text-foreground">Punched in · 07:40</p>
              <p className="text-[10px] text-muted-foreground">Selfie + GPS verified</p>
            </div>
            <Check className="h-4 w-4 text-success" />
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-border bg-card-2 p-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-soft text-primary">
              <ShoppingCart className="h-4 w-4" />
            </span>
            <div className="flex-1">
              <p className="text-xs font-semibold text-foreground">Order #1042</p>
              <p className="flex items-center gap-1 text-[10px] text-muted-foreground">
                <WifiOff className="h-2.5 w-2.5" /> Captured offline · synced
              </p>
            </div>
            <span className="text-xs font-bold text-foreground">₹18,400</span>
          </div>
        </div>
      </div>
      <div
        className="absolute -right-2 top-14 w-36 rounded-2xl border border-border bg-card p-3 shadow-xl shadow-black/[0.1] animate-float"
        style={{ animationDelay: "1s" }}
      >
        <p className="ozzo-eyebrow text-[9px] text-muted-foreground">Collection</p>
        <p className="mt-1 flex items-center gap-1 text-base font-extrabold text-foreground">
          <IndianRupee className="h-3.5 w-3.5" />9,000
        </p>
        <p className="text-[9px] font-medium text-success">Proof attached</p>
      </div>
    </div>
  );
}

/* Small reusable heading for demonstration sections. */
function DemoHead({
  title,
  body,
  points,
}: {
  title: string;
  body: string;
  points: string[];
}) {
  return (
    <div>
      <h2 className="ozzo-display text-4xl text-foreground md:text-5xl">{title}</h2>
      <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{body}</p>
      <ul className="mt-7 space-y-3.5">
        {points.map((p) => (
          <li key={p} className="flex items-start gap-3">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
              <Check className="h-3 w-3" strokeWidth={3} />
            </span>
            <span className="text-[15px] leading-relaxed text-foreground">{p}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ══════════════════════════════ Page ══════════════════════════════ */

export function SfaProductPage() {
  return (
    <>
      <JsonLd
        data={[
          productSchema("sfa"),
          // The rep's app is the heart of this product, so both store
          // listings are declared here as MobileApplication entities.
          ...mobileAppSchema(),
          faqSchema(sfaFaqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: "Sales Force Automation", path: "/products/sfa" },
          ]),
        ]}
      />

      {/* ─────────── Hero ─────────── */}
      <section className="relative overflow-hidden bg-ink pt-32 pb-20 text-white md:pt-40 md:pb-28">
        <div className="pointer-events-none absolute -left-24 -top-24 h-[480px] w-[480px] rounded-full bg-[#2563eb]/25 blur-[140px]" />
        <div className="pointer-events-none absolute right-0 -top-16 h-[520px] w-[520px] rounded-full bg-[#7c3aed]/30 blur-[150px]" />
        <Container className="relative z-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <p className="text-base font-semibold text-white/75">OZZO SFA, sales force automation software</p>
              <h1 className="ozzo-display mt-4 text-5xl text-white sm:text-6xl xl:text-7xl">
                Your salesman sells. <span className="ozzo-gradient-bright">OZZO does the typing.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
                Orders by voice or photo. Smart order suggestions. Targets, shifts, live
                location and collections in one app.
              </p>
              <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                <PrimaryCTA href="/book-demo">Book a free demo</PrimaryCTA>
                <SecondaryCTA href="/plans">See plans and prices</SecondaryCTA>
              </div>
              <TrialNote className="mt-4 text-white/75" />
            </div>
            <Clip id="order-voice" className="mx-auto max-w-[34rem]" />
          </div>
        </Container>
      </section>

      {/* ─────────── AI entry ─────────── */}
      <section id="ai-entry" className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-ink py-20 text-white md:py-28">
        <Container>
          <div className="mb-12 max-w-4xl">
            <h2 className="ozzo-display text-4xl md:text-6xl">
              Say it or snap it. <span className="ozzo-gradient-bright">It&apos;s filled.</span>
            </h2>
            <p className="mt-5 max-w-2xl text-lg text-white/70">
              Orders, expenses and payments, in {aiLanguages}. The salesman checks it and
              presses Save. AI Bundle add-on, {aiPriceLine}.
            </p>
          </div>
          <AiForms only={["order", "expense", "payment"]} start={1} />
          <Link href="/ai" className="mt-10 inline-flex items-center gap-2 text-base font-bold text-white hover:underline">
            See everything OZZO AI does <ArrowRight className="h-4 w-4" />
          </Link>
        </Container>
      </section>

      <ClipBand
        id="smart-selling"
        clip="smart-selling"
        flip
        title="Smart Selling. The app suggests the order."
        line="OZZO learns each shop's buying pattern from its past orders, and shows it before the salesman even asks."
        points={[
          "“Order is due since last 6 days”",
          "Usual products first, usual quantity in one tap",
          "Repeat the last order in one tap",
          "Buying trend up or down for every shop",
          "Free with every SFA plan",
        ]}
      />

      <ClipBand
        id="targets"
        clip="targets"
        dark
        title={
          <>
            Target vs Achievement, <span className="ozzo-gradient-bright">on every phone.</span>
          </>
        }
        line="Set a target once. The salesman sees the progress on the home screen, and you see the whole team."
        points={[
          "16 kinds of target: value, quantity, product, category, visits and more",
          "Primary sales and secondary sales",
          "Monthly, quarterly or yearly",
          "Target report by person, with what is still left",
        ]}
      />

      <ClipBand
        id="shifts"
        clip="shifts"
        flip
        title="Multiple Shifts. Every team on its own clock."
        line="A night team should never be marked late by the day team's timing."
        points={[
          "As many shifts as you need",
          "Own break, grace time, weekly off and holidays",
          "Night shifts that end the next day",
          "Extra hours counted for each person",
        ]}
      />

      {/* ─────────── SECTION 3 · Route compliance DEMO ─────────── */}
      <section className="py-24 md:py-28">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <Reveal variant="left">
              <DemoHead
                title="No planned visit gets missed."
                body="The salesman works the route in order. Every stop is marked visited or skipped, and a skip needs a reason."
                points={[
                  "Planned visits against actual visits",
                  "You see it live on the web",
                ]}
              />
            </Reveal>
            <Reveal variant="right" delay={100}><BeatItinerary /></Reveal>
          </div>
        </Container>
      </section>

      {/* ─────────── SECTION 4 · Manager visibility + live feed ─────────── */}
      <section className="border-y border-border bg-card-2 py-24 md:py-28">
        <Container>
          <SectionHeading
            title="Watch the day as it happens."
          />
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div className="grid gap-5 sm:grid-cols-2">
              {sfaManagerViews.map((v, i) => (
                <Reveal key={v.title} delay={i * 60}>
                  <TiltCard className="rounded-3xl" max={6}>
                    <div className="h-full rounded-3xl border border-border bg-card p-6 shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-black/[0.05]">
                      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                        <Icon name={v.icon} className="h-5 w-5" />
                      </div>
                      <h3 className="mb-1.5 text-base font-bold text-foreground">{v.title}</h3>
                      <p className="text-[13px] leading-relaxed text-muted-foreground">{v.body}</p>
                    </div>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
            <Reveal variant="right" delay={100}><LiveActivityFeed /></Reveal>
          </div>
        </Container>
      </section>

      {/* ─────────── SECTION 5 · Order guardrails DEMO ─────────── */}
      <section className="py-24 md:py-28">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <Reveal variant="right" delay={100} className="lg:order-2"><OrderGuards /></Reveal>
            <Reveal variant="left" className="lg:order-1">
              <DemoHead
                title="Every order is checked before it's booked."
                body="OZZO checks the credit limit, overdue days and stock. You choose to warn or to stop the order."
                points={[
                  "Credit limit",
                  "Overdue days",
                  "Available stock",
                ]}
              />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ─────────── SECTION 6 · Scheme DEMO ─────────── */}
      <section className="border-y border-border bg-card-2 py-24 md:py-28">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <Reveal variant="left">
              <DemoHead
                title="Schemes calculate themselves."
                body="Set the scheme once. OZZO applies it on the order, the invoice and the PDF."
                points={[
                  "Free goods, like buy 100 get 10",
                  "Quantity slabs and order value slabs",
                ]}
              />
            </Reveal>
            <Reveal variant="right" delay={100}><SchemeCalc /></Reveal>
          </div>
        </Container>
      </section>

      {/* ─────────── SECTION 7 · Trade network DEMO (secondary sales) ─────────── */}
      <section className="py-24 md:py-28">
        <Container>
          <SectionHeading
            title="See what happens after you sell to the distributor."
            description="Primary and secondary sales, with outstanding at every level."
          />
          <Reveal><TradeNetwork /></Reveal>
        </Container>
      </section>

      {/* ─────────── SECTION 8 · Depth: the rest, in stories ─────────── */}
      <section className="border-y border-border bg-card-2 py-24 md:py-28">
        <Container>
          <SectionHeading
            title="Also inside"
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {sfaStories.map((s, i) => (
              <Reveal key={s.kicker} delay={i * 60}>
                <div className="h-full rounded-3xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/[0.05]">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                    <Icon name={s.icon} className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">{s.kicker}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.points[0]}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="mt-10 text-center text-sm text-muted-foreground">
            Only after the tracking half?{" "}
            <Link
              href="/salesman-location-tracking-software"
              className="font-bold text-primary"
            >
              Salesman location tracking software
            </Link>{" "}
            covers attendance, live location, visits and beat routes on their
            own.
          </p>
        </Container>
      </section>

      {/* ─────────── SECTION 9 · Reporting ─────────── */}
      <section className="py-24 md:py-28">
        <Container>
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
            <Reveal variant="left">
              <h2 className="ozzo-display text-4xl text-foreground md:text-5xl">
                The field day adds itself up.
              </h2>
              <ul className="mt-7 grid gap-3.5 sm:grid-cols-2">
                {sfaReports.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    <span className="text-sm leading-relaxed text-foreground">{p}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal variant="right" delay={100}><SfaReportsVisual /></Reveal>
          </div>
        </Container>
      </section>

      {/* ─────────── SECTION 10 · Mobile showcase ─────────── */}
      <section className="border-y border-border bg-card-2 py-24 md:py-28">
        <Container>
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
            <Reveal variant="left"><MobileShowcaseVisual /></Reveal>
            <Reveal variant="right" delay={100}>
              <h2 className="ozzo-display text-4xl text-foreground md:text-5xl">
                Built for one hand, on the road, off the grid.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                One app for the whole day, on Android and iPhone. No network? It keeps working and syncs later.
              </p>
              <ul className="mt-7 grid gap-3.5 sm:grid-cols-2">
                {sfaMobile.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    <span className="text-sm leading-relaxed text-foreground">{p}</span>
                  </li>
                ))}
              </ul>
              {/*
                Two live store links, replacing the "Android today · iOS on the
                way" pill that stood here until the iPhone build shipped on
                2026-11-10. On the page that sells the rep's app, the platform
                answer should be a link to the store, not a promise.
              */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <a
                  href={brand.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground shadow-sm transition-colors hover:border-primary"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Get it on Google Play
                </a>
                <a
                  href={brand.appStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground shadow-sm transition-colors hover:border-primary"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Download on the App Store
                </a>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ─────────── SECTION 12 · Plans ─────────── */}
      <section id="plans" className="scroll-mt-24 border-y border-border bg-card-2 py-24 md:py-28">
        <Container>
          <SectionHeading
            title="Start with field visibility. Grow into full sales."
            description="Begin with attendance and visits. Add orders, collections and targets when you are ready."
          />
          <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
            <div className="rounded-3xl border border-border bg-card p-8 shadow-sm">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-muted text-cyan-500">
                <MapPin className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-foreground">Field</h3>
              <p className="mt-1 text-sm text-muted-foreground">See your field team, live</p>
              <p className="mt-4 text-sm leading-relaxed text-foreground">
                Selfie + GPS attendance, Multiple Shifts, live location, visits,
                territory and expense claims.
              </p>
            </div>
            <div className="rounded-3xl border border-primary/30 bg-card p-8 shadow-sm ring-2 ring-primary/20">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-muted text-emerald-500">
                <ShoppingCart className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-foreground">Sales</h3>
              <p className="mt-1 text-sm text-muted-foreground">Sell, collect &amp; distribute</p>
              <p className="mt-4 text-sm leading-relaxed text-foreground">
                Everything in Field, plus orders, Smart Selling, targets, collection,
                outstanding, stock, schemes, price lists and distribution.
              </p>
            </div>
          </div>
          <div className="mx-auto mt-6 max-w-4xl rounded-3xl border border-dashed border-border bg-card p-6">
            <p className="text-sm font-semibold text-foreground">In every plan</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {includedInEveryPlan.map((b) => (
                <span key={b} className="rounded-full border border-border bg-card-2 px-2.5 py-1 text-xs font-medium text-muted-foreground">
                  {b}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <PrimaryCTA href="/plans">Compare every module</PrimaryCTA>
            <SecondaryCTA href="/book-demo">Book a demo</SecondaryCTA>
          </div>
        </Container>
      </section>

      {/* ─────────── SECTION 13 · FAQ ─────────── */}
      <FaqSection items={sfaFaqs} heading />

      {/* ─────────── Enquiry form ─────────── */}
      <LeadSection
        title="See it take an order from your own voice."
        description="Tell us how your field team works. We will call you and show you exactly how OZZO runs on your own data."
      />
    </>
  );
}
