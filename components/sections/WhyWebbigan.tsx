"use client";

import { motion } from "framer-motion";
import {
  Link2,
  LayoutTemplate,
  BadgeDollarSign,
  Sparkles,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const benefits = [
  {
    icon: Link2,
    title: "More than a bio link",
    description:
      "Own a dedicated URL built around your brand, not a generic Linktree or Instagram highlight.",
  },
  {
    icon: LayoutTemplate,
    title: "Your feed keeps working",
    description:
      "Your website complements Instagram instead of replacing it. Two channels, one identity.",
  },
  {
    icon: BadgeDollarSign,
    title: "Clear, accessible pricing",
    description:
      "Transparent packages with no hidden fees, designed for small businesses and creators.",
  },
  {
    icon: Sparkles,
    title: "Purposeful design",
    description:
      "A modern, mobile-friendly experience shaped around your business, not a generic template.",
  },
  {
    icon: MessageCircle,
    title: "A straightforward process",
    description:
      "A WhatsApp-first workflow with no lengthy meetings or complicated formal brief.",
  },
  {
    icon: ShieldCheck,
    title: "Real work, already live",
    description:
      "Explore real, working projects instead of mockups or unfinished concepts.",
  },
];

const easing = (t: number): number => 1 - Math.pow(1 - t, 3);

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easing },
  },
};

export function WhyWebbigan() {
  return (
    <section
      id="kenapa"
      className="border-t border-gray-100 bg-white py-24"
      aria-label="Why Webbigan"
    >
      <Container>
        <AnimatedSection as="div">
          <SectionHeading
            eyebrow="Why Webbigan?"
            title="A proper website, built through a human process."
            description="No agency complexity. No disappearing freelancer."
          />
        </AnimatedSection>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                variants={cardVariants}
                className="group flex h-full flex-col rounded-3xl border border-gray-100 bg-white p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all duration-300 ease-out hover:-translate-y-2 hover:border-2 hover:border-[#ff5900] hover:shadow-[0_12px_40px_rgba(255,89,0,0.15)]"
              >
                {/* Icon Container */}
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 transition-all duration-300 group-hover:scale-105 group-hover:bg-orange-100">
                  <Icon
                    size={24}
                    className="text-orange-500"
                    aria-hidden="true"
                    strokeWidth={1.5}
                  />
                </div>

                {/* Text Content */}
                <div>
                  <h3 className="mb-3 text-xl font-bold tracking-tight text-gray-900">
                    {benefit.title}
                  </h3>
                  <p className="text-base leading-relaxed text-gray-600">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
