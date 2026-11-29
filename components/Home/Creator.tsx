import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRightIcon, PlayIcon } from "@heroicons/react/20/solid";
import { FaInstagram, FaTiktok } from "react-icons/fa";
import { creator, photoAlt, videos } from "../../data/content";
import { EBOOK_URL, INSTAGRAM_URL, TIKTOK_URL } from "../../data/links";
import { useCopy } from "../../hooks/useCopy";
import type { Photos } from "../../lib/photos";
import { CountUp } from "../ui/CountUp";
import { TopicStickers } from "./TopicStickers";
import { Reveal } from "../ui/Reveal";
import { SectionLabel } from "../ui/SectionLabel";

const platforms = [
  { name: "Instagram", href: INSTAGRAM_URL, Icon: FaInstagram, count: creator.platforms.instagram },
  { name: "TikTok", href: TIKTOK_URL, Icon: FaTiktok, count: creator.platforms.tiktok },
];

export function Creator({ photos }: { photos: Photos }) {
  const tr = useCopy();
  const photoArea = useRef<HTMLDivElement>(null);

  return (
    <section id="creator" aria-labelledby="creator-heading" className="gap-top scroll-mt-20">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="lg:col-span-5">
            <SectionLabel>{tr(creator.label)}</SectionLabel>
            <h2 id="creator-heading" className="heading-section mt-3">
              {tr(creator.title)}
            </h2>
            <p className="text-body mt-5">{tr(creator.description)}</p>

            <div className="mt-7 grid grid-cols-2 gap-3">
              {platforms.map(({ name, href, Icon, count }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="stage-light group rounded-2xl p-5 text-white transition-transform duration-300 motion-safe:hover:-translate-y-1.5"
                >
                  <span className="flex items-center justify-between">
                    <Icon className="h-5 w-5 transition-transform duration-300 motion-safe:group-hover:-rotate-12 motion-safe:group-hover:scale-125" aria-hidden />
                    <ArrowUpRightIcon className="h-4 w-4 text-white/60 transition-transform duration-300 group-hover:text-white motion-safe:group-hover:rotate-45" aria-hidden />
                  </span>
                  <span className="mt-6 block font-display text-3xl font-bold tracking-tight">
                    <CountUp value={count} />
                  </span>
                  <span className="block text-xs text-white/70">
                    {tr(creator.followers)} · {name}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-8">
            <h3 className="sr-only">{tr(creator.topicsTitle)}</h3>
            <div ref={photoArea} className="relative mb-4 md:mb-7">
              <div className="stage-light relative aspect-[4/5] overflow-hidden rounded-3xl md:aspect-[4/3]">
                {photos.creator && (
                  <Image src={photos.creator} alt={tr(photoAlt.creator)} fill sizes="(min-width: 976px) 600px, (min-width: 768px) 100vw, 170vw" className="object-cover" />
                )}
              </div>
              <TopicStickers area={photoArea} />
            </div>
          </div>
        </div>

        <div className="mt-24 flex flex-wrap items-center justify-between gap-4 md:mt-32">
          <h3 className="font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">{tr(videos.title)}</h3>
          <a href={EBOOK_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline dark:text-brand-light">
            {tr(videos.ebook)}
            <ArrowUpRightIcon className="h-4 w-4" aria-hidden />
          </a>
        </div>

        <Reveal className="mt-8 grid gap-6 md:grid-cols-3">
          {videos.items.map((video) => (
            <a key={video.id} href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer" className="group block">
              <div className="relative aspect-video overflow-hidden rounded-3xl bg-zinc-900">
                <Image
                  src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 360px, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white shadow-lg transition-transform duration-300 motion-safe:group-hover:scale-125">
                  <PlayIcon className="h-5 w-5" aria-hidden />
                </span>
              </div>
              <h4 className="mt-4 px-1 font-display text-base font-semibold leading-snug tracking-tight text-zinc-950 group-hover:text-brand dark:text-white">
                {tr(video.title)}
              </h4>
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
