import { CallToAction } from "@/components/sections/CallToAction";
import { Engagements } from "@/components/sections/Engagements";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Industries } from "@/components/sections/Industries";
import { MarqueeBand } from "@/components/sections/MarqueeBand";
import { Portfolio } from "@/components/sections/Portfolio";
import { Process } from "@/components/sections/Process";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { TeamStrip } from "@/components/sections/TeamStrip";
import { TechStack } from "@/components/sections/TechStack";
import { Testimonials } from "@/components/sections/Testimonials";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { WhyUs } from "@/components/sections/WhyUs";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <MarqueeBand />
      <ServicesGrid />
      <Portfolio />
      <WhyUs />
      <Industries />
      <Engagements />
      <Process />
      <TechStack />
      <Testimonials />
      <TeamStrip />
      <Faq />
      <CallToAction />
    </>
  );
}
