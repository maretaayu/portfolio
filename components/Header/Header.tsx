import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { motion } from "framer-motion";
import { Bars3Icon, XMarkIcon, SunIcon, MoonIcon } from "@heroicons/react/24/outline";
import { FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { useApp } from "../../context/AppContext";
import { common, nav } from "../../data/content";
import { INSTAGRAM_URL, LINKEDIN_URL } from "../../data/links";
import { useCopy } from "../../hooks/useCopy";
import { Logo } from "../ui/Logo";
import { useActiveSection } from "../../hooks/useActiveSection";

/** Pages that open with a dark hero, where the header can sit transparently on top. */
const DARK_HERO_ROUTES = ["/", "/about", "/vibe-coding"];

function Header() {
  const router = useRouter();
  const tr = useCopy();
  const { language, theme, toggleLanguage, toggleTheme } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isDark = theme === "dark";
  const [hovered, setHovered] = useState<string | null>(null);
  const section = useActiveSection(["creator", "training", "collaborate"], router.pathname === "/");
  const current = section ? `/#${section}` : nav.find((item) => item.href === router.pathname)?.href;
  const highlighted = hovered ?? current;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const close = () => setIsMenuOpen(false);
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && close();
    router.events.on("routeChangeStart", close);
    router.events.on("hashChangeStart", close);
    window.addEventListener("keydown", onKey);
    return () => {
      router.events.off("routeChangeStart", close);
      router.events.off("hashChangeStart", close);
      window.removeEventListener("keydown", onKey);
    };
  }, [router.events]);

  const overHero = DARK_HERO_ROUTES.includes(router.pathname) && !isScrolled && !isMenuOpen;

  const iconButton = `flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-xs font-semibold transition-colors ${
    overHero
      ? "border-white/25 text-white hover:bg-white/15"
      : "border-black/10 text-zinc-700 hover:bg-black/5 dark:border-white/15 dark:text-zinc-200 dark:hover:bg-white/10"
  }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        overHero
          ? "border-transparent"
          : "border-black/5 bg-white/90 backdrop-blur-md dark:border-white/10 dark:bg-night/90"
      }`}
    >
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:text-zinc-950">
        Skip to content
      </a>

      <div className="container-page flex h-[72px] items-center justify-between gap-3">
        <Link
          href="/"
          aria-label="maretacodes, home"
          className={overHero ? "text-white" : "text-zinc-950 dark:text-white"}
        >
          <Logo onDark={overHero} className="text-[22px]" />
        </Link>

        <nav
          aria-label="Primary"
          onMouseLeave={() => setHovered(null)}
          className={`hidden items-center rounded-full border p-1 lg:flex ${
            overHero ? "border-white/15 bg-white/10 backdrop-blur" : "border-black/5 bg-black/[0.03] dark:border-white/10 dark:bg-white/5"
          }`}
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={current === item.href ? "page" : undefined}
              onMouseEnter={() => setHovered(item.href)}
              onFocus={() => setHovered(item.href)}
              onBlur={() => setHovered(null)}
              className={`relative rounded-full px-4 py-1.5 text-[13px] font-medium ${overHero ? "text-white" : "text-zinc-700 dark:text-zinc-200"}`}
            >
              {highlighted === item.href && (
                <motion.span
                  layoutId="nav-highlight"
                  aria-hidden
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className={`absolute inset-0 rounded-full ${overHero ? "bg-white/20" : "bg-black/[0.07] dark:bg-white/10"}`}
                />
              )}
              <span className="relative">{tr(item.label)}</span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={`${iconButton} hidden xl:flex`}>
            <FaLinkedinIn className="h-3.5 w-3.5" />
          </a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={`${iconButton} hidden xl:flex`}>
            <FaInstagram className="h-3.5 w-3.5" />
          </a>
          <button type="button" onClick={toggleLanguage} aria-label={language === "en" ? "Ganti ke Bahasa Indonesia" : "Switch to English"} className={iconButton}>
            {language === "en" ? "ID" : "EN"}
          </button>
          <button type="button" onClick={toggleTheme} aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"} className={iconButton}>
            {isDark ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
          </button>
          <a
            href="#contact"
            className={`hidden rounded-full px-5 py-2.5 text-[13px] font-semibold transition-colors md:inline-block ${
              overHero ? "bg-white text-zinc-950 hover:bg-zinc-100" : "bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950"
            }`}
          >
            {tr(common.talk)}
          </a>
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label="Menu"
            className={`${iconButton} lg:hidden`}
          >
            {isMenuOpen ? <XMarkIcon className="h-5 w-5" /> : <Bars3Icon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav id="mobile-menu" aria-label="Mobile" className="container-page flex flex-col pb-5 lg:hidden">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setIsMenuOpen(false)} className="border-b border-black/5 py-3 text-[15px] font-medium text-zinc-800 dark:border-white/10 dark:text-zinc-100">
              {tr(item.label)}
            </Link>
          ))}
          <a href="#contact" onClick={() => setIsMenuOpen(false)} className="mt-4 rounded-full bg-brand py-3 text-center text-sm font-semibold text-white">
            {tr(common.talk)}
          </a>
        </nav>
      )}
    </header>
  );
}

export { Header };
