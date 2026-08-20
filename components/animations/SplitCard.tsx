"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";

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
 * Enhanced project card matching Framer marketplace component:
 * - Image zoom on scroll reveal
 * - Overlay gradient on hover
 * - Split layout alternating
 * - Parallax subtle effect
 * - Mobile: stacked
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
  const ref = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const isEven = index % 2 === 0;

  // Scroll-based image scale (zoom in as enters viewport)
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.1]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-16 md:items-center ${
        !isEven ? "md:[&>*:first-child]:order-2" : ""
      }`}
    >
      {/* Image Side */}
      <div
        ref={imageRef}
        className="relative overflow-hidden rounded-[24px] aspect-[4/3] bg-[#f3f3f7]"
      >
        {/* Image with parallax + zoom */}
        <motion.div
          style={{ scale, y: imageY }}
          className="absolute inset-0"
        >
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover"
          />
        </motion.div>

        {/* Gradient overlay on hover */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"
          initial={{ opacity: 0 }}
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
            initial={{ opacity: 0, scale: 0.9, y: 8 }}
            animate={{
              opacity: isHovered ? 1 : 0,
              scale: isHovered ? 1 : 0.9,
              y: isHovered ? 0 : 8,
            }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22c55e] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22c55e]"></span>
            </span>
            Visit Live
          </motion.a>
        )}
      </div>

      {/* Content Side */}
      <div className="flex flex-col gap-5">
        {/* Type tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <span className="inline-block rounded-full bg-[#ff5900]/10 px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#ff5900]">
            {type}
          </span>
        </motion.div>

        {/* Title */}
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-[clamp(28px,5vw,42px)] font-bold leading-[1.1] tracking-[-0.02em] text-[#000000]"
        >
          {title}
        </motion.h3>

        {/* Category */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="text-[14px] font-medium tracking-[-0.01em] text-[#8b8d98]"
        >
          {category}
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-[16px] leading-[1.7] tracking-[-0.01em] text-[#60646c] max-w-[520px]"
        >
          {description}
        </motion.p>

        {/* CTA Link */}
        {portfolioUrl && (
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.35 }}
            href={portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link mt-2 inline-flex items-center gap-2 text-[15px] font-semibold text-[#ff5900] transition-colors hover:text-[#000000]"
          >
            View Case Study
            <motion.svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              className="transition-transform"
              animate={{ x: isHovered ? 4 : 0 }}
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
