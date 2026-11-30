import Image from "next/image";
import { photoAlt, recognition } from "../../data/content";
import { useCopy } from "../../hooks/useCopy";
import type { Photos } from "../../lib/photos";
import { Reveal } from "../ui/Reveal";
import { SectionLabel } from "../ui/SectionLabel";

export function Recognition({ photos }: { photos: Photos }) {
  const tr = useCopy();
  const cards = [
    { ...recognition.featured, photo: "recognition", alt: tr(photoAlt.recognition) },
    ...recognition.documented.map((award) => ({ ...award, alt: `${tr(award.title)} ${tr(award.year)}` })),
  ];

  return (
    <section id="awards" aria-labelledby="recognition-heading" className="scroll-mt-20">
      <div className="container-page">
        <Reveal className="panel">
          <SectionLabel>{tr(recognition.label)}</SectionLabel>
          <h2 id="recognition-heading" className="heading-section mt-3">
            {tr(recognition.title)}
          </h2>

          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {cards.map((award) => (
              <li key={award.title.en} className="group flex flex-col overflow-hidden rounded-2xl bg-canvas transition-[transform,box-shadow] duration-300 hover:shadow-xl hover:shadow-black/10 motion-safe:hover:-translate-y-1.5 dark:bg-white/5">
                {photos[award.photo] && (
                  <div className="relative aspect-[7/5] w-full overflow-hidden">
                    <Image src={photos[award.photo]} alt={award.alt} fill sizes="(min-width: 768px) 340px, 100vw" className="object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-105" />
                  </div>
                )}
                <div className="p-5">
                  <p className="text-sm font-medium tabular-nums text-brand dark:text-brand-light">{tr(award.year)}</p>
                  <h3 className="mt-1 font-display text-lg font-semibold leading-snug tracking-tight text-zinc-950 dark:text-white">{tr(award.title)}</h3>
                  {award.detail && <p className="mt-1 text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400">{tr(award.detail)}</p>}
                </div>
              </li>
            ))}
          </ul>

          <ul className="mt-8 grid gap-x-8 gap-y-5 border-t border-zinc-200 pt-8 dark:border-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {recognition.others.map((award) => (
              <li key={award.title.en}>
                <p className="text-sm font-medium tabular-nums text-brand dark:text-brand-light">{award.year}</p>
                <h3 className="mt-1 font-display text-base font-semibold leading-snug tracking-tight text-zinc-950 dark:text-white">{tr(award.title)}</h3>
                <p className="mt-0.5 text-[13px] text-zinc-500 dark:text-zinc-400">{tr(award.detail)}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
