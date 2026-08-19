"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

// ─── Visual Artifacts ───────────────────────────────────────────

function WhatsAppMockup() {
  return (
    <div className="mx-auto w-full max-w-[360px] overflow-hidden rounded-[16px] border border-[#b9bbc6] bg-white shadow-[0_12px_48px_rgba(0,0,0,0.1)]">
      {/* Header */}
      <div className="flex items-center gap-3 bg-[#075E54] px-5 py-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-[13px] font-bold text-white">
          W
        </div>
        <div>
          <p className="text-[15px] font-semibold text-white">Webbigan</p>
          <p className="text-[12px] text-white/70">online</p>
        </div>
      </div>
      {/* Chat */}
      <div className="flex flex-col gap-4 bg-[#ECE5DD] p-5">
        {/* Incoming */}
        <div className="max-w-[85%] self-start">
          <div className="rounded-[14px_14px_14px_3px] bg-white px-4 py-3 shadow-sm">
            <p className="text-[14px] leading-[1.5] text-[#111111]">
              Halo Kak, saya butuh website untuk bisnis saya 🙏
            </p>
            <p className="mt-1.5 text-right text-[11px] text-[#8b8d98]">09:41</p>
          </div>
        </div>
        {/* Outgoing */}
        <div className="max-w-[85%] self-end">
          <div className="rounded-[14px_14px_3px_14px] bg-[#DCF8C6] px-4 py-3 shadow-sm">
            <p className="text-[14px] leading-[1.5] text-[#111111]">
              Siap! Landing Page atau Company Profile? 😊
            </p>
            <p className="mt-1.5 text-right text-[11px] text-[#8b8d98]">09:42 ✓✓</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function PackagePreview() {
  return (
    <div className="mx-auto w-full max-w-[360px] overflow-hidden rounded-[16px] border border-[#b9bbc6] bg-white shadow-[0_12px_48px_rgba(0,0,0,0.1)]">
      <div className="border-b border-[#f3f3f7] px-5 py-4">
        <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#6f737b]">
          Pilih Paket
        </p>
      </div>
      <div className="flex flex-col gap-3 p-5">
        <div className="flex items-center justify-between rounded-[10px] border border-[#b9bbc6] px-4 py-4 transition-colors hover:border-[#ff5900]">
          <span className="text-[15px] font-medium text-[#000000]">Standard</span>
          <span className="text-[15px] font-semibold text-[#000000]">Rp1.500.000</span>
        </div>
        <div className="flex items-center justify-between rounded-[10px] border-2 border-[#ff5900] bg-[#fff8f5] px-4 py-4">
          <div className="flex items-center gap-2">
            <span className="text-[15px] font-medium text-[#000000]">Professional</span>
            <span className="rounded-[4px] bg-[#ff5900] px-2 py-1 text-[11px] font-semibold text-white">
              Populer
            </span>
          </div>
          <span className="text-[15px] font-semibold text-[#000000]">Rp2.000.000</span>
        </div>
      </div>
    </div>
  );
}

function BrowserPreview({ isLive = false }: { isLive?: boolean }) {
  return (
    <div className="mx-auto w-full max-w-[480px] overflow-hidden rounded-[16px] border border-[#b9bbc6] bg-white shadow-[0_12px_48px_rgba(0,0,0,0.1)]">
      {/* Browser chrome */}
      <div className="flex items-center gap-3 border-b border-[#f3f3f7] bg-[#f3f3f7] px-4 py-3.5">
        <div className="flex gap-2">
          <div className="h-3 w-3 rounded-full bg-[#b9bbc6]" />
          <div className="h-3 w-3 rounded-full bg-[#b9bbc6]" />
          <div className="h-3 w-3 rounded-full bg-[#b9bbc6]" />
        </div>
        <div className="flex flex-1 items-center gap-2 rounded-[8px] bg-white px-3 py-2">
          {isLive && (
            <span className="h-2 w-2 rounded-full bg-[#22c55e]" aria-hidden="true" />
          )}
          <span className="text-[13px] text-[#8b8d98]">
            {isLive ? "yourbrand.com" : "preview.webbigan.com"}
          </span>
        </div>
      </div>
      {/* Fake website preview */}
      <div className="bg-white p-6">
        <div className="mb-4 h-2.5 w-20 rounded-full bg-[#ff5900]/30" />
        <div className="mb-3 h-5 w-full rounded-full bg-[#f3f3f7]" />
        <div className="mb-3 h-5 w-4/5 rounded-full bg-[#f3f3f7]" />
        <div className="mb-5 h-4 w-3/5 rounded-full bg-[#f3f3f7]" />
        <div className="flex gap-3">
          <div className="h-9 w-28 rounded-[10px] bg-[#ff5900]/80" />
          <div className="h-9 w-24 rounded-[10px] bg-[#f3f3f7]" />
        </div>
        {isLive && (
          <div className="mt-5 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#22c55e]" aria-hidden="true" />
            <span className="text-[13px] font-semibold text-[#22c55e]">LIVE</span>
          </div>
        )}
        {!isLive && (
          <div className="mt-5 inline-flex items-center gap-2 rounded-[8px] border border-[#ff5900]/30 bg-[#fff8f5] px-3 py-2">
            <span className="text-[13px] font-medium text-[#ff5900]">2 revision rounds included</span>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Step data ────────────────────────────────────────────────

const processSteps = [
  {
    number: "01",
    title: "Chat With Me",
    description: "Ceritakan bisnis dan kebutuhanmu lewat WhatsApp.",
    visual: "whatsapp" as const,
  },
  {
    number: "02",
    title: "Choose Your Scope",
    description:
      "Landing Page atau Company Profile. Kita tentukan yang paling sesuai.",
    visual: "pricing" as const,
  },
  {
    number: "03",
    title: "Review & Refine",
    description:
      "Saya kirim hasilnya. Kamu review, lalu kita revisi sesuai paket.",
    visual: "review" as const,
  },
  {
    number: "04",
    title: "Go Live",
    description: "Website selesai, domain terhubung, dan siap dibagikan.",
    visual: "live" as const,
  },
];

const easing = (t: number): number => 1 - Math.pow(1 - t, 3);

const stepVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easing },
  },
};

function StepVisual({ type }: { type: "whatsapp" | "pricing" | "review" | "live" }) {
  if (type === "whatsapp") return <WhatsAppMockup />;
  if (type === "pricing") return <PackagePreview />;
  if (type === "review") return <BrowserPreview isLive={false} />;
  return <BrowserPreview isLive={true} />;
}

// ─── Main component ───────────────────────────────────────────

export function HowItWorks() {
  return (
    <section id="proses" className="border-t border-gray-100 bg-white py-24" aria-label="Proses">
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: easing }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#ff5900]">
            Proses
          </p>
          <h2 className="text-[36px] font-semibold leading-[1.21] tracking-[-0.02em] text-[#000000] md:text-[48px] md:tracking-[-0.025em]">
            Dari chat sampai live.
          </h2>
          <p className="mt-3 text-[17px] leading-[1.5] tracking-[-0.01em] text-[#60646c]">
            Empat langkah. Tanpa meeting yang nggak perlu.
          </p>
        </motion.div>

        {/* Steps — simple vertical list */}
        <div className="mx-auto max-w-[640px] space-y-16">
          {processSteps.map((step, index) => {
            const isLast = index === processSteps.length - 1;
            const showTrust = index === 1; // after step 02

            return (
              <div key={step.number}>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  variants={stepVariants}
                  className="flex flex-col gap-6"
                >
                  {/* Text */}
                  <div className="text-center">
                    <span className="mb-2 inline-block text-[15px] font-semibold tracking-[-0.01em] text-[#ff5900]">
                      {step.number}
                    </span>
                    <h3 className="text-[28px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#000000] md:text-[32px]">
                      {step.title}
                    </h3>
                    <p className="mx-auto mt-3 max-w-[440px] text-[16px] leading-[1.6] tracking-[-0.01em] text-[#60646c]">
                      {step.description}
                    </p>
                  </div>

                  {/* Visual */}
                  <div className="mt-4">
                    <StepVisual type={step.visual} />
                  </div>

                  {/* CTA only on last step */}
                  {isLast && (
                    <div className="mt-4 text-center">
                      <a
                        href={buildWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#ff5900] hover:underline underline-offset-4"
                      >
                        Mulai sekarang
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </motion.div>

                {/* Trust statement between 02 and 03 */}
                {showTrust && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.5, ease: easing }}
                    className="my-12 flex justify-center"
                  >
                    <div className="rounded-[12px] border border-[#b9bbc6] bg-white px-6 py-3 text-center">
                      <p className="text-[15px] font-semibold tracking-[-0.01em] text-[#000000]">
                        Kamu approve dulu sebelum go-live.
                      </p>
                    </div>
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
