import Link from "next/link";
import { site } from "@/config/site";

/** Placeholder mark. Replace the SVG with your own logo file when you have one. */
export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label={`${site.name} home`} className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="logo-g" x1="0" y1="0" x2="30" y2="30">
            <stop stopColor="#4470ff" />
            <stop offset="1" stopColor="#8f63ff" />
          </linearGradient>
        </defs>
        <rect width="30" height="30" rx="9" fill="url(#logo-g)" />
        <path d="M9 21V9l12 12V9" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="font-display text-xl font-semibold tracking-tight text-snow">{site.name}</span>
    </Link>
  );
}
