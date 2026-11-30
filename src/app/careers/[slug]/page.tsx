import { ArrowLeft, Briefcase, Check, MapPin, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ApplicationForm } from "@/components/careers/ApplicationForm";
import { Container } from "@/components/ui/Container";
import { RiseText } from "@/components/ui/Reveal";
import { site } from "@/config/site";
import { allRoles } from "@/content/careers";

type Props = { params: Promise<{ slug: string }> };

// One page per role, built ahead of time; any other address shows the 404 page.
export function generateStaticParams() {
  return allRoles.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const role = allRoles.find((r) => r.slug === slug);
  if (!role) return {};
  return {
    title: `${role.title} | Careers`,
    description: `${role.summary} ${role.type}, ${role.location}. Apply to ${site.name}.`,
    alternates: { canonical: `/careers/${role.slug}` },
  };
}

export default async function RolePage({ params }: Props) {
  const { slug } = await params;
  const role = allRoles.find((r) => r.slug === slug);
  if (!role) notFound();

  const facts = [
    { icon: Users, text: role.team },
    { icon: Briefcase, text: role.type },
    { icon: MapPin, text: role.location },
  ];

  return (
    <section className="relative isolate overflow-hidden section-b pt-36 sm:pt-44">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[40rem]">
        <div className="animate-drift absolute -top-[40%] left-[5%] size-[50vw] rounded-full bg-electric/14 blur-[150px]" />
        <div className="animate-drift absolute -top-[30%] right-[-5%] size-[40vw] rounded-full bg-violet/14 blur-[150px] [animation-delay:-12s]" />
      </div>

      <Container>
        <Link href="/careers" className="inline-flex items-center gap-2 text-muted transition-colors hover:text-fg">
          <ArrowLeft size={18} aria-hidden="true" />
          All open roles
        </Link>

        <div className="mt-10 grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <div>
            <RiseText as="h1" immediate text={role.title} className="display text-gradient pb-2 text-5xl sm:text-7xl" />
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {facts.map((f) => (
                <li key={f.text} className="flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-fg/85">
                  <f.icon size={16} className="text-electric" aria-hidden="true" />
                  {f.text}
                </li>
              ))}
            </ul>

            <p className="mt-10 text-xl leading-relaxed text-fg/90">{role.summary}</p>
            <p className="mt-5 text-lg leading-relaxed text-muted">{role.about}</p>

            {[
              { heading: "What you will do", items: role.responsibilities },
              { heading: "What we are looking for", items: role.requirements },
            ]
              .filter((block) => block.items.length > 0)
              .map((block) => (
                <div key={block.heading} className="mt-14">
                  <h2 className="display text-3xl text-fg sm:text-4xl">{block.heading}</h2>
                  <ul className="mt-6 space-y-4">
                    {block.items.map((item) => (
                      <li key={item} className="flex gap-4 text-lg leading-relaxed text-fg/85">
                        <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-electric/12 text-electric">
                          <Check size={14} aria-hidden="true" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>

          <div id="apply" className="scroll-mt-28">
            <ApplicationForm role={role.slug} roleTitle={role.title} />
          </div>
        </div>
      </Container>
    </section>
  );
}
