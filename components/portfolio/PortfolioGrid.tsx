"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import {
  PortfolioFilters,
  type ProjectFilter,
} from "@/components/portfolio/PortfolioFilters";
import type { Project } from "@/data/projects";

interface PortfolioGridProps {
  projects: Project[];
  filterable?: boolean;
}

export function PortfolioGrid({
  projects,
  filterable = false,
}: PortfolioGridProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("all");
  const visibleProjects = useMemo(
    () =>
      activeFilter === "all"
        ? projects
        : projects.filter((project) => project.type === activeFilter),
    [activeFilter, projects]
  );

  return (
    <div>
      {filterable && (
        <div className="mb-10">
          <PortfolioFilters
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
          />
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
        {visibleProjects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>

      {visibleProjects.length === 0 && (
        <p className="rounded-2xl bg-[#f3f3f7] px-6 py-12 text-center text-[#60646c]">
          Belum ada project pada kategori ini.
        </p>
      )}
    </div>
  );
}
