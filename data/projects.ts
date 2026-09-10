export type ProjectType = "Landing Page" | "Company Profile" | "Custom · Full-Stack";

export interface Project {
  id: string;
  title: string;
  category: string;
  type: ProjectType;
  description: string;
  image: string;
  projectUrl: string;
}

export const projects: Project[] = [
  {
    id: "jobbin",
    title: "Jobbin",
    category: "Career · Productivity",
    type: "Custom · Full-Stack",
    description:
      "A visual job application tracker for organizing opportunities, monitoring progress, and keeping deadlines and follow-ups in one place.",
    image: "/projects/jobbin.webp",
    projectUrl: "https://www.jobbin.site/",
  },
  {
    id: "sabio-design",
    title: "Sabio Design",
    category: "Architecture · Interior · Design & Build",
    type: "Company Profile",
    description:
      "An architecture and interior studio creating meaningful spaces that balance function, character, and aesthetics.",
    image: "/projects/sabio-design.png",
    projectUrl: "https://sabio-design.com",
  },
  {
    id: "tjangkir-kopi",
    title: "Tjangkir Kopi",
    category: "F&B · Local Business",
    type: "Landing Page",
    description:
      "A local coffee shop now has a dedicated home for its brand story, menu, and location beyond Instagram.",
    image: "/projects/tjangkir-kopi.webp",
    projectUrl: "https://tjangkir-kopi-app.vercel.app/",
  },
  {
    id: "creative-studio",
    title: "Creative-Studio",
    category: "Creative Studio",
    type: "Company Profile",
    description:
      "A portfolio concept for a creative studio, designed as a frontend exploration and a polished way to present its work.",
    image: "/projects/creative-studio.webp",
    projectUrl: "https://creative-studio.ghanifabihaziq.workers.dev/",
  },
  {
    id: "iadmin-notary",
    title: "iadmin Notary",
    category: "B2B · Product",
    type: "Landing Page",
    description:
      "A product landing page that communicates the platform's value clearly before asking users to sign in.",
    image: "/projects/iadmin-notary.webp",
    projectUrl: "https://iadmin-notary-landingpages.vercel.app/",
  },
  {
    id: "burncup",
    title: "BurnCup 2026",
    category: "Event · Platform",
    type: "Custom · Full-Stack",
    description:
      "A complete event platform that replaces manual registration with sign-up, payment, login, and participant dashboards.",
    image: "/projects/burncup.webp",
    projectUrl: "https://www.burncup.com",
  },
];
