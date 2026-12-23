import { Check } from "@phosphor-icons/react/ssr";
import clsx from "clsx";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { engagements } from "@/content/home";

/** Ways to work with us: three rounded cards, pastel on the sides and ink in the middle. */
export function Engagements() {
  return (
    <section id="engagements" className="section-y">
      <Container>
        <SectionHeading
          eyebrow="Ways to work with us"
          align="center"
          title={
            <>
              Pick the shape that <span className="accent-word">fits</span>
            </>
          }
        >
          Start with a full build, add people to your team, or keep a live product moving. You can change as you go.
        </SectionHeading>

        <ul className="mt-16 grid gap-4 lg:mt-20 lg:grid-cols-3">
          {engagements.map((e, i) => {
            const featured = i === 1;
            return (
              <li key={e.title}>
                <Reveal delay={i * 0.08} className="h-full">
                  <div
                    className={clsx(
                      "flex h-full flex-col rounded-[2rem] p-8 transition-transform duration-500 ease-out-soft hover:-translate-y-1 sm:p-10",
                      featured ? "bg-fg text-white" : i === 0 ? "bg-tint-blue" : "bg-tint-mint",
                    )}
                  >
                    <span className={clsx("font-mono text-sm", featured ? "text-white/50" : "text-fg/45")}>{String(i + 1).padStart(2, "0")}</span>
                    <h3 className={clsx("display mt-8 text-3xl", featured ? "text-white" : "text-fg")}>{e.title}</h3>
                    <p className={clsx("mt-4 leading-relaxed", featured ? "text-white/70" : "text-fg/65")}>{e.body}</p>
                    <ul className={clsx("mt-8 space-y-3.5 border-t pt-8", featured ? "border-white/15" : "border-fg/10")}>
                      {e.points.map((pt) => (
                        <li key={pt} className={clsx("flex items-center gap-3", featured ? "text-white/90" : "text-fg/85")}>
                          <span className={clsx("grid size-6 shrink-0 place-items-center rounded-full", featured ? "bg-white text-fg" : "bg-white text-fg shadow-soft")}>
                            <Check size={12} weight="bold" aria-hidden="true" />
                          </span>
                          {pt}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-10">
                      <ButtonLink href="/contact" variant="secondary" className={clsx("w-full", featured && "!border-transparent")} arrow>
                        Talk to us
                      </ButtonLink>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
