"use client";
import { useEffect, useRef } from "react";

export function DotGridBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf: number;
    let isVisible = true;
    let mouseX = -1000;
    let mouseY = -1000;
    let isMobile = false;

    const SPACING = 30;
    const BASE_R = 1.5;
    const HOVER_R = 100;
    const DEFAULT_COLOR = "rgba(185,187,198,0.45)";
    const ACTIVE_COLOR = "#ff5900";

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      isMobile = window.innerWidth < 768;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (isMobile) return;
      const r = canvas.getBoundingClientRect();
      mouseX = e.clientX - r.left;
      mouseY = e.clientY - r.top;
    };

    const onMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
    };

    const draw = () => {
      if (!isVisible) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let x = 0; x < canvas.width; x += SPACING) {
        for (let y = 0; y < canvas.height; y += SPACING) {
          const dx = x - mouseX;
          const dy = y - mouseY;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (!isMobile && dist < HOVER_R) {
            const scale = 1 - dist / HOVER_R;
            ctx.fillStyle = ACTIVE_COLOR;
            ctx.shadowBlur = 12;
            ctx.shadowColor = "rgba(255,89,0,0.35)";
            ctx.beginPath();
            ctx.arc(x, y, BASE_R + scale * 3, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = DEFAULT_COLOR;
            ctx.shadowBlur = 0;
            ctx.shadowColor = "transparent";
            ctx.beginPath();
            ctx.arc(x, y, BASE_R, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      raf = requestAnimationFrame(draw);
    };

    // Pause rAF when not in viewport
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
          if (isVisible) {
            raf = requestAnimationFrame(draw);
          } else {
            cancelAnimationFrame(raf);
          }
        });
      },
      { threshold: 0 }
    );

    observer.observe(canvas);

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);

    resize();
    raf = requestAnimationFrame(draw);

    return () => {
      observer.disconnect();
      ro.disconnect();
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-white">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      />
      {/* Soft fog glow top-left */}
      <div
        className="pointer-events-none absolute rounded-full"
        style={{
          top: "-15%", left: "-10%",
          width: "50%", height: "50%",
          background: "rgba(243,243,247,0.8)",
          filter: "blur(100px)",
        }}
        aria-hidden="true"
      />
      {/* Soft fog glow bottom-right */}
      <div
        className="pointer-events-none absolute rounded-full"
        style={{
          bottom: "-15%", right: "-10%",
          width: "40%", height: "40%",
          background: "rgba(243,243,247,0.8)",
          filter: "blur(100px)",
        }}
        aria-hidden="true"
      />
    </div>
  );
}
