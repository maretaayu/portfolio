import { useCallback } from "react";
import { useApp } from "../context/AppContext";
import type { Copy } from "../data/content";

/** Returns a function that picks the active language from a `Copy` object. */
export function useCopy() {
  const { language } = useApp();
  return useCallback((copy: Copy) => copy[language], [language]);
}
