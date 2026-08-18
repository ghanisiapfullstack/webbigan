"use client";

import { Info, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import Pricing from "@/components/ui/pricing";
import { pricingTiers, additionalFees, pricingNote } from "@/data/pricing";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { PricingColumnProps } from "@/components/ui/pricing-utils/pricing-column";

const webbigangPlans: PricingColumnProps[] = pricingTiers.map((tier) => ({
  name: tier.name,
  subtitle: tier.subtitle,
  description: tier.description,
  price: tier.price,
  priceNote: tier.priceNote,
  cta: {
    variant: tier.popular ? "glow-brand" : "outline",
    label: tier.ctaLabel,
    href: buildWhatsAppUrl(tier.ctaMessage),
  },
  features: tier.features.map((f) => f.text),
  featureNotes: tier.features.reduce((acc, f, i) => {
    if (f.note) acc[i] = f.note;
    return acc;
  }, {} as Record<number, string>),
  specialNotes: tier.specialNotes,
  variant: tier.popular ? "glow-brand" : "default",
}));

export function ServicesPricing() {
  return (
    <section
      id="layanan"
      className="border-t border-gray-100 bg-white"
      aria-label="Services and Pricing"
    >
      <span
        id="harga"
        className="invisible block -mt-24 pt-24"
        aria-hidden="true"
      />
      <Container>
        <AnimatedSection as="div" className="pt-24">
          <SectionHeading
            eyebrow="Layanan & Harga"
            title="Pilih paket yang sesuai."
            description="Dua paket jelas. Tidak ada biaya tersembunyi. Kalau ada yang perlu disesuaikan, tinggal chat."
          />
        </AnimatedSection>
      </Container>

      {/* Pricing component from 21st.dev */}
      <AnimatedSection as="div" delay={0.1}>
        <Pricing title={false} description={false} plans={webbigangPlans} />
      </AnimatedSection>

      <Container>
        {/* Additional Fees Card */}
        <AnimatedSection as="div" delay={0.15}>
          <div className="mt-8 rounded-[12px] border border-[#b9bbc6] bg-[#f3f3f7] p-6">
            <div className="mb-4 flex items-center gap-2">
              <Info size={16} className="text-[#6f737b]" aria-hidden="true" />
              <h4 className="text-[14px] font-semibold tracking-[-0.01em] text-[#000000]">
                Syarat & Ketentuan Tambahan
              </h4>
            </div>
            <p className="mb-4 text-[13px] leading-[1.6] tracking-[-0.01em] text-[#60646c]">
              {pricingNote}
            </p>
            <ul className="flex flex-col gap-2" role="list">
              {additionalFees.map((fee) => (
                <li
                  key={fee.label}
                  className="flex items-start justify-between gap-4"
                >
                  <span className="text-[14px] tracking-[-0.01em] text-[#60646c]">
                    {fee.label}
                    {fee.note && (
                      <span className="ml-1 text-[12px] text-[#8b8d98]">
                        ({fee.note})
                      </span>
                    )}
                  </span>
                  <span className="whitespace-nowrap text-[14px] font-semibold tracking-[-0.01em] text-[#000000]">
                    {fee.price}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
