import Link from "next/link";
import {
  ArrowRight,
  Camera,
  ClipboardList,
  IndianRupee,
  Mic,
  Receipt,
  ShoppingCart,
  Store,
  UserPlus,
} from "lucide-react";
import { Container } from "@/components/ui";
import { TrialNote } from "@/components/trial-note";
import { VoiceOrderClip } from "@/components/ai/voice-order-clip";
import { startingFrom } from "@/lib/plans";

/**
 * Home hero: the AI entry, proved by a recording instead of described.
 *
 * "The AI SFA that fills itself" is a description, not a "first" claim: other
 * Indian products also sell voice entry (checked 2026-12-27). Keep it so.
 */

/** Every form that takes a photo or a voice note, and what the photo is of. */
const FORMS = [
  { icon: ShoppingCart, name: "Order", photo: "Handwritten list" },
  { icon: Receipt, name: "Expense", photo: "Bill" },
  { icon: IndianRupee, name: "Payment", photo: "Cheque or UPI" },
  { icon: Store, name: "Customer", photo: "Shop board" },
  { icon: UserPlus, name: "Lead", photo: "Visiting card" },
  { icon: ClipboardList, name: "Quotation", photo: "Handwritten list" },
];

export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-ink pt-32 pb-28 text-white md:pt-36">
      <div className="ozzo-grid pointer-events-none absolute inset-0 text-white/[0.05]" />
      <div className="pointer-events-none absolute inset-0">
        <div className="animate-drift-a absolute -left-24 -top-24 h-[520px] w-[520px] rounded-full bg-[#2563eb]/25 blur-[130px]" />
        <div className="animate-drift-b absolute right-0 top-0 h-[560px] w-[560px] rounded-full bg-[#7c3aed]/30 blur-[140px]" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />

      <Container className="relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-8">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white/75">
              Field sales, workforce and CRM in one app
            </p>
            <h1 className="ozzo-display mt-5 max-w-xl text-[2.9rem] leading-[1.03] sm:text-6xl xl:text-[4.6rem]">
              The AI SFA that <span className="ozzo-gradient-bright">fills itself</span>
            </h1>
            <p className="mt-6 max-w-lg text-xl leading-relaxed text-white/80">
              Just speak or take a photo. OZZO fills the form. Your rep checks it
              and presses Save.
            </p>

            <div className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="/book-demo"
                className="group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-6 py-3.5 xl:px-7 text-sm font-bold text-ink transition-transform hover:-translate-y-0.5"
              >
                Book a free demo
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/plans"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/25 px-6 py-3.5 xl:px-7 text-sm font-bold text-white transition-colors hover:border-white/60"
              >
                {/* Both currencies ship in the HTML; CSS shows one. */}
                <span data-cur-only data-c="INR">{startingFrom("INR")}</span>
                <span data-cur-only data-c="USD">{startingFrom("USD")}</span>
              </Link>
            </div>
            <TrialNote className="mt-4 text-white/75" />
          </div>

          <VoiceOrderClip />
        </div>

        <div className="mt-16 rounded-3xl border border-white/12 bg-white/[0.05] p-5 md:p-7">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <h2 className="text-lg font-bold">Six forms. Speak or take a photo.</h2>
            <p className="text-sm text-white/70">Hindi, Gujarati and English, even mixed</p>
          </div>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {FORMS.map((f) => (
              <li key={f.name} className="rounded-2xl bg-white p-4 text-foreground">
                <div className="flex items-center justify-between text-primary">
                  <f.icon className="h-6 w-6" />
                  <span className="flex gap-1.5 text-muted-foreground">
                    <Mic className="h-4 w-4" aria-label="Voice" />
                    <Camera className="h-4 w-4" aria-label="Photo" />
                  </span>
                </div>
                <p className="mt-3 font-bold">{f.name}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{f.photo}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs leading-relaxed text-white/60">
            AI entry is an add-on and needs internet. Lead and quotation need a plan with CRM.
          </p>
        </div>
      </Container>
    </section>
  );
}
