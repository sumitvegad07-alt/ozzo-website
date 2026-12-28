import { ChevronDown } from "lucide-react";
import { Container } from "./ui";
import { cn } from "@/lib/utils";

/**
 * The section right after a film: one plain answer to "what is this?". It has
 * to make sense without the rest of the page, because search and AI answers
 * quote it.
 */
export function PageIntro({ children, links }: { children: React.ReactNode; links?: React.ReactNode }) {
  return (
    <section className="relative overflow-clip bg-ink py-20 text-white md:py-28">
      <div className="pointer-events-none absolute -left-32 top-0 h-[460px] w-[560px] rounded-full bg-[#2563eb]/20 blur-[150px]" />
      <Container className="relative z-10">
        <p className="max-w-4xl text-xl leading-relaxed text-white/85 md:text-[1.75rem] md:leading-[1.5]">{children}</p>
        {links && <div className="mt-9 flex flex-wrap items-center gap-3">{links}</div>}
      </Container>
    </section>
  );
}

/**
 * Longer reading, folded behind one line. The text stays in the page, so
 * search engines and find-in-page still reach it.
 */
export function Fold({
  title,
  id,
  className,
  children,
}: {
  title: string;
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <details id={id} className={cn("group/fold scroll-mt-20 border-t border-border", className)}>
      <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        <Container className="flex items-center justify-between gap-6 py-8 md:py-10">
          <h2 className="ozzo-display text-2xl text-foreground md:text-4xl">{title}</h2>
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground">
            <ChevronDown className="h-5 w-5 transition-transform duration-300 group-open/fold:rotate-180" aria-hidden />
          </span>
        </Container>
      </summary>
      {children}
    </details>
  );
}
