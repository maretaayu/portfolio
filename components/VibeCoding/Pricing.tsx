import { CheckIcon, ChevronRightIcon, MinusIcon } from "@heroicons/react/20/solid";
import { plans, program } from "../../data/vibeCoding";
import type { PlanId } from "../../lib/vibeCodingDb";
import { useCopy } from "../../hooks/useCopy";
import { Reveal } from "../ui/Reveal";
import { SectionLabel } from "../ui/SectionLabel";

export function Pricing({ onSelect }: { onSelect: (plan: PlanId) => void }) {
  const tr = useCopy();
  const { pricing } = program;

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="gap-bottom scroll-mt-20">
      <div className="container-page">
        <SectionLabel>{tr(pricing.label)}</SectionLabel>
        <h2 id="pricing-heading" className="heading-section mt-3">
          {tr(pricing.title)}
        </h2>
        <p className="text-body mt-3">{tr(pricing.description)}</p>

        <ul className="mt-10 grid items-stretch gap-5 lg:grid-cols-3">
          {plans.map((plan, index) => {
            const featured = plan.popular;
            const muted = featured ? "text-white/75" : "text-zinc-500 dark:text-zinc-400";
            return (
              <li key={plan.id}>
                <Reveal delay={index * 0.08} className="h-full">
                  <article
                    className={`flex h-full flex-col rounded-3xl border p-7 transition-[transform,box-shadow] duration-300 ${
                      plan.soldOut ? "" : "hover:shadow-xl hover:shadow-black/10 motion-safe:hover:-translate-y-1.5"
                    } ${
                      featured
                        ? "border-brand bg-brand text-white"
                        : "border-black/5 bg-white text-zinc-950 dark:border-white/10 dark:bg-white/[0.04] dark:text-white"
                    }`}
                  >
                    <div className="flex min-h-[28px] items-center justify-between gap-3">
                      <h3 className="font-display text-xl font-bold tracking-tight">{plan.name}</h3>
                      {featured && <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">{tr(pricing.popular)}</span>}
                      {plan.soldOut && (
                        <span className="rounded-full bg-zinc-200 px-3 py-1 text-xs font-semibold text-zinc-700 dark:bg-white/15 dark:text-zinc-200">
                          {tr(pricing.soldOut)}
                        </span>
                      )}
                    </div>
                    <p className="mt-5 flex flex-wrap items-baseline gap-x-2">
                      <span className="font-display text-4xl font-bold tracking-tight">{plan.price}</span>
                      {plan.originalPrice && <s className={`text-sm ${muted}`}>{plan.originalPrice}</s>}
                    </p>
                    <p className={`text-[13px] ${muted}`}>
                      {tr(plan.unit)}
                      {plan.originalPrice && ` · ${tr(pricing.earlyBird)}`}
                    </p>
                    <p className={`mt-4 text-sm leading-relaxed ${featured ? "text-white/90" : "text-zinc-600 dark:text-zinc-300"}`}>{tr(plan.summary)}</p>

                    {plan.schedule && (
                      <ol className="mt-5 space-y-2 rounded-2xl bg-canvas p-4 text-[13px] dark:bg-white/5">
                        {plan.schedule.map((day, dayIndex) => (
                          <li key={day.en} className="flex gap-3">
                            <span className="w-12 shrink-0 font-semibold text-brand dark:text-brand-light">
                              {tr({ en: "Day", id: "Hari" })} {dayIndex + 1}
                            </span>
                            <span className="text-zinc-700 dark:text-zinc-300">{tr(day)}</span>
                          </li>
                        ))}
                      </ol>
                    )}

                    <ul className="mt-5 space-y-2.5 text-sm">
                      {plan.included.map((feature) => (
                        <li key={feature.en} className="flex gap-2.5">
                          <CheckIcon className={`mt-0.5 h-4 w-4 shrink-0 ${featured ? "text-white" : "text-brand dark:text-brand-light"}`} aria-hidden />
                          {tr(feature)}
                        </li>
                      ))}
                      {plan.excluded?.map((feature) => (
                        <li key={feature.en} className={`flex gap-2.5 ${muted}`}>
                          <MinusIcon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                          <span>
                            <span className="sr-only">{tr({ en: "Not included: ", id: "Tidak termasuk: " })}</span>
                            {tr(feature)}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-8">
                      <button
                        type="button"
                        onClick={() => onSelect(plan.id)}
                        disabled={plan.soldOut}
                        className={`group flex w-full items-center justify-between rounded-full py-2 pl-5 pr-2 text-sm font-semibold transition-transform enabled:motion-safe:active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-zinc-200 disabled:text-zinc-500 dark:disabled:bg-white/10 dark:disabled:text-zinc-400 ${
                          featured ? "bg-white text-zinc-950" : "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
                        }`}
                      >
                        {tr(plan.soldOut ? pricing.soldOut : plan.cta)}
                        <span className={`flex h-7 w-7 items-center justify-center rounded-full bg-brand text-white ${plan.soldOut ? "invisible" : ""}`}>
                          <ChevronRightIcon className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-0.5" aria-hidden />
                        </span>
                      </button>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
