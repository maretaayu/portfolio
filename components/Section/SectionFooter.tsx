import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpIcon, CheckIcon } from "@heroicons/react/20/solid";
import { FaLinkedinIn, FaInstagram, FaTiktok } from "react-icons/fa";
import { contact, footer, nav } from "../../data/content";
import {
  EMAIL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  TIKTOK_URL,
} from "../../data/links";
import { useCopy } from "../../hooks/useCopy";
import { Logo } from "../ui/Logo";
import { PillLink } from "../ui/PillLink";

const socials = [
  { label: "LinkedIn", href: LINKEDIN_URL, Icon: FaLinkedinIn },
  { label: "Instagram", href: INSTAGRAM_URL, Icon: FaInstagram },
  { label: "TikTok", href: TIKTOK_URL, Icon: FaTiktok },
];

/** Contact banner plus site footer. The header's booking button scrolls here. */
function SectionFooter({ photo }: { photo?: string }) {
  const tr = useCopy();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be unavailable; the address stays visible to select manually.
    }
  };

  return (
    <footer className="text-white">
      <div id="contact" className="relative scroll-mt-20">
        {/* The black footer starts halfway up the banner */}
        <div aria-hidden className="absolute inset-x-0 bottom-0 top-1/2 bg-black" />
        <div className="container-page relative">
          <div className="stage-light relative overflow-hidden rounded-3xl p-7 sm:p-12">
            {photo && (
              <>
                <Image src={photo} alt="" fill sizes="1100px" className="hidden object-cover object-[68%_center] md:block" />
                <div className="absolute inset-0 bg-gradient-to-r from-night via-night/75 to-transparent" />
              </>
            )}
            <div className="relative max-w-2xl">
              <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.035em] sm:text-5xl">
                {tr(contact.title)}
              </h2>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-white/75">{tr(contact.description)}</p>

              <div className="mt-7 flex flex-wrap gap-3">
                <PillLink href={`mailto:${EMAIL}`} variant="light">
                  {tr(contact.email)}
                </PillLink>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/15 pt-6 text-sm">
                <span className="select-all font-semibold">{EMAIL}</span>
                <button
                  type="button"
                  onClick={copyEmail}
                  className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium transition-[background-color,transform] duration-200 motion-safe:active:scale-95 ${
                    copied ? "border-white/25 bg-emerald-400/25" : "border-white/25 hover:bg-white/10"
                  }`}
                >
                  {copied && <CheckIcon className="rise-in h-3.5 w-3.5" aria-hidden />}
                  <span aria-live="polite">{tr(copied ? contact.copied : contact.copy)}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-black pb-8 pt-14">
        <div className="container-page">
          <div className="flex flex-col gap-8 border-b border-white/10 pb-10 md:flex-row md:items-center md:justify-between">
            <div>
              <Logo onDark className="text-3xl" />
            </div>
            <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-zinc-400">
              {nav.map((item) => (
                <Link key={item.href} href={item.href} className="transition-colors hover:text-white">
                  {tr(item.label)}
                </Link>
              ))}
              <Link href="/ebooks" className="transition-colors hover:text-white">
                E-book
              </Link>
            </nav>
            <div className="flex gap-2">
              {socials.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-zinc-300 transition-[color,background-color,transform] duration-200 hover:bg-white/10 hover:text-white motion-safe:hover:-translate-y-1">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 pt-7 text-xs text-zinc-500">
            <p>© {new Date().getFullYear()} Mareta Ayu Handanari</p>
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="group flex items-center gap-3 hover:text-white">
              {tr(footer.backToTop)}
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-zinc-950">
                <ArrowUpIcon className="h-4 w-4 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5" aria-hidden />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export { SectionFooter };
