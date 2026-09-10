import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { projects } from "@/data/projects";

const stats = [
  { value: `${projects.length}+`, label: "Projects Launched" },
  { value: "2", label: "Core Services" },
  { value: "100%", label: "Custom Design · Mobile-first" },
];

export function About() {
  return (
    <section id="tentang" className="border-t border-gray-100 bg-white py-24" aria-label="About Webbigan">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left Column - Text */}
          <AnimatedSection as="div">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.05em] text-[#ff5900]">
              About
            </p>
            <h2 className="text-4xl font-normal uppercase tracking-tight text-[#000000] md:text-5xl">
              About Webbigan.
            </h2>
            <div className="mt-6 space-y-4 text-[16px] leading-relaxed tracking-[-0.01em] text-gray-600">
              <p>
                Webbigan helps businesses and creators turn a strong social
                presence into a digital identity they truly own.
              </p>
              <p>
                From local coffee shops to creative studios, we build
                affordable, ready-to-launch landing pages and company profiles.
              </p>
            </div>
            <Link
              href="/portfolio"
              className="mt-6 inline-flex items-center gap-2 rounded-[10px] border border-[#ff5900] bg-[#ff5900] px-5 py-2.5 text-[14px] font-semibold text-[#000710] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#000710] hover:text-white hover:shadow-md"
            >
              View all projects
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </AnimatedSection>

          {/* Right Column - Stat Cards (Bento Layout) */}
          <AnimatedSection as="div" delay={0.1}>
            <div className="grid grid-cols-2 gap-4 lg:gap-6">
              {/* Card 1 & 2 - First Row */}
              {stats.slice(0, 2).map((stat) => (
                <div
                  key={stat.label}
                  className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_4px_20px_rgb(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <p className="text-4xl font-extrabold tracking-tight text-[#000000] md:text-5xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm font-medium uppercase tracking-wider text-gray-500">
                    {stat.label}
                  </p>
                </div>
              ))}

              {/* Card 3 - Second Row (Full Width) */}
              <div className="col-span-2 group rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_4px_20px_rgb(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <p className="text-4xl font-extrabold tracking-tight text-[#000000] md:text-5xl">
                  {stats[2].value}
                </p>
                <p className="mt-2 text-sm font-medium uppercase tracking-wider text-gray-500">
                  {stats[2].label}
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}
