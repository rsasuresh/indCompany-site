import { Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqs } from "@/content/home";

/**
 * Questions and answers. Built on the browser's own <details> element, so it works
 * with the keyboard and without JavaScript; the open/close easing is in globals.css.
 * Questions sharing a `name` close each other, so only one is open at a time.
 */
export function Faq() {
  return (
    <section id="faq" className="section-y">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <SectionHeading eyebrow="FAQ" title={<>Questions, <span className="accent-word">answered</span></>}>
          The things people ask us most before starting a project.
        </SectionHeading>

        <Reveal className="faq">
          {faqs.map((item) => (
            <details key={item.question} name="faq" className="group border-t-[1.5px] border-fg last:border-b-[1.5px]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-7">
                <span className="text-xl font-medium tracking-tight text-fg sm:text-2xl">{item.question}</span>
                <span className="grid size-11 shrink-0 place-items-center rounded-full border-[1.5px] border-fg text-fg transition duration-500 ease-out-soft group-open:rotate-45 group-open:border-electric group-open:bg-electric group-open:text-page">
                  <Plus size={20} aria-hidden="true" />
                </span>
              </summary>
              <p className="max-w-2xl pb-8 text-lg leading-relaxed text-muted">{item.answer}</p>
            </details>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
