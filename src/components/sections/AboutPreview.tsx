import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/config/site";
import { AboutVisual } from "./AboutVisual";

export function AboutPreview() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <AboutVisual />
        </Reveal>
        <Reveal delay={0.1}>
          <SectionHeading title="A young studio with a simple promise: build it properly.">
            {site.name} is a software development startup founded in {site.founded}. We are small on purpose, so the
            people who plan your product are the people who build it.
          </SectionHeading>
          <dl className="mt-10 space-y-7">
            <div className="border-l-2 border-electric pl-5">
              <dt className="font-display text-xl font-semibold text-snow">Our mission</dt>
              <dd className="mt-1.5 leading-relaxed text-mist">
                Turn good ideas into dependable digital products that people enjoy using.
              </dd>
            </div>
            <div className="border-l-2 border-violet pl-5">
              <dt className="font-display text-xl font-semibold text-snow">Our vision</dt>
              <dd className="mt-1.5 leading-relaxed text-mist">
                To be the technology partner ambitious companies call first, wherever they are in the world.
              </dd>
            </div>
            <div className="border-l-2 border-white/40 pl-5">
              <dt className="font-display text-xl font-semibold text-snow">Our commitment</dt>
              <dd className="mt-1.5 leading-relaxed text-mist">
                Quality you can check: tested code, clear documentation and software you fully own.
              </dd>
            </div>
          </dl>
          <ButtonLink href="/about" variant="secondary" className="mt-10">
            More about us
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
