import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "@heroicons/react/20/solid";
import { collaborate, contact, photoAlt } from "../../data/content";
import { CORPORATE_TRAINING_URL, mailto, VIBE_CODING_PATH } from "../../data/links";
import { useCopy } from "../../hooks/useCopy";
import type { Photos } from "../../lib/photos";
import { Reveal } from "../ui/Reveal";
import { SectionLabel } from "../ui/SectionLabel";

export function Collaborate({ photos }: { photos: Photos }) {
  const tr = useCopy();

  const rows = [
    ...collaborate.items.map((item) => {
      const message = contact.options[item.key];
      // Mentoring has its own program page with booking; the others start with an email
      const href = item.key === "mentoring" ? VIBE_CODING_PATH : mailto(tr(message.subject), tr(message.body));
      return { ...item, href, external: false };
    }),
    { ...collaborate.corporate, href: CORPORATE_TRAINING_URL, external: true },
  ];

  return (
    <section id="collaborate" aria-labelledby="collaborate-heading" className="gap-top gap-bottom scroll-mt-20">
      <div className="container-page">
        <Reveal className="panel grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel>{tr(collaborate.label)}</SectionLabel>
            <h2 id="collaborate-heading" className="heading-section mt-3">
              {tr(collaborate.title)}
            </h2>
            <p className="text-body mt-4">{tr(collaborate.description)}</p>
            {photos.speaking && (
              <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-2xl">
                <Image src={photos.speaking} alt={tr(photoAlt.speaking)} fill sizes="(min-width: 976px) 340px, 100vw" className="object-cover" />
              </div>
            )}
          </div>

          <ul className="divide-y divide-zinc-200 dark:divide-white/10 lg:col-span-8 lg:pl-8">
            {rows.map((row) => (
              <li key={row.title.en}>
                <Link
                  href={row.href}
                  {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center justify-between gap-5 rounded-2xl py-6 transition-[padding,background-color] duration-300 hover:bg-brand-soft/60 motion-safe:hover:px-4 dark:hover:bg-white/5"
                >
                  <span>
                    <span className="block font-display text-xl font-semibold tracking-tight text-zinc-950 transition-colors group-hover:text-brand dark:text-white dark:group-hover:text-brand-light sm:text-2xl">
                      {tr(row.title)}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{tr(row.description)}</span>
                  </span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-canvas text-zinc-900 transition-colors group-hover:bg-brand group-hover:text-white dark:bg-white/10 dark:text-white">
                    <ArrowUpRightIcon className="h-5 w-5 transition-transform duration-300 motion-safe:group-hover:rotate-45" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
