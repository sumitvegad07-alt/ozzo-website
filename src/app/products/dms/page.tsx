import Link from "next/link";
import { Check, X, ArrowRight, Lock } from "lucide-react";
import {
  Container,
  SectionHeading,
  PrimaryCTA,
  SecondaryCTA,
  Eyebrow,
} from "@/components/ui";
import { LeadSection } from "@/components/lead-section";
import { Reveal } from "@/components/reveal";
import { Icon } from "@/components/icon";
import { FaqSection } from "@/components/faq-section";
import { FilmHero } from "@/components/film-hero";
import { Fold, PageIntro } from "@/components/page-parts";
import { ClipBand } from "@/components/clip-band";
import {
  pageMetadata,
  JsonLd,
  breadcrumbSchema,
  faqSchema,
  productSchema,
} from "@/lib/seo";
import { DMS_PRICE_INR, DMS_SEATS, dms } from "@/lib/site";
import { GST_RATE_PCT } from "@/lib/plans";
import {
  dmsMeta,
  dmsCapabilities,
  dmsControls,
  dmsLimits,
  dmsFitFor,
  dmsFitNotFor,
  dmsFaqs,
} from "@/lib/dms-page";
import { AiNote } from "@/components/ai-note";

export const metadata = pageMetadata({
  title: dmsMeta.metaTitle,
  description: dmsMeta.metaDescription,
  path: "/products/dms",
  keywords: dmsMeta.keywords,
});

/* ───────────────────────── Page ───────────────────────── */

export default function DmsProductPage() {
  return (
    <>
      <JsonLd
        data={[
          productSchema("dms"),
          faqSchema(dmsFaqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: "DMS", path: "/products/dms" },
          ]),
        ]}
      />

      <FilmHero
        film="dms"
        category="Distributor management system (DMS)"
        categoryIsHeading
        headline={
          <>
            They order. <br /><span className="ozzo-gradient-bright">You don’t type.</span>
          </>
        }
      />

      <PageIntro
        links={
          <>
            <PrimaryCTA href="#price">See the price</PrimaryCTA>
            <SecondaryCTA href="/plans">CRM and SFA plans</SecondaryCTA>
          </>
        }
      >
        OZZO DMS gives your distributors, stockists and dealers their own login. They place their own orders on their own price list, see what they owe and dispatch to their own shops. It opens in a browser, so there is nothing to install.
      </PageIntro>

      <ClipBand
        id="dms-order"
        clip="dms-order"
        flip
        title="They order for themselves."
        line="Their own price list, their own credit limit. Schemes are added by the system."
        points={["No order typed twice", "Free goods shown before they confirm"]}
      />

      <ClipBand
        id="dms-customers"
        clip="dms-customers"
        dark
        title={<>
            Their shops. <span className="ozzo-gradient-bright">Only theirs.</span>
          </>}
        line="Each distributor sees their own shops, and never another distributor."
        points={["Orders for any shop under them", "You choose if they can add new shops"]}
      />

      <ClipBand
        id="dms-dispatch"
        clip="dms-dispatch"
        flip
        title="Sold today. Sent today."
        line="They see what is pending for each shop and dispatch it themselves."
        points={["Pending Dispatch list", "Dispatch note on A4 or A5"]}
      />

      <ClipBand
        id="dms-balance"
        clip="dms-balance"
        dark
        title={<>
            “How much do I owe?” <span className="ozzo-gradient-bright">It’s on screen.</span>
          </>}
        line="Outstanding, payments and credit, open to them any time."
        points={["They record what their shops pay", "Every payment shows who collected it"]}
      />

      {/* ─────────────── Price ─────────────── */}
      <section id="price" className="scroll-mt-20 border-t border-border py-24">
        <Container className="max-w-3xl">
          <SectionHeading
            eyebrow="Pricing"
            title="One number, and it is per login"
            description="Not per user, not per order, and not on a quote. Your own staff are already licensed on your CRM or SFA plan — DMS prices the outsiders you are letting in."
          />
          <Reveal>
            <div className="rounded-3xl border border-border bg-card p-8 text-center shadow-lg md:p-12">
              <p className="ozzo-eyebrow text-sky-500">DMS add-on</p>
              <p className="ozzo-display mt-4 text-5xl text-foreground md:text-6xl">
                ₹{DMS_PRICE_INR.toLocaleString("en-IN")}
              </p>
              <p className="mt-3 text-lg font-bold text-foreground">
                per year, for {DMS_SEATS} distributor &amp; dealer logins
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                + {GST_RATE_PCT}% GST · about ₹{dms.perLoginPerMonth} per login
                per month
              </p>

              <div className="mt-8 grid gap-3 text-left sm:grid-cols-2">
                {[
                  `All ${DMS_SEATS} logins included — use as many as you need`,
                  "Switch a customer off and the seat is free again",
                  "An add-on to any CRM or SFA plan",
                  "The limit is enforced by the system, not by an invoice",
                ].map((t) => (
                  <div
                    key={t}
                    className="flex gap-2.5 rounded-xl bg-card-2 p-3.5 text-sm"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                    <span className="text-foreground/85">{t}</span>
                  </div>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <PrimaryCTA href="/book-demo">Book a demo</PrimaryCTA>
                <SecondaryCTA href="/plans">See CRM &amp; SFA plans</SecondaryCTA>
              </div>
              <p className="mt-5 text-xs text-muted-foreground">
                DMS is granted per account by OZZO, so there is no self-serve
                switch — we turn it on with you on the call.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <Fold title="Everything the portal does">
      {/* ─────────────── Capabilities ─────────────── */}
      <section className="py-24">
        <Container>
          <SectionHeading
            eyebrow="What the portal does"
            title="Everything below is a screen that exists today"
            description="OZZO DMS is live at dms.ozzo.co.in. This is not a roadmap — and what is not built is listed further down this page rather than left out."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {dmsCapabilities.map((c, i) => (
              <Reveal key={c.title} delay={i * 50}>
                <div className="h-full rounded-2xl border border-border bg-card p-7">
                  <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/10 text-sky-500">
                    <Icon name={c.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="ozzo-display text-xl text-foreground">
                    {c.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {c.body}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {c.points.map((pt) => (
                      <li key={pt} className="flex gap-2.5 text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                        <span className="text-foreground/85">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      </Fold>

      <Fold title="You stay in control">
      {/* ─────────────── What you keep control of ─────────────── */}
      <section className="border-y border-border bg-ink py-24 text-white">
        <Container>
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <Eyebrow center>You stay in control</Eyebrow>
            <h2 className="ozzo-display mt-4 text-4xl text-white md:text-5xl">
              Opening a door is not losing the keys
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/70">
              The objection to any customer-facing portal is control. Here is
              exactly what stays yours — enforced in the database, not promised
              in a brochure.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {dmsControls.map((c, i) => (
              <Reveal key={c.title} delay={i * 50}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                  <span className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-sky-400/15 text-sky-300">
                    <Lock className="h-4 w-4" aria-hidden />
                  </span>
                  <h3 className="text-base font-bold text-white">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    {c.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      </Fold>

      <Fold title="What DMS does not do">
      {/* ─────────────── Honest limits ─────────────── */}
      <section className="border-y border-border bg-card-2 py-24">
        <Container>
          <SectionHeading
            eyebrow="What DMS does not do"
            title="The list most vendors leave for week three"
            description="Every rival ships some of what follows. If one of these is what you are actually buying, you should find out here rather than on a demo call."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {dmsLimits.map((l, i) => (
              <Reveal key={l.title} delay={i * 50}>
                <div className="h-full rounded-2xl border border-border bg-card p-6">
                  <span className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                    <X className="h-4 w-4" aria-hidden />
                  </span>
                  <h3 className="text-base font-bold text-foreground">
                    {l.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {l.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-muted-foreground">
              Need distributor stock, replenishment or claims on day one? Read{" "}
              <Link
                href="/compare/ozzo-vs-botree"
                className="font-semibold text-primary hover:underline"
              >
                OZZO vs Botree
              </Link>{" "}
              — we say plainly where a specialist is the better buy.
            </p>
          </Reveal>
        </Container>
      </section>
      </Fold>

      <Fold title="Who DMS suits">
      {/* ─────────────── Fit ─────────────── */}
      <section className="py-24">
        <Container>
          <SectionHeading
            eyebrow="Is this for you?"
            title="Who DMS suits, and who it does not"
          />
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-success/25 bg-success/[0.04] p-7">
                <h3 className="ozzo-display text-xl text-foreground">
                  A good fit
                </h3>
                <ul className="mt-5 space-y-3">
                  {dmsFitFor.map((t) => (
                    <li key={t} className="flex gap-2.5 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                      <span className="text-foreground/85">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <div className="h-full rounded-2xl border border-border bg-card p-7">
                <h3 className="ozzo-display text-xl text-foreground">
                  Look elsewhere if
                </h3>
                <ul className="mt-5 space-y-3">
                  {dmsFitNotFor.map((t) => (
                    <li key={t} className="flex gap-2.5 text-sm">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/60" />
                      <span className="text-foreground/85">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
      </Fold>

      {/* ─────────────── Related ─────────────── */}
      <section className="border-t border-border bg-card-2 py-20">
        <Container>
          <SectionHeading
            eyebrow="Read next"
            title="The rest of the picture"
          />
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                href: "/distributor-management-software",
                title: "Compare DMS software",
                body: "Features to look for, what distributor management software costs in India, and the questions to ask any vendor.",
              },
              {
                href: "/products/sfa",
                title: "Sales Force Automation",
                body: "The other half of the trade: your own reps, their attendance, visits, beats, offline orders and collections.",
              },
              {
                href: "/blog/what-is-a-distributor-management-system-dms",
                title: "What is a DMS?",
                body: "The plain explanation: what a Distributor Management System is, how it works, and how it differs from CRM and SFA.",
              },
            ].map((c, i) => (
              <Reveal key={c.href} delay={i * 60}>
                <Link
                  href={c.href}
                  className="group block h-full rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
                >
                  <h3 className="flex items-center gap-2 text-base font-bold text-foreground">
                    {c.title}
                    <ArrowRight className="h-4 w-4 text-primary transition-transform group-hover:translate-x-0.5" />
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {c.body}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <AiNote />

      <FaqSection items={dmsFaqs} />

      {/* ─────────────── Enquiry form ─────────────── */}
      <LeadSection
        title="Stop typing in other people's orders"
        description="We will switch DMS on against your real catalogue, price lists and customers, and create the first distributor login with you on the call."
        points={[
          "A demo on your own catalogue and price lists",
          "Your exact price, based on your team and distributor logins",
          "A straight answer if you need stock or claims handling instead",
        ]}
        showTrial={false}
      />
    </>
  );
}
