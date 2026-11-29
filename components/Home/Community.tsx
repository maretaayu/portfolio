import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { photoAlt, training } from "../../data/content";
import { useCopy } from "../../hooks/useCopy";
import { CountUp } from "../ui/CountUp";
import { Reveal } from "../ui/Reveal";

/** Full-width photo that moves slower than the page, with the community numbers on top. */
export function Community({ photo }: { photo?: string }) {
  const tr = useCopy();
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // The gradients above and below hide the photo’s edges while it drifts
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <div ref={ref} className="arch-bottom relative isolate -mt-px flex min-h-[640px] items-end overflow-hidden bg-night text-white md:min-h-[max(700px,100vh)]">
      {photo && (
        // The photo sits in the upper part, so faces stay above the text, and fades out below
        <div className="absolute inset-x-0 top-0 -z-10 h-[74%] overflow-hidden [mask-image:linear-gradient(to_bottom,black_55%,transparent)] md:h-[84%]">
          <motion.div style={{ y: reduced ? 0 : y }} className="absolute inset-x-0 bottom-0 h-[135%] md:h-full">
            {/* Anchored to the bottom of the picture, which trims the ceiling */}
            <Image src={photo} alt={tr(photoAlt.community)} fill sizes="100vw" className="object-cover object-bottom" />
          </motion.div>
        </div>
      )}
      {/* The top of the photo melts out of the dark section above it */}
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-1/4 bg-gradient-to-b from-night from-5% to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-3/5 bg-gradient-to-t from-night from-20% via-night/60 via-60% to-transparent" />

      <div className="container-page pb-16 pt-40 md:pb-24">
        <Reveal>
          <h3 className="font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">{tr(training.communityTitle)}</h3>
          <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-white/25 pt-7 lg:grid-cols-4">
            {training.community.map((item) => (
              <div key={item.label.en} className="flex flex-col">
                <dt className="order-2 mt-1 max-w-[16rem] text-[13px] leading-snug text-white/80 sm:text-sm">{tr(item.label)}</dt>
                <dd className="order-1 font-display text-3xl font-bold tracking-tight sm:text-5xl">
                  <CountUp value={item.value} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </div>
  );
}
