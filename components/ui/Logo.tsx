/** The maretacodes wordmark. It takes the surrounding text colour; "codes" carries the accent. */
export function Logo({ onDark = false, className = "" }: { onDark?: boolean; className?: string }) {
  return (
    <span className={`font-display font-extrabold leading-none tracking-[-0.045em] ${className}`}>
      mareta
      <span className={onDark ? "text-brand-light" : "text-brand dark:text-brand-light"}>codes</span>
    </span>
  );
}
