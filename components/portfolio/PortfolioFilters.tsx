"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const filterOptions = [
  { id: "all", label: "Semua Project" },
  { id: "landing-page", label: "Landing Page" },
  { id: "company-profile", label: "Company Profile" },
  { id: "custom", label: "Custom Development" },
];

export function PortfolioFilters() {
  const [activeFilter, setActiveFilter] = useState("all");

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {filterOptions.map((option) => (
        <button
          key={option.id}
          onClick={() => setActiveFilter(option.id)}
          className={cn(
            "rounded-full px-5 py-2 text-sm font-medium transition-all duration-200",
            activeFilter === option.id
              ? "bg-[#ff5900] text-white shadow-sm"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
