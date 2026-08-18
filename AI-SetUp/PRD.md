# Webbigan — Product Requirements Document (PRD)

**Version:** 1.0  
**Date:** 18 Agustus 2026  
**Status:** Approved for development  
**Author:** Ghani Fabihaziq / Webbigan

---

## 1. Executive Summary

**Webbigan** adalah landing page jasa pembuatan website dengan fokus pada **Landing Page** dan **Website Company Profile** (Compro) untuk bisnis dan kreator yang digital presence-nya masih terbatas di sosial media (Instagram, Linktree, WhatsApp).

**Masalah utama yang diselesaikan:** Banyak bisnis punya feed/konten bagus di Instagram, tapi tidak punya **rumah digital sendiri** — identitas brand masih terfragmentasi di link bio, PDF portfolio, dan DM.

**Solusi Webbigan:** Website proper (Landing Page atau Compro) yang affordable, modern, mobile-first, dengan proses chat-first via WhatsApp.

**Primary conversion:** Klik CTA → WhatsApp pre-filled message ke `+62-821-7781-8767`.

**Portfolio developer:** [byghani.com](https://www.byghani.com)

---

## 2. Goals & Non-Goals

### Goals
- Menjelaskan layanan Webbigan dalam ≤60 detik (above-the-fold clarity)
- Membangun kepercayaan lewat 4 project showcase (real work)
- Mengkonversi visitor ke WhatsApp consultation
- Tampilan SaaS-grade: modern, clean, animated, mobile-first
- Affordable positioning — accessible untuk UMKM, studio kecil, kreator

### Non-Goals (v1)
- **SEO optimization** — tidak dijadikan selling point atau scope v1
- Blog / CMS
- Payment gateway / order online
- Multi-language (i18n)
- Client dashboard / admin panel
- Testimonial section (bisa ditambah post-launch jika ada data)

---

## 3. Target Audience

### Primary
| Persona | Karakteristik | Pain Point |
|---------|---------------|------------|
| **Kreator / Studio Kecil** | Arsitek, desainer, fotografer, interior | Feed bagus, portfolio di highlight/Drive, tidak punya web |
| **UMKM Naik Kelas** | Coffee shop, F&B, fashion, beauty | Jualan via IG, butuh kredibilitas untuk partnership |
| **Freelancer / Konsultan** | Coach, consultant, professional services | DM-only funnel, terlihat kurang profesional saat pitch |
| **Produk Digital Kecil** | SaaS lokal, tools niche | Punya app/login tapi tidak punya landing page |

### Secondary
- Event organizer yang butuh halaman campaign (bukan full platform)
- Bisnis yang sudah punya Linktree dan ingin upgrade ke web proper

### Anti-persona (bukan target v1)
- Corporate besar yang sudah punya web agency retainer
- Pure IG shop transactional tanpa kebutuhan brand identity
- Client yang butuh full-stack platform kompleks sebagai default offer (BurnCup-style = custom, bukan core)

---

## 4. Positioning & Messaging

### Positioning Statement
> Webbigan membantu bisnis dan kreator punya Landing Page atau Website Company Profile yang rapi — biar digital presence kamu punya identitas sendiri, bukan cuma dari sosmed.

### Tagline
> **Identitas digital di luar sosmed.**

### Hero Copy (Locked)

**Headline (pain-led + aspiration — best practice conversion):**
> **Feed kamu sudah bagus. Belum punya rumah digital sendiri.**

**Subheadline:**
> Webbigan bantu kamu punya Landing Page atau Company Profile yang proper — identitas brand di luar Instagram dan Linktree.

**Primary CTA:**
> Hubungi via WhatsApp

**Secondary CTA:**
> Lihat Portfolio

**Trust badges (below CTA):**
- 4+ project live
- Landing Page & Compro
- Affordable · Mobile-first

### WhatsApp Pre-filled Message
```
Halo Webbigan, saya tertarik buat [Landing Page / Company Profile]. Bisnis saya di bidang [___]. Bisa konsultasi?
```

**WhatsApp URL format:**
```
https://wa.me/6282177818767?text=Halo%20Webbigan%2C%20saya%20tertarik%20buat%20...
```

### Tone of Voice
- Profesional, approachable, tidak corporate kaku
- Bahasa Indonesia di seluruh copy
- Confident tanpa overselling — bukti lewat portfolio
- Speak the language of IG-native audience ("link di bio", "feed", "Linktree")

---

## 5. Page Structure & Section Requirements

### 5.1 Navbar
| Elemen | Detail |
|--------|--------|
| Logo | Webbigan wordmark (design phase) |
| Nav links | Layanan · Proses · Portfolio · Harga |
| CTA | "Hubungi WhatsApp" → wa.me link |
| Behavior | Sticky, blur/glass on scroll, mobile hamburger menu |
| Smooth scroll | Anchor ke section ID |

**Acceptance criteria:**
- [ ] CTA visible tanpa scroll di desktop & mobile
- [ ] Mobile menu full-screen atau slide-over
- [ ] Active nav state on scroll (optional v1)

---

### 5.2 Hero
| Elemen | Detail |
|--------|--------|
| Headline | Locked (see §4) |
| Subheadline | Locked (see §4) |
| Primary CTA | WhatsApp button |
| Secondary CTA | Scroll to `#portfolio` atau link byghani.com |
| Visual | Browser/device mockup dengan preview website atau gradient mesh background |
| Animation | Stagger fade-up on load (Framer Motion) |

**Acceptance criteria:**
- [ ] Above-the-fold readable di 375px & 1440px viewport
- [ ] Primary CTA opens WhatsApp dengan pre-filled message
- [ ] Hero image/mockup optimized (WebP, lazy below fold if needed)

---

### 5.3 About
| Elemen | Detail |
|--------|--------|
| Purpose | Humanize Webbigan + establish credibility |
| Content | 2–3 paragraf: siapa Webbigan, masalah yang diamati (IG-only presence), solusi |
| Link | "Lihat semua project di byghani.com" |
| Visual | Stat cards optional: 4+ project, 2 layanan utama |
| Layout | Split: text left, visual/stats right (stack on mobile) |

**Draft copy direction:**
> Webbigan didirikan untuk membantu bisnis dan kreator yang kontennya sudah bagus di sosmed, tapi belum punya identitas digital yang proper. Dari coffee shop lokal sampai studio kreatif — kami bantu kamu punya Landing Page atau Company Profile yang affordable dan siap pakai.

**Acceptance criteria:**
- [ ] Max ~150 kata body copy
- [ ] Link ke byghani.com functional
- [ ] Scroll-triggered animation

---

### 5.4 Kenapa Webbigan? (Why Us)
| # | Headline | Description |
|---|----------|-------------|
| 1 | Bukan cuma link di bio | Punya URL sendiri — brand kamu, bukan Linktree |
| 2 | Feed tetap jalan | Web melengkapi Instagram, bukan menggantikan |
| 3 | Affordable & jelas | Paket transparan, cocok untuk bisnis kecil & kreator |
| 4 | Desain proper | Tampilan modern & mobile-friendly, bukan template jadul |
| 5 | Proses gampang | Chat-first via WhatsApp — tidak ribet |
| 6 | Bukti nyata | 4+ project live — lihat portfolio di byghani.com |

**Layout:** 3×2 card grid atau bento grid  
**Animation:** Stagger reveal on scroll

**Acceptance criteria:**
- [ ] 6 cards dengan icon + headline (≤6 kata) + deskripsi (≤25 kata)
- [ ] Hover micro-interaction pada cards

---

### 5.5 Services + Pricing
Dua layanan utama dengan tab/toggle switcher.

#### Tab 1: Landing Page
| Paket | Fitur | Harga |
|-------|-------|-------|
| **Basic** | 1 halaman, responsive, CTA WhatsApp, 1× revisi | Rp TBD |
| **Plus** | + animasi, section tambahan, 2× revisi | Rp TBD |
| **Custom** | Full custom scope | Hubungi kami |

**Use case copy:** Campaign, product launch, promo, single-service focus.

#### Tab 2: Company Profile
| Paket | Fitur | Harga |
|-------|-------|-------|
| **Starter** | About, layanan, kontak (3–4 section) | Rp TBD |
| **Pro** | + portfolio gallery, testimoni section, 2–3× revisi | Rp TBD |
| **Custom** | + CMS, modul tambahan | Hubungi kami |

**Use case copy:** Studio, UMKM, bisnis yang butuh identitas lengkap.

**Add-on note (below pricing cards):**
> Butuh modul portfolio untuk showcase karya? Tersedia sebagai add-on di paket Company Profile.

**UI pattern:**
- SaaS-style pricing cards
- Highlight **Plus** / **Pro** sebagai "Paling Populer"
- Feature checklist per card
- CTA per card: "Pilih Paket" → WhatsApp dengan pre-filled paket name

**FAQ accordion (below pricing):**
1. Berapa lama pengerjaan? → Estimasi 7–14 hari tergantung paket
2. Apa saja yang perlu saya siapkan? → Logo (jika ada), teks/foto, referensi desain
3. Bisa request revisi? → Sesuai jumlah revisi di paket
4. Saya cuma punya Instagram, bisa? → Bisa — kami bantu kurasi dari feed kamu
5. Apakah include domain & hosting? → TBD / diskusi saat konsultasi

**Acceptance criteria:**
- [ ] Tab switch Landing Page ↔ Company Profile tanpa reload
- [ ] "Paling Populer" badge on recommended tier
- [ ] Each card CTA opens WhatsApp with package pre-fill
- [ ] FAQ accordion functional

---

### 5.6 How It Works
4-step horizontal timeline (vertical stack on mobile):

| Step | Title | Description |
|------|-------|-------------|
| ① | Hubungi via WhatsApp | Ceritakan bisnis & kebutuhan kamu |
| ② | Pilih paket & desain | Landing Page atau Compro — kami susun strukturnya |
| ③ | Review & revisi | Kamu approve desain sebelum go-live |
| ④ | Live & masuk bio | Ganti Linktree — web jadi rumah digital kamu |

**Acceptance criteria:**
- [ ] 4 steps with connecting line (desktop)
- [ ] Scroll-triggered step animation
- [ ] Mobile: vertical timeline

---

### 5.7 Project Showcase
4 projects dengan kategori berbeda — bukti nyata pain point yang diselesaikan.

#### Project Data

| # | Name | Category | Type Badge | Pain → Solution |
|---|------|----------|------------|-----------------|
| 1 | **Tjangkir Kopi** | F&B / Local Business | Landing Page | Coffee shop cuma andal IG → landing page brand story, menu, lokasi |
| 2 | **Studio Wo** | Creative Studio | Company Profile | Studio kreatif tanpa web proper → portfolio & identitas visual |
| 3 | **iadmin Notary** | B2B / Product | Landing Page | Produk punya login tapi tidak ada landing → multi-section product LP |
| 4 | **BurnCup 2026** | Event / Platform | Custom · Full-Stack | Pendaftaran manual → platform daftar, bayar, login, dashboard |

#### Card Template
```yaml
title: string
category: string           # e.g. "F&B · Local Business"
type: "Landing Page" | "Company Profile" | "Custom · Full-Stack"
description: string        # 1-2 kalimat pain → outcome
highlight: string          # optional metric/outcome
image: string              # /projects/{slug}.webp
liveUrl: string | null
portfolioUrl: string       # link ke byghani.com project detail if available
```

#### Layout
- 2×2 grid desktop, single column mobile
- Featured: Tjangkir Kopi & Studio Wo (most relatable to target audience)
- Filter tags optional: All · Landing Page · Company Profile · Custom

#### Card Caption Examples
- **Tjangkir Kopi:** "Dulu cuma di IG. Sekarang punya halaman sendiri untuk cerita brand & menu."
- **Studio Wo:** "Portfolio bagus di feed — sekarang punya home yang nunjukin identitas studio."
- **iadmin Notary:** "Produk butuh halaman yang jelasin value — bukan langsung suruh login."
- **BurnCup:** "Kebutuhan lebih dari landing page? Webbigan juga handle project kompleks."

**Acceptance criteria:**
- [ ] 4 project cards with optimized screenshots
- [ ] Type badge visible per card
- [ ] Hover: overlay + "Lihat Detail" (link to live URL or byghani.com)
- [ ] BurnCup labeled as "Custom · Full-Stack" (not core offer)

---

### 5.8 Final CTA
| Elemen | Detail |
|--------|--------|
| Headline | Siap punya identitas digital di luar sosmed? |
| Subheadline | Konsultasi gratis via WhatsApp — ceritakan kebutuhan bisnis kamu. |
| CTA | Hubungi via WhatsApp (large button) |
| Visual | Full-width gradient band, contrast from previous section |

**Acceptance criteria:**
- [ ] WhatsApp CTA prominent
- [ ] Section visually distinct (background treatment)

---

### 5.9 Footer
| Elemen | Detail |
|--------|--------|
| Logo + tagline | Webbigan · Identitas digital di luar sosmed |
| Links | Layanan · Proses · Portfolio · Harga |
| Contact | WhatsApp: +62-821-7781-8767 |
| Portfolio | byghani.com |
| Copyright | © 2026 Webbigan |
| Credit | Built by [Ghani](https://www.byghani.com) |

---

## 6. Design Direction (Deferred to Design Phase)

Brand identity (logo, color palette, typography) akan ditentukan saat fase design.

**Reference aesthetic:** SaaS product landing page
- Clean, modern, generous whitespace
- Rounded cards, subtle borders, soft shadows
- Gradient accents on hero & CTA sections
- Dot grid / mesh gradient backgrounds
- Mobile-first responsive

**Typography candidates:** Geist, Plus Jakarta Sans, Inter  
**Icon library:** Lucide React

---

## 7. Technical Constraints

| Constraint | Detail |
|------------|--------|
| Framework | Next.js 15 (App Router) |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Deployment | Vercel |
| Performance | Lighthouse ≥ 90 performance (UX, bukan SEO) |
| Mobile | Primary viewport — audience dari Instagram |
| Images | WebP, optimized, lazy load below fold |

See `docs/ARCHITECTURE.md` for full technical specification.

---

## 8. Content Assets Checklist

| Asset | Status | Notes |
|-------|--------|-------|
| Logo Webbigan | Pending | Design phase |
| Color palette | Pending | Design phase |
| Hero mockup/screenshot | Pending | Can use project screenshots |
| Tjangkir Kopi screenshot | Pending | From live site |
| Studio Wo screenshot | Pending | From live site |
| iadmin Notary screenshot | Pending | Preview/dev site |
| BurnCup screenshot | Pending | burncup.com |
| Pricing (Rp amount) | Pending | Placeholder OK for v1 |
| FAQ answers final | Draft | In §5.5 |
| WhatsApp number | ✅ | +62-821-7781-8767 |

---

## 9. Development Phases

### Phase 1 — MVP (Priority)
- [ ] Project scaffold (Next.js + Tailwind + Framer Motion)
- [ ] Navbar + Footer
- [ ] Hero with WhatsApp CTA
- [ ] Services + Pricing (tab switcher, placeholder prices)
- [ ] Project Showcase (4 cards)
- [ ] Final CTA
- [ ] Mobile responsive

### Phase 2 — Complete Page
- [ ] About section
- [ ] Why Webbigan section
- [ ] How It Works timeline
- [ ] FAQ accordion
- [ ] Scroll animations polish
- [ ] Design system (colors, typography from design phase)

### Phase 3 — Launch
- [ ] Replace placeholder images with real screenshots
- [ ] Final pricing numbers
- [ ] Performance audit
- [ ] Deploy to Vercel
- [ ] Domain setup (TBD)

### Phase 4 — Post-Launch (Optional)
- [ ] Testimonials section
- [ ] Analytics (Plausible / Vercel Analytics)
- [ ] A/B headline testing
- [ ] SEO basics (if needed later)

---

## 10. Success Metrics

| KPI | Target (30 hari post-launch) |
|-----|-------------------------------|
| WhatsApp click-through rate | ≥ 3% of unique visitors |
| Avg. time on page | ≥ 2 menit |
| Portfolio section scroll rate | ≥ 40% of visitors |
| Lighthouse Performance | ≥ 90 |
| Bounce rate | < 65% |

---

## 11. Open Questions

| # | Question | Owner | Status |
|---|----------|-------|--------|
| 1 | Final pricing (Rp) per paket | Ghani | Open |
| 2 | Domain name (webbigan.id / .com) | Ghani | Open |
| 3 | Instagram handle Webbigan | Ghani | Open |
| 4 | Include domain/hosting in package? | Ghani | Open |
| 5 | Logo & brand colors | Design phase | Open |

---

## Appendix A: Competitor Reference (Mental Model)

Webbigan bukan agency tradisional. Positioning matrix:

| | Agency | Freelancer | **Webbigan** |
|---|--------|------------|--------------|
| Harga | Mahal | Bervariasi | Affordable, paket jelas |
| Proses | Meeting banyak | Ad-hoc | Chat-first, 4 step jelas |
| Target | Corporate | Anyone | IG-native bisnis & kreator |
| Desain | Template/varied | Varied | SaaS-grade modern |
| Scope | Everything | Anything | Landing Page & Compro focus |

---

## Appendix B: Section Order (Final)

```
Navbar
  ↓
Hero
  ↓
About
  ↓
Kenapa Webbigan?
  ↓
Services + Pricing (+ FAQ)
  ↓
How It Works
  ↓
Project Showcase
  ↓
Final CTA
  ↓
Footer
```
