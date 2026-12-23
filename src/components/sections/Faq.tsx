import { ChatsCircle, Plus } from "@phosphor-icons/react/ssr";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/config/site";
import { faqs } from "@/content/home";

/**
 * Questions and answers in one centred card, numbered, with a "still have questions"
 * card underneath. Built on the browser's own <details> element, so it works with the
 * keyboard and without JavaScript; the open/close easing is in globals.css.
 * Questions sharing a `name` close each other, so only one is open at a time.
 */
export function Faq() {
  return (
    <section id="faq" className="section-y">
      <Container>
        <SectionHeading
          eyebrow="FAQ"
          align="center"
          title={
            <>
              Questions, <span className="accent-word">answered</span>
            </>
          }
        >
          The things people ask us most before starting a project.
        </SectionHeading>

        <div className="mx-auto mt-16 max-w-3xl lg:mt-20">
          <Reveal className="faq overflow-hidden rounded-[2rem] border border-line bg-white p-2 shadow-float sm:p-3">
            {faqs.map((item, i) => (
              <details
                key={item.question}
                name="faq"
                className="group rounded-[1.5rem] transition-colors duration-500 open:bg-tint-violet [&:not([open])]:hover:bg-soft"
              >
                <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-5 sm:gap-5 sm:px-6">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-soft font-mono text-xs font-medium text-fg/60 transition-colors duration-500 group-open:bg-white group-open:text-fg">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 text-base font-semibold tracking-tight text-fg sm:text-lg">{item.question}</span>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line bg-white text-fg transition duration-500 ease-out-soft group-open:rotate-45 group-open:border-fg group-open:bg-fg group-open:text-white">
                    <Plus size={14} weight="bold" aria-hidden="true" />
                  </span>
                </summary>
                <p className="pb-6 pl-[4.5rem] pr-6 leading-relaxed text-fg/70 sm:pl-[5rem] sm:pr-16">{item.answer}</p>
              </details>
            ))}
          </Reveal>

          {/* Still have questions */}
          <Reveal delay={0.1}>
            <div className="mt-4 flex flex-col items-start gap-6 rounded-[2rem] bg-tint-blue p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="flex items-center gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white text-fg shadow-soft">
                  <ChatsCircle size={24} weight="duotone" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-fg">Still have questions?</h3>
                  <p className="mt-0.5 text-fg/65">
                    Write to{" "}
                    <a href={`mailto:${site.email}`} className="font-medium text-fg underline decoration-fg/25 underline-offset-4 hover:decoration-fg">
                      {site.email}
                    </a>{" "}
                    or send us a message.
                  </p>
                </div>
              </div>
              <ButtonLink href="/contact" className="shrink-0" arrow>
                Contact us
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
