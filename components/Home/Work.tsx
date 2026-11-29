import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "@heroicons/react/20/solid";
import { work } from "../../data/content";
import { useCopy } from "../../hooks/useCopy";
import { PillLink } from "../ui/PillLink";
import { Reveal } from "../ui/Reveal";
import { SectionLabel } from "../ui/SectionLabel";

export function Work() {
  const tr = useCopy();

  return (
    <section id="work" aria-labelledby="work-heading" className="gap-top scroll-mt-20">
      <div className="container-page">
        <div className="grid gap-4 md:grid-cols-2 md:items-end">
          <div>
            <SectionLabel>{tr(work.label)}</SectionLabel>
            <h2 id="work-heading" className="heading-section mt-3">
              {tr(work.title)}
            </h2>
          </div>
          <p className="text-body md:max-w-md md:justify-self-end">{tr(work.description)}</p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {work.items.map((item, index) => {
            const external = item.href.startsWith("http");
            return (
              <Reveal key={item.title} delay={index * 0.07}>
                <Link
                  href={item.href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex h-full flex-col rounded-3xl border border-black/5 bg-white p-3 transition-shadow hover:shadow-xl hover:shadow-black/5 dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-800">
                    <Image src={item.image} alt={item.title} fill sizes="(min-width: 768px) 360px, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
                    <p className="text-xs font-medium text-brand dark:text-brand-light">{tr(item.role)}</p>
                    <h3 className="mt-1 flex items-start justify-between gap-3 font-display text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
                      {item.title}
                      <ArrowUpRightIcon className="mt-1 h-4 w-4 shrink-0 text-zinc-400 group-hover:text-brand" aria-hidden />
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{tr(item.description)}</p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <PillLink href="/frontend">{tr(work.allEngineering)}</PillLink>
          <PillLink href="/uiux" variant="light" className="border border-black/10">
            {tr(work.allDesign)}
          </PillLink>
        </div>
      </div>
    </section>
  );
}
