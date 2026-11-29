import { program } from "../../data/vibeCoding";
import { useCopy } from "../../hooks/useCopy";
import { Reveal } from "../ui/Reveal";
import { SectionLabel } from "../ui/SectionLabel";

export function Steps() {
  const tr = useCopy();
  const { steps } = program;

  return (
    <section id="how" aria-labelledby="how-heading" className="gap-top gap-bottom scroll-mt-20">
      <div className="container-page">
        <SectionLabel>{tr(steps.label)}</SectionLabel>
        <h2 id="how-heading" className="heading-section mt-3">
          {tr(steps.title)}
        </h2>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.items.map((step, index) => (
            <li key={step.title.en}>
              <Reveal delay={index * 0.1} className="h-full">
                <div className="h-full rounded-3xl border border-black/5 bg-white p-7 dark:border-white/10 dark:bg-white/[0.04]">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-soft text-sm font-bold text-brand dark:bg-brand/25 dark:text-brand-light">
                    {index + 1}
                  </span>
                  <h3 className="mt-8 font-display text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">{tr(step.title)}</h3>
                  <p className="text-body mt-2">{tr(step.text)}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
