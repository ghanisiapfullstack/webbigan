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
    id: "studio-wo",
    title: "Studio Wo",
    category: "Creative Studio",
    type: "Company Profile",
    description:
      "Studio kreatif tanpa web proper, sekarang punya portfolio dan identitas visual yang solid.",
    image: "/projects/studio-wo.webp",
    liveUrl: undefined,
    portfolioUrl: "https://studio-wo.vercel.app/",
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
];
