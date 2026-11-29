import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { reasons } from "@/content/home";

export function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 text-ink sm:py-32">
      <Container className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading title="Why choose us" tone="light">
            Plenty of teams can write code. These are the things clients say they notice when they work with ours.
          </SectionHeading>
        </div>
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {reasons.map((r) => (
            <li key={r.title} className="border-t border-ink/10 py-8">
              <r.icon size={26} strokeWidth={1.5} className="text-electric" aria-hidden="true" />
              <h3 className="mt-5 text-xl font-semibold text-ink">{r.title}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{r.body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
