import { TouchEvent, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useInView } from "framer-motion";
import { ChevronRightIcon, PauseIcon, PlayIcon, SpeakerWaveIcon, SpeakerXMarkIcon } from "@heroicons/react/20/solid";
import { showcase } from "../../data/content";
import { useCopy } from "../../hooks/useCopy";

const { items } = showcase;

const control =
  "flex h-10 w-10 items-center justify-center rounded-full bg-night/70 text-white backdrop-blur transition-transform motion-safe:hover:scale-110 motion-safe:active:scale-95";

/**
 * Classroom videos on a full screen, one at a time, with the next one waiting at the side.
 * On phones the video sits above the text. It plays muted while on screen and moves on when
 * it ends. People who ask for reduced motion start it themselves.
 */
export function Showcase() {
  const tr = useCopy();
  const screen = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const nearby = useInView(screen, { margin: "400px", once: true });
  const visible = useInView(screen, { amount: 0.5 });
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  /** What the visitor last chose with the button; null means follow the scroll position. */
  const [wanted, setWanted] = useState<boolean | null>(null);
  const touchX = useRef<number | null>(null);
  const current = items[index];
  const upcoming = items[(index + 1) % items.length];

  const show = (next: number) => {
    setIndex((next + items.length) % items.length);
    setPlaying(false);
    setWanted(null);
  };

  useEffect(() => {
    const element = video.current;
    if (!element || !nearby) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (visible && (wanted ?? !reduced)) element.play().catch(() => setPlaying(false));
    else element.pause();
  }, [index, nearby, visible, wanted]);

  const onTouchEnd = (event: TouchEvent) => {
    if (touchX.current === null) return;
    const distance = event.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(distance) > 50) show(index + (distance < 0 ? 1 : -1));
  };

  return (
    <div
      ref={screen}
      role="group"
      aria-label={tr(showcase.label)}
      onTouchStart={(event) => (touchX.current = event.touches[0].clientX)}
      onTouchEnd={onTouchEnd}
      className="arch-top relative isolate mt-[var(--section-gap)] flex overflow-hidden bg-night text-white md:min-h-[max(640px,100svh)] md:items-center"
    >
      {/* Wide screens: the video's own colours, blurred, fill the space around it */}
      <div aria-hidden className="absolute inset-0 -z-10 hidden md:block">
        <Image key={current.poster} src={current.poster} alt="" fill sizes="200px" className="rise-in scale-125 object-cover opacity-60 blur-3xl" />
        <div className="absolute inset-0 bg-gradient-to-r from-night/90 via-night/65 to-night/45" />
        {/* Ends in solid night, where the photo below picks it up */}
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-night to-transparent" />
      </div>

      <div className="flex w-full flex-col md:mx-auto md:max-w-7xl md:flex-row md:items-center md:gap-8 md:px-8 md:pb-6 md:pt-[88px] lg:gap-12">
        <div className="relative z-10 px-6 pb-12 pt-4 text-center md:min-w-0 md:flex-1 md:p-0 md:text-left">
          {/* All texts share one grid cell, so nothing jumps between slides */}
          <div className="grid">
            {items.map((item, position) => (
              <div key={item.id} className={`[grid-area:1/1] ${position === index ? "rise-in" : "invisible"}`}>
                <p className="text-[13px] font-semibold text-brand-light sm:text-sm">{tr(item.source)}</p>
                <h3 className="mt-3 text-balance font-display text-[2.25rem] font-bold leading-[1.05] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
                  {tr(item.title)}
                </h3>
                <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-white/80 sm:text-lg md:mx-0">{tr(item.description)}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-1 md:justify-start">
            {items.map((item, position) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={position === index}
                onClick={() => show(position)}
                className={`rounded-full px-5 py-2.5 text-[13px] font-semibold transition-colors ${
                  position === index ? "bg-white text-zinc-950" : "bg-white/10 text-white/80 hover:bg-white/20 hover:text-white"
                }`}
              >
                {item.tab}
              </button>
            ))}
          </div>
        </div>

        {/* The current video: above the text on phones, as tall as the screen allows elsewhere */}
        <div className="relative order-first h-[62svh] max-h-[640px] min-h-[380px] overflow-hidden md:order-none md:aspect-[9/16] md:h-[calc(100svh-120px)] md:max-h-[820px] md:min-h-[520px] md:shrink-0 md:rounded-[2rem] md:border-4 md:border-white/15 md:shadow-2xl md:shadow-black/50">
          <video
            key={current.id}
            ref={video}
            src={nearby ? current.video : undefined}
            poster={current.poster}
            aria-label={tr(current.videoLabel)}
            className="rise-in h-full w-full object-cover"
            style={{ objectPosition: current.focus }}
            muted={muted}
            playsInline
            preload="none"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => show(index + 1)}
          />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/5 bg-gradient-to-t from-night to-transparent md:hidden" />
          <div className="absolute bottom-4 right-4 z-10 flex gap-2">
            <button type="button" className={control} onClick={() => setWanted(!playing)} aria-label={tr(playing ? showcase.pause : showcase.play)}>
              {playing ? <PauseIcon className="h-5 w-5" /> : <PlayIcon className="h-5 w-5" />}
            </button>
            <button type="button" className={control} onClick={() => setMuted((value) => !value)} aria-label={tr(muted ? showcase.soundOn : showcase.soundOff)}>
              {muted ? <SpeakerXMarkIcon className="h-5 w-5" /> : <SpeakerWaveIcon className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* What comes next */}
        <button
          type="button"
          onClick={() => show(index + 1)}
          aria-label={upcoming.tab}
          className="group relative hidden aspect-[9/16] h-[calc((100svh-120px)*0.7)] max-h-[574px] min-h-[364px] shrink-0 overflow-hidden rounded-3xl lg:block"
        >
          <Image
            key={upcoming.poster}
            src={upcoming.poster}
            alt=""
            fill
            sizes="320px"
            className="rise-in object-cover opacity-50 transition-[opacity,transform] duration-500 group-hover:opacity-90 motion-safe:group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-night/90 to-transparent to-60%" />
          <span className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 text-left text-sm font-semibold">
            {upcoming.tab}
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-zinc-950 transition-transform motion-safe:group-hover:translate-x-0.5">
              <ChevronRightIcon className="h-5 w-5" aria-hidden />
            </span>
          </span>
        </button>
      </div>
    </div>
  );
}
