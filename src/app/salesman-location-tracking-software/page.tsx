import Link from "next/link";
import Image from "next/image";
import { Check, X, ArrowRight } from "lucide-react";
import { Container, PrimaryCTA, SecondaryCTA, Eyebrow } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { Icon } from "@/components/icon";
import { FaqSection } from "@/components/faq-section";
import { FilmHero } from "@/components/film-hero";
import { Fold, PageIntro } from "@/components/page-parts";
import { ClipBand } from "@/components/clip-band";
import { TrialNote } from "@/components/trial-note";
import { CurrencyScript } from "@/components/pricing-shell";
import {
  pageMetadata,
  JsonLd,
  breadcrumbSchema,
  faqSchema,
  softwareApplicationSchema,
} from "@/lib/seo";
import {
  trackingCapabilities,
  trackingLimits,
  trackingFaqs,
} from "@/lib/salesman-tracking-page";
import { AiNote } from "@/components/ai-note";

export const metadata = pageMetadata({
  title: "Salesman Location Tracking Software in India",
  description:
    "Track your salesmen live: selfie + GPS attendance, geo-tagged customer visits and beat routes — one app, on Android and iPhone. From ₹150 per user/month.",
  path: "/salesman-location-tracking-software",
  keywords: [
    "salesman location tracking software",
    "salesman tracking software India",
    "salesman tracking app",
    "salesman tracking app for iPhone",
    "field sales tracking app iOS",
    "field staff location tracking",
    "GPS attendance app for sales team",
    "sales team location tracking software",
    "employee location tracking app India",
    "geo-tagged visit tracking",
    "beat route tracking software",
    "field force tracking app India",
  ],
});

export default function SalesmanLocationTrackingPage() {
  return (
    <>
      <CurrencyScript />
      <JsonLd
        data={[
          softwareApplicationSchema(),
          faqSchema(trackingFaqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            {
              name: "Salesman location tracking software",
              path: "/salesman-location-tracking-software",
            },
          ]),
        ]}
      />

      <FilmHero
        film="tracking"
        category="Salesman location tracking software for Indian field teams"
        categoryIsHeading
        headline={
          <>
            Know the field. <br /><span className="ozzo-gradient-bright">Live.</span>
          </>
        }
      />

      <PageIntro
        links={
          <>
            <PrimaryCTA href="#price">See the price</PrimaryCTA>
            <TrialNote className="text-white/75" />
          </>
        }
      >
        Salesman location tracking software records where your field salesmen are during the working day. They punch in with a selfie and GPS, and you see the route, visits, kilometres and phone battery on one map. OZZO does this on Android and iPhone, from ₹150 per user per month.
      </PageIntro>

      <ClipBand
        id="live-field"
        clip="live-field"
        flip
        title="Everyone on one map."
        line="Distance, visits, orders, expenses and phone battery for each person."
        points={["Live location while punched in", "On your phone and on the web"]}
      />

      <ClipBand
        id="travel"
        clip="travel"
        dark
        title={<>
            Every kilometre, <span className="ozzo-gradient-bright">counted.</span>
          </>}
        line="See the way they took and how far they travelled today."
        points={["Kilometres for each person, each day", "Battery percentage beside it"]}
      />

      <ClipBand
        id="visits"
        clip="visits"
        flip
        title="Who was visited. Who was missed."
        line="Every shop shows its result, and the reason if it was skipped."
        points={["Visited customers, with time and place", "Not visited, so nobody is forgotten"]}
      />

      <ClipBand
        id="feedback"
        clip="feedback"
        dark
        title={<>
            A photo from <span className="ozzo-gradient-bright">every shop.</span>
          </>}
        line="The salesman rates the visit, adds a note and takes a photo."
        points={["Excellent, good, average or poor", "Saved with the visit"]}
      />

      <ClipBand
        id="tracking-health"
        clip="tracking-health"
        flip
        title="Tracking stopped? Know why."
        line="OZZO shows whose phone needs attention, and how to fix it."
        points={["GPS turned off", "Battery saver switched on", "How much of the shift was tracked"]}
      />

      <ClipBand
        id="shifts"
        clip="shifts"
        dark
        title={<>
            In on time. <span className="ozzo-gradient-bright">Out on time.</span>
          </>}
        line="Selfie and GPS attendance, measured on each person’s own shift."
        points={["Day, evening and night shifts", "Extra hours shown for each person"]}
      />

      <ClipBand
        id="route-plan"
        clip="route-plan"
        flip
        title="Plan the week. Done."
        line="Give each salesman a route for each day. It repeats every week."
        points={["Weekly routes, or one date only", "Today’s route opens on the phone"]}
      />

      <ClipBand
        id="plan-actual"
        clip="plan-actual"
        dark
        title={<>
            The plan. <span className="ozzo-gradient-bright">And what happened.</span>
          </>}
        line="See the planned route and the actual one, shop by shop."
        points={["Completed, skipped and pending", "Time of every visit"]}
      />

      <ClipBand
        id="navigate"
        clip="navigate"
        flip
        title="One tap. On the way."
        line="Tap the map button beside a customer. Google Maps opens with the way."
        points={["Right in the customer list", "For every customer with a saved location"]}
      />

      <ClipBand
        id="nearest"
        clip="nearest"
        dark
        title={<>
            The nearest shop <span className="ozzo-gradient-bright">comes first.</span>
          </>}
        line="The app shows the closest customer still to visit. The salesman decides."
        points={["Uses where the salesman is now", "Your planned order stays safe"]}
      />

      {/* ─────────────── Geo-fencing ─────────────── */}
      <section className="border-t border-border py-16 md:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <Reveal delay={80} className="lg:order-2">
              <div className="overflow-hidden rounded-2xl border border-border shadow-lg">
                <Image
                  src="/product/geo-fencing-settings.webp"
                  alt="OZZO geo-fencing settings: fence a rep's visit check-in and check-out to the customer's saved location with an allowed radius, and fence attendance punch-in and punch-out to pinned work locations"
                  width={1099}
                  height={580}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-auto w-full"
                />
              </div>
            </Reveal>
            <Reveal className="lg:order-1">
              <div>
                <Eyebrow>Geo-fencing</Eyebrow>
                <h2 className="ozzo-display mt-3 text-3xl text-foreground md:text-4xl">
                  Stop the visit that never happened
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  Tracking tells you where someone was. Geo-fencing decides what
                  they are allowed to do from there. Turn it on and a rep must be
                  within a radius you choose of the customer&apos;s saved
                  location to check in — otherwise the app tells them they are
                  not in range.
                </p>
                <ul className="mt-5 space-y-2.5">
                  {[
                    "Fence visit check-in, check-out, or both",
                    "Choose the radius; the phone's own GPS accuracy is added automatically so honest reps aren't wrongly blocked",
                    "Fence attendance too — pin punch-in and punch-out to work locations you set",
                    "Anyone with no location assigned keeps punching from anywhere, so it can never lock your team out of its own attendance",
                  ].map((x) => (
                    <li
                      key={x}
                      className="flex items-start gap-2.5 text-sm leading-snug text-foreground"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                        strokeWidth={2.5}
                      />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ─────────────── Tracking only, or tracking + orders ─────────────── */}
      <section id="price" className="scroll-mt-20 border-t border-border py-16 md:py-20">
        <Container>
          <div className="text-center">
            <Eyebrow center>What it costs</Eyebrow>
            <h2 className="ozzo-display mt-3 text-3xl text-foreground md:text-4xl">
              Buy tracking on its own, or the whole field day
            </h2>
          </div>

          <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl border border-border bg-card p-7">
                <p className="ozzo-eyebrow text-muted-foreground">
                  Tracking only
                </p>
                <h3 className="ozzo-display mt-2 text-3xl text-foreground">
                  WFA{" "}
                  <span data-cur-only data-c="INR">
                    ₹150
                  </span>
                  <span data-cur-only data-c="USD">
                    $4
                  </span>
                  <span className="text-base font-normal text-muted-foreground">
                    {" "}
                    / user / month
                  </span>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Selfie + GPS attendance, live location, geo-tagged visits, beat
                  routes, territory and expenses. Everything on this page.
                </p>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <div className="h-full rounded-3xl border border-primary/30 bg-card p-7 ring-1 ring-primary/10">
                <p className="ozzo-eyebrow text-primary">
                  Tracking + sales
                </p>
                <h3 className="ozzo-display mt-2 text-3xl text-foreground">
                  SFA{" "}
                  <span data-cur-only data-c="INR">
                    ₹300
                  </span>
                  <span data-cur-only data-c="USD">
                    $10
                  </span>
                  <span className="text-base font-normal text-muted-foreground">
                    {" "}
                    / user / month
                  </span>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Everything in WFA, plus offline order capture, field payment
                  collection, automatic outstanding and stock, schemes, price
                  lists and distributor levels.
                </p>
              </div>
            </Reveal>
          </div>

          <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
            <span data-cur-only data-c="INR">
              Yearly billing, plus 18% GST. Every rate is
              published — no &ldquo;contact us for pricing&rdquo;.
            </span>
            <span data-cur-only data-c="USD">
              Yearly billing. Every rate is published — no &ldquo;contact us for
              pricing&rdquo;.
            </span>
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <PrimaryCTA href="/book-demo">Book a demo</PrimaryCTA>
            <SecondaryCTA href="/plans">See all plans</SecondaryCTA>
          </div>
        </Container>
      </section>

      <Fold title="Real screens from OZZO">
      <section className="py-12 md:py-16">
        <Container>
          <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-border shadow-lg">
              <Image
                src="/product/live-location-tracking.webp"
                alt="OZZO Location Tracking dashboard showing a salesman's GPS route across Rajkot for the month, with visit pins and a location timeline beside the map"
                width={1293}
                height={862}
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="h-auto w-full"
              />
          </div>
        </Container>
      </section>
      {/* ─────────────── Attendance screenshot ─────────────── */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <div>
                <Eyebrow>Attendance</Eyebrow>
                <h2 className="ozzo-display mt-3 text-3xl text-foreground md:text-4xl">
                  Punch in time, punch out time, and the coordinates of both
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  Attendance is measured against the shift you configure, with a
                  grace period you set. Every row carries the time in, the time
                  out, the duration and the exact location each punch was made
                  from — so &ldquo;I was at the market by ten&rdquo; is a record,
                  not a claim.
                </p>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  Day, user and month views sit on the same screen, with leave
                  and holidays on the same calendar.
                </p>
                <Link
                  href="/products/sfa"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-primary"
                >
                  See the whole field product
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <div className="overflow-hidden rounded-2xl border border-border shadow-lg">
                <Image
                  src="/product/gps-attendance.webp"
                  alt="OZZO User Attendance screen listing each rep's punch in time, punch out time, duration and the GPS coordinates of both punches, measured against the configured shift"
                  width={1620}
                  height={655}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-auto w-full"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ─────────────── Visits + the field app ─────────────── */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="text-center">
            <Eyebrow center>In the field</Eyebrow>
            <h2 className="ozzo-display mx-auto mt-3 max-w-3xl text-3xl text-foreground md:text-4xl">
              One app for the rep, one dashboard for you
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
              The rep gets a single home screen: punch in, today&apos;s route,
              visits and distance so far. Every visit they record lands on the
              customer&apos;s own history with its time, duration, photo and
              feedback.
            </p>
          </div>

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-[320px_1fr]">
            <Reveal>
              <div className="mx-auto w-full max-w-[280px] overflow-hidden rounded-[2rem] border border-border shadow-xl">
                <Image
                  src="/product/app-punch-in.webp"
                  alt="The OZZO SALES app home screen on a phone: a Punch In button to start the shift, with tiles for visits today, distance today, orders, collection and today's route"
                  width={720}
                  height={1600}
                  sizes="280px"
                  className="h-auto w-full"
                />
              </div>
            </Reveal>
            <Reveal delay={80}>
              <div className="overflow-hidden rounded-2xl border border-border shadow-lg">
                <Image
                  src="/product/customer-visits.webp"
                  alt="OZZO Customer Visits list showing each visit's customer, check-in and check-out time, duration, the photo captured on site and the rep's feedback, with a map link per row"
                  width={1620}
                  height={800}
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="h-auto w-full"
                />
              </div>
            </Reveal>
          </div>

          <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
            It all works offline. Reps punch in, record visits and capture orders
            in markets with no signal, and everything syncs itself when the
            connection comes back.
          </p>
        </Container>
      </section>
      </Fold>

      <Fold title="What is recorded, in detail" id="what-you-see">
      {/* ─────────────── The four capabilities ─────────────── */}
      <section className="py-16 md:py-20">
        <Container>
          <Eyebrow>What you actually see</Eyebrow>
          <h2 className="ozzo-display mt-3 max-w-3xl text-3xl text-foreground md:text-4xl">
            Four things a manager wants, and where each one lands
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Tracking is only useful if it answers a question you actually have.
            These are the four, and each is a module you can switch on.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {trackingCapabilities.map((c, i) => (
              <Reveal key={c.title} delay={i * 70}>
                <div className="h-full rounded-3xl border border-border bg-card p-6 md:p-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                    <Icon name={c.icon} className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-foreground">
                    {c.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {c.body}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {c.points.map((p) => (
                      <li
                        key={p}
                        className="flex items-start gap-2 text-[13px] text-foreground"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500"
                          strokeWidth={2.5}
                        />
                        {p}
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

      <Fold title="What OZZO does not do">
      {/* ─────────────── Honest limits ─────────────── */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="mx-auto max-w-3xl rounded-3xl border border-amber-500/25 bg-amber-500/[0.04] p-7 md:p-9">
            <Eyebrow>Before you buy</Eyebrow>
            <h2 className="ozzo-display mt-3 text-2xl text-foreground md:text-3xl">
              Four things OZZO does not do
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Worth knowing now rather than in week three of an evaluation.
            </p>
            <ul className="mt-5 space-y-3">
              {trackingLimits.map((l) => (
                <li key={l.title} className="flex items-start gap-3">
                  <X
                    className="mt-1 h-4 w-4 shrink-0 text-amber-500"
                    strokeWidth={2.5}
                  />
                  <span>
                    <span className="text-sm font-bold text-foreground">
                      {l.title}
                    </span>
                    <span className="block text-[13px] leading-snug text-muted-foreground">
                      {l.body}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {[
                ["ozzo-vs-unolo", "OZZO vs Unolo"],
                ["ozzo-vs-fieldsense", "OZZO vs FieldSense"],
                ["ozzo-vs-trackolap", "OZZO vs TrackOlap"],
              ].map(([slug, label]) => (
                <Link
                  key={slug}
                  href={`/compare/${slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-[13px] font-semibold text-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/30"
                >
                  {label}
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
                </Link>
              ))}
              <Link
                href="/best-salesman-tracking-apps-india"
                className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-card px-4 py-2 text-[13px] font-bold text-primary shadow-sm transition-all hover:-translate-y-0.5"
              >
                Compare 8 tracking apps
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
      </Fold>

      <AiNote />

      <FaqSection items={trackingFaqs} />

      {/* ─────────────── Spokes ─────────────── */}
      <section className="border-t border-border bg-card-2 py-16">
        <Container>
          <p className="ozzo-eyebrow mb-2 text-center text-muted-foreground">
            Built for your trade
          </p>
          <h2 className="ozzo-display mb-7 text-center text-2xl text-foreground md:text-3xl">
            Tracking, tuned to how your industry sells
          </h2>
          <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-3">
            {[
              ["fmcg-companies", "FMCG"],
              ["pharmaceutical-companies", "Pharmaceutical"],
              ["cpvc-pvc-pipe-companies", "Pipes & fittings"],
              ["paint-companies", "Paints"],
              ["seed-companies", "Seeds"],
              ["auto-components-spare-parts-companies", "Auto components"],
            ].map(([slug, label]) => (
              <Link
                key={slug}
                href={`/industries/${slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/30"
              >
                {label}
                <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
              </Link>
            ))}
          </div>
          <p className="mt-7 text-center text-sm text-muted-foreground">
            <Link href="/industries" className="font-bold text-primary">
              All 28 industries
            </Link>
          </p>
        </Container>
      </section>
    </>
  );
}
