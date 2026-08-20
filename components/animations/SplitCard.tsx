"use client";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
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
 * Project card with split layout:
 * - Left: Image with parallax + hover scale
 * - Right: Content with staggered reveal
 * - Alternates direction based on index (even = image left, odd = image right)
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
  const [hovered, setHovered] = useState(false);
  const isEven = index % 2 === 0;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Parallax on image
  const imageY = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);

  // Stagger children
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
      ref={ref}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={containerVariants}
      className={`group flex flex-col gap-8 md:grid md:grid-cols-2 md:gap-12 md:items-center ${
        !isEven ? "md:[&>*:first-child]:order-2" : ""
      }`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <motion.div
        variants={itemVariants}
        className="relative overflow-hidden rounded-[20px] aspect-[4/3]"
      >
        {/* Overlay on hover */}
        <motion.div
          className="absolute inset-0 z-10 bg-black/20 rounded-[20px]"
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />

        {/* Parallax image */}
        <motion.img
          src={image}
          alt={`Screenshot ${title}`}
          style={{ y: imageY }}
          animate={{ scale: hovered ? 1.04 : 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="h-[110%] w-full -translate-y-[5%] object-cover"
        />

        {/* Live badge */}
        {liveUrl && (
          <motion.a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-4 right-4 z-20 flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-sm px-3 py-1.5 text-[12px] font-semibold text-[#000000] shadow-md"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 8 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e]" />
            Live
          </motion.a>
        )}
      </motion.div>

      {/* Content */}
      <div className="flex flex-col gap-4">
        {/* Type tag */}
        <motion.p
          variants={itemVariants}
          className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#ff5900]"
        >
          {type}
        </motion.p>

        {/* Title */}
        <motion.h3
          variants={itemVariants}
          className="text-[32px] font-bold leading-[1.1] tracking-[-0.02em] text-[#000000] md:text-[40px]"
        >
          {title}
        </motion.h3>

        {/* Category */}
        <motion.p
          variants={itemVariants}
          className="text-[13px] font-medium tracking-[-0.01em] text-[#8b8d98]"
        >
          {category}
        </motion.p>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="text-[16px] leading-[1.7] tracking-[-0.01em] text-[#60646c]"
        >
          {description}
        </motion.p>

        {/* Link */}
        {portfolioUrl && (
          <motion.a
            variants={itemVariants}
            href={portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link mt-2 inline-flex items-center gap-2 text-[15px] font-semibold text-[#000000] transition-colors hover:text-[#ff5900]"
          >
            Lihat Detail
            <motion.span
              animate={{ x: hovered ? 4 : 0 }}
              transition={{ duration: 0.2 }}
            >
              →
            </motion.span>
          </motion.a>
        )}
      </div>
    </motion.article>
  );
}
