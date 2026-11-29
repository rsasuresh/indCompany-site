import { Container } from "@/components/ui/Container";
import { clients } from "@/content/home";

/**
 * Placeholder wordmarks. To use real logos, put SVG files in /public/clients
 * and render them with next/image inside the list items below.
 */
const glyphs = [
  <circle key="a" cx="10" cy="10" r="7" />,
  <rect key="b" x="3" y="3" width="14" height="14" rx="4" />,
  <path key="c" d="M10 2l8 14H2z" />,
  <path key="d" d="M3 10a7 7 0 0114 0M3 10a7 7 0 0014 0" />,
  <path key="e" d="M3 3h14v14H3zM3 10h14" />,
  <path key="f" d="M10 2l7 4v8l-7 4-7-4V6z" />,
  <path key="g" d="M3 15l7-11 7 11M6.5 10h7" />,
  <path key="h" d="M2 10c4-8 12-8 16 0-4 8-12 8-16 0z" />,
];

export function TrustedBy() {
  const row = [...clients, ...clients];
  return (
    <section aria-label="Clients" className="border-y border-line bg-navy/40 py-10">
      <Container>
        <p className="text-center text-sm text-mist">Trusted by teams at growing companies</p>
      </Container>
      <div className="relative mt-7 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <ul className="animate-marquee flex w-max items-center gap-14 pr-14 hover:[animation-play-state:paused]">
          {row.map((name, i) => (
            <li
              key={i}
              aria-hidden={i >= clients.length}
              className="flex items-center gap-2.5 text-mist/80 transition-colors hover:text-snow"
            >
              <svg width="22" height="22" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
                {glyphs[i % glyphs.length]}
              </svg>
              <span className="font-display text-xl font-semibold tracking-tight">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
