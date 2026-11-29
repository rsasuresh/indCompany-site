import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PortfolioGrid } from "./PortfolioGrid";

export function Portfolio() {
  return (
    <section id="projects" className="py-24 sm:py-32">
      <Container>
        <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading title="Our projects">
            A sample of what we have shipped, from first-version startups to systems teams rely on every day.
          </SectionHeading>
          <ButtonLink href="/portfolio" variant="secondary" size="md" className="self-start lg:self-auto">
            View all projects
          </ButtonLink>
        </div>
        <PortfolioGrid limit={4} />
      </Container>
    </section>
  );
}
