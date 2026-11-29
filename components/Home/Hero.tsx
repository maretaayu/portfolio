import Image from "next/image";
import { hero } from "../../data/content";
import { useCopy } from "../../hooks/useCopy";
import type { Photos } from "../../lib/photos";
import { CountUp } from "../ui/CountUp";
import { PillLink } from "../ui/PillLink";

export function Hero({ photos }: { photos: Photos }) {
  const tr = useCopy();
  const words = tr(hero.title).split(" ");

  return (
    <section aria-labelledby="hero-heading" className="stage-light relative isolate overflow-hidden text-white">
      {photos.hero && (
        // On phones the photo sits above the text; on wider screens it fills the whole hero.
        <div className="absolute inset-x-0 top-0 -z-10 h-[500px] overflow-hidden [mask-image:linear-gradient(to_bottom,black_60%,transparent)] md:bottom-0 md:h-auto md:[mask-image:none]">
          <Image src={photos.hero} alt={tr(hero.photoAlt)} fill priority sizes="(min-width: 768px) 100vw, 900px" className="photo-in object-cover object-[48%_20%]" />
          {/* Purple cast, then shading so the header and the text stay readable */}
          <div className="absolute inset-0 bg-brand/15 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-night/70 via-transparent via-30% to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-night from-5% via-night/70 via-35% to-transparent to-70% md:via-45% md:to-75%" />
          <div className="absolute inset-0 hidden bg-gradient-to-r from-night/70 to-transparent to-60% md:block" />
        </div>
      )}

      <div
        className={`container-page flex min-h-[720px] flex-col justify-end pb-9 md:min-h-[max(700px,94svh)] ${
          photos.hero ? "pt-[330px] md:pt-28" : "pt-28"
        }`}
      >
        <div>
          <h1 id="hero-heading">
            <span className="rise-in block text-[15px] font-medium text-white/85 sm:text-lg">{tr(hero.kicker)}</span>
            <span className="mt-2 block max-w-4xl text-balance font-display text-[clamp(2.5rem,6.2vw,4.75rem)] font-bold leading-[0.98] tracking-[-0.045em]">
              {words.map((word, index) => (
                <span key={`${word}-${index}`}>
                  <span className="word-in inline-block" style={{ animationDelay: `${0.15 + index * 0.07}s` }}>
                    <span className={/^AI\b/.test(word) ? "underline-draw" : undefined}>{word}</span>
                  </span>{" "}
                </span>
              ))}
            </span>
          </h1>

          <div className="rise-in mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between" style={{ animationDelay: "0.65s" }}>
            <p className="max-w-xl text-[15px] leading-relaxed text-white/80 sm:text-lg">{tr(hero.summary)}</p>
            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <PillLink href="#collaborate" variant="light">
                {tr(hero.primaryCta)}
              </PillLink>
              <PillLink href="#story" variant="ghost">
                {tr(hero.secondaryCta)}
              </PillLink>
            </div>
          </div>
        </div>

        <dl className="rise-in mt-9 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/20 pt-6 lg:grid-cols-4" style={{ animationDelay: "0.8s" }}>
          {hero.stats.map((stat) => (
            <div key={stat.label.en} className="flex flex-col">
              <dt className="order-2 mt-0.5 text-[13px] leading-snug text-white/65">{tr(stat.label)}</dt>
              <dd className="order-1 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                <CountUp value={tr(stat.value)} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
