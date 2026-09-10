import { cn } from "@/lib/utils";
import type { ProjectType } from "@/data/projects";

export type ProjectFilter = "all" | ProjectType;

const filterOptions = [
  { id: "all", label: "All projects" },
  { id: "Landing Page", label: "Landing Page" },
  { id: "Company Profile", label: "Company Profile" },
  { id: "Custom · Full-Stack", label: "Custom Development" },
] satisfies { id: ProjectFilter; label: string }[];

interface PortfolioFiltersProps {
  activeFilter: ProjectFilter;
  onFilterChange: (filter: ProjectFilter) => void;
}

export function PortfolioFilters({
  activeFilter,
  onFilterChange,
}: PortfolioFiltersProps) {
  return (
    <div
      className="flex flex-wrap items-center gap-2"
      aria-label="Filter projects by type"
    >
      {filterOptions.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={activeFilter === option.id}
          onClick={() => onFilterChange(option.id)}
          className={cn(
            "rounded-full border px-4 py-2 text-sm font-semibold outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[#ff5900] focus-visible:ring-offset-2",
            activeFilter === option.id
              ? "border-[#000710] bg-[#000710] text-white"
              : "border-[#dfe0e5] bg-white text-[#60646c] hover:border-[#ff5900] hover:text-[#000710]"
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
