import { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { PortfolioFilters } from "@/components/portfolio/PortfolioFilters";
import { client } from "@/lib/sanity";

export const metadata: Metadata = {
  title: "Portfolio - Webbigan",
  description: "Lihat semua project yang sudah kami kerjakan. Landing Page, Company Profile, dan Custom Development.",
};

export const revalidate = 60; // Revalidate every 60 seconds

async function getProjects() {
  const query = `*[_type == "project"] | order(order asc) {
    _id,
    title,
    category,
    type,
    description,
    "image": image.asset->url,
    liveUrl,
    portfolioUrl,
    order,
    featured
  }`;

  try {
    const projects = await client.fetch(query);
    return projects;
  } catch (error) {
    console.error('Error fetching projects:', error);
    return [];
  }
}

export default async function PortfolioPage() {
  const sanityProjects = await getProjects();

  // Transform Sanity data to match existing Project type
  const projects = sanityProjects.map((project: any) => ({
    id: project._id,
    title: project.title,
    category: project.category,
    type: project.type,
    description: project.description,
    image: project.image,
    liveUrl: project.liveUrl,
    portfolioUrl: project.portfolioUrl,
  }));

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="border-b border-gray-100 bg-white py-24">
        <Container>
          <AnimatedSection as="div">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#ff5900]">
                Portfolio
              </p>
              <h1 className="mb-4 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
                Project yang sudah live.
              </h1>
              <p className="text-lg leading-relaxed text-gray-600">
                Semua project dibangun custom sesuai kebutuhan bisnis. Dari coffee shop lokal sampai platform event.
              </p>
            </div>
          </AnimatedSection>
        </Container>
      </section>

      {/* Filters */}
      <section className="border-b border-gray-100 bg-white py-8">
        <Container>
          <PortfolioFilters />
        </Container>
      </section>

      {/* Projects Grid */}
      <section className="bg-white py-16">
        <Container>
          {projects.length === 0 ? (
            <div className="text-center text-gray-500">
              <p className="text-lg">No projects yet. Add projects in Sanity Studio at /studio</p>
            </div>
          ) : (
            <PortfolioGrid projects={projects} />
          )}
        </Container>
      </section>

      {/* CTA */}
      <section className="border-t border-gray-100 bg-white py-16">
        <Container>
          <AnimatedSection as="div">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="mb-4 text-2xl font-bold text-gray-900">
                Siap punya project sendiri?
              </h2>
              <p className="mb-6 text-gray-600">
                Chat langsung via WhatsApp untuk diskusi kebutuhan project kamu.
              </p>
              <a
                href="https://wa.me/6282177818767?text=Halo%20Webbigan%2C%20saya%20tertarik%20buat%20Landing%20Page%20%2F%20Company%20Profile.%20Bisnis%20saya%20di%20bidang%20___.%20Bisa%20konsultasi%3F"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#ff5900] px-8 py-3 font-semibold text-white transition-transform hover:scale-105"
              >
                Hubungi via WhatsApp
              </a>
            </div>
          </AnimatedSection>
        </Container>
      </section>
    </main>
  );
}
