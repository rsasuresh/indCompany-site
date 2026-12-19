import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const promises = [
  { title: "Quick response", body: "We reply within one working day." },
  { title: "Clear next steps", body: "A short call, then a written plan and quote." },
  { title: "No obligation", body: "Honest first thoughts, whether or not we work together." },
];

/** Closing call to action: a big signal-orange panel with an ink outline. */
export function CallToAction() {
  return (
    <section className="section-b">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] border-[1.5px] border-fg bg-electric px-6 py-16 text-page shadow-[8px_8px_0_0_var(--color-fg)] sm:rounded-[2.5rem] sm:px-12 sm:py-20 lg:px-16">
          <span aria-hidden="true" className="display pointer-events-none absolute -bottom-16 -right-6 text-[16rem] leading-none text-fg/10 sm:text-[22rem]">
            ✦
          </span>
          <Reveal>
            <p className="label-mono text-page/80">Let&apos;s talk</p>
            <h2 className="display mt-6 max-w-4xl text-[12vw] sm:text-7xl lg:text-[6rem]">
              Have an idea? <span className="serif text-fg">Let&apos;s build it.</span>
            </h2>
          </Reveal>

          <div className="relative mt-12 grid gap-10 lg:mt-16 lg:grid-cols-[1.6fr_1fr] lg:items-end">
            <dl className="grid gap-6 sm:grid-cols-3">
              {promises.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.06}>
                  <div className="border-t-[1.5px] border-page/50 pt-4">
                    <dt className="font-medium">{p.title}</dt>
                    <dd className="mt-1.5 text-sm text-page/80">{p.body}</dd>
                  </div>
                </Reveal>
              ))}
            </dl>
            <Reveal delay={0.2} className="flex flex-col gap-3 lg:items-end">
              <ButtonLink href="/contact" size="xl" className="!bg-fg !text-page hover:!bg-page hover:!text-fg" arrow>
                Start your project
              </ButtonLink>
              <Link href="/portfolio" className="group inline-flex items-center gap-1.5 font-medium underline decoration-page/40 underline-offset-4 hover:decoration-page">
                or see our work first
                <ArrowUpRight size={16} aria-hidden="true" className="transition-transform group-hover:rotate-45" />
              </Link>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
