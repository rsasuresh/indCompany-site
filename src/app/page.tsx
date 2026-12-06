import { About } from "@/components/sections/About";
import { CallToAction } from "@/components/sections/CallToAction";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Portfolio } from "@/components/sections/Portfolio";
import { Process } from "@/components/sections/Process";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { TeamStrip } from "@/components/sections/TeamStrip";
import { Testimonials } from "@/components/sections/Testimonials";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { WhyUs } from "@/components/sections/WhyUs";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <Portfolio />
      <WhyUs />
      <ServicesGrid />
      <About />
      <Process />
      <Testimonials />
      <TeamStrip />
      <Faq />
      <CallToAction />
    </>
  );
}
