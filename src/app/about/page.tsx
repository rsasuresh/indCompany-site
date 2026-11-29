import type { Metadata } from "next";
import { CallToAction } from "@/components/sections/CallToAction";
import { Stats } from "@/components/sections/Manifesto";
import { OrbitVisual } from "@/components/sections/OrbitVisual";
import { PageHeader } from "@/components/sections/PageHeader";
import { WhyBento } from "@/components/sections/WhyBento";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollWords } from "@/components/ui/ScrollWords";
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

      <section className="py-28 sm:py-36">
        <Container>
          <ScrollWords
            className="display max-w-6xl text-[2.4rem] leading-[1.04] text-snow sm:text-6xl lg:text-7xl"
            text="We started after years of building products inside other companies and seeing the same pattern: good ideas slowed down by unclear plans, handovers and software nobody wanted to maintain. So we set up a studio that works differently."
          />

          <div className="mt-28 grid items-center gap-20 lg:mt-40 lg:grid-cols-2">
            <Reveal>
              <OrbitVisual />
            </Reveal>
            <div className="space-y-7 text-xl leading-relaxed text-mist">
              <Reveal>
                <h2 className="display text-5xl text-snow sm:text-7xl">Our story</h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  Small senior teams. Designers and engineers in the same conversation from day one. Working software
                  every week, and code that your own team can pick up at any time.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p>
                  Today we work with startups shipping their first version and with established businesses replacing
                  the systems they have outgrown.
                </p>
              </Reveal>
            </div>
          </div>

          <Stats className="mt-28 lg:mt-40" />
        </Container>
      </section>

      <section className="pb-28 sm:pb-36">
        <Container className="grid gap-5 md:grid-cols-2">
          {[
            {
              title: "Our mission",
              body: "Turn good ideas into dependable digital products that people enjoy using, and do it in a way that leaves our clients more capable than we found them.",
              glow: "bg-electric/35",
            },
            {
              title: "Our vision",
              body: "To be the technology partner ambitious companies call first, known in every market we serve for quality, honesty and software that lasts.",
              glow: "bg-violet/35",
            },
          ].map((card, i) => (
            <Reveal key={card.title} delay={i * 0.12}>
              <article className="relative min-h-[26rem] overflow-hidden rounded-[2.5rem] border border-line bg-navy p-10 sm:p-14">
                <span aria-hidden="true" className={`absolute -bottom-32 -right-24 size-96 rounded-full blur-[100px] ${card.glow}`} />
                <h2 className="display relative text-6xl text-snow sm:text-7xl">{card.title}</h2>
                <p className="relative mt-8 max-w-md text-xl leading-relaxed text-mist">{card.body}</p>
              </article>
            </Reveal>
          ))}
        </Container>
      </section>

      <section className="pb-16">
        <Container>
          <SectionHeading title="What we value">Three habits shape how we work with clients and with each other.</SectionHeading>
          <ul className="mt-20">
            {values.map((v, i) => (
              <li key={v.title}>
                <Reveal delay={i * 0.05}>
                  <div className="group grid gap-4 border-t border-line py-12 transition-colors duration-500 hover:border-white/40 md:grid-cols-2 md:gap-16">
                    <h3 className="display text-5xl text-snow transition-transform duration-700 ease-out-soft group-hover:translate-x-4 sm:text-7xl">
                      {v.title}
                    </h3>
                    <p className="max-w-md self-end text-xl leading-relaxed text-mist">{v.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <WhyBento />
      <CallToAction />
    </>
  );
}
