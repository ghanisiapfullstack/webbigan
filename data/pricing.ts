export interface PricingFeature {
  text: string;
  note?: string;
}

export interface PricingTier {
  id: string;
  name: string;
  subtitle?: string;
  price: string;
  priceNote?: string;
  popular?: boolean;
  description: string;
  features: PricingFeature[];
  ctaLabel: string;
  ctaMessage: string;
  specialNotes?: string[];
}

export interface AdditionalFee {
  label: string;
  price: string;
  note?: string;
}

export const pricingTiers: PricingTier[] = [
  {
    id: "standard",
    name: "Standard",
    subtitle: "Landing Pages",
    price: "Rp1.500.000",
    description:
      "Cocok untuk business / studio yang membutuhkan Landing Pages  profesional dengan scope yang tetap efisien.",
    features: [
      { text: "Custom UI/UX" },
      { text: "Responsive desktop & mobile" },
      { text: "1-page landing page" },
      { text: "Basic animation & interaction" },
      { text: "WhatsApp integration" },
      { text: "Instagram / Maps integration" },
      { text: "Deployment & SSL" },
      { text: "Domain 1 tahun" },
      { text: "2x revision" },
    ],
    specialNotes: [
      "Domain & hosting termasuk selama 1 tahun. Renewal tahun berikutnya mengikuti biaya provider.",
      "Admin Panel: Tambah Rp300k untuk kelola content portfolio sendiri.",
    ],
    ctaLabel: "Mulai dengan Standard",
    ctaMessage:
      "Halo Webbigan, saya tertarik paket Standard (Rp1.500.000). Bisnis saya di bidang ___. Bisa konsultasi?",
  },
  {
    id: "professional",
    name: "Professional",
    subtitle: "Company Profile",
    price: "Rp2.000.000",
    popular: true,
    description:
      "Cocok untuk brand / studio yang membutuhkan website dengan visual storytelling dan presentation yang lebih polished.",
    features: [
      { text: "Custom UI/UX & visual direction" },
      { text: "Responsive desktop, tablet & mobile" },
      { text: "Custom portfolio / project presentation" },
      { text: "More refined animation & interaction" },
      { text: "Advanced editorial layout" },
      { text: "Image gallery / lightbox" },
      { text: "WhatsApp integration" },
      { text: "Instagram / social media integration" },
      { text: "Google Maps integration" },
      { text: "Domain 1 tahun" },
      { text: "SSL / HTTPS & Deployment" },
      {
        text: "Basic business email setup",
        note: "Email provider and mailbox requirements are discussed based on client needs.",
      },
      { text: "2x revision" },
    ],
    specialNotes: [
      "Domain & hosting termasuk selama 1 tahun. Renewal tahun berikutnya mengikuti biaya provider.",
      "Admin Panel: Tambah Rp300k untuk kelola content portfolio sendiri.",
    ],
    ctaLabel: "Mulai dengan Professional",
    ctaMessage:
      "Halo Webbigan, saya tertarik paket Professional (Rp2.000.000). Bisnis saya di bidang ___. Bisa konsultasi?",
  },
];

export const additionalFees: AdditionalFee[] = [
  {
    label: "Admin Panel",
    price: "+Rp300.000",
    note: "Kelola content portfolio sendiri",
  },
  {
    label: "Extra Revisi",
    price: "Rp200.000 / round",
  },
  {
    label: "Visual Curation",
    price: "Rp250.000 / 5 photos",
    note: "Visual / Image Assets(Semisal mau nambah portfolio) tapi tidak menggunakan admin panel Rp. 50.000 per portfolio",
  },
    {
    label: "Additional Pages",
    price: "Rp300.000 /pages",
    note: "Nambah halaman tambahan di luar scope awal (misal: halaman blog, halaman produk, dsb).",
  },
];

export const pricingNote =
  "Hosting dan Domain 1 Tahun ditanggung developer. Admin panel opsional +Rp300k. Jika ada penambahan di luar jatah revisi atau scope awal, akan dikenakan biaya tambahan di atas.";
