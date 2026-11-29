import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/20/solid";
import { collaborate, photoAlt, training } from "../../data/content";
import { CORPORATE_TRAINING_URL } from "../../data/links";
import { corporateTrainings2026, CorporateTrainingItem, TrainingGroup } from "../../data/training2026";
import { useCopy } from "../../hooks/useCopy";
import type { Photos } from "../../lib/photos";
import { PillLink } from "../ui/PillLink";
import { RatingStars } from "../ui/RatingStars";
import { SectionLabel } from "../ui/SectionLabel";
import { Community } from "./Community";
import { Showcase } from "./Showcase";

type Filter = "all" | TrainingGroup;

const filterIds: Filter[] = ["all", "pln", "other"];
const total = corporateTrainings2026.length;

function TrainingCard({
  item,
  number,
  featured,
  photo,
  delay,
}: {
  item: CorporateTrainingItem;
  number: number;
  featured: boolean;
  photo?: string;
  delay: number;
}) {
  const tr = useCopy();

  return (
    <li
      style={{ animationDelay: `${delay}s` }}
      className={`rise-in group flex w-[82%] max-w-[300px] shrink-0 snap-start flex-col rounded-3xl border p-5 transition-shadow duration-300 hover:shadow-lg hover:shadow-black/10 ${
        featured
          ? "border-brand bg-brand text-white"
          : "border-black/5 bg-white text-zinc-950 dark:border-white/10 dark:bg-white/[0.04] dark:text-white"
      }`}
    >
      <div className="flex items-center justify-between gap-2 text-[11px] font-medium">
        <span className={`rounded-full border px-2.5 py-1 ${featured ? "border-white/35" : "border-zinc-200 text-zinc-500 dark:border-white/15 dark:text-zinc-400"}`}>
          {String(number).padStart(2, "0")} / {total}
        </span>
        {item.offline && (
          <span className={`rounded-full px-2.5 py-1 ${featured ? "bg-white/20" : "bg-brand-soft text-brand dark:bg-brand/20 dark:text-brand-light"}`}>
            {tr(training.offline)}
          </span>
        )}
      </div>

      <h3 className="mt-5 text-balance font-display text-[22px] font-semibold leading-[1.15] tracking-tight">{tr(item.program)}</h3>
      <p className={`mt-2 text-[13px] ${featured ? "text-white/80" : "text-zinc-500 dark:text-zinc-400"}`}>
        {item.client} · {tr(item.topic)}
      </p>

      <div className="mt-auto pt-5">
        <div className="stage-light relative flex aspect-[16/11] flex-col justify-end overflow-hidden rounded-2xl p-4 text-white">
          {photo ? (
            <Image src={photo} alt={`${tr(item.program)}, ${item.client}`} fill sizes="300px" className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-110" />
          ) : (
            <div aria-hidden>
              <span className="block font-display text-3xl font-bold leading-none tracking-[-0.04em]">{item.cover[0]}</span>
              {item.cover[1] && <span className="mt-1.5 block text-sm font-medium text-white/70">{item.cover[1]}</span>}
            </div>
          )}
        </div>
      </div>
    </li>
  );
}

export function Training({ photos }: { photos: Photos }) {
  const tr = useCopy();
  const listRef = useRef<HTMLUListElement>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [edges, setEdges] = useState({ start: true, end: false });

  const items = corporateTrainings2026
    .map((item, index) => ({ item, number: index + 1 }))
    .filter(({ item }) => filter === "all" || item.group === filter);

  const updateEdges = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    setEdges({
      start: list.scrollLeft <= 4,
      end: list.scrollLeft + list.clientWidth >= list.scrollWidth - 4,
    });
  }, []);

  // The list is re-created for each filter (see its key), so it starts at the left edge.
  useEffect(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, [filter, updateEdges]);

  const scroll = (direction: 1 | -1) => {
    const list = listRef.current;
    if (!list) return;
    list.scrollBy({ left: direction * Math.min(640, list.clientWidth * 0.9), behavior: "smooth" });
  };

  const arrow =
    "flex h-10 w-10 items-center justify-center rounded-full transition-colors disabled:cursor-default disabled:border disabled:border-zinc-300 disabled:bg-transparent disabled:text-zinc-400 dark:disabled:border-white/15";

  return (
    <section id="training" aria-labelledby="training-heading" className="gap-top gap-bottom scroll-mt-20">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className={photos.corporate ? "lg:col-span-6" : "lg:col-span-8"}>
            <SectionLabel>{tr(training.label)}</SectionLabel>
            <h2 id="training-heading" className="heading-section mt-3">
              {tr(training.title)}
            </h2>
            <p className="text-body mt-4">{tr(training.description)}</p>
            <div className="mt-6">
              <RatingStars score={training.rating.score} text={training.rating.text} label={tr(training.rating.label)} />
            </div>
          </div>
          {photos.corporate && (
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl lg:col-span-6">
              <Image src={photos.corporate} alt={tr(photoAlt.corporate)} fill sizes="(min-width: 976px) 540px, 100vw" className="object-cover" />
            </div>
          )}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4">
          <div role="group" aria-label="Filter" className="inline-flex rounded-full border border-black/5 bg-white p-1 dark:border-white/10 dark:bg-white/5">
            {filterIds.map((id) => {
              const count = corporateTrainings2026.filter((item) => id === "all" || item.group === id).length;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={filter === id}
                  onClick={() => setFilter(id)}
                  className={`relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                    filter === id
                      ? "text-white dark:text-zinc-950"
                      : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                  }`}
                >
                  {filter === id && (
                    <motion.span
                      layoutId="training-filter"
                      aria-hidden
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-zinc-950 dark:bg-white"
                    />
                  )}
                  <span className="relative">
                    {tr(training.filters[id])} <span className="opacity-60">{count}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => scroll(-1)} disabled={edges.start} aria-label={tr(training.previous)} className={`${arrow} bg-white text-zinc-900 hover:bg-zinc-100`}>
              <ChevronLeftIcon className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => scroll(1)} disabled={edges.end} aria-label={tr(training.next)} className={`${arrow} bg-brand text-white hover:bg-brand-hover`}>
              <ChevronRightIcon className="h-5 w-5" />
            </button>
            <PillLink href={CORPORATE_TRAINING_URL} className="ml-2">
              {tr(collaborate.corporate.title)}
            </PillLink>
          </div>
        </div>

        <ul key={filter} ref={listRef} onScroll={updateEdges} className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto">
          {items.map(({ item, number }, index) => (
            <TrainingCard key={item.id} item={item} number={number} featured={index === 0} photo={photos[`trainings/${item.id}`]} delay={Math.min(index, 4) * 0.07} />
          ))}
        </ul>
      </div>

      <Showcase />
      <Community photo={photos.community} />
    </section>
  );
}
