import Link from "next/link";
import { site } from "@/config/site";

/** Placeholder mark. Replace the SVG with your own logo file when you have one. */
export function Logo({ className }: { className?: string; onDark?: boolean }) {
  return (
    <Link href="/" aria-label={`${site.name} home`} className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="logo-g" x1="0" y1="0" x2="30" y2="30" gradientUnits="userSpaceOnUse">
            <stop style={{ stopColor: "var(--color-electric)" }} />
            <stop offset="1" style={{ stopColor: "var(--color-violet)" }} />
          </linearGradient>
        </defs>
        <rect width="30" height="30" rx="9" fill="url(#logo-g)" />
        <path d="M19.6 10.9a6.2 6.2 0 1 0 0 8.2" stroke="white" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="22.2" cy="7.8" r="2.6" fill="white" />
      </svg>
      <span className="whitespace-nowrap font-display text-[1.05rem] font-semibold tracking-tight text-fg">
        {/* The short name on phones, where the header is narrow */}
        <span className="sm:hidden">{site.shortName}</span>
        <span className="max-sm:hidden">{site.name}</span>
      </span>
    </Link>
  );
}
