"use client";
import { MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { StickySection, FooterReveal } from "@/components/animations";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Footer } from "@/components/layout/Footer";

export function FinalCTA() {
  return (
    <>
      {/* CTA Section — sticky so footer reveals underneath */}
      <StickySection>
        <section
          className="relative overflow-hidden bg-gradient-to-br from-orange-500 to-orange-600 py-24 text-white md:py-32"
          aria-label="Final Call to Action"
        >
          {/* Decorative elements */}
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-white/5 blur-3xl" />

          <Container>
            <AnimatedSection as="div">
              <div className="relative z-10 mx-auto max-w-3xl text-center">
                <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-orange-100">
                  Mulai Sekarang
                </p>
                <h2 className="mb-4 text-3xl font-bold leading-tight tracking-tight md:text-5xl">
                  Siap punya rumah digital sendiri?
                </h2>
                <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-orange-100 md:text-xl">
                  Chat langsung via WhatsApp. Gratis konsultasi, tidak ada
                  kewajiban lanjut.
                </p>

                {/* CTA Button */}
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 font-bold text-orange-600 shadow-lg transition-transform duration-200 hover:scale-105"
                >
                  <MessageCircle size={20} aria-hidden="true" />
                  Hubungi via WhatsApp
                </a>
              </div>
            </AnimatedSection>
          </Container>
        </section>
      </StickySection>

      {/* Footer — revealed underneath CTA as user scrolls */}
      <FooterReveal>
        <Footer />
      </FooterReveal>
    </>
  );
}
