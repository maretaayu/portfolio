import { RefObject, useEffect, useState } from "react";
import { motion, useInView, Variants } from "framer-motion";
import { creator } from "../../data/content";
import { useCopy } from "../../hooks/useCopy";

/** One bright colour per topic, in order, placed around the face on phones and wider screens. */
const looks = [
  { tilt: -5, card: "bg-[#ffd60a] text-zinc-950", place: "left-[-0.5rem] top-[3%] md:left-[-1.25rem] md:top-[5%]" },
  { tilt: 4, card: "bg-[#2457ff] text-white", place: "right-[-0.5rem] top-[60%] md:right-[-0.75rem] md:top-[34%]" },
  { tilt: -3, card: "bg-[#ff5fb0] text-zinc-950", place: "bottom-[-0.75rem] left-[3%] md:bottom-[-1.25rem] md:left-[7%]" },
];

/** Each card springs out in turn. */
const pop: Variants = {
  hidden: { opacity: 0, scale: 0.2, y: 28, transition: { duration: 0 } },
  shown: (index: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 420, damping: 14, delay: 0.25 + index * 0.55 },
  }),
};

/**
 * The topics as sticker cards on the photo. They pop out one by one each time the photo
 * comes into view, bob gently, and can be dragged around with a mouse.
 */
export function TopicStickers({ area }: { area: RefObject<HTMLDivElement> }) {
  const tr = useCopy();
  const mostlyVisible = useInView(area, { amount: 0.55 });
  const visibleAtAll = useInView(area);
  const [shown, setShown] = useState(false);
  const [canDrag, setCanDrag] = useState(false);

  // Resets only once the photo is fully out of view, so it never blinks mid-scroll
  useEffect(() => {
    if (mostlyVisible) setShown(true);
    else if (!visibleAtAll) setShown(false);
  }, [mostlyVisible, visibleAtAll]);

  // Dragging is for mouse users only, so it never gets in the way of scrolling by touch
  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px) and (pointer: fine)");
    const update = () => setCanDrag(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <ul className="pointer-events-none absolute inset-0 z-10">
      {creator.topics.map((topic, index) => {
        const { tilt, card, place } = looks[index % looks.length];
        return (
          <motion.li
            key={topic.title.en}
            custom={index}
            variants={pop}
            initial="hidden"
            animate={shown ? "shown" : "hidden"}
            className={`pointer-events-auto absolute hover:z-30 ${place}`}
          >
            <motion.div
              key={canDrag ? "drag" : "still"}
              drag={canDrag}
              dragSnapToOrigin
              initial={{ rotate: tilt }}
              whileHover={{ rotate: 0, scale: 1.08 }}
              whileDrag={{ rotate: -tilt, scale: 1.12 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 300, damping: 16 }}
              className={`group ${canDrag ? "cursor-grab active:cursor-grabbing" : ""}`}
            >
              <div className={`bob rounded-2xl px-4 py-2.5 shadow-xl shadow-black/25 md:px-5 md:py-3 ${card}`} style={{ animationDelay: `${index * -1.4}s` }}>
                <span className="block font-display text-[15px] font-extrabold leading-tight tracking-tight md:text-lg">{tr(topic.title)}</span>
                <span className="mt-0.5 block text-[11px] font-medium leading-snug md:text-xs">{tr(topic.description)}</span>
              </div>
            </motion.div>
          </motion.li>
        );
      })}
    </ul>
  );
}
