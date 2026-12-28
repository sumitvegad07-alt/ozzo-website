import Link from "next/link";
import {
  Check,
  ArrowRight,
  Sparkles,
  X,
} from "lucide-react";
import { Container, SectionHeading, PrimaryCTA, Eyebrow } from "@/components/ui";
import { TrialNote } from "@/components/trial-note";
import { LeadSection } from "@/components/lead-section";
import { Reveal } from "@/components/reveal";
import { AiForms } from "@/components/ai-forms";
import { aiCrmPriceLine } from "@/lib/ai-features";
import { TiltCard } from "@/components/motion/tilt-card";
import { Icon } from "@/components/icon";
import { RoleTabs } from "@/components/role-tabs";
import { FaqSection } from "@/components/faq-section";
import { FilmHero } from "@/components/film-hero";
import { Fold, PageIntro } from "@/components/page-parts";
import { ClipBand } from "@/components/clip-band";
import {
  JsonLd,
  breadcrumbSchema,
  faqSchema,
  productSchema,
} from "@/lib/seo";
import { productLines, includedInEveryPlan } from "@/lib/site";
import {
  crmProblems,
  crmCapabilities,
  crmRoles,
  crmComparison,
  crmFaqs,
} from "@/lib/crm-page";

const crmLine = productLines.find((p) => p.slug === "crm")!;

/* ─────────────────────────── Reports dashboard mock ─────────────────────────── */

function ReportsVisual() {
  const bars = [42, 66, 51, 78, 63, 90, 72];
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-primary/15 to-transparent blur-2xl" />
      <div className="overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-2xl shadow-black/[0.08] md:p-8">
        <div className="grid grid-cols-3 gap-3">
          {[{ label: "New leads", value: "128" }, { label: "Deals won", value: "37" }, { label: "Quotes sent", value: "54" }].map((s) => (
            <div key={s.label} className="rounded-2xl border border-border bg-card-2 p-3">
              <p className="ozzo-eyebrow text-[9px] text-muted-foreground">{s.label}</p>
              <p className="ozzo-display mt-1 text-2xl text-foreground">{s.value}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 grid grid-cols-[1.4fr_1fr] gap-4">
          <div className="rounded-2xl border border-border bg-card-2 p-4">
            <p className="text-[11px] font-bold text-foreground">Deals by week</p>
            <div className="mt-4 flex h-28 items-end gap-2">
              {bars.map((h, i) => (<div key={i} className="flex-1 rounded-t bg-gradient-to-t from-primary/40 to-primary" style={{ height: `${h}%` }} />))}
            </div>
          </div>
          <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card-2 p-4">
            <p className="mb-3 self-start text-[11px] font-bold text-foreground">Lead source</p>
            <div className="relative h-24 w-24 rounded-full" style={{ background: "conic-gradient(var(--primary) 0 45%, oklch(0.62 0.22 305) 45% 72%, var(--border) 72% 100%)" }}>
              <div className="absolute inset-[22%] rounded-full bg-card" />
            </div>
            <div className="mt-3 space-y-1 self-start text-[9px] text-muted-foreground">
              <p><span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-primary" />WhatsApp 45%</p>
              <p><span className="mr-1 inline-block h-1.5 w-1.5 rounded-full" style={{ background: "oklch(0.62 0.22 305)" }} />Field 27%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────── Comparison cell ─────────────────────────── */

function Cell({ v, highlight = false }: { v: boolean | string; highlight?: boolean }) {
  if (v === true)
    return (
      <span className={`inline-flex h-6 w-6 items-center justify-center rounded-full ${highlight ? "bg-primary text-primary-foreground" : "bg-success/15 text-success"}`}>
        <Check className="h-3.5 w-3.5" strokeWidth={3} />
      </span>
    );
  if (v === false)
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-muted text-muted-foreground/50"><X className="h-3.5 w-3.5" /></span>
    );
  return <span className={`text-xs font-semibold ${highlight ? "text-primary" : "text-muted-foreground"}`}>{v}</span>;
}

/* ══════════════════════════════ Page ══════════════════════════════ */

export function CrmProductPage() {
  return (
    <>
      <JsonLd
        data={[
          productSchema("crm"),
          faqSchema(crmFaqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: "CRM", path: "/products/crm" },
          ]),
        ]}
      />

      <FilmHero
        film="crm"
        category="CRM software with a shared WhatsApp inbox"
        categoryIsHeading
        headline={
          <>
            Every customer. <br /><span className="ozzo-gradient-bright">One record.</span>
          </>
        }
      />

      <PageIntro
        links={
          <>
            <PrimaryCTA href="/plans">See plans and prices</PrimaryCTA>
            <TrialNote className="text-white/75" />
          </>
        }
      >
        OZZO CRM keeps every enquiry, WhatsApp chat, deal, quotation and visit on one customer record. Your team works from one inbox and one pipeline, on the web, Android and iPhone.
      </PageIntro>

      <ClipBand
        id="leads"
        clip="leads"
        flip
        title="Every enquiry has an owner."
        line="A new lead comes in, with its source, and goes to one person."
        points={["Your own sources, statuses and fields", "Follow-up set as a task"]}
      />

      <ClipBand
        id="pipeline"
        clip="pipeline"
        dark
        title={<>
            See every deal <span className="ozzo-gradient-bright">move.</span>
          </>}
        line="Drag a deal from new to won. Everyone sees where it stands."
        points={["As many pipelines as you need", "Products and value on each deal"]}
      />

      <ClipBand
        id="inbox"
        clip="inbox"
        flip
        title="One WhatsApp number. Whole team."
        line="Every chat lands in one shared inbox, on your official number."
        points={["Nobody’s phone holds your customers", "Ready replies for common messages"]}
      />

      <ClipBand
        id="assistant"
        clip="assistant"
        dark
        title={<>
            It answers <span className="ozzo-gradient-bright">from your papers.</span>
          </>}
        line="Upload your price list and terms. The AI assistant answers the common questions."
        points={["Included with CRM", "Your team can take over any chat"]}
      />

      <ClipBand
        id="quotation"
        clip="quotation"
        flip
        title="Quote ready in minutes."
        line="Pick the products. The total and the tax add up by themselves."
        points={["PDF on your own letterhead", "Every version kept"]}
      />

      <ClipBand
        id="timeline"
        clip="timeline"
        dark
        title={<>
            The whole story, <span className="ozzo-gradient-bright">in one place.</span>
          </>}
        line="Chats, calls, visits, quotations and orders on one timeline."
        points={["A new person can take over at once", "Visits carry time and place"]}
      />

      {/* ─────────── AI entry ─────────── */}
      <section className="relative overflow-hidden bg-ink py-20 text-white md:py-28">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[380px] w-[680px] -translate-x-1/2 rounded-full bg-primary/25 blur-[130px]" />
        <Container className="relative z-10">
          <div className="mb-12 max-w-4xl">
            <h2 className="ozzo-display text-4xl text-white md:text-6xl">
              Snap the card. <span className="ozzo-gradient-bright">The lead is filled.</span>
            </h2>
            <p className="mt-5 max-w-2xl text-lg text-white/70">
              Leads, quotations and customers from a photo or your voice. You check, you press
              Save. AI Bundle add-on, {aiCrmPriceLine}.
            </p>
          </div>
          <AiForms only={["lead", "quotation", "customer"]} />
          <Link href="/ai" className="mt-10 inline-flex items-center gap-2 text-base font-bold text-white hover:underline">
            See everything OZZO AI does <ArrowRight className="h-4 w-4" />
          </Link>
        </Container>
      </section>

      <ClipBand
        id="field"
        clip="live-field"
        flip
        title="Add your field team to the same CRM."
        line="With WFA, visits and attendance land on the same customer record."
        points={["Selfie and GPS attendance", "Live location and visits"]}
      />

      {/* ─────────── SECTION 8 · Reports ─────────── */}
      <section className="border-y border-border bg-card-2 py-24 md:py-28">
        <Container>
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
            <Reveal variant="left">
              <Eyebrow>Reports &amp; analytics</Eyebrow>
              <h2 className="ozzo-display mt-4 text-3xl text-foreground md:text-[2.6rem] md:leading-[1.1]">Manage by facts, not the loudest update.</h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                A report engine where you choose the dimensions, measures and filters, save
                a default view, and export. Lead, Deal and Quotation reports are ready out
                of the box — part of a suite of 11 built-in reports.
              </p>
              <ul className="mt-7 space-y-3.5">
                {[
                  "Lead Report — sources, stages and conversion at a glance",
                  "Deal Report — what's moving, what's stuck, and where",
                  "Quotation Report — sent, open and won, with the full trail",
                  "Save one default view per report, per user — and export",
                ].map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary"><Check className="h-3 w-3" strokeWidth={3} /></span>
                    <span className="text-[15px] leading-relaxed text-foreground">{p}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal variant="right" delay={100}><ReportsVisual /></Reveal>
          </div>
        </Container>
      </section>

      <Fold title="Why sales slip away">
      {/* ─────────── SECTION 2 · Problems ─────────── */}
      <section className="py-20 md:py-28">
        <Container>
          <SectionHeading
            eyebrow="The problem"
            title="Sales doesn't leak on price. It leaks on process."
            description="Five gaps quietly cost field-sales teams deals every single month. OZZO CRM closes each one by design."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {crmProblems.map((p, i) => (
              <Reveal key={p.title} delay={i * 60}>
                <TiltCard className="rounded-3xl" max={6}>
                  <div className="group h-full rounded-3xl border border-border bg-card p-7 shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-black/[0.05]">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-destructive/10 text-destructive"><Icon name={p.icon} className="h-6 w-6" /></div>
                    <h3 className="mb-2 text-lg font-bold text-foreground">{p.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
            <Reveal delay={crmProblems.length * 60}>
              <div className="flex h-full flex-col justify-center rounded-3xl border border-primary/20 bg-primary-soft p-7">
                <p className="ozzo-eyebrow text-primary">The fix</p>
                <p className="mt-3 text-lg font-bold leading-snug text-foreground">One system where every lead has an owner, a next step, and a full history.</p>
                <Link href="#leads" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">See the flow <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
      </Fold>

      <Fold title="Everything inside CRM">
      {/* ─────────── SECTION 6 · Capabilities ─────────── */}
      <section className="border-y border-border bg-card-2 py-24 md:py-28">
        <Container>
          <SectionHeading
            eyebrow="Core capabilities"
            title="Everything the sale needs — nothing it doesn't"
            description="Only what actually ships in OZZO today. No feature theatre, no modules you'll never switch on."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {crmCapabilities.map((c, i) => (
              <Reveal key={c.title} delay={i * 50}>
                <TiltCard className="rounded-3xl" max={6}>
                  <div className="h-full rounded-3xl border border-border bg-card p-8 shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-black/[0.05]">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary"><Icon name={c.icon} className="h-6 w-6" /></div>
                    <h3 className="mb-2 text-lg font-bold text-foreground">{c.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{c.body}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      </Fold>

      <Fold title="For owner, manager and salesman">
      {/* ─────────── SECTION 7 · Role tabs ─────────── */}
      <section className="py-24 md:py-28">
        <Container>
          <SectionHeading eyebrow="Built for every seat" title="One CRM, three points of view" description="The same shared record does a different job for each person who opens it." />
          <RoleTabs roles={crmRoles} />
        </Container>
      </section>
      </Fold>

      <Fold title="Excel, other CRM or OZZO">
      {/* ─────────── SECTION 10 · Comparison ─────────── */}
      <section className="py-24 md:py-28">
        <Container>
          <SectionHeading eyebrow="Why businesses choose OZZO" title="Spreadsheet, generic CRM, or OZZO" description="What actually changes when the pipeline lives somewhere built for how field-sales teams work." />
          <Reveal>
            <div className="overflow-x-auto rounded-3xl border border-border bg-card shadow-sm">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-border">
                    <th className="p-5 text-sm font-bold text-muted-foreground">Capability</th>
                    <th className="p-5 text-center text-sm font-bold text-muted-foreground">Spreadsheet</th>
                    <th className="p-5 text-center text-sm font-bold text-muted-foreground">Generic CRM</th>
                    <th className="p-5 text-center text-sm font-bold text-primary">
                      <span className="inline-flex items-center gap-1.5"><span className="flex h-5 w-5 items-center justify-center rounded-md bg-primary text-[11px] text-primary-foreground">O</span>OZZO CRM</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {crmComparison.map((row, i) => (
                    <tr key={row.feature} className={i % 2 ? "bg-card-2/50" : ""}>
                      <td className="p-5 text-sm font-medium text-foreground">{row.feature}</td>
                      <td className="p-5 text-center"><Cell v={row.spreadsheet} /></td>
                      <td className="p-5 text-center"><Cell v={row.generic} /></td>
                      <td className="bg-primary-soft/40 p-5 text-center"><Cell v={row.ozzo} highlight /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </Container>
      </section>
      </Fold>

      {/* ─────────── SECTION 11 · FAQ ─────────── */}
      <section className="border-y border-border bg-card-2"><FaqSection items={crmFaqs} heading /></section>

      {/* ─────────── SECTION 12 · Plans ─────────── */}
      <section id="plans" className="py-24 md:py-28">
        <Container>
          <SectionHeading eyebrow="Plans" title="Buy CRM on its own — or add the field team" description="CRM stands alone for your front office. When your reps go on the road, add the Field line and every visit lands on the same customer record — one login for office and field." />
          <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
            <Reveal>
              <div className={`relative flex h-full flex-col rounded-3xl border border-primary/30 bg-card p-8 shadow-lg shadow-primary/5 ring-2 ${crmLine.ringClass}`}>
                <span className="absolute -top-3 left-8 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground shadow-md">CRM on its own</span>
                <h3 className={`text-xl font-bold ${crmLine.accentClass}`}>CRM<span className="ml-2 text-sm font-medium text-muted-foreground">{crmLine.sub}</span></h3>
                <ul className="mt-6 flex-1 space-y-3">
                  {crmLine.features.map((f) => (<li key={f} className="flex items-start gap-2.5 text-sm text-foreground"><Check className={`mt-0.5 h-4 w-4 shrink-0 ${crmLine.accentClass}`} />{f}</li>))}
                </ul>
                <Link href="/book-demo" className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary-hover">Book a demo <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="flex h-full flex-col gap-4">
                <p className="ozzo-eyebrow text-muted-foreground">Add the field team</p>
                <div className="rounded-3xl border border-primary/20 bg-primary-soft p-6 shadow-sm">
                  <h4 className="text-lg font-bold text-foreground">CRM + Field</h4>
                  <p className="mt-1 text-sm text-muted-foreground">Front office + field force, one login</p>
                  <p className="mt-3 text-sm leading-relaxed text-foreground">Everything in CRM plus field-force tracking — selfie + GPS attendance, live location, geo-tagged visits, beat routes and expenses — so office and field run on one record.</p>
                  <Link href="/plans" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">Compare every plan <ArrowRight className="h-4 w-4" /></Link>
                </div>
                <div className="mt-auto rounded-3xl border border-dashed border-border p-6">
                  <p className="flex items-center gap-2 text-sm font-semibold text-foreground"><Sparkles className="h-4 w-4 text-primary" /> In every plan</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {includedInEveryPlan.map((b) => (<span key={b} className="rounded-full border border-border bg-card-2 px-2.5 py-1 text-xs font-medium text-muted-foreground">{b}</span>))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ─────────── Enquiry form ─────────── */}
      <LeadSection
        title="Give every enquiry a process to move through"
        description="Tell us how your team sells today. We will call you and show you exactly how OZZO CRM runs on your own data."
      />
    </>
  );
}
