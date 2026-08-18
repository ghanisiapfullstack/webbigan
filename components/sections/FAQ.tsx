import { Container } from "@/components/ui/Container";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { faqItems } from "@/data/faq";

export function FAQ() {
  return (
    <section id="faq" className="border-t border-gray-100 bg-white py-24" aria-label="FAQ">
      <Container>
        <AnimatedSection as="div">
          <h2 className="mb-12 text-center text-3xl font-bold leading-tight tracking-[-0.02em] text-[#000000] md:text-4xl">
            Pertanyaan yang sering ditanya.
          </h2>
          {/* Static Grid 2-column */}
          <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2">
            {faqItems.map((item, index) => (
              <div key={index}>
                <h3 className="mb-3 text-lg font-semibold leading-[1.4] tracking-[-0.01em] text-[#000000]">
                  {item.question}
                </h3>
                <p className="text-base leading-relaxed tracking-[-0.01em] text-[#60646c]">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
