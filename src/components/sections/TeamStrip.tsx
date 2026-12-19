import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { openings } from "@/content/careers";

/** Team and hiring: a short invitation beside the list of open roles. */
export function TeamStrip() {
  return (
    <section id="team" className="section-y">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow="Careers" title={<>Do the best work of <span className="accent-word">your career</span></>}>
            We are always looking for people who care about their craft. If that is you, we would like to hear from
            you.
          </SectionHeading>
          <Reveal delay={0.15}>
            <ButtonLink href="/careers" className="mt-9" arrow>
              Apply now
            </ButtonLink>
          </Reveal>
        </div>

        <ul className="self-end">
          {openings.map((job, i) => (
            <li key={job.slug}>
              <Reveal delay={i * 0.05}>
                <Link
                  href={`/careers/${job.slug}`}
                  className="group flex items-center justify-between gap-6 border-t-[1.5px] border-fg py-6 transition-[padding,background-color] duration-500 ease-out-soft last:border-b-[1.5px] hover:bg-lime hover:px-4"
                >
                  <span>
                    <span className="display block text-2xl text-fg sm:text-3xl">{job.title}</span>
                    <span className="label-mono mt-2 block text-muted">
                      {job.team}, {job.location}
                    </span>
                  </span>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border-[1.5px] border-fg text-fg transition duration-500 ease-out-soft group-hover:rotate-45 group-hover:border-electric group-hover:bg-electric group-hover:text-page">
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
