"use client";
import { motion, type Variants } from "framer-motion";
import { useState } from "react";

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
 * Enhanced project card:
 * - Alternating left/right layout
 * - Hover: gradient overlay + live badge
 * - Staggered content reveal on scroll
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
  const [isHovered, setIsHovered] = useState(false);
  const isEven = index % 2 === 0;

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <motion.article
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={containerVariants}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-16 md:items-center ${
        !isEven ? "md:[&>*:first-child]:order-2" : ""
      }`}
    >
      {/* Image Side */}
      <motion.div
        variants={itemVariants}
        className="relative overflow-hidden rounded-[24px] aspect-[4/3] bg-[#f3f3f7]"
      >
        {/* Image */}
        <motion.img
          src={image}
          alt={title}
          animate={{ scale: isHovered ? 1.04 : 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full object-cover"
        />

        {/* Gradient overlay on hover */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />

        {/* Live badge */}
        {liveUrl && (
          <motion.a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-5 right-5 z-20 flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm px-4 py-2 text-[13px] font-semibold text-[#000000] shadow-lg"
            animate={{
              opacity: isHovered ? 1 : 0,
              scale: isHovered ? 1 : 0.9,
              y: isHovered ? 0 : 8,
            }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22c55e] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22c55e]" />
            </span>
            Visit Live
          </motion.a>
        )}
      </motion.div>

      {/* Content Side */}
      <div className="flex flex-col gap-4">
        {/* Type tag */}
        <motion.span
          variants={itemVariants}
          className="inline-block w-fit rounded-full bg-[#ff5900]/10 px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#ff5900]"
        >
          {type}
        </motion.span>

        {/* Title */}
        <motion.h3
          variants={itemVariants}
          className="text-[clamp(28px,5vw,42px)] font-bold leading-[1.1] tracking-[-0.02em] text-[#000000]"
        >
          {title}
        </motion.h3>

        {/* Category */}
        <motion.p
          variants={itemVariants}
          className="text-[14px] font-medium tracking-[-0.01em] text-[#8b8d98]"
        >
          {category}
        </motion.p>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="max-w-[520px] text-[16px] leading-[1.7] tracking-[-0.01em] text-[#60646c]"
        >
          {description}
        </motion.p>

        {/* CTA Link */}
        {portfolioUrl && (
          <motion.a
            variants={itemVariants}
            href={portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-2 text-[15px] font-semibold text-[#ff5900] transition-colors hover:text-[#000000]"
          >
            View Case Study
            <motion.svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              animate={{ x: isHovered ? 4 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <path
                d="M1 8h14M9 2l6 6-6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.svg>
          </motion.a>
        )}
      </div>
    </motion.article>
  );
}
