import { Camera, Check, Lock, Mic, Save, Tag, WifiOff } from "lucide-react";
import { Container, PrimaryCTA, SecondaryCTA, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { Clip } from "@/components/clip";
import { AiForms } from "@/components/ai-forms";
import { FaqSection } from "@/components/faq-section";
import { LeadSection } from "@/components/lead-section";
import { JsonLd, breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";
import {
  AI_BUNDLE,
  AI_RATES,
  aiCreditRules,
  aiFaqs,
  aiForms,
  aiFromPrice,
  aiLanguages,
  aiPriceLine,
  aiTopPrice,
} from "@/lib/ai-features";
import { AiRates, AiTopUps } from "@/components/ai-rates";
import { planById, planOrder } from "@/lib/plans";
import { SITE_URL, brand } from "@/lib/site";

export const metadata = pageMetadata({
  title: "OZZO AI: voice and photo entry for sales",
  description:
    "Speak an order or snap a bill, and OZZO fills the form. Works in Hindi, Gujarati and English for orders, expenses, payments, leads and more.",
  path: "/ai",
});

const steps = [
  { title: "Say it or snap it", body: `Speak for up to ${AI_BUNDLE.maxVoiceSeconds} seconds, or take a photo.` },
  { title: "OZZO fills the form", body: "Shop, products, quantity and amount go in the right place." },
  { title: "Check and press Save", body: "Anything OZZO is not sure about is marked for you." },
];

const promises = [
  { icon: Save, title: "You press Save", body: "OZZO never saves on its own." },
  { icon: Tag, title: "Your prices stay yours", body: "Rates, schemes and discounts come only from your OZZO settings." },
  { icon: WifiOff, title: "No signal? It waits", body: "Reading needs internet. Until then, the photo or recording waits on the phone." },
  { icon: Lock, title: "Not used for training", body: "Your data does not train AI models, ours or anyone else's." },
];

export default function AiPage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Product",
            "@id": `${SITE_URL}/ai#product`,
            name: `${brand.name} ${AI_BUNDLE.name}`,
            description: `Fills orders, quotations, expenses, payments, customers and leads from a photo or from speech in ${aiLanguages}, inside the ${brand.mobileAppName} app. An add-on to the WFA, CRM + WFA, SFA and CRM + SFA plans, priced per user per year.`,
            image: `${SITE_URL}/clips/order-voice.webp`,
            brand: { "@type": "Brand", name: brand.name },
            url: `${SITE_URL}/ai`,
            offers: {
              "@type": "AggregateOffer",
              lowPrice: String(aiFromPrice),
              highPrice: String(aiTopPrice),
              offerCount: Object.values(AI_RATES).filter(Boolean).length,
              priceCurrency: "INR",
              // The price of each plan, so an engine quotes the right one.
              offers: planOrder.flatMap((id) => {
                const rate = AI_RATES[id];
                if (!rate) return [];
                return [
                  {
                    "@type": "Offer",
                    name: `${AI_BUNDLE.name} with ${planById(id).name}`,
                    description: `${rate.creditsPerMonth} AI credits per user every month, shared by the company.`,
                    price: String(rate.priceInr),
                    priceCurrency: "INR",
                    priceSpecification: {
                      "@type": "UnitPriceSpecification",
                      price: String(rate.priceInr),
                      priceCurrency: "INR",
                      unitText: "user per year",
                      valueAddedTaxIncluded: false,
                    },
                    availability: "https://schema.org/InStock",
                    url: `${SITE_URL}/ai`,
                  },
                ];
              }),
              availability: "https://schema.org/InStock",
              url: `${SITE_URL}/ai`,
            },
          },
          faqSchema(aiFaqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "OZZO AI", path: "/ai" },
          ]),
        ]}
      />

      <section className="relative overflow-hidden bg-ink pt-32 pb-20 text-white md:pt-40 md:pb-28">
        <div className="pointer-events-none absolute -left-24 -top-24 h-[520px] w-[520px] rounded-full bg-[#2563eb]/30 blur-[140px]" />
        <div className="pointer-events-none absolute -right-16 top-10 h-[560px] w-[560px] rounded-full bg-[#a21caf]/25 blur-[150px]" />
        <Container className="relative z-10">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <p className="text-base font-semibold text-white/75">OZZO AI, for field sales teams</p>
              <h1 className="ozzo-display mt-4 text-5xl text-white sm:text-6xl xl:text-7xl">
                Stop typing. <span className="ozzo-gradient-bright">Just say it.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
                Speak in {aiLanguages}, or take a photo. OZZO fills the form, you press Save.
              </p>
              <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                <PrimaryCTA href="/book-demo">See it live in a demo</PrimaryCTA>
                <SecondaryCTA href="#price">See the price</SecondaryCTA>
              </div>
            </div>
            <Clip id="order-photo" className="mx-auto max-w-[34rem]" />
          </div>
        </Container>
      </section>

      <section className="border-t border-white/10 bg-ink py-20 text-white md:py-28">
        <Container>
          <h2 className="ozzo-display mb-12 max-w-4xl text-4xl md:text-6xl">
            Six forms. <span className="ozzo-gradient-bright">No typing.</span>
          </h2>
          <AiForms />
        </Container>
      </section>

      <section className="py-20 md:py-28">
        <Container>
          <h2 className="ozzo-display mb-12 text-4xl text-foreground md:text-6xl">How it works</h2>
          <ol className="grid gap-10 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="list-none border-t-2 border-primary pt-6">
                <span className="ozzo-display text-5xl text-primary">{i + 1}</span>
                <h3 className="mt-4 text-2xl font-bold text-foreground">{s.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">{s.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-y border-border bg-card-2 py-20 md:py-28">
        <Container>
          <SectionHeading
            title="What you can say or snap"
            description="Each form appears when its module is in your plan."
          />
          <div className="mx-auto max-w-4xl divide-y divide-border overflow-hidden rounded-3xl border border-border bg-card">
            {aiForms.map((f) => (
              <div
                key={f.id}
                className="grid gap-3 p-5 sm:grid-cols-[8rem_1fr_1fr_7rem] sm:items-center sm:gap-6 sm:p-6"
              >
                <h3 className="text-lg font-bold text-foreground">{f.name}</h3>
                <p className="flex items-start gap-2 text-sm text-foreground">
                  <Camera className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-label="Photo" /> {f.photo}
                </p>
                <p className="flex items-start gap-2 text-sm text-foreground">
                  <Mic className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-label="Voice" /> {f.voice}
                </p>
                <p className="text-sm font-semibold text-muted-foreground sm:text-right">{f.plansLabel}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-28">
        <Container>
          <h2 className="ozzo-display mb-12 max-w-3xl text-4xl text-foreground md:text-6xl">
            You stay in control.
          </h2>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 60}>
                <p.icon className="h-8 w-8 text-primary" />
                <h3 className="mt-4 text-xl font-bold text-foreground">{p.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section id="price" className="relative scroll-mt-20 overflow-hidden bg-ink py-20 text-white md:py-28">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-primary/30 blur-[140px]" />
        <Container className="relative z-10 text-center">
          <h2 className="text-xl font-bold text-white/80">{AI_BUNDLE.name}</h2>
          <p className="ozzo-display mt-4 text-6xl md:text-8xl">
            From ₹{aiFromPrice.toLocaleString("en-IN")}
          </p>
          <p className="mt-3 text-lg text-white/75">per user per year, plus 18% GST. No minimum users.</p>
          <div className="mx-auto mt-10 max-w-3xl">
            <AiRates />
          </div>
          <p className="mx-auto mt-5 max-w-3xl text-sm leading-relaxed text-white/70">
            {aiCreditRules} Not available on the CRM-only plan.
          </p>
          <div className="mx-auto mt-6 max-w-3xl">
            <AiTopUps />
          </div>
          <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-x-8 gap-y-3 text-base font-medium">
            {[
              "Included credits cost less than 70 paise each, before GST",
              "Typing still works if credits finish",
              "Shared by the whole company",
              "Switched on by the OZZO team",
            ].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#c4b5fd]" strokeWidth={3} /> {t}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <PrimaryCTA href="/book-demo">Book a free demo</PrimaryCTA>
            <SecondaryCTA href="/plans#calculator">Work out your price</SecondaryCTA>
          </div>
        </Container>
      </section>

      <FaqSection items={aiFaqs} heading />
      <LeadSection
        title="Try it with your own order."
        description={`We will call you and show you OZZO AI on your own products. The price is ${aiPriceLine}.`}
      />
    </>
  );
}
