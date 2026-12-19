import { Container } from "@/components/ui/Container";
import { clients } from "@/content/home";

/**
 * Client names as wordmarks. A long list scrolls sideways; a short one sits still.
 * To use real logos, put SVG files in /public/clients and render them
 * with next/image inside the list items below.
 */
export function TrustedBy() {
  const scrolling = clients.length >= 6;
  const wordmark = "display text-2xl text-fg/35 transition-colors duration-500 hover:text-fg sm:text-3xl";

  return (
    <section aria-label="Clients" className="pb-8">
      <Container className="flex flex-col items-center gap-8 border-y border-line py-12 text-center">
        <p className="label-mono text-fg/45">Trusted by teams building what&apos;s next</p>

        {scrolling ? (
          <div className="relative w-full overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
            <ul className="animate-marquee flex w-max items-center gap-16 pr-16 hover:[animation-play-state:paused]">
              {[...clients, ...clients].map((name, i) => (
                <li key={i} aria-hidden={i >= clients.length} className={wordmark}>
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <ul className="flex flex-wrap items-center justify-center gap-x-16 gap-y-4">
            {clients.map((name) => (
              <li key={name} className={wordmark}>
                {name}
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}
