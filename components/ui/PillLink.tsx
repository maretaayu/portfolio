import { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRightIcon, ChevronRightIcon } from "@heroicons/react/20/solid";

type PillLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "brand" | "light" | "ghost";
  className?: string;
};

const styles = {
  brand: {
    base: "bg-brand text-white hover:bg-brand-hover",
    icon: "bg-white text-brand",
  },
  light: {
    base: "bg-white text-zinc-950 hover:bg-zinc-100",
    icon: "bg-brand text-white",
  },
  ghost: {
    base: "border border-white/25 bg-white/10 text-white backdrop-blur hover:bg-white/20",
    icon: "bg-white/15 text-white",
  },
};

/** Rounded button with a circular arrow. External links open in a new tab. */
export function PillLink({ href, children, variant = "brand", className = "" }: PillLinkProps) {
  const external = href.startsWith("http");
  const Icon = external ? ArrowUpRightIcon : ChevronRightIcon;
  const style = styles[variant];
  const classes = `group inline-flex items-center gap-3 rounded-full py-1.5 pl-5 pr-1.5 text-[13px] font-semibold transition-[color,background-color,transform] duration-200 motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.97] ${style.base} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      <span className={`flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full transition-transform duration-300 motion-safe:group-hover:scale-110 ${style.icon}`}>
        <Icon
          className={`h-4 w-4 transition-transform duration-300 ${external ? "motion-safe:group-hover:rotate-45" : "motion-safe:group-hover:translate-x-0.5"}`}
          aria-hidden
        />
      </span>
    </>
  );

  if (external || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
