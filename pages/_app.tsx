import type { AppProps } from "next/app";
import { Inter, Inter_Tight } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import { AppProvider } from "../context/AppContext";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const display = Inter_Tight({ subsets: ["latin"], variable: "--font-display" });

export default function App({ Component, pageProps }: AppProps) {
  return (
    <AppProvider>
      <MotionConfig reducedMotion="user">
        {/* Font variables live on :root so headings and body can both use them */}
        <style jsx global>{`
          :root {
            --font-sans: ${sans.style.fontFamily};
            --font-display: ${display.style.fontFamily};
          }
        `}</style>
        <div className="font-sans">
          <Component {...pageProps} />
        </div>
      </MotionConfig>
    </AppProvider>
  );
}
