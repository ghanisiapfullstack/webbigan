import { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Portfolio - Webbigan",
  description: "Explore Webbigan's live landing pages, company profiles, and custom development projects.",
};

export default async function PortfolioPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        <section className="border-b border-[#e7e7eb] bg-[#f3f3f7] py-20 md:py-28">
          <Container>
            <AnimatedSection as="div">
              <div className="max-w-4xl">
                <h1 className="font-display text-[clamp(3rem,8vw,6rem)] font-semibold uppercase leading-[0.88] tracking-[-0.035em] text-[#000710]">
                  Work that is
                  <br />
                  already live.
                </h1>
                <p className="mt-8 max-w-[62ch] text-lg leading-8 text-[#60646c] md:text-xl">
                  From company profiles to full-stack products, every project
                  is shaped around a different business need.
                </p>
              </div>
            </AnimatedSection>
          </Container>
        </section>

        <section className="bg-white py-16 md:py-24" aria-label="Project list">
          <Container>
            <PortfolioGrid projects={projects} filterable />
          </Container>
        </section>

        <section className="border-t border-[#e7e7eb] bg-[#000710] py-16 text-white md:py-20">
          <Container>
            <AnimatedSection as="div">
              <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
                <div>
                  <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] md:text-5xl">
                    Have a project in mind?
                  </h2>
                  <p className="mt-3 max-w-[58ch] text-[#b9bbc6]">
                    Tell us what you need. Your first consultation is free, and
                    you can start with a simple message.
                  </p>
                </div>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#ff5900] px-6 py-3 text-sm font-semibold text-[#000710] outline-none transition-colors hover:bg-white focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-[#000710]"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </AnimatedSection>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
