import type { Metadata } from "next";
import { CallToAction } from "@/components/sections/CallToAction";
import { Industries } from "@/components/sections/Industries";
import { Stats } from "@/components/sections/Stats";
import { PageHeader } from "@/components/sections/PageHeader";
import { WhyUs } from "@/components/sections/WhyUs";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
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
      <PageHeader eyebrow="About us" title="We build software the way we would want it built for us.">
        {site.name} is a software development startup founded in {site.founded}. We partner with founders and
        established teams to design, build and run digital products.
      </PageHeader>

      <section className="section-b">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <Eyebrow>Our story</Eyebrow>
            </Reveal>
            <div className="lg:col-span-8">
              <Reveal>
                <p className="display text-[1.85rem] leading-[1.18] text-fg sm:text-4xl sm:leading-[1.15] lg:text-[2.6rem]">
                  We started after years of building products inside other companies and seeing the same pattern:{" "}
                  <span className="text-muted">
                    good ideas slowed down by unclear plans, handovers and software nobody wanted to maintain.
                  </span>{" "}
                  So we set up a studio that <span className="accent-word">works differently.</span>
                </p>
              </Reveal>
              <div className="mt-12 grid gap-8 text-lg leading-relaxed text-muted sm:grid-cols-2">
                <Reveal delay={0.05}>
                  <p>
                    Small senior teams. Designers and engineers in the same conversation from day one. Working software
                    every week, and code that your own team can pick up at any time.
                  </p>
                </Reveal>
                <Reveal delay={0.1}>
                  <p>
                    Today we work with startups shipping their first version and with established businesses replacing
                    the systems they have outgrown.
                  </p>
                </Reveal>
              </div>
            </div>
          </div>

          <Stats className="mt-20 lg:mt-28" />
        </Container>
      </section>

      <section className="section-b">
        <Container className="grid gap-4 md:grid-cols-2">
          {[
            {
              title: "Our mission",
              body: "Turn good ideas into dependable digital products that people enjoy using, and do it in a way that leaves our clients more capable than we found them.",
            },
            {
              title: "Our vision",
              body: "To be the technology partner ambitious companies call first, known in every market we serve for quality, honesty and software that lasts.",
            },
          ].map((card, i) => (
            <Reveal key={card.title} delay={i * 0.1} className="h-full">
              <article className="card-pop h-full rounded-3xl p-10 sm:p-12">
                <h2 className="display text-3xl text-fg sm:text-4xl">{card.title}</h2>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">{card.body}</p>
              </article>
            </Reveal>
          ))}
        </Container>
      </section>

      <section>
        <Container>
          <SectionHeading eyebrow="Values" title="What we value">Three habits shape how we work with clients and with each other.</SectionHeading>
          <ul className="mt-14">
            {values.map((v, i) => (
              <li key={v.title}>
                <Reveal delay={i * 0.05}>
                  <div className="grid gap-4 border-t-[1.5px] border-fg py-10 md:grid-cols-2 md:gap-16">
                    <h3 className="display text-3xl text-fg sm:text-4xl">{v.title}</h3>
                    <p className="max-w-md text-lg leading-relaxed text-muted">{v.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <WhyUs />
      <Industries />
      <CallToAction />
    </>
  );
}
