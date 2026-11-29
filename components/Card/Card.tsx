import Image from "next/image";
import { ArrowUpRightIcon } from "@heroicons/react/20/solid";
import type { CardDetailProps } from "./CardDetail";

type CardProps = CardDetailProps & {
  banner: string;
  title: string;
  description: string;
  alt: string;
  onClick?: () => void;
  onSecondaryClick?: () => void;
  withCardDetail?: boolean;
  withPriceList?: boolean;
  buttonLabel?: string;
  buttonSecondaryLabel?: string;
  basePrice?: number;
  finalPrice?: number;
  sessionPrice?: number;
};

/** A project card. Projects without a public link simply show no button. */
function Card({
  banner,
  title,
  description,
  alt,
  onClick,
  onSecondaryClick,
  companyName,
  details,
  buttonLabel,
  buttonSecondaryLabel,
}: CardProps) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-black/5 bg-white p-3 dark:border-white/10 dark:bg-white/[0.04]">
      <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-800">
        <Image src={banner} alt={alt} fill sizes="(min-width: 768px) 360px, 100vw" className="object-cover" />
      </div>
      <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
        <p className="text-xs font-medium text-brand dark:text-brand-light">
          {[companyName, details].filter(Boolean).join(" · ")}
        </p>
        <h2 className="mt-1.5 font-display text-lg font-semibold leading-snug tracking-tight text-zinc-950 dark:text-white">{title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{description}</p>
        {(onClick || onSecondaryClick) && (
          <div className="mt-auto flex gap-2 pt-5">
            {onClick && (
              <button type="button" onClick={onClick} className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-xs font-semibold text-white hover:bg-brand-hover">
                {buttonLabel || "View project"}
                <ArrowUpRightIcon className="h-4 w-4" aria-hidden />
              </button>
            )}
            {onSecondaryClick && (
              <button type="button" onClick={onSecondaryClick} className="rounded-full border border-zinc-300 px-4 py-2 text-xs font-semibold text-zinc-800 hover:bg-zinc-100 dark:border-white/20 dark:text-white dark:hover:bg-white/10">
                {buttonSecondaryLabel || "Code"}
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export { Card };
export type { CardProps };
