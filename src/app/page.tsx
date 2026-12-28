import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container, PrimaryCTA, Eyebrow } from "@/components/ui";
import { FilmHero } from "@/components/film-hero";
import { AiForms } from "@/components/ai-forms";
import { ClipBand } from "@/components/clip-band";
import { Parallax } from "@/components/motion/parallax";
import { IndustryTiles } from "@/components/motion/industry-tiles";
import { FaqSection } from "@/components/faq-section";
import { InquiryForm } from "@/components/inquiry-form";
import {
  JsonLd,
  faqSchema,
  mobileAppSchema,
  pageMetadata,
  softwareApplicationSchema,
} from "@/lib/seo";
import { productLines } from "@/lib/site";
import { startingFrom } from "@/lib/plans";
import { industries, faqs } from "@/lib/content";

const base = pageMetadata({
  title: "AI sales force automation and CRM",
  description:
    "The AI SFA that fills itself. Orders and expenses by voice or photo, smart order suggestions, targets, live tracking and CRM. From ₹100 per user per month.",
  path: "/",
});

// The root layout's title template does not reach this page, so the brand is
// written out here.
export const metadata = {
  ...base,
  title: { absolute: "OZZO: AI sales force automation (SFA) and CRM" },
};

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          softwareApplicationSchema(),
          // The rep app on both stores, as its own entity — this is what answers
          // "is the OZZO app on iPhone" for an engine reading only the markup.
          ...mobileAppSchema(),
          faqSchema(faqs),
        ]}
      />

      {/* ─────────────── Hero ─────────────── */}
      <FilmHero
        film="home"
        category="Sales force automation for field teams"
        headline={
          <>
            The AI SFA that <span className="ozzo-gradient-bright">fills itself</span>
          </>
        }
      />

      {/* ─────────────── AI entry ─────────────── */}
      <section id="ai" className="relative overflow-hidden bg-ink py-20 text-white md:py-28">
        <div className="pointer-events-none absolute -left-32 top-0 h-[520px] w-[620px] rounded-full bg-[#2563eb]/25 blur-[150px]" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-[520px] w-[620px] rounded-full bg-[#a21caf]/20 blur-[150px]" />
        <Container className="relative z-10">
          <div className="mb-12 max-w-4xl md:mb-16">
            <h2 className="ozzo-display text-5xl md:text-7xl">
              Say it. Snap it. <span className="ozzo-gradient-bright">It&apos;s filled.</span>
            </h2>
            <p className="mt-5 text-lg text-white/70 md:text-xl">
              OZZO fills the form. Your salesman checks it and presses Save.
            </p>
          </div>
          <AiForms />
          <Link
            href="/ai"
            className="mt-10 inline-flex items-center gap-2 text-base font-bold text-white hover:underline"
          >
            See everything OZZO AI does <ArrowRight className="h-4 w-4" />
          </Link>
        </Container>
      </section>

      {/* ─────────────── Smart Selling ─────────────── */}
      <ClipBand
        id="smart-selling"
        clip="smart-selling"
        flip
        title="It knows what the shop needs."
        line="OZZO tells your salesman what is due, before the shop runs out."
        points={["What the shop usually buys", "Which order is late, and by how many days", "Free with every SFA plan"]}
      />

      {/* ─────────────── Targets ─────────────── */}
      <ClipBand
        id="targets"
        clip="targets"
        dark
        title={
          <>
            Everyone sees <span className="ozzo-gradient-bright">the target.</span>
          </>
        }
        line="Set it once. Each salesman watches it move on the phone, order by order."
        points={["Value, quantity, product or visits", "Monthly, quarterly or yearly", "Target vs Achievement report"]}
      />

      {/* ─────────────── Location tracking ─────────────── */}
      <ClipBand
        id="field"
        clip="live-field"
        flip
        title="See the whole field. Live."
        line="Every person on one map, with their distance, visits and phone battery."
        points={["Live location through the shift", "Battery percentage of each phone", "Selfie and GPS attendance"]}
      />
      <ClipBand
        id="visits"
        clip="visits"
        dark
        title={
          <>
            Who was visited. <span className="ozzo-gradient-bright">Who was missed.</span>
          </>
        }
        line="Every shop on the route shows its result, and the reason if it was skipped."
        points={["Visited customers, with time and place", "Skipped, with the reason", "Not visited, so nobody is forgotten"]}
      />
      <ClipBand
        id="travel"
        clip="travel"
        flip
        title="Every kilometre, counted."
        line="See the way they took and how far they travelled today."
        points={["Kilometres travelled, for each person", "The route drawn on the map", "Phone battery beside it"]}
      />
      <ClipBand
        id="feedback"
        clip="feedback"
        dark
        title={
          <>
            A photo from <span className="ozzo-gradient-bright">every shop.</span>
          </>
        }
        line="The salesman rates the visit, adds a note and takes a photo before checking out."
        points={["Excellent, good, average or poor", "Notes in their own words", "Shop photo saved with the visit"]}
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
        id="navigate"
        clip="navigate"
        dark
        title={
          <>
            One tap. <span className="ozzo-gradient-bright">On the way.</span>
          </>
        }
        line="Tap the map button beside a customer. Google Maps opens with the way to the shop."
        points={["Right in the customer list", "For every customer with a saved location"]}
      />

      {/* ─────────────── Routes ─────────────── */}
      <ClipBand
        id="routes"
        clip="route-plan"
        flip
        title="Plan the week. Done."
        line="Give each salesman a route for each day. It repeats every week by itself."
        points={["Weekly routes, or one date only", "Shops in the order you want", "Today's route opens on the phone"]}
      />
      <ClipBand
        id="plan-actual"
        clip="plan-actual"
        dark
        title={
          <>
            The plan. <span className="ozzo-gradient-bright">And what happened.</span>
          </>
        }
        line="See the planned route and the actual one, shop by shop."
        points={["Planned stops against completed stops", "Time of every visit", "Skipped shops, with the reason"]}
      />
      <ClipBand
        id="nearest"
        clip="nearest"
        flip
        title="The nearest shop comes first."
        line="Route optimisation shows the closest customer still to visit. The salesman decides."
        points={["Uses where the salesman is now", "Shows the distance to the shop", "Your planned order stays safe"]}
      />

      {/* ─────────────── Sales and expenses ─────────────── */}
      <ClipBand
        id="secondary-sales"
        clip="secondary-sales"
        dark
        title={
          <>
            See past <span className="ozzo-gradient-bright">your distributor.</span>
          </>
        }
        line="Primary sales go to the distributor. Secondary sales go to the shop. OZZO keeps both apart."
        points={["Every order marked by itself", "Distributor, dealer and shop levels", "Targets on secondary sales too"]}
      />
      <ClipBand
        id="expenses"
        clip="expenses"
        flip
        title="Every expense. One place."
        line="Travel, petrol, food, hotel. Added on the phone and approved by you."
        points={["Travel amount worked out from the km", "Photos of the bill, start km and end km", "Approve or reject, one or many together"]}
      />

      {/* ─────────────── Shifts ─────────────── */}
      <ClipBand
        id="shifts"
        clip="shifts"
        dark
        title="Day team. Night team. One app."
        line="Every shift keeps its own time, weekly off and holidays. Extra hours count themselves."
      />

      {/* ─────────────── Products and price ─────────────── */}
      <ClipBand
        id="products"
        clip="products"
        flip
        title="Three products. One customer record."
        line={`${startingFrom("INR")}. Every price is on the plans page.`}
      >
        <ul className="mt-8 space-y-3">
          {productLines.map((line) => (
            <li key={line.slug}>
              <Link
                href={`/products/${line.slug}`}
                className="group flex items-center gap-4 rounded-2xl border border-border bg-card px-5 py-4 transition-shadow hover:shadow-lg hover:shadow-black/[0.06]"
              >
                <span className="ozzo-display w-16 shrink-0 text-2xl text-foreground">{line.name}</span>
                <span className="flex-1 text-base font-medium text-muted-foreground">{line.sub}</span>
                <ArrowRight className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <PrimaryCTA href="/plans">See plans and prices</PrimaryCTA>
        </div>
      </ClipBand>

      {/* ─────────────── Industries ─────────────── */}
      <section className="border-t border-border bg-card-2 py-16 md:py-20">
        <Container>
          <h2 className="ozzo-display mb-10 text-center text-3xl text-foreground md:text-4xl">
            Built for field-first businesses
          </h2>
          <IndustryTiles items={industries} />
        </Container>
      </section>

      {/* ─────────────── FAQ ─────────────── */}
      <FaqSection />

      {/* ─────────────── Final CTA with form (dark band) ─────────────── */}
      <section id="get-started" className="relative overflow-hidden bg-ink py-24 text-white md:py-32">
        <div className="ozzo-grid pointer-events-none absolute inset-0 text-white/[0.05]" />
        <Parallax speed={90} className="pointer-events-none absolute -bottom-40 left-1/2">
          <div className="h-[520px] w-[920px] -translate-x-1/2 rounded-full bg-[#7c3aed]/25 blur-[140px]" />
        </Parallax>
        <Parallax speed={60} className="pointer-events-none absolute -top-24 right-6">
          <div className="h-[380px] w-[380px] rounded-full bg-[#2563eb]/20 blur-[130px]" />
        </Parallax>
        <Container className="relative z-10">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-8 max-w-xl">
                <Eyebrow className="text-primary">See it on your own workflow</Eyebrow>
                <h2 className="ozzo-display mt-4 text-4xl md:text-5xl">
                  Book a free,{" "}
                  <span className="ozzo-gradient-bright">no-pressure demo</span>
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-white/60">
                  Share a few details and our team will call you, understand how
                  your field team works, and show you exactly how OZZO fits — with
                  guided onboarding to get you live.
                </p>
              </div>
              <ul className="space-y-4">
                {[
                  "A real walkthrough built around your workflow",
                  "Straight answers on plans and setup",
                  "Guided onboarding and data migration, with you",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#37e0a0]" />
                    <span className="text-white/85">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:pl-4">
              <InquiryForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
