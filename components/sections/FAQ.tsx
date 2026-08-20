"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Plus, Minus } from "lucide-react";
import { faqItems } from "@/data/faq";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

// ─── Accordion Item ───────────────────────────────────────────
function AccordionItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border transition-colors duration-200 ${
        isOpen
          ? "border-slate-200/70 bg-slate-100/80"
          : "border-slate-200/70 bg-white"
      }`}
    >
      {/* Trigger */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full cursor-pointer items-center justify-between p-5 text-left md:p-6"
      >
        <span className="pr-4 text-base font-semibold text-gray-900">
          {question}
        </span>

        {/* Icon */}
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-200/80 text-gray-500 transition-colors duration-200">
          {isOpen ? <Minus size={14} /> : <Plus size={14} />}
        </span>
      </button>

      {/* Answer */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="px-6 pb-6 pt-1 text-sm leading-relaxed text-gray-600 md:text-base">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Main FAQ ─────────────────────────────────────────────────
export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="border-t border-gray-100 bg-white py-20 md:py-28"
      aria-label="FAQ"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">

          {/* Left Column — Header + Support Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            {/* Header */}
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#ff5900]">
              FAQ
            </p>
            <h2 className="mb-4 text-4xl font-extrabold leading-tight tracking-tight text-gray-900 md:text-5xl">
              Pertanyaan yang sering ditanya.
            </h2>
            <p className="mb-10 text-base text-gray-500">
              Temukan jawaban cepat seputar layanan, proses pembuatan, dan
              revisi di Webbigan.
            </p>

            {/* Support Card */}
            <div className="max-w-sm rounded-3xl border border-slate-200/60 bg-slate-100/70 p-6 md:p-8">
              <p className="mb-1 text-lg font-bold text-gray-900">
                Masih punya pertanyaan?
              </p>
              <p className="mb-6 text-sm text-gray-500">
                Konsultasi langsung via WhatsApp, tim kami siap bantu.
              </p>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-gray-800"
              >
                <MessageCircle size={16} aria-hidden="true" />
                Chat via WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Right Column — Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-4 lg:col-span-7"
          >
            {faqItems.map((item, index) => (
              <AccordionItem
                key={index}
                question={item.question}
                answer={item.answer}
                isOpen={openIndex === index}
                onToggle={() => handleToggle(index)}
              />
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
