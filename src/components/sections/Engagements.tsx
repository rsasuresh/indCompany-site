import clsx from "clsx";
import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { engagements } from "@/content/home";

/** Ways to work with us: three cards, the middle one in signal orange. */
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

        <ul className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-3">
          {engagements.map((e, i) => {
            const featured = i === 1;
            return (
              <li key={e.title}>
                <Reveal delay={i * 0.08} className="h-full">
                  <div
                    className={clsx(
                      "card-pop flex h-full flex-col rounded-[1.75rem] p-8 sm:p-10",
                      featured && "!bg-electric text-page lg:-translate-y-4",
                    )}
                  >
                    <span className={clsx("serif text-6xl leading-none", featured ? "text-page" : "text-electric")}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="display mt-8 text-4xl">{e.title}</h3>
                    <p className={clsx("mt-4 text-lg leading-relaxed", featured ? "text-page/85" : "text-muted")}>{e.body}</p>
                    <ul className={clsx("mt-8 space-y-3 border-t-[1.5px] pt-6", featured ? "border-page/40" : "border-fg")}>
                      {e.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-3">
                          <span
                            className={clsx(
                              "grid size-6 shrink-0 place-items-center rounded-full",
                              featured ? "bg-page text-electric" : "bg-fg text-page",
                            )}
                          >
                            <Check size={13} strokeWidth={3} aria-hidden="true" />
                          </span>
                          {pt}
                        </li>
                      ))}
                    </ul>
                    <ButtonLink href="/contact" variant={featured ? "light" : "secondary"} size="md" className="mt-10 self-start" arrow>
                      Talk to us
                    </ButtonLink>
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
