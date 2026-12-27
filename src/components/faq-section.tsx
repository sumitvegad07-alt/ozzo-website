import { Plus } from "lucide-react";
import { Container, SectionHeading } from "./ui";
import { Reveal } from "./reveal";
import { faqs } from "@/lib/content";

const SHOWN = 7;

export function FaqSection({
  items = faqs,
  heading = true,
}: {
  items?: { q: string; a: string }[];
  heading?: boolean;
}) {
  return (
    <section id="faq" className="py-24">
      <Container className="max-w-3xl">
        {heading && (
          <SectionHeading
            title="Questions, answered"
          />
        )}
        <div className="space-y-3">
          {items.slice(0, SHOWN).map((item, i) => (
            <Reveal key={item.q} delay={i * 40}>
              <Question item={item} />
            </Reveal>
          ))}
        </div>
        {items.length > SHOWN && (
          // Closed, but still in the HTML for search and AI engines.
          <details className="group/more mt-3">
            <summary className="mx-auto flex w-fit cursor-pointer list-none items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-bold text-primary group-open/more:hidden">
              Show {items.length - SHOWN} more questions
            </summary>
            <div className="space-y-3">
              {items.slice(SHOWN).map((item) => (
                <Question key={item.q} item={item} />
              ))}
            </div>
          </details>
        )}
      </Container>
    </section>
  );
}

function Question({ item }: { item: { q: string; a: string } }) {
  return (
    <details className="group rounded-2xl border border-border bg-card p-5 [&_svg]:open:rotate-45">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-foreground marker:hidden">
        {item.q}
        <Plus className="h-5 w-5 shrink-0 text-primary transition-transform duration-200" />
      </summary>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
    </details>
  );
}
