"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";

const easing = [0.22, 1, 0.36, 1] as const;

export function ProjectShowcase() {
  return (
    <section id="portfolio" className="border-t border-gray-100 bg-white py-24" aria-label="Project Showcase">
      <Container>
        <AnimatedSection as="div">
          <SectionHeading
            eyebrow="Portfolio"
            title="Project yang sudah live."
            description="Bukan template. Semua dibangun custom sesuai kebutuhan masing-masing bisnis."
          />
        </AnimatedSection>

        {/* Vertical Stack Layout */}
        <div className="flex flex-col gap-24 md:gap-32">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: easing }}
              className="group"
            >
              {/* Image */}
              <div className="mb-8 w-full overflow-hidden rounded-3xl aspect-[16/9] md:aspect-[21/9]">
                <Image
                  src={project.image}
                  alt={`Screenshot ${project.title}`}
                  width={1920}
                  height={820}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="100vw"
                />
              </div>

              {/* Content - Desktop: 2 columns, Mobile: stack */}
              <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
                {/* Left: Title + Category */}
                <div className="flex-shrink-0 md:w-2/5">
                  <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-gray-500">
                    {project.type}
                  </p>
                  <h3 className="text-4xl font-extrabold tracking-tight text-gray-900 md:text-5xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm tracking-wide text-gray-400">
                    {project.category}
                  </p>
                </div>

                {/* Right: Description + Link */}
                <div className="md:w-3/5">
                  <p className="max-w-xl text-lg leading-relaxed text-gray-600">
                    {project.description}
                  </p>

                  {/* Link */}
                  {project.portfolioUrl && (
                    <a
                      href={project.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link mt-6 inline-flex items-center gap-2 text-base font-semibold text-[#000000] transition-colors hover:text-[#ff5900]"
                    >
                      Lihat Detail
                      <ArrowRight
                        size={16}
                        className="transition-transform duration-300 group-hover/link:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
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
