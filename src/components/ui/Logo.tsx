import Link from "next/link";
import { site } from "@/config/site";

/** Placeholder mark. Replace the SVG with your own logo file when you have one. */
/** `onDark` is kept for compatibility; the site is dark throughout. */
export function Logo({ className }: { className?: string; onDark?: boolean }) {
  return (
    <Link href="/" aria-label={`${site.name} home`} className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="logo-grad" x1="0" y1="0" x2="30" y2="30" gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--color-violet)" />
            <stop offset="1" stopColor="var(--color-cyan)" />
          </linearGradient>
        </defs>
        <rect width="30" height="30" rx="9" fill="url(#logo-grad)" />
        <rect x="0.5" y="0.5" width="29" height="29" rx="8.5" stroke="white" strokeOpacity="0.25" />
        <path d="M19.6 10.9a6.2 6.2 0 1 0 0 8.2" stroke="white" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
      <span className="whitespace-nowrap font-display text-lg font-semibold tracking-tight text-fg">
        {/* The short name on phones, where the header is narrow */}
        <span className="sm:hidden">{site.shortName}</span>
        <span className="max-sm:hidden">{site.name}</span>
      </span>
    </Link>
  );
}
