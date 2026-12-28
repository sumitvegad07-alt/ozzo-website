import { AI_RATES, AI_TOP_UPS, aiTopUpRules } from "@/lib/ai-features";
import { planById, planOrder } from "@/lib/plans";
import { formatINR } from "@/lib/quote";

/** What the AI Bundle costs on each plan. For dark sections. */
export function AiRates() {
  return (
    <ul className="grid gap-3 text-left text-white sm:grid-cols-2">
      {planOrder.map((id) => {
        const rate = AI_RATES[id];
        if (!rate) return null;
        return (
          <li key={id} className="rounded-2xl border border-white/15 bg-white/[0.06] p-5">
            <p className="text-base font-bold">{planById(id).name}</p>
            <p className="mt-2 text-3xl font-extrabold tracking-tight tabular-nums">
              {formatINR(rate.priceInr)}
            </p>
            <p className="text-sm text-white/75">per user per year</p>
            <p className="mt-3 text-sm font-semibold">
              {rate.creditsPerMonth} AI credits per user every month
            </p>
          </li>
        );
      })}
    </ul>
  );
}

/** Extra credits for a busy month. For dark sections. */
export function AiTopUps() {
  return (
    <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 text-left text-white">
      <h3 className="text-base font-bold">Busy month? Add more credits.</h3>
      <dl className="mt-3 divide-y divide-white/10">
        {AI_TOP_UPS.map((t) => (
          <div key={t.credits} className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="text-sm font-semibold">
              {t.credits.toLocaleString("en-IN")} credits
            </dt>
            <dd className="text-xl font-extrabold tabular-nums">{formatINR(t.priceInr)}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-sm leading-relaxed text-white/70">
        Plus 18% GST. Same price on every plan with the AI Bundle. {aiTopUpRules}
      </p>
    </div>
  );
}
