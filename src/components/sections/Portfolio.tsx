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
          <SectionHeading eyebrow="Our projects" title="Featured projects">
            A sample of what we have shipped, from first-version startups to systems teams rely on every day.
          </SectionHeading>
        </div>
        <PortfolioGrid limit={4} filter={false} />
        <Reveal className="mt-16 flex justify-center">
          <ButtonLink href="/portfolio" arrow>
            See all projects
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
