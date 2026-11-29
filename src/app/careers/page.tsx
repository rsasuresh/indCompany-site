import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/config/site";
import { openings, perks } from "@/content/careers";

export const metadata: Metadata = {
  title: "Careers",
  description: `Open roles at ${site.name} in engineering, design and AI.`,
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <>
      <PageHeader title="Do the best work of your career here.">
        We are a small team that cares about craft. If you like owning problems, working directly with clients and
        shipping often, we would like to hear from you.
      </PageHeader>

      <section className="pb-28 pt-8 sm:pb-36">
        <Container>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((p, i) => (
              <li key={p.title} className={i % 2 === 1 ? "lg:translate-y-12" : undefined}>
                <Reveal delay={i * 0.08}>
                  <article className="group relative min-h-72 overflow-hidden rounded-[2.25rem] border border-line bg-navy p-9 transition-colors duration-500 hover:border-white/25">
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-20 -right-20 size-56 rounded-full bg-linear-to-br from-electric to-violet opacity-25 blur-[60px] transition duration-700 group-hover:scale-150 group-hover:opacity-50"
                    />
                    <h2 className="display relative text-4xl text-snow">{p.title}</h2>
                    <p className="relative mt-4 text-lg leading-relaxed text-mist">{p.body}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="openings" className="pb-28 sm:pb-36">
        <Container>
          <SectionHeading title="Open roles">
            {openings.length} positions open right now. Each link starts an email to our hiring team.
          </SectionHeading>
          <ul className="mt-20 border-t border-line">
            {openings.map((job) => (
              <li key={job.title} className="border-b border-line">
                <a
                  href={`mailto:${site.email}?subject=${encodeURIComponent(`Application: ${job.title}`)}`}
                  className="group relative grid gap-4 overflow-hidden py-12 lg:grid-cols-[1.4fr_1.2fr_auto] lg:items-center lg:gap-12"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 origin-bottom scale-y-0 bg-linear-to-r from-electric/25 to-violet/25 transition-transform duration-700 ease-out-soft group-hover:scale-y-100"
                  />
                  <div className="relative transition-transform duration-700 ease-out-soft group-hover:translate-x-5">
                    <h3 className="display text-4xl text-snow sm:text-6xl">{job.title}</h3>
                    <p className="mt-3 text-mist">
                      {job.team}, {job.type}, {job.location}
                    </p>
                  </div>
                  <p className="relative text-lg leading-relaxed text-mist">{job.summary}</p>
                  <span className="relative inline-flex items-center gap-2 font-medium text-snow transition-transform duration-700 ease-out-soft group-hover:-translate-x-5">
                    Apply for this role
                    <ArrowUpRight
                      size={18}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="glass mt-24 flex flex-col items-start gap-8 rounded-[2.5rem] p-10 sm:flex-row sm:items-center sm:justify-between sm:p-14">
            <div>
              <h2 className="display text-5xl text-snow">No role that fits?</h2>
              <p className="mt-4 max-w-lg text-lg text-mist">
                Send us your CV and a note about what you would like to work on. We read every message.
              </p>
            </div>
            <ButtonLink href={`mailto:${site.email}?subject=${encodeURIComponent("General application")}`} variant="secondary">
              Email your CV
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
