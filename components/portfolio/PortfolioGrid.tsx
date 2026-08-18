"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { Project } from "@/data/projects";

interface PortfolioGridProps {
  projects: Project[];
}

const easing = [0.22, 1, 0.36, 1] as const;

export function PortfolioGrid({ projects }: PortfolioGridProps) {
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      {projects.map((project, index) => (
        <motion.article
          key={project.id}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: index * 0.1, ease: easing }}
          className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]"
        >
          {/* Image */}
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
            <Image
              src={project.image}
              alt={`Screenshot ${project.title}`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          {/* Content */}
          <div className="flex flex-1 flex-col p-6">
            {/* Badge */}
            <div className="mb-3">
              <Badge variant="type">{project.type}</Badge>
            </div>

            {/* Title */}
            <h3 className="mb-2 text-xl font-bold tracking-tight text-gray-900">
              {project.title}
            </h3>

            {/* Category */}
            <p className="mb-3 text-sm text-gray-500">{project.category}</p>

            {/* Description */}
            <p className="mb-4 flex-1 text-sm leading-relaxed text-gray-600">
              {project.description}
            </p>

            {/* Links */}
            <div className="flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#ff5900] transition-colors hover:text-[#cc4700]"
                >
                  Visit Site
                  <ExternalLink size={13} />
                </a>
              )}
              {project.portfolioUrl && (
                <a
                  href={project.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-700 transition-colors hover:text-[#ff5900]"
                >
                  View Details
                  <ArrowRight size={13} />
                </a>
              )}
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
