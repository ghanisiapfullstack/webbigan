"use client";

import { motion } from "framer-motion";
import { MessageCircle, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { DotGridBackground } from "@/components/ui/DotGridBackground";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { projects } from "@/data/projects";

const trustBadges = [
  `${projects.length}+ live projects`,
  "Landing Pages & Company Profiles",
  "Custom Design · Mobile-first",
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const easing = (t: number): number => {
  return 1 - Math.pow(1 - t, 3);
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easing },
  },
};

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[92svh] w-full overflow-hidden bg-white"
      aria-label="Hero section"
    >
      {/* Dot grid background */}
      <DotGridBackground />

      {/* Content */}
      <Container className="relative z-10 flex min-h-[92svh] flex-col items-center justify-center py-32 text-center">
        <motion.div
          variants={containerVariants}
          initial={false}
          animate="visible"
          className="mx-auto flex max-w-[920px] flex-col items-center"
        >
          {/* Eyebrow */}
          <motion.div variants={itemVariants} className="mb-6 inline-block">
            <span className="inline-flex rounded-full border border-[#ff5900]/20 bg-[#fff8f5] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#ff5900]">
              A Digital Home Beyond Social Media
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-center text-[48px] font-black leading-[1.08] tracking-tighter text-[#000000] md:text-[72px] lg:text-[88px]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Your feed looks great.{" "}
            <span className="text-[#ff5900]">But does your business</span> have
            a proper website?
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="mx-auto mt-6 max-w-[640px] text-center text-[18px] leading-[1.6] tracking-[-0.01em] text-[#60646c] md:text-[20px]"
          >
            Webbigan creates polished landing pages and company profiles that
            give your brand a home beyond Instagram and Linktree.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Chat on WhatsApp
            </Button>
            <Button
              href="#portfolio"
              variant="ghost"
              size="lg"
            >
              View Portfolio
              <ArrowRight
                size={16}
                className="text-[#ff5900]"
                aria-hidden="true"
              />
            </Button>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-wrap items-center justify-center gap-2"
          >
            {trustBadges.map((badge) => (
              <Badge key={badge} variant="trust">
                {badge}
              </Badge>
            ))}
          </motion.div>
        </motion.div>
      </Container>

      {/* Bottom fade */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent"
        aria-hidden="true"
      />
    </section>
  );
}
