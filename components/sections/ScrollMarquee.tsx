"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const lines = [
  { text: "Webbigan", reverse: false },
  { text: "Studio", reverse: true },
  { text: "Webbigan", reverse: false },
  { text: "Studio", reverse: true },
];

function MarqueeLine({
  text,
  reverse,
  speed,
}: {
  text: string;
  reverse: boolean;
  speed: number;
}) {
  // Repeat text enough times to fill screen
  const repeated = Array(12).fill(text);

  return (
    <div className="flex overflow-hidden">
      <motion.div
        className="flex shrink-0 gap-8 pr-8"
        animate={{
          x: reverse ? ["-50%", "0%"] : ["0%", "-50%"],
        }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
      >
        {/* Double the items for seamless loop */}
        {[...repeated, ...repeated].map((item, i) => (
          <span
            key={i}
            className="whitespace-nowrap text-[clamp(48px,8vw,96px)] font-bold tracking-[-0.03em] text-transparent"
            style={{
              WebkitTextStroke: "1.5px #b9bbc6",
            }}
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function ScrollMarquee() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
  });

  // Parallax offset for the section
  const y = useTransform(smoothProgress, [0, 1], [40, -40]);

  return (
    <motion.section
      ref={ref}
      style={{ y }}
      className="overflow-hidden py-8 select-none"
      aria-hidden="true"
    >
      <div className="flex flex-col gap-2">
        {lines.map((line, i) => (
          <MarqueeLine
            key={i}
            text={line.text}
            reverse={line.reverse}
            speed={line.reverse ? 18 : 22}
          />
        ))}
      </div>
    </motion.section>
  );
}
