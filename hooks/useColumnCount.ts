import { useEffect, useState } from "react";

/** 1 column on phones, 2 on tablets, 3 on wider screens. The server renders 3. */
export function useColumnCount() {
  const [count, setCount] = useState(3);

  useEffect(() => {
    const tablet = window.matchMedia("(min-width: 768px)");
    const desktop = window.matchMedia("(min-width: 976px)");
    const update = () => setCount(desktop.matches ? 3 : tablet.matches ? 2 : 1);

    update();
    tablet.addEventListener("change", update);
    desktop.addEventListener("change", update);
    return () => {
      tablet.removeEventListener("change", update);
      desktop.removeEventListener("change", update);
    };
  }, []);

  return count;
}
