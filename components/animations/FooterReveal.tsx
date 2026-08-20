"use client";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";

interface FooterRevealProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * FooterReveal
 * Wraps footer with a sticky reveal effect.
 * Footer stays fixed at bottom, content above scrolls over it.
 */
export function FooterReveal({ children, className }: FooterRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
  });

  const y = useTransform(smoothProgress, [0, 1], ["8%", "0%"]);
  const scale = useTransform(smoothProgress, [0, 1], [0.96, 1]);
  const opacity = useTransform(smoothProgress, [0, 0.4], [0, 1]);

  return (
    <div ref={ref} className={`relative ${className ?? ""}`}>
      <motion.div style={{ y, scale, opacity }}>
        {children}
      </motion.div>
    </div>
  );
}
