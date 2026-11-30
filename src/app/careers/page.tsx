import { ArrowUpRight, Briefcase, MapPin } from "lucide-react";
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
      <PageHeader title="Do the best work of your career here.">
        We are a small team that cares about craft. If you like owning problems, working directly with clients and
        shipping often, we would like to hear from you.
      </PageHeader>

      {/* Open roles */}
      <section id="openings" className="section-b pt-8">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading title="Open roles">Choose a role to read the details and apply online.</SectionHeading>
            <p className="shrink-0 rounded-full border border-line bg-surface px-5 py-2.5 font-medium text-fg">
              {openings.length} open {openings.length === 1 ? "position" : "positions"}
            </p>
          </div>

          <ul className="mt-14 grid gap-5 md:grid-cols-2">
            {openings.map((job, i) => (
              <li key={job.slug}>
                <Reveal delay={(i % 2) * 0.08} className="h-full">
                  <Link
                    href={`/careers/${job.slug}`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-[2.25rem] border border-line bg-surface p-8 transition duration-500 hover:border-electric/40 hover:shadow-[0_40px_80px_-50px_rgb(47_91_255/0.6)] sm:p-10"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -right-24 -top-24 size-64 rounded-full bg-linear-to-br from-electric to-violet opacity-0 blur-[70px] transition-opacity duration-700 group-hover:opacity-20"
                    />
                    <div className="relative flex items-start justify-between gap-4">
                      <span className="rounded-full bg-electric/10 px-4 py-1.5 text-sm font-medium text-electric">{job.team}</span>
                      <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line bg-page text-muted transition-colors duration-500 group-hover:border-transparent group-hover:bg-fg group-hover:text-white">
                        <ArrowUpRight size={20} aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="display relative mt-8 text-4xl text-fg sm:text-5xl">{job.title}</h3>
                    <p className="relative mt-4 text-lg leading-relaxed text-muted">{job.summary}</p>
                    <ul className="relative mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-8 text-fg/80">
                      <li className="flex items-center gap-2">
                        <Briefcase size={16} className="text-electric" aria-hidden="true" />
                        {job.type}
                      </li>
                      <li className="flex items-center gap-2">
                        <MapPin size={16} className="text-electric" aria-hidden="true" />
                        {job.location}
                      </li>
                    </ul>
                    <span className="relative mt-8 font-medium text-fg">View role and apply</span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal>
            <div className="relative mt-5 flex flex-col items-start gap-8 overflow-hidden rounded-[2.25rem] bg-fg p-10 text-white sm:flex-row sm:items-center sm:justify-between sm:p-14">
              <span aria-hidden="true" className="absolute -bottom-32 -right-20 size-96 rounded-full bg-linear-to-br from-electric to-violet opacity-50 blur-[100px]" />
              <div className="relative">
                <h2 className="display text-4xl sm:text-5xl">No role that fits?</h2>
                <p className="mt-4 max-w-lg text-lg text-white/75">{generalApplication.summary}</p>
              </div>
              <ButtonLink href={`/careers/${generalApplication.slug}`} variant="light" className="relative shrink-0">
                Send a general application
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Why work here */}
      <section className="section-b">
        <Container>
          <SectionHeading title="Why work with us">What you can count on from day one.</SectionHeading>
          <ul className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={i * 0.06}>
                  <div className="border-t border-line py-8">
                    <h3 className="display text-3xl text-fg">{p.title}</h3>
                    <p className="mt-3 text-lg leading-relaxed text-muted">{p.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* How hiring works */}
      <section className="section-b">
        <Container>
          <SectionHeading title="How hiring works">Four steps, usually done within two to three weeks.</SectionHeading>
          <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step.title}>
                <Reveal delay={i * 0.06} className="h-full">
                  <div className="h-full rounded-[2rem] border border-line bg-surface p-8">
                    <span className="display grid size-12 place-items-center rounded-full bg-linear-to-br from-electric to-violet text-xl text-white">
                      {i + 1}
                    </span>
                    <h3 className="display mt-7 text-3xl text-fg">{step.title}</h3>
                    <p className="mt-3 leading-relaxed text-muted">{step.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
