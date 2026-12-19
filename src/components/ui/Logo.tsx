import Link from "next/link";
import { site } from "@/config/site";

/** Placeholder mark. Replace the SVG with your own logo file when you have one. */
/** `onDark` switches the name to paper-coloured text for the ink sections such as the footer. */
export function Logo({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <Link href="/" aria-label={`${site.name} home`} className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
        <rect width="30" height="30" rx="8" className={onDark ? "fill-page" : "fill-fg"} />
        <path d="M19.6 10.9a6.2 6.2 0 1 0 0 8.2" className={onDark ? "stroke-fg" : "stroke-page"} strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="22.4" cy="7.6" r="3" className="fill-electric" />
      </svg>
      <span className={`whitespace-nowrap font-display text-lg font-semibold tracking-tight ${onDark ? "text-page" : "text-fg"}`}>
        {/* The short name on phones, where the header is narrow */}
        <span className="sm:hidden">{site.shortName}</span>
        <span className="max-sm:hidden">{site.name}</span>
      </span>
    </Link>
  );
}
