import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PortfolioGrid } from "./PortfolioGrid";

export function Portfolio() {
  return (
    <section id="projects" className="section-b">
      <Container>
        <div className="mb-14 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Work"
            title={
              <>
                Selected <span className="accent-word">projects</span>
              </>
            }
          >
            A sample of what we have shipped, from first-version startups to systems teams rely on every day.
          </SectionHeading>
          <ButtonLink href="/portfolio" variant="secondary" className="self-start lg:self-auto">
            View all projects
            <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </ButtonLink>
        </div>
        <PortfolioGrid limit={4} />
      </Container>
    </section>
  );
}
