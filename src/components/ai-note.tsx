import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Container } from "./ui";
import { aiLanguages, aiPriceLine } from "@/lib/ai-features";

/**
 * A short OZZO AI block for pages that are not about AI. It says only what
 * /ai says, and the price comes from ai-features.ts, so it cannot drift.
 * It makes no claim about other vendors: several of them have AI too.
 */
export function AiNote({ className }: { className?: string }) {
  return (
    <section aria-label="OZZO AI" className={className ?? "py-14 md:py-16"}>
      <Container>
        <div className="mx-auto max-w-4xl rounded-3xl bg-ink p-8 text-white md:p-10">
          <h2 className="flex items-center gap-3 text-2xl font-bold md:text-3xl">
            <Sparkles className="h-6 w-6 shrink-0 text-[#c4b5fd]" aria-hidden />
            OZZO AI: say it or snap it
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/80">
            Speak in {aiLanguages}, or take a photo of a handwritten list, bill or visiting card.
            OZZO AI fills the form for orders, expenses, payments, customers, leads and quotations.
            Your person checks it and presses Save.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-white/65">
            Photo and voice entry come with the AI Bundle, an optional add-on {aiPriceLine} plus 18%
            GST. It works with every plan except CRM only, and the forms depend on your plan.
          </p>
          <Link
            href="/ai"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#c4b5fd] hover:text-white"
          >
            See OZZO AI
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </Container>
    </section>
  );
}
