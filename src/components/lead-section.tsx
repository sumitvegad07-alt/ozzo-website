import { CheckCircle2 } from "lucide-react";
import { Container, Eyebrow } from "./ui";
import { InquiryForm } from "./inquiry-form";

const DEFAULT_POINTS = [
  "A real walkthrough built around your workflow",
  "Straight answers on price and setup",
  "Guided onboarding and data migration, done with you",
];

/**
 * The inquiry form, inline, at the end of a page that earns search traffic.
 *
 * Until 26 December 2026 only /, /plans and /book-demo carried a form. The
 * four pages with most of the site's Google impressions sent a ready buyer to
 * another page to ask a question. This section is that missing form.
 *
 * `showTrial` is off on the DMS pages: DMS is switched on by our team, so it
 * has no self-serve trial and the page must not imply one.
 */
export function LeadSection({
  title,
  description,
  points = DEFAULT_POINTS,
  showTrial = true,
}: {
  title: string;
  description: string;
  points?: string[];
  showTrial?: boolean;
}) {
  return (
    <section
      id="enquire"
      className="relative scroll-mt-20 overflow-hidden bg-ink py-20 text-white md:py-24"
    >
      <div className="ozzo-grid pointer-events-none absolute inset-0 text-white/[0.05]" />
      <Container className="relative z-10">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>Talk to us</Eyebrow>
            <h2 className="ozzo-display mt-4 text-3xl text-white md:text-5xl">
              {title}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/65">
              {description}
            </p>
            <ul className="mt-8 space-y-4">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#37e0a0]" />
                  <span className="text-white/85">{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <InquiryForm showTrial={showTrial} />
        </div>
      </Container>
    </section>
  );
}
