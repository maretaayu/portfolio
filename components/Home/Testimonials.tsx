import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { PauseIcon, PlayIcon } from "@heroicons/react/20/solid";
import { testimonials } from "../../data/content";
import { VIBE_CODING_PATH } from "../../data/links";
import { program } from "../../data/vibeCoding";
import { useColumnCount } from "../../hooks/useColumnCount";
import { useCopy } from "../../hooks/useCopy";
import { PillLink } from "../ui/PillLink";
import { SectionLabel } from "../ui/SectionLabel";

type Testimonial = (typeof testimonials.items)[number];

/** Pixels per second. Slow enough to read a quote while it moves. */
const SPEED = 14;

const initials = (name: string) =>
  name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("");

/** Shares the quotes out so the columns end up with similar heights. */
function toColumns(items: Testimonial[], count: number) {
  const columns = Array.from({ length: count }, () => ({ weight: 0, items: [] as Testimonial[] }));
  for (const item of [...items].sort((a, b) => b.quote.id.length - a.quote.id.length)) {
    const lightest = columns.reduce((a, b) => (b.weight < a.weight ? b : a));
    lightest.items.push(item);
    // the constant stands for the name block, so short quotes still count for something
    lightest.weight += item.quote.id.length + 140;
  }
  return columns;
}

function Card({ item }: { item: Testimonial }) {
  const tr = useCopy();

  return (
    <figure className="mb-5 rounded-3xl border border-black/5 bg-white p-6 dark:border-white/10 dark:bg-white/[0.04]">
      <blockquote className="text-base leading-relaxed text-zinc-800 dark:text-zinc-200">
        “{tr(item.quote)}”
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-xs font-bold text-brand dark:bg-brand/25 dark:text-brand-light">
          {initials(item.name)}
        </span>
        <span>
          <span className="block font-display text-sm font-semibold text-zinc-950 dark:text-white">{item.name}</span>
          <span className="block text-xs text-zinc-500 dark:text-zinc-400">{item.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

/** One drifting column. Its duration follows its height, so every column moves at the same pace. */
function Column({ items, running }: { items: Testimonial[]; running: boolean }) {
  const firstCopy = useRef<HTMLDivElement>(null);
  const [seconds, setSeconds] = useState(120);

  useEffect(() => {
    const element = firstCopy.current;
    if (!element) return;
    const observer = new ResizeObserver(() => setSeconds(Math.round(element.offsetHeight / SPEED)));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`min-w-0 flex-1 ${running ? "marquee-up" : ""}`} style={{ "--duration": `${seconds}s` } as React.CSSProperties}>
      <div ref={firstCopy}>
        {items.map((item) => (
          <Card key={item.name} item={item} />
        ))}
      </div>
      {/* Second copy for the seamless loop, hidden from screen readers */}
      <div aria-hidden className="motion-reduce:hidden">
        {items.map((item) => (
          <Card key={item.name} item={item} />
        ))}
      </div>
    </div>
  );
}

/** On the program page the button invites a review instead of linking to that same page. */
export function Testimonials({ variant = "home" }: { variant?: "home" | "program" }) {
  const tr = useCopy();
  const columns = toColumns(testimonials.items, useColumnCount());
  const [paused, setPaused] = useState(false);

  // Every column waits at the top until the list is on screen, and returns there once it is
  // fully out of view, so a visitor always arrives to whole cards starting on the same line.
  const list = useRef<HTMLDivElement>(null);
  const mostlyVisible = useInView(list, { amount: 0.25 });
  const visibleAtAll = useInView(list);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (mostlyVisible) setRunning(true);
    else if (!visibleAtAll) setRunning(false);
  }, [mostlyVisible, visibleAtAll]);

  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="gap-bottom scroll-mt-20">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel>{tr(testimonials.label)}</SectionLabel>
            <h2 id="testimonials-heading" className="heading-section mt-3">
              {tr(testimonials.title)}
            </h2>
            {tr(testimonials.translated) && <p className="mt-2 text-xs text-zinc-500">{tr(testimonials.translated)}</p>}
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPaused((value) => !value)}
              aria-label={tr(paused ? testimonials.play : testimonials.pause)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-zinc-900 transition-transform motion-safe:active:scale-95 motion-reduce:hidden dark:bg-white/10 dark:text-white"
            >
              {paused ? <PlayIcon className="h-4 w-4" /> : <PauseIcon className="h-4 w-4" />}
            </button>
            {variant === "home" ? (
              <PillLink href={VIBE_CODING_PATH}>{tr(testimonials.cta)}</PillLink>
            ) : (
              <PillLink href={`${VIBE_CODING_PATH}/review`}>{tr(program.review.link)}</PillLink>
            )}
          </div>
        </div>

        <div
          ref={list}
          data-paused={paused}
          className="marquee mt-14 flex h-[680px] items-start gap-5 overflow-hidden [mask-image:linear-gradient(to_bottom,black_calc(100%-48px),transparent)] motion-reduce:h-auto motion-reduce:[mask-image:none]"
        >
          {columns.map((column, index) => (
            <Column key={`${columns.length}-${index}`} items={column.items} running={running} />
          ))}
        </div>
      </div>
    </section>
  );
}
