import { AboutPreview } from "@/components/sections/AboutPreview";
import { CallToAction } from "@/components/sections/CallToAction";
import { Hero } from "@/components/sections/Hero";
import { LightBand } from "@/components/sections/LightBand";
import { Portfolio } from "@/components/sections/Portfolio";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <AboutPreview />
      <Services />
      <LightBand>
        <WhyChooseUs />
        <Process />
      </LightBand>
      <Portfolio />
      <Testimonials />
      <CallToAction />
    </>
  );
}
