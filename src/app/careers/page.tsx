import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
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

      <section className="pb-24 sm:pb-28">
        <Container>
          <ul className="grid gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((p) => (
              <li key={p.title} className="bg-navy p-7">
                <h2 className="text-xl font-semibold text-snow">{p.title}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-mist">{p.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="openings" className="pb-24 sm:pb-32">
        <Container>
          <SectionHeading title="Open roles">
            {openings.length} positions open right now. Each link starts an email to our hiring team.
          </SectionHeading>
          <ul className="mt-12 border-t border-line">
            {openings.map((job) => (
              <li key={job.title} className="border-b border-line">
                <a
                  href={`mailto:${site.email}?subject=${encodeURIComponent(`Application: ${job.title}`)}`}
                  className="group grid gap-3 py-8 transition-colors hover:bg-white/3 sm:px-4 lg:grid-cols-[1.2fr_1.5fr_auto] lg:items-center lg:gap-10"
                >
                  <div>
                    <h3 className="text-2xl font-semibold text-snow">{job.title}</h3>
                    <p className="mt-1.5 text-sm text-mist">
                      {job.team}, {job.type}, {job.location}
                    </p>
                  </div>
                  <p className="leading-relaxed text-mist">{job.summary}</p>
                  <span className="inline-flex items-center gap-2 font-medium text-snow">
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

          <div className="glass mt-14 flex flex-col items-start gap-6 rounded-[1.75rem] p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <h2 className="text-2xl font-semibold text-snow">No role that fits?</h2>
              <p className="mt-2 max-w-lg text-mist">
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
