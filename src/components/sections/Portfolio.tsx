import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PortfolioGrid } from "./PortfolioGrid";

export function Portfolio() {
  return (
    <section id="projects" className="section-y">
      <Container>
        <div className="mb-14 flex flex-col gap-8 lg:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Selected work"
            title={
              <>
                Work we&apos;re <span className="accent-word">proud of</span>
              </>
            }
          >
            A sample of what we have shipped, from first-version startups to systems teams rely on every day.
          </SectionHeading>
          <Reveal className="shrink-0">
            <ButtonLink href="/portfolio" variant="secondary" arrow>
              See all projects
            </ButtonLink>
          </Reveal>
        </div>
        <PortfolioGrid limit={4} filter={false} />
      </Container>
    </section>
  );
}
