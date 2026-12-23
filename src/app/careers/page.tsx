import { ArrowUpRight, Briefcase, MapPin } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/sections/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/config/site";
import { generalApplication, openings, perks } from "@/content/careers";

export const metadata: Metadata = {
  title: "Careers",
  description: `Open roles at ${site.name} in engineering, design and AI. Read the role and apply online.`,
  alternates: { canonical: "/careers" },
};

const steps = [
  { title: "Apply online", body: "Pick a role, fill in the short form and attach your CV. It takes about five minutes." },
  { title: "Intro call", body: "A 30-minute conversation about your experience and what you are looking for." },
  { title: "Practical exercise", body: "A small, paid task close to the real work, done in your own time." },
  { title: "Meet the team", body: "Talk with the people you would work with, then we make a decision quickly." },
];

export default function CareersPage() {
  return (
    <>
      <PageHeader eyebrow="Careers" title="Do the best work of your career here.">
        We are a small team that cares about craft. If you like owning problems, working directly with clients and
        shipping often, we would like to hear from you.
      </PageHeader>

      {/* Open roles */}
      <section id="openings" className="section-b">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading title="Open roles">Choose a role to read the details and apply online.</SectionHeading>
            <p className="shrink-0 rounded-full border border-line bg-soft px-4 py-2 text-sm font-medium text-fg">
              {openings.length} open {openings.length === 1 ? "position" : "positions"}
            </p>
          </div>

          <ul className="mt-16 grid gap-4 md:grid-cols-2">
            {openings.map((job, i) => (
              <li key={job.slug}>
                <Reveal delay={(i % 2) * 0.08} className="h-full">
                  <Link href={`/careers/${job.slug}`} className={`group flex h-full flex-col rounded-[2rem] p-8 transition-transform duration-500 ease-out-soft hover:-translate-y-1 sm:p-10 ${i % 2 ? "bg-tint-violet" : "bg-tint-blue"}`}>
                    <div className="flex items-start justify-between gap-4">
                      <span className="rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-fg shadow-soft">{job.team}</span>
                      <span className="grid size-11 place-items-center rounded-full bg-fg text-white transition-transform duration-500 ease-out-soft group-hover:rotate-45">
                        <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="display mt-10 text-3xl text-fg">{job.title}</h3>
                    <p className="mt-4 text-lg leading-relaxed text-fg/65">{job.summary}</p>
                    <ul className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-8 text-sm text-fg/75">
                      <li className="flex items-center gap-2">
                        <Briefcase size={18} weight="duotone" className="text-electric" aria-hidden="true" />
                        {job.type}
                      </li>
                      <li className="flex items-center gap-2">
                        <MapPin size={18} weight="duotone" className="text-electric" aria-hidden="true" />
                        {job.location}
                      </li>
                    </ul>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal>
            <div className="mt-4 flex flex-col items-start gap-8 rounded-[2rem] bg-fg p-10 text-white sm:flex-row sm:items-center sm:justify-between sm:p-12">
              <div>
                <h2 className="display text-3xl">No role that fits?</h2>
                <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/70">{generalApplication.summary}</p>
              </div>
              <ButtonLink href={`/careers/${generalApplication.slug}`} variant="secondary" className="shrink-0 !border-transparent" arrow>
                Send a general application
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Why work here */}
      <section className="section-y">
        <Container>
          <SectionHeading title="Why work with us">What you can count on from day one.</SectionHeading>
          <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={i * 0.06} className="h-full">
                  <div className="h-full rounded-[2rem] bg-soft p-8">
                    <h3 className="text-lg font-semibold tracking-tight text-fg">{p.title}</h3>
                    <p className="mt-3 leading-relaxed text-muted">{p.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* How hiring works */}
      <section className="section-y">
        <Container>
          <SectionHeading title="How hiring works">Four steps, usually done within two to three weeks.</SectionHeading>
          <ol className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step.title}>
                <Reveal delay={i * 0.06}>
                  <span className="display text-5xl text-fg/15">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-6 text-lg font-semibold tracking-tight text-fg">{step.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-muted">{step.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
