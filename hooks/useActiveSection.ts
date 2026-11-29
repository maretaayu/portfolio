import { useEffect, useState } from "react";

/** Returns the id of the section currently crossing the middle of the screen. */
export function useActiveSection(ids: string[], enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join(",");

  useEffect(() => {
    if (!enabled) {
      setActive(null);
      return;
    }

    const update = () => {
      const middle = window.innerHeight * 0.45;
      const current = key.split(",").find((id) => {
        const box = document.getElementById(id)?.getBoundingClientRect();
        return box && box.top <= middle && box.bottom > middle;
      });
      setActive(current ?? null);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [key, enabled]);

  return active;
}
