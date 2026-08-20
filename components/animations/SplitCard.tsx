"use client";
import { motion, type Variants } from "framer-motion";

interface SplitCardProps {
  index: number;
  title: string;
  category: string;
  type: string;
  description: string;
  image: string;
  liveUrl?: string;
  portfolioUrl?: string;
}

/**
 * SplitCard
 * Modern SaaS-style split card:
 * - Left: Image card with gradient overlay + title
 * - Right: Info card with tags + description + CTA
 * - Group hover: image lifts + right card bg changes
 * - Mobile: stacked vertically
 */
export function SplitCard({
  index,
  title,
  category,
  type,
  description,
  image,
  liveUrl,
  portfolioUrl,
}: SplitCardProps) {
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <motion.article
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={cardVariants}
      className="group grid w-full cursor-pointer grid-cols-1 gap-4 lg:grid-cols-12"
    >
      {/* Left Card — Image + Title */}
      <div className="relative h-[380px] overflow-hidden rounded-[2rem] transition-all duration-500 ease-out lg:col-span-7 lg:h-[480px] group-hover:-translate-y-2 group-hover:shadow-2xl">
        {/* Image */}
        <img
          src={image}
          alt={`Screenshot ${title}`}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

        {/* Text bottom left */}
        <div className="absolute bottom-0 left-0 p-7">
          <h3 className="mb-1 text-3xl font-bold text-white">{title}</h3>
          <p className="text-sm font-medium text-white/80">{type}</p>
        </div>

        {/* Live badge top right */}
        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute right-5 top-5 flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-sm px-3 py-1.5 text-[12px] font-semibold text-[#000000] opacity-0 shadow-md transition-opacity duration-300 group-hover:opacity-100"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e]" />
            Live
          </a>
        )}
      </div>

      {/* Right Card — Info */}
      <div className="flex flex-col justify-between rounded-[2rem] bg-slate-100 p-8 transition-colors duration-500 ease-out md:p-10 lg:col-span-5 group-hover:bg-orange-50/80">
        {/* Top — Tags */}
        <div className="text-right">
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#ff5900]">
            {category}
          </p>
          <ul className="space-y-1">
            {type.split(" · ").map((tag, i) => (
              <li key={i} className="text-sm font-medium text-slate-500">
                {tag}
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom — Description + CTA */}
        <div>
          <p className="mb-6 text-base font-medium leading-relaxed text-slate-800 md:text-lg">
            {description}
          </p>

          {portfolioUrl && (
            <a
              href={portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-2 text-[15px] font-semibold text-[#ff5900] transition-colors hover:text-[#000000]"
            >
              Lihat Detail
              <span className="transition-transform duration-200 group-hover/link:translate-x-1">
                →
              </span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
