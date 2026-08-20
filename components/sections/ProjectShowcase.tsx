"use client";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SplitCard } from "@/components/animations";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";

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
            eyebrow="Portfolio"
            title="Project yang sudah live."
            description="Bukan template. Semua dibangun custom sesuai kebutuhan masing-masing bisnis."
          />
        </AnimatedSection>

        {/* Split Cards */}
        <div className="mt-16 flex flex-col gap-24 md:gap-32">
          {projects.map((project, index) => (
            <SplitCard
              key={project.id}
              index={index}
              title={project.title}
              category={project.category}
              type={project.type}
              description={project.description}
              image={project.image}
              liveUrl={project.liveUrl}
              portfolioUrl={project.portfolioUrl}
            />
          ))}
        </div>

        {/* Portfolio link */}
        <AnimatedSection as="div" delay={0.2}>
          <div className="mt-20 text-center">
            <a
              href={siteConfig.links.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-base font-semibold text-[#000000] transition-colors hover:text-[#ff5900]"
            >
              Lihat semua project di byghani.com
              <ExternalLink
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
