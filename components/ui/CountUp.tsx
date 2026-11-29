import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

/**
 * Counts the first number in a label such as "40K+" or "Hingga 5,0" up from zero when it
 * scrolls into view. The server renders the final value, so it reads correctly without JavaScript.
 */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const [text, setText] = useState(value);

  useEffect(() => {
    const match = value.match(/\d+(?:[.,]\d+)?/);
    if (!match || reduced || !inView) {
      setText(value);
      return;
    }

    const separator = match[0].includes(",") ? "," : ".";
    const decimals = match[0].split(/[.,]/)[1]?.length ?? 0;
    const controls = animate(0, Number(match[0].replace(",", ".")), {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (current) =>
        setText(value.replace(match[0], current.toFixed(decimals).replace(".", separator))),
      onComplete: () => setText(value),
    });
    return () => controls.stop();
  }, [value, inView, reduced]);

  return (
    <span ref={ref}>
      <span className="sr-only">{value}</span>
      <span aria-hidden>{text}</span>
    </span>
  );
}
