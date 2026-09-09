"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { projects } from "@/data/projects";

export function ProjectShowcase() {
  return (
    <section
      id="portfolio"
      className="border-t border-gray-100 bg-white py-24"
      aria-label="Project Showcase"
    >
      <Container>
        <AnimatedSection as="div">
          <SectionHeading
            title="Yang sudah kami bangun."
            description="Website dan produk digital yang dirancang sesuai kebutuhan nyata setiap bisnis. Klik card untuk melihat project live."
          />
        </AnimatedSection>

        <PortfolioGrid projects={projects} />

        <AnimatedSection as="div" delay={0.2}>
          <div className="mt-12 flex justify-center">
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-3 rounded-full border border-[#000710] px-6 py-3 text-sm font-semibold text-[#000710] outline-none transition-colors hover:bg-[#000710] hover:text-white focus-visible:ring-2 focus-visible:ring-[#ff5900] focus-visible:ring-offset-4"
            >
              Lihat semua project
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
