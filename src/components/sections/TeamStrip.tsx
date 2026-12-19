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
          <SectionHeading eyebrow="Careers" title={<>Our team, <span className="accent-word">your vision</span></>}>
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
                  className="group flex items-center justify-between gap-6 border-t border-line py-6 transition-[padding] duration-500 ease-out-soft last:border-b hover:px-3"
                >
                  <span>
                    <span className="display block text-2xl text-fg sm:text-3xl">{job.title}</span>
                    <span className="label-mono mt-2 block text-fg/45">
                      {job.team}, {job.location}
                    </span>
                  </span>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-fg transition duration-500 ease-out-soft group-hover:rotate-45 group-hover:border-transparent group-hover:bg-fg group-hover:text-stage">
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
