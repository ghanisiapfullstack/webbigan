"use client";
import { useEffect, useRef } from "react";
import { motion, useAnimationFrame, useMotionValue } from "framer-motion";

interface BorderBeamProps {
  size?: number;
  duration?: number;
  colorFrom?: string;
  colorTo?: string;
  className?: string;
}

export function BorderBeam({
  size = 120,
  duration = 4,
  colorFrom = "#ff5900",
  colorTo = "#ff9500",
  className,
}: BorderBeamProps) {
  const pathRef = useRef<SVGRectElement>(null);
  const progress = useMotionValue(0);

  useAnimationFrame((time) => {
    const t = (time / (duration * 1000)) % 1;
    progress.set(t);
  });

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;

    const length = path.getTotalLength?.() ?? 0;

    const unsubscribe = progress.on("change", (v) => {
      const offset = v * length;
      path.style.strokeDashoffset = `${-offset}`;
    });

    return () => unsubscribe();
  }, [progress]);

  return (
    <svg
      className={`pointer-events-none absolute inset-0 h-full w-full rounded-[inherit] ${className ?? ""}`}
      fill="none"
    >
      <defs>
        <linearGradient id={`beam-gradient-${colorFrom}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={colorFrom} stopOpacity="0" />
          <stop offset="50%" stopColor={colorFrom} stopOpacity="1" />
          <stop offset="100%" stopColor={colorTo} stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect
        ref={pathRef}
        x="1"
        y="1"
        width="calc(100% - 2px)"
        height="calc(100% - 2px)"
        rx="11"
        stroke={`url(#beam-gradient-${colorFrom})`}
        strokeWidth="2"
        strokeDasharray={`${size} 9999`}
        strokeDashoffset="0"
        pathLength="100"
      />
    </svg>
  );
}
