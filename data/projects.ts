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
      "Job application tracker berbasis visual board untuk menyimpan lamaran, memantau status, dan mengingatkan deadline atau follow-up dalam satu tempat.",
    image: "/projects/jobbin.webp",
    projectUrl: "https://www.jobbin.site/",
  },
  {
    id: "sabio-design",
    title: "Sabio Design",
    category: "Architecture · Interior · Design & Build",
    type: "Company Profile",
    description:
      "Studio arsitektur dan interior yang menghadirkan ruang bermakna dengan memadukan fungsi, karakter, dan estetika.",
    image: "/projects/sabio-design.png",
    projectUrl: "https://sabio-design.com",
  },
  {
    id: "tjangkir-kopi",
    title: "Tjangkir Kopi",
    category: "F&B · Local Business",
    type: "Landing Page",
    description:
      "Coffee shop lokal yang cuma andal Instagram, sekarang punya halaman untuk brand story, menu, dan lokasi.",
    image: "/projects/tjangkir-kopi.webp",
    projectUrl: "https://tjangkir-kopi-app.vercel.app/",
  },
  {
    id: "creative-studio",
    title: "Creative-Studio",
    category: "Creative Studio",
    type: "Company Profile",
    description:
      "Konsep website portfolio untuk studio kreatif, dibangun sebagai eksplorasi frontend sekaligus materi outreach yang menampilkan karya secara lebih profesional.",
    image: "/projects/creative-studio.webp",
    projectUrl: "https://creative-studio.ghanifabihaziq.workers.dev/",
  },
  {
    id: "iadmin-notary",
    title: "iadmin Notary",
    category: "B2B · Product",
    type: "Landing Page",
    description:
      "Produk punya login tapi tidak ada landing. Sekarang punya halaman yang jelasin value sebelum suruh login.",
    image: "/projects/iadmin-notary.webp",
    projectUrl: "https://iadmin-notary-landingpages.vercel.app/",
  },
  {
    id: "burncup",
    title: "BurnCup 2026",
    category: "Event · Platform",
    type: "Custom · Full-Stack",
    description:
      "Pendaftaran manual via DM, sekarang punya platform daftar, bayar, login, dan dashboard peserta.",
    image: "/projects/burncup.webp",
    projectUrl: "https://www.burncup.com",
  },
];
