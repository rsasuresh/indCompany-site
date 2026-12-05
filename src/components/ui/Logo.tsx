import Link from "next/link";
import { site } from "@/config/site";

/** Placeholder mark. Replace the SVG with your own logo file when you have one. */
/** `onDark` switches the name to white text for dark backgrounds such as the footer. */
export function Logo({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <Link href="/" aria-label={`${site.name} home`} className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
        <rect width="30" height="30" rx="8" className="fill-electric" />
        <path d="M9 21V9l12 12V9" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className={`font-display text-lg font-bold tracking-tight ${onDark ? "text-white" : "text-fg"}`}>{site.name}</span>
    </Link>
  );
}
