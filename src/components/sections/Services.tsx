import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServicesGrid } from "./ServicesGrid";

export function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <Container>
        <SectionHeading title="Our services">
          One team for the whole job. Bring us in for a single piece or hand us the product end to end.
        </SectionHeading>
        <Reveal className="mt-14">
          <ServicesGrid />
        </Reveal>
      </Container>
    </section>
  );
}
