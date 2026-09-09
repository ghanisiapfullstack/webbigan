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
  description: "Lihat semua project yang sudah kami kerjakan. Landing Page, Company Profile, dan Custom Development.",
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
                  Project yang
                  <br />
                  sudah live.
                </h1>
                <p className="mt-8 max-w-[62ch] text-lg leading-8 text-[#60646c] md:text-xl">
                  Dari company profile sampai produk full-stack. Setiap project
                  dibangun untuk kebutuhan bisnis yang berbeda.
                </p>
              </div>
            </AnimatedSection>
          </Container>
        </section>

        <section className="bg-white py-16 md:py-24" aria-label="Daftar project">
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
                    Punya project berikutnya?
                  </h2>
                  <p className="mt-3 max-w-[58ch] text-[#b9bbc6]">
                    Ceritakan kebutuhanmu. Konsultasi pertama gratis dan bisa
                    dimulai langsung lewat chat.
                  </p>
                </div>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#ff5900] px-6 py-3 text-sm font-semibold text-[#000710] outline-none transition-colors hover:bg-white focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-[#000710]"
                >
                  Hubungi via WhatsApp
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
