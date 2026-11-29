import { PlusIcon } from "@heroicons/react/20/solid";
import { program } from "../../data/vibeCoding";
import { useCopy } from "../../hooks/useCopy";
import { SectionLabel } from "../ui/SectionLabel";

export function Faq() {
  const tr = useCopy();
  const { faq } = program;

  return (
    <section id="faq" aria-labelledby="faq-heading" className="gap-bottom scroll-mt-20">
      <div className="container-page">
        <div className="panel grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel>{tr(faq.label)}</SectionLabel>
            <h2 id="faq-heading" className="heading-section mt-3">
              {tr(faq.title)}
            </h2>
          </div>
          <div className="divide-y divide-zinc-200 dark:divide-white/10 lg:col-span-8 lg:pl-8">
            {faq.items.map((item) => (
              <details key={item.question.en} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold tracking-tight text-zinc-950 dark:text-white [&::-webkit-details-marker]:hidden">
                  {tr(item.question)}
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-canvas transition-transform duration-300 group-open:rotate-45 group-open:bg-brand group-open:text-white dark:bg-white/10">
                    <PlusIcon className="h-5 w-5" aria-hidden />
                  </span>
                </summary>
                <p className="text-body rise-in mt-3 max-w-2xl">{tr(item.answer)}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
