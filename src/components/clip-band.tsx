import { Check } from "lucide-react";
import { Clip } from "./clip";
import { Container } from "./ui";
import { Reveal } from "./reveal";
import type { ClipId } from "@/lib/ai-features";
import { cn } from "@/lib/utils";

/** One feature: a clip, a big line and at most a few short facts. */
export function ClipBand({
  clip,
  title,
  line,
  points = [],
  flip = false,
  dark = false,
  id,
  children,
}: {
  clip: ClipId;
  title: React.ReactNode;
  line: string;
  points?: string[];
  flip?: boolean;
  dark?: boolean;
  id?: string;
  children?: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn("relative scroll-mt-20 overflow-clip py-20 md:py-28", dark && "bg-ink text-white")}
    >
      {dark && (
        <div
          className={cn(
            "pointer-events-none absolute top-1/4 h-[460px] w-[560px] rounded-full bg-[#7c3aed]/25 blur-[140px]",
            flip ? "-left-24" : "-right-24",
          )}
        />
      )}
      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <Reveal variant={flip ? "right" : "left"} className={flip ? "lg:order-2" : ""}>
            <h2 className={cn("ozzo-display text-4xl md:text-6xl", dark ? "text-white" : "text-foreground")}>
              {title}
            </h2>
            <p className={cn("mt-6 max-w-lg text-lg leading-relaxed", dark ? "text-white/70" : "text-muted-foreground")}>
              {line}
            </p>
            {points.length > 0 && (
              <ul className="mt-8 space-y-3.5">
                {points.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <span
                      className={cn(
                        "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full",
                        dark ? "bg-white/10 text-[#c4b5fd]" : "bg-primary-soft text-primary",
                      )}
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    <span className={cn("text-base font-medium", dark ? "text-white/90" : "text-foreground")}>{p}</span>
                  </li>
                ))}
              </ul>
            )}
            {children}
          </Reveal>
          <Reveal variant="scale" delay={100} className={flip ? "lg:order-1" : ""}>
            <Clip id={clip} className="mx-auto max-w-[34rem]" />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
