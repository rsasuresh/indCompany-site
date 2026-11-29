import type { Metadata } from "next";
import { AboutVisual } from "@/components/sections/AboutVisual";
import { CallToAction } from "@/components/sections/CallToAction";
import { LightBand } from "@/components/sections/LightBand";
import { PageHeader } from "@/components/sections/PageHeader";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/config/site";
import { values } from "@/content/careers";

export const metadata: Metadata = {
  title: "About Us",
  description: `Who ${site.name} is, what we believe and how we work with clients.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader title="We build software the way we would want it built for us.">
        {site.name} is a software development startup founded in {site.founded}. We partner with founders and
        established teams to design, build and run digital products.
      </PageHeader>

      <section className="pb-24 sm:pb-32">
        <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <AboutVisual />
          </Reveal>
          <div className="space-y-6 text-lg leading-relaxed text-mist">
            <h2 className="text-4xl font-semibold leading-[1.05] text-snow sm:text-5xl">Our story</h2>
            <p>
              We started {site.name} after years of building products inside other companies and seeing the same
              pattern: good ideas slowed down by unclear plans, handovers and software nobody wanted to maintain.
            </p>
            <p>
              So we set up a studio that works differently. Small senior teams. Designers and engineers in the same
              conversation from day one. Working software every week, and code that your own team can pick up at any
              time.
            </p>
            <p>
              Today we work with startups shipping their first version and with established businesses replacing the
              systems they have outgrown.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-navy/50 py-24 sm:py-28">
        <Container className="grid gap-6 md:grid-cols-2">
          <div className="glass rounded-[1.75rem] p-8 sm:p-10">
            <h2 className="text-3xl font-semibold text-snow">Our mission</h2>
            <p className="mt-4 text-lg leading-relaxed text-mist">
              Turn good ideas into dependable digital products that people enjoy using, and do it in a way that
              leaves our clients more capable than we found them.
            </p>
          </div>
          <div className="glass rounded-[1.75rem] p-8 sm:p-10">
            <h2 className="text-3xl font-semibold text-snow">Our vision</h2>
            <p className="mt-4 text-lg leading-relaxed text-mist">
              To be the technology partner ambitious companies call first, known in every market we serve for
              quality, honesty and software that lasts.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-32">
        <Container>
          <SectionHeading title="What we value">
            Three habits shape how we work with clients and with each other.
          </SectionHeading>
          <ul className="mt-14 grid gap-10 md:grid-cols-3">
            {values.map((v) => (
              <li key={v.title} className="border-t border-line pt-7">
                <h3 className="text-2xl font-semibold text-snow">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-mist">{v.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <LightBand>
        <WhyChooseUs />
      </LightBand>
      <CallToAction />
    </>
  );
}
