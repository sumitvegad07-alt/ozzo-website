import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container, SectionHeading, PrimaryCTA, Eyebrow } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { Icon } from "@/components/icon";
import { FilmHero } from "@/components/film-hero";
import { AiForms } from "@/components/ai-forms";
import { ClipBand } from "@/components/clip-band";
import { Parallax } from "@/components/motion/parallax";
import { IndustryTiles } from "@/components/motion/industry-tiles";
import { FaqSection } from "@/components/faq-section";
import { InquiryForm } from "@/components/inquiry-form";
import { LiveActivityFeed } from "@/components/motion/live-activity-feed";
import { RouteCompliance } from "@/components/motion/route-compliance";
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

const PRODUCT_ICON: Record<string, string> = {
  crm: "MessageSquare",
  sfa: "ShoppingCart",
  dms: "Boxes",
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
      <FilmHero />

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

      {/* ─────────────── The field ─────────────── */}
      <section id="field" className="py-20 md:py-28">
        <Container>
          <Reveal>
            <h2 className="ozzo-display max-w-3xl text-4xl text-foreground md:text-6xl">
              See the whole field. Live.
            </h2>
          </Reveal>
          <div className="mt-12 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <Reveal variant="left">
              <LiveActivityFeed />
            </Reveal>
            <Reveal variant="right" delay={80}>
              <RouteCompliance />
            </Reveal>
          </div>
          <div className="mt-8 flex flex-wrap gap-2.5">
            {["Selfie and GPS attendance", "Live location", "Visits and routes", "Works offline", "Android and iPhone"].map((c) => (
              <span key={c} className="rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground">
                {c}
              </span>
            ))}
          </div>
        </Container>
      </section>
      <ClipBand
        id="shifts"
        clip="shifts"
        flip
        dark
        title="Day team. Night team. One app."
        line="Every shift keeps its own time, weekly off and holidays. Extra hours count themselves."
      />

      {/* ─────────────── Products and price ─────────────── */}
      <section id="products" className="py-20 md:py-28">
        <Container>
          <SectionHeading
            title="Three products. One customer record."
            description={`${startingFrom("INR")}. Every price is on the plans page.`}
          />
          <div className="grid gap-6 md:grid-cols-3">
            {productLines.map((line, i) => (
              <Reveal key={line.slug} delay={i * 80}>
                <Link
                  href={`/products/${line.slug}`}
                  className="group flex h-full flex-col rounded-3xl border border-border bg-card p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/[0.06]"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                    <Icon name={PRODUCT_ICON[line.slug] ?? "Layers"} className="h-7 w-7" />
                  </span>
                  <h3 className="ozzo-display mt-6 text-4xl text-foreground">{line.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{line.fullName}</p>
                  <p className="mt-5 flex-1 text-lg font-medium leading-snug text-foreground">{line.sub}</p>
                  <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-bold text-primary">
                    Explore {line.name}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <PrimaryCTA href="/plans">See plans and prices</PrimaryCTA>
          </div>
        </Container>
      </section>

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
