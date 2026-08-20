import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { WhyWebbigan } from "@/components/sections/WhyWebbigan";
import { ServicesPricing } from "@/components/sections/ServicesPricing";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { ProjectShowcase } from "@/components/sections/ProjectShowcase";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { FAQ } from "@/components/sections/FAQ";
import { ScrollMarquee } from "@/components/sections/ScrollMarquee";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ScrollMarquee />
        <About />
        <WhyWebbigan />
        <HowItWorks />
        <ProjectShowcase />
        <ServicesPricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
