"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

// ─── Step Data ───────────────────────────────────────────────
const steps = [
  {
    number: "01",
    title: "Chat With Me",
    badge: "WHATSAPP",
    description:
      "Tell us about your business and what you need on WhatsApp. No meeting required. Just send a message.",
  },
  {
    number: "02",
    title: "Choose Your Scope",
    badge: "TRANSPARENT",
    description:
      "Choose a landing page or company profile package, then we define the scope that fits your goals.",
  },
  {
    number: "03",
    title: "Review & Refine",
    badge: "2 REVISIONS",
    description:
      "We send a website preview for your review, then refine it within the revision rounds included in your package.",
  },
  {
    number: "04",
    title: "Go Live",
    badge: "DONE!",
    description:
      "Your domain is connected, SSL is active, and your website is ready to share with the world.",
  },
];

// ─── Timeline Item ───────────────────────────────────────────
function TimelineItem({
  step,
  isOpen,
  onToggle,
}: {
  step: (typeof steps)[0];
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="group border-b border-gray-100">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full cursor-pointer items-start gap-8 py-8 text-left"
      >
        {/* Number circle */}
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm transition-colors duration-300 ${
            isOpen
              ? "bg-[#000000] font-medium text-white"
              : "border border-gray-200 bg-white text-gray-400 group-hover:border-gray-400"
          }`}
        >
          {step.number}
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="flex items-baseline gap-4">
            <h3
              className={`text-3xl uppercase tracking-tight transition-colors duration-300 md:text-4xl ${
                isOpen
                  ? "font-normal text-[#000000]"
                  : "font-light text-gray-400 group-hover:text-gray-600"
              }`}
            >
              {step.title}
            </h3>
            <span className="text-xs uppercase tracking-widest text-[#ff5900]">
              {step.badge}
            </span>
          </div>

          {/* Description */}
          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#60646c] md:text-lg">
                  {step.description}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Arrow */}
        <motion.div
          animate={{ rotate: isOpen ? 0 : 45 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-1 shrink-0 text-gray-400 transition-colors group-hover:text-[#000000]"
        >
          <ArrowUpRight size={20} />
        </motion.div>
      </button>
    </div>
  );
}

// ─── Main ────────────────────────────────────────────────────
export function HowItWorks() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section
      id="proses"
      className="border-t border-gray-100 bg-white text-[#000000]"
      aria-label="Process"
    >
      <div className="mx-auto max-w-6xl px-6 py-24">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-20 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          {/* Left */}
          <div>
            <p className="mb-4 flex items-center gap-2 text-xs uppercase tracking-widest text-[#ff5900]">
              <span>○</span>
              <span>Process</span>
            </p>
            <h2 className="text-5xl font-normal uppercase tracking-tight text-[#000000] md:text-6xl">
              From First Chat <br /> to Launch.
            </h2>
          </div>

          {/* Right */}
          <p className="max-w-sm text-sm uppercase tracking-widest text-[#60646c] md:text-right">
            Four clear steps. No unnecessary meetings.
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col"
        >
          {/* Vertical line */}
          <div className="absolute bottom-0 left-[19px] top-0 -z-10 w-[1px] bg-gray-100" />

          {steps.map((step, index) => (
            <TimelineItem
              key={step.number}
              step={step}
              isOpen={openIndex === index}
              onToggle={() => handleToggle(index)}
            />
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16"
        >
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-[#60646c] transition-colors hover:text-[#000000]"
          >
            Start a project
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
