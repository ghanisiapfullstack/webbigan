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
    price: "Rp 1.500.000",
    description:
      "For businesses and studios that need a professional landing page with a focused, efficient scope.",
    features: [
      { text: "Custom UI/UX" },
      { text: "Responsive desktop & mobile" },
      { text: "1-page landing page" },
      { text: "Basic animation & interaction" },
      { text: "WhatsApp integration" },
      { text: "Instagram / Maps integration" },
      { text: "Deployment & SSL" },
      { text: "One year of domain registration" },
      { text: "2 revision rounds" },
    ],
    specialNotes: [
      "Domain and hosting are included for one year. Renewal follows the provider's current rates.",
    ],
    ctaLabel: "Choose Standard",
    ctaMessage:
      "Hi Webbigan, I'm interested in the Standard package (Rp 1,500,000). My business is in ___. Can we discuss it?",
  },
  {
    id: "professional",
    name: "Professional",
    subtitle: "Company Profile",
    price: "Rp 2.000.000",
    popular: true,
    description:
      "For brands and studios that need a more polished website with stronger visual storytelling and presentation.",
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
      { text: "One year of domain registration" },
      { text: "5–7 pages" },
      { text: "SSL / HTTPS and deployment" },
      {
        text: "Basic business email setup",
        note: "Email provider and mailbox requirements are discussed based on client needs.",
      },
      { text: "2 revision rounds" },
    ],
    specialNotes: [
      "Domain and hosting are included for one year. Renewal follows the provider's current rates.",
    ],
    ctaLabel: "Choose Professional",
    ctaMessage:
      "Hi Webbigan, I'm interested in the Professional package (Rp 2,000,000). My business is in ___. Can we discuss it?",
  },
];

export const additionalFees: AdditionalFee[] = [
  {
    label: "Extra Revision",
    price: "Rp 200.000 / round",
  },
  {
    label: "Visual Curation",
    price: "Rp 250.000 / 5 photos",
    note: "Additional visual assets for portfolio entries are Rp 50,000 per item.",
  },
    {
    label: "Additional Pages",
    price: "Rp 300.000 / page",
    note: "Additional pages outside the original scope, such as a blog or product page.",
  },
];

export const pricingNote =
  "Domain and hosting are included for one year. Renewal follows the provider's current rates. Work beyond the included revision rounds or original scope is billed separately at the rates below.";
