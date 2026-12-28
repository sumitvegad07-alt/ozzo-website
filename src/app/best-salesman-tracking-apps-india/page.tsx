import Link from "next/link";
import { AlertTriangle, ArrowRight, Check } from "lucide-react";
import { Container, Eyebrow, PrimaryCTA, SecondaryCTA } from "@/components/ui";
import { FaqSection } from "@/components/faq-section";
import { JsonLd, ORG_ID, breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";
import {
  CHECKED_ON,
  CHECKED_ON_ISO,
  bestAppsFaqs,
  buyingChecks,
  factColumns,
  quickPicks,
  trackingApps,
} from "@/lib/best-tracking-apps";
import { AiNote } from "@/components/ai-note";

const PATH = "/best-salesman-tracking-apps-india";

export const metadata = pageMetadata({
  title: `${trackingApps.length} best salesman tracking apps in India (2027)`,
  description:
    "Compare 8 salesman tracking apps in India: AI features, live location, attendance, orders, offline use and price. Checked on each company's website.",
  path: PATH,
  keywords: [
    "best salesman tracking app in India",
    "salesman tracking app",
    "field staff tracking app India",
    "sales team tracking app",
    "field employee tracking app",
    "free salesman tracking app",
    "AI salesman tracking app",
  ],
});

const slugOf = (name: string) => name.toLowerCase().replace(/\s+/g, "-");

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: `${trackingApps.length} best salesman tracking apps in India`,
  datePublished: CHECKED_ON_ISO,
  dateModified: CHECKED_ON_ISO,
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@id": ORG_ID },
  publisher: { "@id": ORG_ID },
  mainEntity: {
    "@type": "ItemList",
    itemListOrder: "https://schema.org/ItemListUnordered",
    numberOfItems: trackingApps.length,
    itemListElement: trackingApps.map((a, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: a.name,
      url: `${SITE_URL}${PATH}#${slugOf(a.name)}`,
    })),
  },
};

export default function BestTrackingAppsPage() {
  return (
    <>
      <JsonLd
        data={[
          articleSchema,
          faqSchema(bestAppsFaqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Best salesman tracking apps in India", path: PATH },
          ]),
        ]}
      />

      <section className="relative overflow-hidden bg-ink pt-36 pb-16 text-white md:pt-44">
        <div className="ozzo-grid pointer-events-none absolute inset-0 text-white/[0.05]" />
        <Container className="relative z-10 text-center">
          <Eyebrow center>Buyer&apos;s guide · checked {CHECKED_ON}</Eyebrow>
          <h1 className="ozzo-display mx-auto mt-4 max-w-4xl text-[2.4rem] leading-[1.06] text-white md:text-6xl">
            {trackingApps.length} best <span className="ozzo-gradient-bright">salesman tracking apps</span> in India
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-white/75">
            For location and attendance only, look at Unolo or Lystloc. FieldSense is free for up to
            10 users. If your salesmen also take orders and collect payments, compare OZZO and Delta
            Sales App. Large FMCG brands usually compare Bizom and FieldAssist.
          </p>
          <p className="mx-auto mt-6 max-w-2xl rounded-2xl border border-white/15 bg-white/[0.06] px-5 py-4 text-sm leading-relaxed text-white/75">
            <strong className="text-white">We make OZZO, one of the apps below.</strong> The facts
            about the others come from their own websites, read on {CHECKED_ON}. We have not used
            those apps ourselves. The order is by type, not by rank.
          </p>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container>
          <h2 className="ozzo-display text-3xl text-foreground md:text-4xl">Which app fits your team?</h2>
          <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {quickPicks.map((p) => (
              <div key={p.need} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                <dt className="text-sm leading-relaxed text-muted-foreground">{p.need}</dt>
                <dd className="mt-1.5 text-lg font-bold text-foreground">{p.answer}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="border-t border-border bg-card-2 py-16 md:py-20">
        <Container>
          <h2 className="ozzo-display text-3xl text-foreground md:text-4xl">All {trackingApps.length} apps side by side</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            “Not stated” means the pages we read did not mention it. The app may still have it, so
            ask the company.
          </p>
          <div
            className="mt-8 overflow-x-auto rounded-2xl border border-border bg-card shadow-sm"
            tabIndex={0}
            role="region"
            aria-label="Comparison of salesman tracking apps"
          >
            <table className="w-full min-w-[1260px] border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="sticky left-0 bg-card px-4 py-3 font-bold text-foreground">App</th>
                  {factColumns.map((c) => (
                    <th key={c.key} scope="col" className="px-4 py-3 font-bold text-foreground">{c.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {trackingApps.map((a) => (
                  <tr key={a.name} className="border-b border-border last:border-0">
                    <th scope="row" className="sticky left-0 bg-card px-4 py-3 font-bold text-foreground">
                      <a href={`#${slugOf(a.name)}`} className="hover:text-primary">{a.name}</a>
                    </th>
                    {factColumns.map((c) => (
                      <td
                        key={c.key}
                        className={cn(
                          "px-4 py-3 align-top",
                          a.facts[c.key] === "Not stated" ? "text-muted-foreground" : "text-foreground",
                        )}
                      >
                        {a.facts[c.key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container>
          <h2 className="ozzo-display text-3xl text-foreground md:text-4xl">Each app in short</h2>
          <div className="mt-8 space-y-4">
            {trackingApps.map((a) => (
              <article
                key={a.name}
                id={slugOf(a.name)}
                className={cn(
                  "scroll-mt-28 rounded-3xl border bg-card p-6 shadow-sm md:p-7",
                  a.isOzzo ? "border-primary/40" : "border-border",
                )}
              >
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-xl font-bold text-foreground">{a.name}</h3>
                  {a.isOzzo && (
                    <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary">Our own app</span>
                  )}
                  <span className="text-sm text-muted-foreground">{a.group}</span>
                </div>
                <p className="mt-3 text-base text-foreground">
                  <strong>Best for:</strong> {a.bestFor}
                </p>
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  <p className="flex items-start gap-2.5 rounded-2xl bg-emerald-500/[0.06] p-4 text-sm leading-relaxed text-foreground/90">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" strokeWidth={2.5} aria-hidden />
                    <span>{a.good}</span>
                  </p>
                  <p className="flex items-start gap-2.5 rounded-2xl bg-amber-500/[0.06] p-4 text-sm leading-relaxed text-foreground/90">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" strokeWidth={2.5} aria-hidden />
                    <span>{a.watchOut}</span>
                  </p>
                </div>
                {(a.compareSlug || a.isOzzo) && (
                  <Link
                    href={a.isOzzo ? "/salesman-location-tracking-software" : `/compare/${a.compareSlug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-primary"
                  >
                    {a.isOzzo ? "See how OZZO tracking works" : `OZZO vs ${a.name}`}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                )}
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-border bg-card-2 py-16 md:py-20">
        <Container>
          <div className="mx-auto max-w-3xl">
            <h2 className="ozzo-display text-3xl text-foreground md:text-4xl">Five checks before you pay</h2>
            <ol className="mt-8 space-y-6">
              {buyingChecks.map((b, i) => (
                <li key={b.title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">{i + 1}</span>
                  <div>
                    <h3 className="text-base font-bold text-foreground">{b.title}</h3>
                    <p className="mt-1 text-base leading-relaxed text-muted-foreground">{b.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container>
          <div className="mx-auto max-w-3xl rounded-[2rem] border border-primary/20 bg-primary-soft p-9 text-center md:p-14">
            <h2 className="ozzo-display text-3xl text-foreground md:text-4xl">Try OZZO with one salesman first</h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              Run the five checks above on us. Tell us your team size and how your salesmen work, and
              we will show you OZZO on your own routes.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <PrimaryCTA href="/book-demo">Book a demo</PrimaryCTA>
              <SecondaryCTA href="/plans">See prices</SecondaryCTA>
            </div>
          </div>
        </Container>
      </section>

      <AiNote />

      <FaqSection items={bestAppsFaqs} />
    </>
  );
}
