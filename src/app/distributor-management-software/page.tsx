import Link from "next/link";
import { Check, X, ArrowRight, HelpCircle, AlertTriangle } from "lucide-react";
import {
  Container,
  SectionHeading,
  PrimaryCTA,
  SecondaryCTA,
  Eyebrow,
} from "@/components/ui";
import { LeadSection } from "@/components/lead-section";
import { Reveal } from "@/components/reveal";
import { FaqSection } from "@/components/faq-section";
import { FilmHero } from "@/components/film-hero";
import { Fold, PageIntro } from "@/components/page-parts";
import { ClipBand } from "@/components/clip-band";
import {
  pageMetadata,
  JsonLd,
  breadcrumbSchema,
  faqSchema,
  softwareApplicationSchema,
} from "@/lib/seo";
import { DMS_PRICE_INR, dms } from "@/lib/site";
import { GST_RATE_PCT, PLAN_RATE } from "@/lib/plans";
import {
  dmsCategoryMeta,
  dmsFeatures,
  dmsSignals,
  dmsChecklist,
  dmsTiers,
  dmsCategoryFaqs,
} from "@/lib/dms-category";
import { AiNote } from "@/components/ai-note";

/**
 * The category pillar for "distributor management software" — a phrase this
 * site targeted on 20+ leaf pages and owned on none. See the note at the top
 * of src/lib/dms-category.ts for why that is a problem worth a whole page.
 */
export const metadata = pageMetadata({
  title: dmsCategoryMeta.metaTitle,
  description: dmsCategoryMeta.metaDescription,
  path: "/distributor-management-software",
  keywords: dmsCategoryMeta.keywords,
});

/** The worked price example, computed so it follows the published rates. */
const EXAMPLE_USERS = 10;
const exampleSfa = PLAN_RATE.INR.SFA * EXAMPLE_USERS * 12;
const exampleNet = exampleSfa + DMS_PRICE_INR;
const exampleGross = Math.round(exampleNet * (1 + GST_RATE_PCT / 100));
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export default function DistributorManagementSoftwarePage() {
  return (
    <>
      <JsonLd
        data={[
          softwareApplicationSchema(),
          faqSchema(dmsCategoryFaqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            {
              name: "Distributor management software",
              path: "/distributor-management-software",
            },
          ]),
        ]}
      />

      <FilmHero
        film="dms"
        category="Distributor management software for Indian brands"
        categoryIsHeading
        headline={
          <>
            Orders without <br /><span className="ozzo-gradient-bright">the calls.</span>
          </>
        }
      />

      <PageIntro
        links={
          <>
            <PrimaryCTA href="#enquire">Get a demo and price</PrimaryCTA>
            <SecondaryCTA href="/products/dms">See OZZO DMS</SecondaryCTA>
            <Link href="/blog/what-is-a-distributor-management-system-dms" className="text-sm font-semibold text-white underline">
              What is a DMS?
            </Link>
          </>
        }
      >
        Distributor management software lets your distributors and dealers place their own orders and see their own balance. OZZO DMS costs {dms.priceLine}, plus {GST_RATE_PCT}% GST, as an add-on to a CRM or SFA plan.
      </PageIntro>

      <ClipBand
        id="dms-order"
        clip="dms-order"
        flip
        title="They order for themselves."
        line="On their own price list, with schemes and credit limit checked by the system."
        points={["Nothing to install", "No order typed twice"]}
      />

      <ClipBand
        id="dms-dispatch"
        clip="dms-dispatch"
        dark
        title={<>
            Know what <span className="ozzo-gradient-bright">moves onward.</span>
          </>}
        line="See what your distributor sells and sends to the shops."
        points={["Pending and dispatched, shop by shop", "Secondary sales as they happen"]}
      />

      <ClipBand
        id="dms-balance"
        clip="dms-balance"
        flip
        title="Balance without a phone call."
        line="Outstanding, payments and credit on their own screen."
        points={["Payment history", "Who collected what"]}
      />

      {/* ─────────────── Features ─────────────── */}
      <section id="features" className="py-24">
        <Container className="max-w-5xl">
          <SectionHeading
            eyebrow="Features"
            title="What to look for, and what OZZO has"
            description="Mark the rows that decide your purchase. If one of the last three does, OZZO is not the right buy today."
          />
          <div className="overflow-x-auto rounded-2xl border border-border">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-card-2">
                  <th className="p-4 font-bold text-foreground">Feature</th>
                  <th className="hidden p-4 font-bold text-foreground md:table-cell">Why it matters</th>
                  <th className="w-28 p-4 text-center font-bold text-foreground">OZZO DMS</th>
                </tr>
              </thead>
              <tbody>
                {dmsFeatures.map((f) => (
                  <tr key={f.feature} className="border-b border-border/60 last:border-0">
                    <td className="p-4 font-semibold text-foreground">
                      {f.feature}
                      <span className="mt-1 block font-normal text-muted-foreground md:hidden">
                        {f.why}
                      </span>
                    </td>
                    <td className="hidden p-4 text-muted-foreground md:table-cell">{f.why}</td>
                    <td className="p-4 text-center">
                      {f.ozzo ? (
                        <Check className="mx-auto h-5 w-5 text-success" role="img" aria-label="Yes" />
                      ) : (
                        <X className="mx-auto h-5 w-5 text-muted-foreground/60" role="img" aria-label="No" />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* ─────────────── Price ─────────────── */}
      <section id="price" className="border-t border-border py-24">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="Price"
            title="What it costs with OZZO"
            description={`${dms.priceLine}, about ₹${dms.perLoginPerMonth} per login per month. DMS is an add-on, so you also need a CRM or SFA plan for your own team.`}
          />
          <div className="rounded-3xl border border-border bg-card p-8">
            <h3 className="text-lg font-bold text-foreground">
              Example: {EXAMPLE_USERS} field staff on SFA, up to 100 distributor logins
            </h3>
            <dl className="mt-5 space-y-3 text-sm">
              {[
                [`SFA for ${EXAMPLE_USERS} users, one year`, inr(exampleSfa)],
                ["DMS add-on, one year", inr(DMS_PRICE_INR)],
                ["Total before GST", inr(exampleNet)],
                [`Total with ${GST_RATE_PCT}% GST`, inr(exampleGross)],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-border/60 pb-3 last:border-0">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="font-bold text-foreground">{v}</dd>
                </div>
              ))}
            </dl>
            <Link href="/plans" className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-primary">
              See every plan and price <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>

      <Fold title="Do you need one?">
      {/* ─────────────── Do you need one ─────────────── */}
      <section className="border-y border-border bg-card-2 py-24">
        <Container>
          <SectionHeading
            eyebrow="Do you need one?"
            title="Six signs your trade has outgrown WhatsApp"
            description="Nobody searches for “distributor management software” first. They search for it after one of these has been annoying them for a year."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {dmsSignals.map((s, i) => (
              <Reveal key={s.signal} delay={i * 50}>
                <div className="h-full rounded-2xl border border-border bg-card p-6">
                  <span className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-warning/15 text-warning">
                    <AlertTriangle className="h-4 w-4" aria-hidden />
                  </span>
                  <h3 className="text-base font-bold text-foreground">
                    {s.signal}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      </Fold>

      <Fold title="Three kinds of DMS">
      {/* ─────────────── Market tiers ─────────────── */}
      <section className="py-24">
        <Container>
          <SectionHeading
            eyebrow="The market"
            title="Three kinds of product wear this name"
            description="They solve genuinely different problems at genuinely different scales. Placing yourself here before you take a demo saves you from being sold the wrong tier."
          />
          <div className="space-y-6">
            {dmsTiers.map((t, i) => (
              <Reveal key={t.tier} delay={i * 60}>
                <div className="rounded-2xl border border-border bg-card p-7">
                  <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
                    <div>
                      <h3 className="ozzo-display text-xl text-foreground">
                        {t.tier}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        <span className="font-semibold text-foreground">
                          Built for:{" "}
                        </span>
                        {t.who}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-success">
                        Genuine strengths
                      </p>
                      <ul className="mt-3 space-y-2">
                        {t.strengths.map((s) => (
                          <li key={s} className="flex gap-2.5 text-sm">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                            <span className="text-foreground/85">{s}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-5 rounded-xl bg-card-2 p-4 text-sm leading-relaxed text-muted-foreground">
                        <span className="font-semibold text-foreground">
                          Watch for:{" "}
                        </span>
                        {t.watchFor}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      </Fold>

      {/* ─────────────── Buyer checklist ─────────────── */}
      <section className="border-y border-border bg-ink py-24 text-white">
        <Container>
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <Eyebrow center>Take this to the demo</Eyebrow>
            <h2 className="ozzo-display mt-4 text-4xl text-white md:text-5xl">
              Ten questions worth asking any vendor
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/70">
              Including us. A checklist that only one product passes is
              marketing — these are the questions that actually separate these
              tools, whichever one you end up buying.
            </p>
          </div>
          <div className="mx-auto max-w-4xl space-y-3">
            {dmsChecklist.map((c, i) => (
              <Reveal key={c.q} delay={i * 35}>
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                  <div className="flex gap-4">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sky-400/15 text-sky-300">
                      <HelpCircle className="h-4 w-4" aria-hidden />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-white">{c.q}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/65">
                        {c.why}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <Fold title="Where OZZO fits">
      {/* ─────────────── Where OZZO sits ─────────────── */}
      <section className="py-24">
        <Container className="max-w-3xl">
          <SectionHeading
            eyebrow="Where OZZO fits"
            title="An ordering portal, and we say so"
          />
          <Reveal>
            <div className="rounded-3xl border border-border bg-card p-8 md:p-10">
              <p className="text-base leading-relaxed text-muted-foreground">
                OZZO DMS is in the third tier above. It gives your distributors,
                stockists and dealers their own login so they place their own
                orders — on their own price list, with their schemes applied and
                their credit limit enforced — see their own outstanding, and
                dispatch what they have sold onward. It shares one database with
                OZZO CRM and SFA, so there is no integration to maintain.
              </p>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                It does <span className="font-semibold text-foreground">not</span>{" "}
                hold distributor stock, does not do auto-replenishment, and does
                not handle damage, scheme, freight or rate-difference claims. If
                those decide your purchase, an enterprise DMS suite is the right
                buy and we will tell you so on the call.
              </p>
              <p className="mt-6 rounded-xl bg-card-2 p-5 text-sm leading-relaxed text-foreground/85">
                <span className="font-bold">Priced per login:</span>{" "}
                {dms.priceLine}, plus 18% GST — about ₹
                {dms.perLoginPerMonth} per login per month, as an add-on to a
                CRM or SFA plan. It runs in a browser at {dms.portalUrl}, so
                there is nothing for your distributors to install.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <PrimaryCTA href="/products/dms">
                  See what OZZO DMS does
                </PrimaryCTA>
                <SecondaryCTA href="/compare">Compare alternatives</SecondaryCTA>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
      </Fold>

      {/* ─────────────── Related reading ─────────────── */}
      <section className="border-t border-border bg-card-2 py-20">
        <Container>
          <SectionHeading eyebrow="Read next" title="Keep going" />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                href: "/compare/ozzo-vs-botree",
                title: "OZZO vs Botree",
                body: "Against a distribution specialist — where they win on stock and claims.",
              },
              {
                href: "/compare/ozzo-vs-marg-erp",
                title: "OZZO vs Marg ERP",
                body: "Accounting-led distribution versus a trade-facing portal.",
              },
              {
                href: "/fmcg-software",
                title: "FMCG software guide",
                body: "The category above this one, for consumer-goods brands.",
              },
              {
                href: "/blog/distributor-orders-on-whatsapp-what-it-costs",
                title: "What WhatsApp ordering costs",
                body: "The hidden price of the habit, worked through with numbers.",
              },
            ].map((c, i) => (
              <Reveal key={c.href} delay={i * 60}>
                <Link
                  href={c.href}
                  className="group block h-full rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
                >
                  <h3 className="flex items-center gap-2 text-sm font-bold text-foreground">
                    {c.title}
                    <ArrowRight className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5" />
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

      <FaqSection items={dmsCategoryFaqs} />

      {/* ─────────────── Enquiry form ─────────────── */}
      <LeadSection
        title="Get a demo and your exact price"
        description="Tell us how your distributors order today. We will tell you straight whether OZZO fits, or whether you need a specialist."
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
