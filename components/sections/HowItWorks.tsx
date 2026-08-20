"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

// ─── Visual Artifacts ────────────────────────────────────────
function WhatsAppMockup() {
  return (
    <div className="mx-auto w-full max-w-[320px] overflow-hidden rounded-[16px] border border-[#b9bbc6] bg-white shadow-[0_12px_48px_rgba(0,0,0,0.1)]">
      <div className="flex items-center gap-3 bg-[#075E54] px-5 py-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-[13px] font-bold text-white">W</div>
        <div>
          <p className="text-[15px] font-semibold text-white">Webbigan</p>
          <p className="text-[12px] text-white/70">online</p>
        </div>
      </div>
      <div className="flex flex-col gap-4 bg-[#ECE5DD] p-5">
        <div className="max-w-[85%] self-start">
          <div className="rounded-[14px_14px_14px_3px] bg-white px-4 py-3 shadow-sm">
            <p className="text-[13px] leading-[1.5] text-[#111111]">Halo Kak, butuh website untuk bisnis saya 🙏</p>
            <p className="mt-1.5 text-right text-[11px] text-[#8b8d98]">09:41</p>
          </div>
        </div>
        <div className="max-w-[85%] self-end">
          <div className="rounded-[14px_14px_3px_14px] bg-[#DCF8C6] px-4 py-3 shadow-sm">
            <p className="text-[13px] leading-[1.5] text-[#111111]">Siap! Landing Page atau Company Profile? 😊</p>
            <p className="mt-1.5 text-right text-[11px] text-[#8b8d98]">09:42 ✓✓</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function PackagePreview() {
  return (
    <div className="mx-auto w-full max-w-[320px] overflow-hidden rounded-[16px] border border-[#b9bbc6] bg-white shadow-[0_12px_48px_rgba(0,0,0,0.1)]">
      <div className="p-5">
        <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#8b8d98]">Pilih Paket</p>
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between rounded-[10px] border border-[#b9bbc6] bg-[#f3f3f7] px-4 py-3">
            <span className="text-[14px] font-medium text-[#60646c]">Standard</span>
            <span className="text-[14px] font-semibold text-[#000000]">Rp1.500.000</span>
          </div>
          <div className="flex items-center justify-between rounded-[10px] border-2 border-[#ff5900] bg-[#fff8f5] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="text-[14px] font-medium text-[#000000]">Professional</span>
              <span className="rounded-[4px] bg-[#ff5900] px-2 py-0.5 text-[10px] font-semibold text-white">Populer</span>
            </div>
            <span className="text-[14px] font-semibold text-[#000000]">Rp2.000.000</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function BrowserPreview({ isLive = false }: { isLive?: boolean }) {
  return (
    <div className="mx-auto w-full max-w-[320px] overflow-hidden rounded-[16px] border border-[#b9bbc6] bg-white shadow-[0_12px_48px_rgba(0,0,0,0.1)]">
      <div className="flex items-center gap-3 border-b border-[#f3f3f7] bg-[#f3f3f7] px-4 py-3">
        <div className="flex gap-1.5">
          <div className="h-2.5 w-2.5 rounded-full bg-[#b9bbc6]" />
          <div className="h-2.5 w-2.5 rounded-full bg-[#b9bbc6]" />
          <div className="h-2.5 w-2.5 rounded-full bg-[#b9bbc6]" />
        </div>
        <div className="flex flex-1 items-center gap-2 rounded-[6px] bg-white px-3 py-1.5">
          {isLive && <span className="h-2 w-2 rounded-full bg-[#22c55e]" />}
          <span className="text-[12px] text-[#8b8d98]">{isLive ? "yourbrand.com" : "preview.webbigan.com"}</span>
        </div>
      </div>
      <div className="bg-white p-5">
        <div className="mb-3 h-2 w-16 rounded-full bg-[#ff5900]/30" />
        <div className="mb-2 h-4 w-full rounded-full bg-[#f3f3f7]" />
        <div className="mb-2 h-4 w-4/5 rounded-full bg-[#f3f3f7]" />
        <div className="mb-4 h-3 w-3/5 rounded-full bg-[#f3f3f7]" />
        <div className="flex gap-2">
          <div className="h-8 w-24 rounded-[8px] bg-[#ff5900]/80" />
          <div className="h-8 w-20 rounded-[8px] bg-[#f3f3f7]" />
        </div>
        {isLive && (
          <div className="mt-4 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
            <span className="text-[12px] font-semibold text-[#22c55e]">LIVE</span>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Step data ───────────────────────────────────────────────
const steps = [
  {
    number: "01",
    title: "Chat With Me",
    description: "Ceritakan bisnis dan kebutuhanmu lewat WhatsApp. Tidak perlu meeting — cukup chat.",
    tag: "via WhatsApp",
    visual: "whatsapp" as const,
  },
  {
    number: "02",
    title: "Choose Your Scope",
    description: "Landing Page atau Company Profile. Kita tentukan paket yang paling sesuai kebutuhanmu.",
    tag: "Transparan",
    visual: "pricing" as const,
  },
  {
    number: "03",
    title: "Review & Refine",
    description: "Saya kirim preview website. Kamu review, lalu kita revisi sesuai paket yang dipilih.",
    tag: "2x revisi",
    visual: "review" as const,
  },
  {
    number: "04",
    title: "Go Live",
    description: "Domain terhubung, SSL aktif, website siap dibagikan ke dunia.",
    tag: "Done!",
    visual: "live" as const,
  },
];

function StepVisual({ type }: { type: "whatsapp" | "pricing" | "review" | "live" }) {
  if (type === "whatsapp") return <WhatsAppMockup />;
  if (type === "pricing") return <PackagePreview />;
  if (type === "review") return <BrowserPreview isLive={false} />;
  return <BrowserPreview isLive={true} />;
}

// ─── Progress Bar ────────────────────────────────────────────
function ProgressBar({ progress }: { progress: number }) {
  return (
    <div className="relative h-full w-[2px] bg-[#f3f3f7]">
      <motion.div
        className="absolute top-0 left-0 w-full rounded-full bg-[#ff5900]"
        style={{ height: `${progress}%` }}
        transition={{ duration: 0.1 }}
      />
    </div>
  );
}

// ─── Desktop Progress Cards ──────────────────────────────────
function DesktopCards() {
  const [activeStep, setActiveStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const STEP_DURATION = 3000; // ms per step

  useEffect(() => {
    setProgress(0);
    const startTime = Date.now();

    intervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min((elapsed / STEP_DURATION) * 100, 100);
      setProgress(pct);

      if (elapsed >= STEP_DURATION) {
        setActiveStep((prev) => (prev + 1) % steps.length);
        clearInterval(intervalRef.current!);
      }
    }, 16);

    return () => clearInterval(intervalRef.current!);
  }, [activeStep]);

  // Overall progress for vertical bar
  const overallProgress = ((activeStep + progress / 100) / steps.length) * 100;

  return (
    <div className="hidden md:flex gap-6 items-start">
      {/* Vertical progress bar */}
      <div className="mt-6 flex h-[calc(100%-24px)] w-[2px] self-stretch">
        <ProgressBar progress={overallProgress} />
      </div>

      {/* Cards */}
      <div className="flex flex-1 gap-4">
        {steps.map((step, i) => {
          const isActive = i === activeStep;
          const isDone = i < activeStep;

          return (
            <motion.div
              key={step.number}
              onClick={() => setActiveStep(i)}
              animate={{
                flex: isActive ? 3 : 1,
              }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className={`relative overflow-hidden rounded-[16px] border cursor-pointer transition-colors duration-300 ${
                isActive
                  ? "border-[#ff5900] bg-white shadow-[0_8px_32px_rgba(255,89,0,0.1)]"
                  : isDone
                  ? "border-[#ff5900]/30 bg-[#fff8f5]"
                  : "border-[#b9bbc6] bg-[#f3f3f7]"
              }`}
            >
              {/* Progress fill for active card */}
              {isActive && (
                <motion.div
                  className="absolute bottom-0 left-0 h-[3px] bg-[#ff5900] rounded-full"
                  style={{ width: `${progress}%` }}
                />
              )}

              <div className="p-5">
                {/* Step number + tag */}
                <div className="mb-3 flex items-center justify-between">
                  <span className={`text-[13px] font-bold tracking-[0.04em] ${isActive ? "text-[#ff5900]" : "text-[#b9bbc6]"}`}>
                    {step.number}
                  </span>
                  {(isActive || isDone) && (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="rounded-full bg-[#ff5900]/10 px-2 py-0.5 text-[11px] font-medium text-[#ff5900]"
                    >
                      {step.tag}
                    </motion.span>
                  )}
                </div>

                {/* Title */}
                <h3 className={`font-semibold tracking-[-0.01em] transition-all duration-300 ${
                  isActive ? "text-[18px] text-[#000000]" : "text-[15px] text-[#60646c]"
                }`}>
                  {step.title}
                </h3>

                {/* Expanded content */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="mt-3 text-[14px] leading-[1.6] text-[#60646c]">
                        {step.description}
                      </p>
                      <div className="mt-5">
                        <StepVisual type={step.visual} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Mobile Cards ────────────────────────────────────────────
function MobileCards() {
  return (
    <div className="flex flex-col gap-4 md:hidden">
      {steps.map((step, i) => (
        <motion.div
          key={step.number}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[16px] border border-[#b9bbc6] bg-white p-6"
        >
          {/* Header */}
          <div className="mb-4 flex items-center justify-between">
            <span className="text-[13px] font-bold tracking-[0.04em] text-[#ff5900]">{step.number}</span>
            <span className="rounded-full bg-[#ff5900]/10 px-2 py-0.5 text-[11px] font-medium text-[#ff5900]">
              {step.tag}
            </span>
          </div>

          <h3 className="mb-2 text-[20px] font-semibold tracking-[-0.01em] text-[#000000]">
            {step.title}
          </h3>
          <p className="mb-5 text-[14px] leading-[1.6] text-[#60646c]">
            {step.description}
          </p>

          <StepVisual type={step.visual} />
        </motion.div>
      ))}
    </div>
  );
}

// ─── Main ────────────────────────────────────────────────────
export function HowItWorks() {
  return (
    <section id="proses" className="border-t border-gray-100 bg-white py-24" aria-label="Proses">
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 text-center"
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

        {/* Desktop Cards */}
        <DesktopCards />

        {/* Mobile Cards */}
        <MobileCards />

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 text-center"
        >
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#ff5900] hover:underline underline-offset-4"
          >
            Mulai sekarang
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </motion.div>
      </Container>
    </section>
  );
}
