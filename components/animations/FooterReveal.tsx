"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface FooterRevealProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * FooterReveal
 * The section above (CTA) is sticky and scrolls away,
 * revealing the footer underneath — like motion.dev example.
 *
 * Usage:
 * <FooterReveal>
 *   <Footer />
 * </FooterReveal>
 *
 * The CTA section above should have: className="sticky top-0 z-10"
 */
export function FooterReveal({ children, className }: FooterRevealProps) {
  return (
    <div className={`relative z-0 ${className ?? ""}`}>
      {children}
    </div>
  );
}

/**
 * StickySection
 * Wrap the section ABOVE the footer with this.
 * It becomes sticky so footer peeks underneath as you scroll.
 */
export function StickySection({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`sticky top-0 z-10 ${className ?? ""}`}>
      {children}
    </div>
  );
}
