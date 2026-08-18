# Webbigan — Technical Architecture

**Version:** 1.0  
**Date:** 18 Agustus 2026  
**Status:** Approved for development  
**Related:** [PRD.md](./PRD.md)

---

## 1. Overview

Webbigan landing page is a **single-page marketing site** built as a static-first Next.js application. There is no backend, database, or authentication in v1. All conversion happens via **WhatsApp deep links**. Content is centralized in typed data files for easy updates.

### Architecture Principles
- **Static-first** — minimal server logic, fast load, easy deploy
- **Component-driven** — one component per section, composable UI primitives
- **Content as data** — copy, projects, pricing live in `/data`, not hardcoded in JSX
- **Mobile-first** — primary audience arrives from Instagram on mobile
- **Progressive enhancement** — works without JS; animations enhance experience

---

## 2. Tech Stack

| Layer | Technology | Version | Purpose |
|-------|------------|---------|---------|
| Framework | Next.js (App Router) | 15.x | Routing, SSG, image optimization |
| Language | TypeScript | 5.x | Type safety |
| UI | React | 19.x | Component model |
| Styling | Tailwind CSS | 4.x | Utility-first CSS |
| Animation | Framer Motion | 11.x | Scroll reveal, page load, micro-interactions |
| Icons | Lucide React | latest | Consistent icon set |
| Fonts | next/font/google | — | Self-hosted fonts, zero layout shift |
| Deployment | Vercel | — | Zero-config Next.js hosting |
| Package manager | pnpm | 9.x | Fast, disk-efficient installs |

### Explicitly Not in v1
- Database (PostgreSQL, etc.)
- API routes / server actions
- Authentication
- CMS (Sanity, Contentful)
- i18n library
- SEO libraries (next-seo, etc.) — basic metadata only
- Analytics SDK (optional add in Phase 3)

---

## 3. System Diagram

```
┌─────────────────────────────────────────────────────────┐
│                      Vercel CDN                         │
│                         │                               │
│              ┌──────────▼──────────┐                    │
│              │   Next.js App       │                    │
│              │   (Static SSG)      │                    │
│              │                     │                    │
│              │  app/page.tsx       │                    │
│              │    └─ <sections/>   │                    │
│              │                     │                    │
│              │  data/*.ts          │                    │
│              │  components/**      │                    │
│              └──────────┬──────────┘                    │
│                         │                               │
│         ┌───────────────┼───────────────┐               │
│         ▼               ▼               ▼               │
│   public/images    wa.me link     byghani.com           │
│   (project shots)  (conversion)   (external link)       │
└─────────────────────────────────────────────────────────┘
```

**Data flow:** Data files → Section components → Page composition → Static HTML at build time.

**Conversion flow:** User clicks CTA → `window.open(wa.me/6282177818767?text=...)` → WhatsApp app/web.

---

## 4. Project Structure

```
webbigan/
├── app/
│   ├── layout.tsx              # Root layout, fonts, metadata
│   ├── page.tsx                # Landing page — composes all sections
│   ├── globals.css             # Tailwind imports, CSS variables, base styles
│   └── favicon.ico
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Sticky nav, mobile menu, CTA
│   │   └── Footer.tsx          # Links, contact, copyright
│   │
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── WhyWebbigan.tsx
│   │   ├── ServicesPricing.tsx # Tab switcher + pricing cards + FAQ
│   │   ├── HowItWorks.tsx
│   │   ├── ProjectShowcase.tsx
│   │   └── FinalCTA.tsx
│   │
│   └── ui/
│       ├── Button.tsx          # Primary, secondary, whatsapp variants
│       ├── Card.tsx            # Base card wrapper
│       ├── Badge.tsx           # "Paling Populer", type tags
│       ├── SectionHeading.tsx  # Reusable h2 + subtitle pattern
│       ├── Accordion.tsx       # FAQ component
│       ├── Container.tsx       # max-w wrapper with px
│       └── AnimatedSection.tsx # Framer Motion whileInView wrapper
│
├── data/
│   ├── site.ts                 # Site config, WhatsApp, links, tagline
│   ├── navigation.ts           # Nav links array
│   ├── hero.ts                 # Hero copy
│   ├── about.ts                # About copy
│   ├── why.ts                  # Why Webbigan cards
│   ├── pricing.ts              # Landing Page & Compro packages
│   ├── howItWorks.ts           # 4 steps
│   ├── projects.ts             # 4 showcase projects
│   ├── faq.ts                  # FAQ items
│   └── footer.ts               # Footer links
│
├── lib/
│   ├── utils.ts                # cn() helper (clsx + tailwind-merge)
│   └── whatsapp.ts             # buildWhatsAppUrl(message: string)
│
├── public/
│   ├── projects/
│   │   ├── tjangkir-kopi.webp
│   │   ├── studio-wo.webp
│   │   ├── iadmin-notary.webp
│   │   └── burncup.webp
│   └── og-image.png            # Open Graph (optional v1)
│
├── docs/
│   ├── PRD.md
│   └── ARCHITECTURE.md
│
├── next.config.ts
├── tailwind.config.ts          # If Tailwind v3; v4 may use CSS @theme
├── tsconfig.json
├── package.json
└── README.md
```

---

## 5. Data Layer

All content is typed TypeScript exported from `/data`. No runtime fetching.

### 5.1 Site Config (`data/site.ts`)

```typescript
export const siteConfig = {
  name: "Webbigan",
  tagline: "Identitas digital di luar sosmed.",
  description: "Landing Page & Company Profile affordable untuk bisnis dan kreator.",
  url: "https://webbigan.com", // TBD
  whatsapp: {
    number: "6282177818767",       // no + or dashes for wa.me
    display: "+62-821-7781-8767",
    defaultMessage:
      "Halo Webbigan, saya tertarik buat Landing Page / Company Profile. Bisnis saya di bidang ___. Bisa konsultasi?",
  },
  links: {
    portfolio: "https://www.byghani.com",
    github: "",   // optional
    instagram: "", // TBD
  },
} as const;
```

### 5.2 Projects (`data/projects.ts`)

```typescript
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
      "Coffee shop lokal yang cuma andal Instagram — sekarang punya halaman untuk brand story, menu, dan lokasi.",
    image: "/projects/tjangkir-kopi.webp",
    liveUrl: "...", // TBD
    portfolioUrl: "https://www.byghani.com",
  },
  // ... studio-wo, iadmin-notary, burncup
];
```

### 5.3 Pricing (`data/pricing.ts`)

```typescript
export interface PricingTier {
  id: string;
  name: string;
  price: string | null;       // null = "Hubungi kami"
  priceNote?: string;         // e.g. "mulai dari"
  popular?: boolean;
  features: string[];
  ctaMessage: string;         // WhatsApp pre-fill for this tier
}

export interface ServiceCategory {
  id: "landing-page" | "company-profile";
  label: string;
  description: string;
  tiers: PricingTier[];
}

export const services: ServiceCategory[] = [ ... ];
```

### 5.4 WhatsApp Helper (`lib/whatsapp.ts`)

```typescript
import { siteConfig } from "@/data/site";

export function buildWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(
    message ?? siteConfig.whatsapp.defaultMessage
  );
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${text}`;
}
```

All CTA buttons use this helper — single source for number changes.

---

## 6. Component Architecture

### 6.1 Page Composition (`app/page.tsx`)

```tsx
export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <WhyWebbigan />
        <ServicesPricing />
        <HowItWorks />
        <ProjectShowcase />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
```

Each section:
- Has an `id` attribute matching nav anchor (`#layanan`, `#portfolio`, etc.)
- Is self-contained — imports its own data file
- Uses `<AnimatedSection>` wrapper for scroll reveal

### 6.2 UI Primitives

| Component | Variants | Usage |
|-----------|----------|-------|
| `Button` | `primary`, `secondary`, `whatsapp` | All CTAs |
| `Badge` | `default`, `popular`, `type` | Pricing, project cards |
| `Card` | `default`, `hover-lift` | Why us, pricing, projects |
| `SectionHeading` | — | Consistent h2 + subtitle |
| `Accordion` | single-open | FAQ |
| `Container` | `sm`, `md`, `lg` | Max-width wrapper |
| `AnimatedSection` | fade-up, stagger-children | Scroll animations |

### 6.3 Component Dependency Graph

```
page.tsx
├── Navbar ────────── data/navigation.ts, ui/Button
├── Hero ──────────── data/hero.ts, ui/Button, ui/AnimatedSection
├── About ─────────── data/about.ts
├── WhyWebbigan ───── data/why.ts, ui/Card
├── ServicesPricing ─ data/pricing.ts, data/faq.ts, ui/Card, ui/Badge, ui/Accordion
├── HowItWorks ────── data/howItWorks.ts
├── ProjectShowcase ─ data/projects.ts, ui/Card, ui/Badge, next/image
├── FinalCTA ──────── ui/Button
└── Footer ────────── data/footer.ts, data/site.ts
```

---

## 7. Styling Architecture

### 7.1 Tailwind CSS v4 Setup

CSS-first configuration in `globals.css`:

```css
@import "tailwindcss";

@theme {
  /* Design tokens — filled during design phase */
  --color-primary: /* TBD */;
  --color-primary-foreground: /* TBD */;
  --color-background: #fafafa;
  --color-foreground: #18181b;
  --color-muted: #71717a;
  --color-surface: #f4f4f5;
  --color-border: #e4e4e7;

  --font-sans: "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif;

  --radius-card: 1rem;
  --radius-button: 0.75rem;
}
```

### 7.2 Design Tokens (Placeholder)

Tokens will be finalized in design phase. Structure is ready:

| Token | Usage |
|-------|-------|
| `--color-primary` | CTA buttons, links, accents |
| `--color-background` | Page background |
| `--color-surface` | Card backgrounds, alt sections |
| `--color-foreground` | Headings |
| `--color-muted` | Body text, captions |
| `--font-sans` | All text |

### 7.3 Section Background Pattern

Alternating sections for visual rhythm:

```
Hero          → gradient/mesh background
About         → white/default
Why Webbigan  → surface (light gray)
Pricing       → white/default
How It Works  → surface
Portfolio     → white/default
Final CTA     → primary gradient band
Footer        → dark or surface
```

---

## 8. Animation Strategy (Framer Motion)

### 8.1 Global Patterns

| Pattern | Implementation | Duration |
|---------|----------------|----------|
| Page load stagger | `staggerChildren: 0.1` on Hero | 300–500ms |
| Scroll reveal | `whileInView` + `viewport: { once: true, margin: "-80px" }` | 400ms |
| Card hover | CSS `transition` + optional `whileHover={{ scale: 1.02 }}` | 200ms |
| Navbar scroll | `useScroll` → background blur opacity | 200ms |
| Tab switch | `AnimatePresence` + fade on pricing cards | 250ms |

### 8.2 AnimatedSection Wrapper

```typescript
// components/ui/AnimatedSection.tsx
"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

const variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay, ease: "easeOut" },
  }),
};

export function AnimatedSection({ children, className, delay = 0 }: AnimatedSectionProps) {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      custom={delay}
      variants={variants}
      className={className}
    >
      {children}
    </motion.section>
  );
}
```

### 8.3 Performance Rules
- Use `viewport: { once: true }` — animate only first time
- Prefer CSS transitions for hover states
- No layout-triggering animations (width, height)
- `will-change: transform` sparingly
- Lazy load Framer Motion — only `"use client"` components import it

---

## 9. Routing & Navigation

### 9.1 Single Page Anchors

| Nav Label | Section ID |
|-----------|------------|
| Layanan | `#layanan` |
| Proses | `#proses` |
| Portfolio | `#portfolio` |
| Harga | `#harga` |

Smooth scroll via CSS:

```css
html {
  scroll-behavior: smooth;
}
```

Or programmatic scroll with offset for sticky navbar:

```typescript
function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    const offset = 80; // navbar height
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  }
}
```

### 9.2 External Links
- `byghani.com` — `target="_blank" rel="noopener noreferrer"`
- Project live URLs — same
- WhatsApp — `target="_blank"` (opens app on mobile)

---

## 10. Image Strategy

| Image | Format | Max Size | Loading |
|-------|--------|----------|---------|
| Project screenshots | WebP | ~200KB each | `next/image` lazy |
| Hero mockup | WebP | ~150KB | `priority` (above fold) |
| OG image | PNG | 1200×630 | Static in `/public` |

Use `next/image` for all images:

```tsx
<Image
  src="/projects/tjangkir-kopi.webp"
  alt="Tjangkir Kopi Landing Page"
  width={1440}
  height={900}
  className="rounded-xl"
  loading="lazy"
/>
```

---

## 11. Metadata (Basic, No SEO Campaign)

Minimal metadata in `app/layout.tsx` — not an SEO selling point, but basic tags for link sharing:

```typescript
export const metadata: Metadata = {
  title: "Webbigan — Identitas Digital di Luar Sosmed",
  description:
    "Landing Page & Company Profile affordable untuk bisnis dan kreator. Punya website proper, bukan cuma link di bio.",
  openGraph: {
    title: "Webbigan",
    description: "Identitas digital di luar sosmed.",
    url: "https://webbigan.com",
    siteName: "Webbigan",
    type: "website",
    // images: [{ url: "/og-image.png" }],
  },
};
```

---

## 12. Deployment

### 12.1 Vercel (Recommended)

```bash
# Install Vercel CLI (optional)
pnpm add -g vercel

# Deploy
vercel --prod
```

**Build command:** `pnpm build`  
**Output:** Next.js static/SSG output  
**Node version:** 20.x

### 12.2 Environment Variables

None required for v1. Placeholder for future:

```env
# .env.local (future)
# NEXT_PUBLIC_ANALYTICS_ID=
# NEXT_PUBLIC_SITE_URL=https://webbigan.com
```

### 12.3 Domain Setup (Post-Deploy)
1. Add custom domain in Vercel dashboard
2. Update `siteConfig.url` in `data/site.ts`
3. Update `metadata.openGraph.url`

---

## 13. Performance Targets

| Metric | Target | How |
|--------|--------|-----|
| Lighthouse Performance | ≥ 90 | Static SSG, optimized images, minimal JS |
| LCP | < 2.5s | Hero image `priority`, font preload |
| CLS | < 0.1 | Fixed image dimensions, font-display swap |
| FID / INP | < 200ms | Minimal client JS, no heavy third-party scripts |
| Total JS (first load) | < 150KB | Tree-shake Framer Motion, no unused deps |

### Bundle Considerations
- Framer Motion: import specific functions, not entire library
- Lucide: import individual icons (`import { ArrowRight } from "lucide-react"`)
- No moment.js, lodash full imports, etc.

---

## 14. Accessibility

| Requirement | Implementation |
|-------------|----------------|
| Semantic HTML | `<main>`, `<section>`, `<nav>`, `<footer>`, heading hierarchy |
| Keyboard nav | Focusable buttons/links, mobile menu trap |
| Alt text | All project images |
| Color contrast | WCAG AA minimum (verify in design phase) |
| Reduced motion | `prefers-reduced-motion: reduce` → disable animations |

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 15. Dependencies (package.json)

### Production
```json
{
  "dependencies": {
    "next": "^15.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "framer-motion": "^11.0.0",
    "lucide-react": "^0.400.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.3.0"
  }
}
```

### Dev
```json
{
  "devDependencies": {
    "typescript": "^5.5.0",
    "@types/node": "^20.0.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "tailwindcss": "^4.0.0",
    "@tailwindcss/postcss": "^4.0.0",
    "postcss": "^8.4.0",
    "eslint": "^9.0.0",
    "eslint-config-next": "^15.0.0"
  }
}
```

---

## 16. Development Workflow

### Setup
```bash
pnpm create next-app@latest . --typescript --tailwind --eslint --app --src-dir=false
pnpm add framer-motion lucide-react clsx tailwind-merge
pnpm dev
```

### Scripts
| Command | Purpose |
|---------|---------|
| `pnpm dev` | Local dev server (localhost:3000) |
| `pnpm build` | Production build |
| `pnpm start` | Serve production build locally |
| `pnpm lint` | ESLint check |

### Git Workflow
- Branch: `main`
- Feature branches optional for v1 (single developer)
- Commit when explicitly requested by owner

---

## 17. Testing Strategy (v1 — Minimal)

No formal test suite in v1. Manual checklist:

- [ ] All sections render desktop (1440px) & mobile (375px)
- [ ] All WhatsApp CTAs open correct URL with pre-fill
- [ ] Nav smooth scroll to all sections
- [ ] Mobile menu open/close
- [ ] Pricing tab switch works
- [ ] FAQ accordion works
- [ ] External links open in new tab
- [ ] Lighthouse audit ≥ 90 performance
- [ ] No console errors

---

## 18. Future Architecture Considerations

| Feature | Approach | When |
|---------|----------|------|
| Analytics | Plausible script or Vercel Analytics | Phase 3 |
| Contact form | Formspree / Resend API route | If WA not enough |
| CMS | MDX files or Sanity | If content updates frequent |
| i18n | next-intl | If expanding market |
| SEO | next-seo, sitemap, structured data | Post-launch if needed |
| Testimonials | New data file + section component | When client quotes available |
| Blog | `/blog` route with MDX | Long-term content marketing |

---

## 19. Security

Minimal attack surface — static site with no user input.

| Concern | Mitigation |
|---------|------------|
| XSS | React auto-escapes; no `dangerouslySetInnerHTML` |
| External links | `rel="noopener noreferrer"` on `target="_blank"` |
| Dependencies | `pnpm audit` periodically |
| Env secrets | None in v1 |

---

## Appendix A: Section → ID Mapping

| Section | HTML ID | Nav Link |
|---------|---------|----------|
| Hero | `#hero` | — |
| About | `#tentang` | — |
| Why Webbigan | `#kenapa` | — |
| Services + Pricing | `#layanan` / `#harga` | Layanan, Harga |
| How It Works | `#proses` | Proses |
| Project Showcase | `#portfolio` | Portfolio |
| Final CTA | `#kontak` | — |

---

## Appendix B: WhatsApp CTA Map

| Location | Pre-fill Message |
|----------|------------------|
| Navbar | Default message |
| Hero primary | Default message |
| Pricing card (Basic LP) | "... tertarik paket Landing Page Basic ..." |
| Pricing card (Plus LP) | "... tertarik paket Landing Page Plus ..." |
| Pricing card (Starter Compro) | "... tertarik paket Company Profile Starter ..." |
| Pricing card (Pro Compro) | "... tertarik paket Company Profile Pro ..." |
| Pricing card (Custom) | "... tertarik diskusi paket Custom ..." |
| Final CTA | Default message |

All use `buildWhatsAppUrl(customMessage)` from `lib/whatsapp.ts`.
