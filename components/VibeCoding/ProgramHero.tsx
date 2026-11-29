import { useEffect, useState } from "react";
import Image from "next/image";
import { program } from "../../data/vibeCoding";
import { useApp } from "../../context/AppContext";
import { useCopy } from "../../hooks/useCopy";
import { PillLink } from "../ui/PillLink";

/** Types and deletes the project ideas one after another. Shows the first one if motion is reduced. */
function Typewriter({ words }: { words: string[] }) {
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    setText(words[0]);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let word = 0;
    let length = words[0].length;
    let deleting = true;
    let timer: number;

    const tick = () => {
      length += deleting ? -1 : 1;
      setText(words[word].slice(0, length));

      let wait = deleting ? 45 : 85;
      if (!deleting && length === words[word].length) {
        deleting = true;
        wait = 1800;
      } else if (deleting && length === 0) {
        deleting = false;
        word = (word + 1) % words.length;
        wait = 300;
      }
      timer = window.setTimeout(tick, wait);
    };

    timer = window.setTimeout(tick, 1800);
    return () => window.clearTimeout(timer);
  }, [words]);

  return (
    <>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden className="font-semibold text-brand-light">
        {text}
        <span className="ml-0.5 inline-block h-[1em] w-0.5 translate-y-[0.15em] bg-brand-light motion-safe:animate-pulse" />
      </span>
    </>
  );
}

export function ProgramHero({ photo }: { photo?: string }) {
  const tr = useCopy();
  const { language } = useApp();
  const { hero } = program;

  return (
    <header className="stage-light overflow-hidden text-white">
      <div className="container-page grid gap-10 pb-16 pt-32 lg:grid-cols-12 lg:items-center lg:pb-24 lg:pt-36">
        <div className="lg:col-span-7">
          <p className="rise-in text-sm font-medium text-white/75">{tr(hero.label)}</p>
          <h1 className="rise-in mt-3 text-balance font-display text-[clamp(2.75rem,7vw,5rem)] font-bold leading-[0.98] tracking-[-0.045em]" style={{ animationDelay: "0.1s" }}>
            {tr(hero.title)}
          </h1>
          <div className="rise-in" style={{ animationDelay: "0.25s" }}>
            <p className="mt-5 min-h-[3.5rem] text-lg text-white/90 sm:min-h-0 sm:text-xl">
              {tr(hero.ship)} <Typewriter words={hero.words[language]} />
            </p>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/70 sm:text-base">{tr(hero.summary)}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PillLink href="#pricing" variant="light">
                {tr(hero.plansCta)}
              </PillLink>
              <PillLink href="#how" variant="ghost">
                {tr(hero.howCta)}
              </PillLink>
            </div>
          </div>
        </div>
        {photo && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl lg:col-span-5">
            <Image src={photo} alt="Mareta" fill priority sizes="(min-width: 976px) 450px, 100vw" className="photo-in object-cover" />
          </div>
        )}
      </div>
    </header>
  );
}
