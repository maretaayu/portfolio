"use client";
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { useRouter } from "next/router";

export type Language = "en" | "id";
export type Theme = "light" | "dark";

interface AppContextType {
  language: Language;
  theme: Theme;
  toggleLanguage: () => void;
  toggleTheme: () => void;
  t: (key: string) => string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

interface AppProviderProps {
  children: ReactNode;
}

// Copy for the e-book and class pages. Everything else lives in data/.
const translations = {
  en: {

    // Learn/Speaking Section
    "learn.item1.title":
      "Slicing Responsive Personal Website HTML CSS & Deploy to Vercel",
    "learn.item1.desc":
      "Step-by-step walkthrough for mastering responsive web layouts with clean HTML & CSS.",
    "learn.item2.title": "Landing Page UI Design Tutorial with Figma",
    "learn.item2.desc":
      "Guided workflow for designing end-to-end landing pages in Figma.",
    "learn.item3.title": "Slicing Landing Page Personal Website - Bootstrap",
    "learn.item3.desc":
      "Building responsive websites quickly with structured layout fundamentals.",

    // Ebook Section
    "ebook.subtitle": "Digital Playbook",
    "ebook.title": "Build and Ship Web Products with Confidence",
    "ebook.description":
      "Practical handbook covering frontend engineering, design systems, and modern web workflows.",
    "ebook.featuresTitle": "You'll unlock",
    "ebook.bonusTitle": "Bonus files",
    "ebook.highlightLabel": "Best for",
    "ebook.oneTimePurchase": "One-time purchase",
    "ebook.checkoutNote": "Instant download. Secure checkout via Mayar.",
    "ebook.items.frontend.badge": "Playbook",
    "ebook.items.frontend.title": "Fullstack Design & Development Playbook",
    "ebook.items.frontend.description":
      "Practical handbook covering HTML, CSS, JavaScript, React, responsive design, backend integration, Git, and UI/UX fundamentals.",
    "ebook.items.frontend.highlight":
      "Design-forward builders and career switchers who want a clear roadmap from layout to production-ready app.",
    "ebook.items.frontend.price": "IDR 35K",
    "ebook.items.frontend.cta": "Buy on Mayar - IDR 35K",
    "ebook.items.frontend.secondaryCta": "Ask a question",
    "ebook.items.frontend.features.0":
      "HTML, CSS, and JavaScript fundamentals broken down with hands-on exercises and best practices.",
    "ebook.items.frontend.features.1":
      "React.js essentials: Virtual DOM, JSX, components, props, state, list rendering, and spinning up projects with Vite.",
    "ebook.items.frontend.features.2":
      "Responsive layouts with Tailwind CSS plus backend integration using Fetch or Axios and resilient error handling.",
    "ebook.items.frontend.bonuses.0":
      "Git workflow cheatsheet from init to deploying a project with Vercel.",
    "ebook.items.frontend.bonuses.1":
      "Figma Auto Layout templates, UI kit starter, and high-fidelity design tips for consistent UI/UX.",
  },
  id: {

    // Learn/Speaking Section
    "learn.item1.title":
      "Slicing Responsive Personal Website HTML CSS & Deploy ke Vercel",
    "learn.item1.desc":
      "Panduan langkah demi langkah menguasai layout web responsif dengan HTML & CSS.",
    "learn.item2.title": "Tutorial UI Design Landing Page dengan Figma",
    "learn.item2.desc":
      "Panduan terstruktur merancang landing page end-to-end di Figma.",
    "learn.item3.title": "Slicing Landing Page Personal Website - Bootstrap",
    "learn.item3.desc":
      "Membangun website responsif dengan cepat menggunakan fondasi layout yang rapi.",

    // Ebook Section
    "ebook.subtitle": "Playbook Digital",
    "ebook.title": "Bangun & Rilis Produk Web dengan Pede",
    "ebook.description":
      "Buku panduan praktis seputar frontend engineering, design system, dan alur kerja web modern.",
    "ebook.featuresTitle": "Yang akan kamu kuasai",
    "ebook.bonusTitle": "Bonus file",
    "ebook.highlightLabel": "Paling cocok untuk",
    "ebook.oneTimePurchase": "Bayar sekali",
    "ebook.checkoutNote": "Unduh langsung. Pembayaran aman lewat Mayar.",
    "ebook.items.frontend.badge": "Playbook",
    "ebook.items.frontend.title": "Fullstack Design & Development Playbook",
    "ebook.items.frontend.description":
      "Buku praktis yang mengulas HTML, CSS, JavaScript, React, desain responsif, integrasi backend, Git, dan dasar UI/UX.",
    "ebook.items.frontend.highlight":
      "Pembelajar berlatar desain atau pemula serius yang butuh roadmap jelas dari wireframe sampai aplikasi siap rilis.",
    "ebook.items.frontend.price": "IDR 35K",
    "ebook.items.frontend.cta": "Beli di Mayar - IDR 35K",
    "ebook.items.frontend.secondaryCta": "Tanya dulu",
    "ebook.items.frontend.features.0":
      "Fundamental HTML, CSS, dan JavaScript yang dipecah dalam latihan praktis dan best practice terstruktur.",
    "ebook.items.frontend.features.1":
      "Inti React.js: Virtual DOM, JSX, komponen, props, state, list rendering, plus cara mulai proyek dengan Vite.",
    "ebook.items.frontend.features.2":
      "Desain responsif dengan Tailwind CSS serta integrasi backend memakai Fetch atau Axios lengkap dengan error handling.",
    "ebook.items.frontend.bonuses.0":
      "Cheatsheet alur kerja Git dari git init sampai deploy proyek ke Vercel.",
    "ebook.items.frontend.bonuses.1":
      "Template Figma Auto Layout, starter UI kit, dan tips desain high fidelity agar UI/UX tetap konsisten.",
  },
};

export function AppProvider({ children }: AppProviderProps) {
  const router = useRouter();
  const language: Language = router.locale === "en" ? "en" : "id";
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as Theme | null;

    if (savedTheme === "dark" || savedTheme === "light") {
      setTheme(savedTheme);
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  const toggleLanguage = () => {
    const { pathname, query, asPath } = router;
    void router.push({ pathname, query }, asPath, {
      locale: language === "en" ? "id" : "en",
      scroll: false,
    });
  };

  const t = (key: string): string => {
    return (
      translations[language][key as keyof (typeof translations)["en"]] || key
    );
  };

  return (
    <AppContext.Provider
      value={{
        language,
        theme,
        toggleLanguage,
        toggleTheme,
        t,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
