import { Container } from "@/components/ui/Container";
import { clients } from "@/content/home";

/**
 * Placeholder wordmarks. To use real logos, put SVG files in /public/clients
 * and render them with next/image inside the list items below.
 */
export function TrustedBy() {
  const row = [...clients, ...clients];
  return (
    <section aria-label="Clients" className="py-16 sm:py-20">
      <Container className="grid items-center gap-8 lg:grid-cols-[auto_1fr] lg:gap-16">
        <div>
          <p className="font-medium text-fg">Our clients</p>
          <p className="mt-1 text-muted">Teams that trust us with their product</p>
        </div>
        <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
          <ul className="animate-marquee flex w-max items-center gap-14 pr-14 hover:[animation-play-state:paused]">
            {row.map((name, i) => (
              <li key={i} aria-hidden={i >= clients.length} className="display text-3xl text-fg/35 transition-colors duration-500 hover:text-fg">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
