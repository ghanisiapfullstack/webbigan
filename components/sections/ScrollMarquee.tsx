"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const lines = [
  { text: "Webbigan", reverse: false },
  { text: "Studio", reverse: true },
];

function MarqueeLine({
  text,
  reverse,
  x,
}: {
  text: string;
  reverse: boolean;
  x: any;
}) {
  const repeated = Array(10).fill(text);

  return (
    <div className="flex overflow-hidden">
      <motion.div
        style={{ x }}
        className="flex shrink-0 gap-8 pr-8"
      >
        {[...repeated, ...repeated].map((item, i) => (
          <span
            key={i}
            className="whitespace-nowrap text-[clamp(48px,8vw,96px)] font-bold tracking-[-0.03em] text-[#000000]"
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

  // Line 1: moves left as scroll progresses
  const x1 = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  // Line 2: moves right as scroll progresses
  const x2 = useTransform(scrollYProgress, [0, 1], ["-30%", "0%"]);

  return (
    <section
      ref={ref}
      className="overflow-hidden py-8 select-none"
      aria-hidden="true"
    >
      <div className="flex flex-col gap-2">
        <MarqueeLine text={lines[0].text} reverse={false} x={x1} />
        <MarqueeLine text={lines[1].text} reverse={true} x={x2} />
      </div>
    </section>
  );
}
