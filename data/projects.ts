export type ProjectType = "Landing Page" | "Company Profile" | "Custom · Full-Stack";

export interface Project {
  id: string;
  title: string;
  category: string;
  type: ProjectType;
  description: string;
  highlight?: string;
  image: string;
  liveUrl?: string;
  portfolioUrl?: string;
}

export const projects: Project[] = [
  {
    id: "tjangkir-kopi",
    title: "Tjangkir Kopi",
    category: "F&B · Local Business",
    type: "Landing Page",
    description:
      "Coffee shop lokal yang cuma andal Instagram, sekarang punya halaman untuk brand story, menu, dan lokasi.",
    image: "/projects/tjangkir-kopi.webp",
    liveUrl: undefined,
    portfolioUrl: "https://tjangkir-kopi-app.vercel.app/",
  },
  {
    id: "creative-studio",
    title: "Creative-Studio",
    category: "Creative Studio",
    type: "Company Profile",
    description:
      "A personally initiated portfolio website concept built for Creative Studio as a frontend implementation and outreach project.",
    image: "/projects/creative-studio.webp",
    liveUrl: undefined,
    portfolioUrl: "https://creative-studio.ghanifabihaziq.workers.dev/",
  },
  {
    id: "iadmin-notary",
    title: "iadmin Notary",
    category: "B2B · Product",
    type: "Landing Page",
    description:
      "Produk punya login tapi tidak ada landing. Sekarang punya halaman yang jelasin value sebelum suruh login.",
    image: "/projects/iadmin-notary.webp",
    liveUrl: undefined,
    portfolioUrl: "https://iadmin-notary-landingpages.vercel.app/",
  },
  {
    id: "burncup",
    title: "BurnCup 2026",
    category: "Event · Platform",
    type: "Custom · Full-Stack",
    description:
      "Pendaftaran manual via DM, sekarang punya platform daftar, bayar, login, dan dashboard peserta.",
    image: "/projects/burncup.webp",
    liveUrl: undefined,
    portfolioUrl: "https://www.burncup.com",
  },
  {
    id: "sabio-design",
    title: "Sabio Design",
    category: "Architecture · Interior · Design & Build",
    type: "Company Profile",
    description:
      "Studio arsitektur dan interior yang menghadirkan ruang bermakna dengan memadukan fungsi, karakter, dan estetika.",
    image: "/projects/sabio-design.png",
    liveUrl: "https://sabio-design.com",
  },
];
