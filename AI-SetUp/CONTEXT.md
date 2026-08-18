# Webbigan — Project Context
**Last Updated:** 18 Agustus 2026
**Project Status:** Phase 2 Complete — Ready for Phase 3 (Launch)
**Related:** [rules.md](./rules.md) · [PRD.md](./PRD.md) · [ARCHITECTURE.md](./ARCHITECTURE.md) · [DESIGN.md](./DESIGN.md)

---

## 1. Project Overview

**Webbigan** adalah landing page jasa pembuatan website dengan fokus pada Landing Page dan Company Profile untuk bisnis dan kreator yang digital presence-nya masih terbatas di sosial media.

### Masalah yang Diselesaikan
Banyak bisnis punya konten bagus di Instagram, tapi tidak punya "rumah digital sendiri" — identitas brand masih terfragmentasi di link bio, PDF portfolio, dan DM.

### Solusi
Website proper (Landing Page atau Company Profile) yang affordable, modern, mobile-first, dengan proses chat-first via WhatsApp.

### Target Audience
- **Primary:** Kreator/studio kecil, UMKM naik kelas, freelancer/konsultan, produk digital kecil
- **Karakteristik:** IG-native, butuh kredibilitas profesional, budget terbatas, ingin proses simple

### Conversion Goal
Klik CTA → WhatsApp pre-filled message ke `+62-821-7781-8767`

---

## 2. Tech Stack Summary

| Layer | Technology | Version |
|-------|------------|---------|
| Framework | Next.js (App Router) | 15.x |
| Language | TypeScript | 5.x |
| Styling | Tailwind CSS | 4.x |
| Animation | Framer Motion | 11.x |
| Icons | Lucide React | latest |
| Fonts | Inter (body), Syne (hero display) | Google Fonts via next/font |
| Deployment | Vercel | — |
| Package Manager | pnpm | 9.x |

### Architecture Pattern
- **Static-first** — no backend, no database, no API routes in v1
- **Content as data** — all copy, pricing, projects in `/data/*.ts` TypeScript files
- **Component-driven** — one component per section, reusable UI primitives
- **Mobile-first** — primary audience dari Instagram

---

## 3. Design System Summary

### Design Philosophy
> White concrete, single ember — a clinical digital instrument where one orange spark does all the talking.

**Reference:** [Brex.com](https://www.brex.com/) visual language

### Color Palette
| Name | Value | Role |
|------|-------|------|
| Ember | `#ff5900` | Primary CTA only — one per visible region |
| Paper | `#ffffff` | Page background, card surfaces |
| Fog | `#f3f3f7` | Alternating section backgrounds |
| Ink | `#000000` | Headings, nav text |
| Graphite | `#60646c` | Body paragraphs |
| Pewter | `#6f737b` | Captions, helper text |
| Mist | `#b9bbc6` | Hairline borders (1px) |
| Abyss | `#000710` | Footer background |
| Carbon | `#15191e` | Optional promo bar |

### Typography
- **Body/UI:** Inter — aggressive negative tracking, weights 400/500/600
- **Hero Display:** Syne 600–700 — geometric, compressed (hero H1 only)
- **Letter Spacing:** -0.01em to -0.03em depending on size
- **OpenType:** Disable calt, liga for engineered neutrality

### Design Principles
- No drop shadows — separation via Paper/Fog contrast + 1px Mist borders
- 12px border radius on buttons/cards, 6px on tags
- Ember for exactly one primary action per region
- Left-align body text; center only section titles in CTA/trust bands
- Mobile-first responsive breakpoints

---

## 4. Page Structure

### Section Sequence
1. **Navbar** (sticky) — Logo, nav links, Ember WhatsApp CTA
2. **Hero** — Syne display headline, Ember CTA, ghost link, mockup
3. **About** — Text + stat cards, link to byghani.com
4. **Why Webbigan** — 6 benefit cards on Fog background
5. **Services + Pricing** — Tab switcher (LP ↔ Compro), 3-tier pricing, FAQ
6. **How It Works** — 4-step timeline
7. **Project Showcase** — 4 project cards dengan screenshots
8. **Final CTA** — Centered Ember button on Fog
9. **Footer** (Abyss) — Links, WhatsApp, copyright, byghani.com credit

### Key Content Locked
**Hero Headline:**
> Feed kamu sudah bagus. Belum punya rumah digital sendiri.

**Hero Subheadline:**
> Webbigan bantu kamu punya Landing Page atau Company Profile yang proper — identitas brand di luar Instagram dan Linktree.

**Tagline:**
> Identitas digital di luar sosmed.

### WhatsApp Integration
- **Number:** +62-821-7781-8767 (`6282177818767` for wa.me)
- **Default message:** "Halo Webbigan, saya tertarik buat Landing Page / Company Profile. Bisnis saya di bidang ___. Bisa konsultasi?"
- **Helper function:** `lib/whatsapp.ts` — `buildWhatsAppUrl(customMessage?)`
- **Custom messages per CTA:** Pricing cards pre-fill package name

---

## 5. Project Showcase Data

| # | Name | Category | Type | Description |
|---|------|----------|------|-------------|
| 1 | Tjangkir Kopi | F&B · Local Business | Landing Page | Coffee shop cuma andal IG → landing page brand story, menu, lokasi |
| 2 | Studio Wo | Creative Studio | Company Profile | Studio kreatif tanpa web proper → portfolio & identitas visual |
| 3 | iadmin Notary | B2B · Product | Landing Page | Produk punya login tapi tidak ada landing → multi-section product LP |
| 4 | BurnCup 2026 | Event · Platform | Custom · Full-Stack | Pendaftaran manual → platform daftar, bayar, login, dashboard |

**Featured order:** Tjangkir Kopi → Studio Wo most relatable to target audience

---

## 6. Development Phases

### Phase 1 — MVP (Done ✅)
- [x] Project scaffold (Next.js 16 + Tailwind v4 + Framer Motion 13)
- [x] Navbar (sticky, mobile menu, Ember CTA)
- [x] Footer (Abyss bg, links, copyright)
- [x] Hero (Syne display headline, Ember CTA, trust badges)
- [x] How It Works (4-step timeline)
- [x] Project Showcase (4 cards, real screenshots)
- [x] Services + Pricing (2 flat cards + Additional Fees info card)
- [x] Final CTA
- [x] Mobile responsive
- [x] Production build passing ✅

### Phase 2 — Complete Page (Done ✅)
- [x] About section (split layout, stat cards, link byghani.com)
- [x] Why Webbigan section (6 benefit cards on Fog bg)
- [x] FAQ accordion (5 items, below pricing)
- [x] All sections wired into page.tsx
- [x] Production build passing ✅

### Phase 2 — Complete Page
- [ ] About section
- [ ] Why Webbigan section
- [ ] How It Works timeline
- [ ] FAQ accordion
- [ ] Scroll animations polish
- [ ] Design system implementation (colors, typography)

### Phase 3 — Launch (Current Priority)
- [ ] Performance audit (Lighthouse ≥ 90)
- [ ] Deploy to Vercel
- [ ] Domain setup (TBD)

### Phase 4 — Post-Launch (Optional)
- [ ] Testimonials section
- [ ] Analytics (Vercel Analytics / Plausible)
- [ ] A/B headline testing
- [ ] SEO basics (if needed)

---

## 7. Current Status

### Completed
✅ PRD finalized — full requirements, copy, messaging locked
✅ Architecture documented — tech stack, folder structure, data patterns
✅ Design system defined — Brex-inspired, color palette, typography rules
✅ Content assets identified — projects, pricing structure, FAQ drafted

### In Progress
✅ **Phase 1 MVP** — selesai, build production sukses

### Blocked / Pending
⏸️ Logo Webbigan — akan dibuat saat design phase
⏸️ Final pricing (Rp) — placeholder OK untuk v1
⏸️ Project screenshots — bisa gunakan placeholder atau existing live sites
⏸️ Domain name (webbigan.id / .com) — TBD

---

## 8. File Structure (Planned)

```
webbigan/
├── app/
│   ├── layout.tsx              # Root layout, fonts, metadata
│   ├── page.tsx                # Landing page composition
│   ├── globals.css             # Tailwind + design tokens
│   └── favicon.ico
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── WhyWebbigan.tsx
│   │   ├── ServicesPricing.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── ProjectShowcase.tsx
│   │   └── FinalCTA.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Badge.tsx
│       ├── SectionHeading.tsx
│       ├── Accordion.tsx
│       ├── Container.tsx
│       └── AnimatedSection.tsx
│
├── data/
│   ├── site.ts                 # Config, WhatsApp, links
│   ├── navigation.ts
│   ├── hero.ts
│   ├── about.ts
│   ├── why.ts
│   ├── pricing.ts
│   ├── process.ts
│   ├── projects.ts
│   └── faq.ts
│
├── lib/
│   ├── whatsapp.ts             # WhatsApp URL helper
│   └── utils.ts                # clsx, cn helpers
│
├── public/
│   └── projects/               # Project screenshots (WebP)
│
├── AI-SetUp/
│   ├── rules.md
│   ├── PRD.md
│   ├── ARCHITECTURE.md
│   ├── DESIGN.md
│   └── CONTEXT.md              # This file
│
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── next.config.ts
```

---

## 9. Key Rules & Constraints

### Development Rules (dari rules.md)
- **KISS** — kode jelas, deskriptif, mudah dibaca
- **YAGNI** — hindari over-engineering, bangun yang dibutuhkan sekarang
- **DRY** — ekstrak logika yang digunakan >2x
- Pisahkan business logic dari presentation layer
- Hindari hardcode — gunakan data files, environment variables
- Error handling pada setiap proses async
- Konsistensi naming convention (camelCase variabel, PascalCase class)

### Git Rules
- Atomic commits — satu commit = satu fitur/fix
- Pesan commit deskriptif dan terstruktur
- Stage file secara spesifik, jangan `git add .`
- **Jangan push/deploy tanpa konfirmasi eksplisit owner**

### Konfirmasi Wajib Sebelum
- Perubahan struktur database, routing, arsitektur (tidak ada di v1)
- Perubahan copy/konten yang dilihat end-user
- Menambah library/dependency eksternal baru
- Modifikasi >3 file utama sekaligus
- Push commit, merge branch, deploy

---

## 10. Next Steps (Agent Guidance)

### Immediate Action (Phase 1 MVP)
1. **Setup project scaffold**
   - `pnpm create next-app@latest` with TypeScript, Tailwind, App Router
   - Install dependencies: framer-motion, lucide-react, clsx, tailwind-merge
   - Setup Tailwind v4 config in `globals.css` with design tokens

2. **Create data files**
   - `data/site.ts` — WhatsApp number, tagline, links
   - `data/projects.ts` — 4 project data structure
   - `data/pricing.ts` — Landing Page & Compro tiers
   - `lib/whatsapp.ts` — helper function

3. **Build UI primitives**
   - `components/ui/Button.tsx` — Ember filled, outlined, ghost variants
   - `components/ui/Container.tsx` — max-w wrapper
   - `components/ui/Card.tsx` — base card with Mist border
   - `components/ui/Badge.tsx` — type tags, popular badge

4. **Implement priority sections**
   - Navbar (sticky, Ember CTA, mobile menu)
   - Hero (Syne headline, Ember WhatsApp button, mockup placeholder)
   - Project Showcase (4 cards, placeholder images OK)
   - Final CTA (centered, Ember button)
   - Footer (Abyss background, links)

5. **Verify mobile responsive**
   - Test at 375px, 768px, 1440px
   - All CTAs functional with WhatsApp URL
   - Smooth scroll to sections working

### Before Implementation
- Read `rules.md` untuk workflow guidelines
- Verify struktur folder matches ARCHITECTURE.md
- Use design tokens dari DESIGN.md untuk semua styling
- Reference PRD.md untuk copy yang sudah locked

---

## 11. Open Questions

| # | Question | Owner | Priority |
|---|----------|-------|----------|
| 1 | Final pricing (Rp) per paket | Ghani | Medium — placeholder OK v1 |
| 2 | Domain name (webbigan.id / .com) | Ghani | Low — can deploy to Vercel subdomain first |
| 3 | Logo & brand identity | Design phase | Medium — use text wordmark for now |
| 4 | Project screenshots | Ghani | Medium — use placeholder or existing sites |
| 5 | Include domain/hosting in package? | Ghani | Low — FAQ can say "TBD/diskusi" |

---

## 12. Success Metrics (Post-Launch)

| KPI | Target (30 hari) |
|-----|------------------|
| WhatsApp click-through rate | ≥ 3% of unique visitors |
| Avg. time on page | ≥ 2 menit |
| Portfolio section scroll rate | ≥ 40% of visitors |
| Lighthouse Performance | ≥ 90 |
| Bounce rate | < 65% |

---

## 13. Agent Quick Reference

### Colors (Most Used)
```css
background: #ffffff (Paper)
alt-section: #f3f3f7 (Fog)
text-heading: #000000 (Ink)
text-body: #60646c (Graphite)
border: #b9bbc6 (Mist)
cta: #ff5900 (Ember)
footer: #000710 (Abyss)
```

### Typography Quick
```css
hero-display: Syne 72px weight 600-700, -0.03em tracking
section-heading: Inter 36px weight 600, -0.02em tracking
body: Inter 16px weight 400, -0.01em tracking, Graphite
caption: Inter 12px weight 400, Pewter
```

### Component Patterns
- **Ember CTA:** Only one per visible region, 12px radius, no shadow
- **Card:** Paper bg, 12px radius, 1px Mist border, no shadow
- **Section rhythm:** Paper → Fog → Paper → Fog (alternating)
- **Animation:** `whileInView` with `once: true`, 400ms duration

### WhatsApp Integration
```typescript
import { buildWhatsAppUrl } from "@/lib/whatsapp";

// Default message
<Button href={buildWhatsAppUrl()}>Hubungi WhatsApp</Button>

// Custom message (pricing tier)
<Button href={buildWhatsAppUrl("Halo Webbigan, saya tertarik paket Landing Page Basic...")}>
  Pilih Paket
</Button>
```

---

**Status:** Context complete. Siap untuk Phase 1 MVP implementation.
