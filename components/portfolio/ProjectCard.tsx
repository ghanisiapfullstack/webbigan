"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.a
      href={project.projectUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Buka project ${project.title}`}
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.07, 0.28),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#dfe0e5] bg-white outline-none transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-[#ff5900] hover:shadow-[0_18px_50px_-28px_rgba(0,7,16,0.45)] focus-visible:border-[#ff5900] focus-visible:ring-2 focus-visible:ring-[#ff5900] focus-visible:ring-offset-4"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#f3f3f7]">
        <Image
          src={project.image}
          alt={`Tampilan website ${project.title}`}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          sizes="(max-width: 767px) 100vw, 50vw"
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <div className="mb-6 flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.05em]">
          <span className="rounded-full bg-[#000710] px-3 py-1.5 text-white">
            {project.type}
          </span>
          <span className="text-[#6f737b]">{project.category}</span>
        </div>

        <h3 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-[#000710]">
          {project.title}
        </h3>
        <p className="mt-4 max-w-[62ch] flex-1 text-[15px] leading-7 text-[#60646c]">
          {project.description}
        </p>

        <div className="mt-8 flex items-center justify-between border-t border-[#e7e7eb] pt-5">
          <span className="text-sm font-semibold text-[#000710]">
            Lihat project
          </span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ff5900] text-[#000710] transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight size={18} aria-hidden="true" />
          </span>
        </div>
      </div>
    </motion.a>
  );
}
