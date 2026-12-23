import type { Metadata } from "next";
import { CallToAction } from "@/components/sections/CallToAction";
import { Industries } from "@/components/sections/Industries";
import { PageHeader } from "@/components/sections/PageHeader";
import { Stats } from "@/components/sections/Stats";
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
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <Eyebrow>Our story</Eyebrow>
            </Reveal>
            <div className="lg:col-span-8">
              <Reveal>
                <p className="display text-3xl leading-[1.15] text-fg sm:text-4xl sm:leading-[1.12]">
                  We started after years of building products inside other companies and seeing the same pattern:{" "}
                  <span className="text-muted">
                    good ideas slowed down by unclear plans, handovers and software nobody wanted to maintain.
                  </span>{" "}
                  So we set up a studio that <span className="accent-word">works differently.</span>
                </p>
              </Reveal>
              <div className="mt-14 grid gap-10 text-lg leading-relaxed text-muted sm:grid-cols-2">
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

          <Reveal className="mt-24 lg:mt-32">
            <Stats />
          </Reveal>
        </Container>
      </section>

      <section className="section-y">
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
              <article className={`h-full rounded-[2.5rem] p-10 sm:p-14 ${i === 0 ? "bg-tint-blue" : "bg-tint-peach"}`}>
                <h2 className="display text-4xl text-fg">{card.title}</h2>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-fg/70">{card.body}</p>
              </article>
            </Reveal>
          ))}
        </Container>
      </section>

      <section className="section-y">
        <Container>
          <SectionHeading eyebrow="Values" title="What we value">
            Three habits shape how we work with clients and with each other.
          </SectionHeading>
          <ul className="mt-16 grid gap-4 md:grid-cols-3 lg:mt-20">
            {values.map((v, i) => (
              <li key={v.title}>
                <Reveal delay={i * 0.06} className="h-full">
                  <div className="h-full rounded-[2rem] bg-soft p-8 sm:p-10">
                    <span className="font-mono text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-10 text-2xl font-semibold tracking-tight text-fg">{v.title}</h3>
                    <p className="mt-3 leading-relaxed text-muted">{v.body}</p>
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
