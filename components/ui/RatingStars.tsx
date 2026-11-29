import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { StarIcon } from "@heroicons/react/24/solid";
import { CountUp } from "./CountUp";

type RatingStarsProps = { score: number; text: string; label: string };

/**
 * Five stars filled to match the score. They fill one by one when scrolled into view,
 * jump when pointed at, and replay when clicked.
 */
export function RatingStars({ score, text, label }: RatingStarsProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const inView = useInView(ref, { amount: 0.9 });
  const reduced = useReducedMotion();
  const [run, setRun] = useState(0);

  return (
    <button
      ref={ref}
      type="button"
      onClick={() => setRun((value) => value + 1)}
      aria-label={`${label}: ${text}`}
      className="group inline-flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl text-left"
    >
      <span aria-hidden className="flex">
        {[0, 1, 2, 3, 4].map((index) => {
          /** How much of this star is filled, from 0 to 1 */
          const fill = Math.min(1, Math.max(0, score - index));
          const delay = reduced ? 0 : 0.15 + index * 0.18;

          return (
            <motion.span
              key={`${run}-${index}`}
              className="block px-0.5"
              animate={inView && !reduced ? { scale: [1, 1.45, 1], rotate: [0, 18, 0] } : { scale: 1, rotate: 0 }}
              transition={{ duration: 0.45, delay }}
              whileHover={{ scale: 1.35, rotate: -15, transition: { type: "spring", stiffness: 400, damping: 10, delay: 0 } }}
            >
              <span className="relative block h-8 w-8">
                <StarIcon className="h-8 w-8 text-zinc-300 dark:text-white/20" />
                <motion.span
                  className="absolute inset-y-0 left-0 overflow-hidden"
                  initial={{ width: "0%" }}
                  animate={{ width: inView ? `${fill * 100}%` : "0%" }}
                  transition={{ duration: reduced ? 0 : 0.3, delay: inView ? delay : 0 }}
                >
                  <StarIcon className="h-8 w-8 max-w-none text-amber-400 drop-shadow-[0_2px_6px_rgba(251,191,36,0.55)]" />
                </motion.span>
              </span>
            </motion.span>
          );
        })}
      </span>
      <span aria-hidden>
        <span className="block font-display text-2xl font-bold leading-none tracking-tight text-zinc-950 dark:text-white">
          <CountUp key={run} value={text} />
        </span>
        <span className="mt-1 block text-[13px] text-zinc-500 dark:text-zinc-400">{label}</span>
      </span>
    </button>
  );
}
