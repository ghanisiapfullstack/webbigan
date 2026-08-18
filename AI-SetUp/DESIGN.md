# Webbigan — Design System

**Version:** 1.0  
**Date:** 18 Agustus 2026  
**Status:** Approved for development  
**Reference:** [Brex.com](https://www.brex.com/)  
**Related:** [PRD.md](./PRD.md) · [ARCHITECTURE.md](./ARCHITECTURE.md)

---

## 1. Design Philosophy

> White concrete, single ember — a clinical digital instrument where one orange spark does all the talking.

Webbigan adopts the Brex visual language: a near-pure white canvas, compressed Inter typography, and a single chromatic accent (`#ff5900` Ember) reserved exclusively for primary actions. Dark surfaces bookend the page — Carbon at the top (optional promo bar), Abyss at the footer — making the white body feel taller and more intentional.

**Webbigan adaptation:** Brex sells a fintech product; Webbigan sells a creative service. The same precision-instrument aesthetic applies — this is not a playful agency site. Project screenshots replace product photography. WhatsApp replaces email capture as the primary conversion mechanism.

**Theme:** Light

---

## 2. Style Reference — Brex → Webbigan Mapping

| Brex Pattern | Webbigan Equivalent |
|--------------|---------------------|
| Announcement bar (Carbon) | Optional promo bar — *"Konsultasi gratis via WhatsApp"* |
| Primary nav + "Get started" Ember CTA | Navbar + **"Hubungi WhatsApp"** Ember CTA |
| Hero email capture + Ember button | Hero **WhatsApp CTA** + ghost "Lihat Portfolio" link |
| Customer logo grid (Fog band) | **Trust strip** — "4+ project live · Landing Page & Compro · Affordable" |
| Feature category cards | **Why Webbigan** benefit cards |
| Tabbed product selector | **Services + Pricing** tab switcher (Landing Page ↔ Compro) |
| Pricing tiers | **Pricing cards** with "Paling Populer" badge |
| Article/resource cards | **Project showcase** cards with screenshots |
| "How it works" steps | **How It Works** timeline (4 steps) |
| Dark footer (Abyss) | **Footer** — links, WhatsApp, byghani.com credit |
| Final CTA band | **Final CTA** — Ember button on Fog or gradient-less Ember accent band |

---

## 3. Design Tokens — Colors

| Name | Value | CSS Token | Tailwind | Role |
|------|-------|-----------|----------|------|
| Ember | `#ff5900` | `--color-ember` | `ember` | Primary CTA, active tab indicator, accent icons — **one purpose per region** |
| Abyss | `#000710` | `--color-abyss` | `abyss` | Footer background, deepest dark surface |
| Carbon | `#15191e` | `--color-carbon` | `carbon` | Promo/announcement bar, dark chrome |
| Ink | `#000000` | `--color-ink` | `ink` | Primary headings, nav text, heavy emphasis |
| Paper | `#ffffff` | `--color-paper` | `paper` | Page background, card surfaces, button text on Ember |
| Fog | `#f3f3f7` | `--color-fog` | `fog` | Alternating section background, trust band, Final CTA band |
| Mist | `#b9bbc6` | `--color-mist` | `mist` | Hairline borders, dividers, outlined button borders |
| Steel | `#8b8d98` | `--color-steel` | `steel` | Placeholder text, muted icons, monochrome project metadata |
| Pewter | `#6f737b` | `--color-pewter` | `pewter` | Caption labels, helper text, footer link secondary |
| Graphite | `#60646c` | `--color-graphite` | `graphite` | Body paragraphs, subhead descriptions |

### Color Usage Rules

```
Primary action   → Ember fill only (buttons, active tab underline)
Body text        → Graphite (never Steel for paragraphs)
Headings         → Ink
Section alt bg   → Fog (alternating with Paper)
Dark bookends    → Carbon (top bar), Abyss (footer)
Borders          → Mist 1px hairline — never heavy
Links in body    → Ink + underline (NOT Ember)
Standalone links → Ink or Ember icon prefix (ghost buttons)
```

### Section Surface Rhythm

```
Promo bar (optional)     → Carbon
Navbar                   → Paper
Hero                     → Paper
About                    → Paper
Why Webbigan             → Fog
Services + Pricing       → Paper
How It Works             → Fog
Project Showcase         → Paper
Final CTA                → Fog (or Paper with Ember CTA as focal point)
Footer                   → Abyss
```

---

## 4. Design Tokens — Typography

### Font Stack

| Role | Primary | Substitute (Webbigan) | Token |
|------|---------|----------------------|-------|
| UI / Body | Inter | Inter (Google Fonts) | `--font-inter` |
| Display / Hero | Flecha | **Syne** (Google Fonts) — wide-grotesk, engineered feel | `--font-display` |

> **Flecha substitute rationale:** Syne is free, geometric, and compressed at bold weights — close to Flecha/Söhne Breit's engineered presence. Load via `next/font/google`. Flecha appears **only** in hero display headline; Inter handles everything else.

### Inter — Universal Workhorse

- **Weights:** 400 (body), 500 (nav, labels, UI chrome), 600 (emphasis, buttons, card headings)
- **Signature:** Aggressive negative tracking at every size
- **OpenType:** Disable calt and liga for neutral engineered feel

```css
font-feature-settings: "calt" 0, "liga" 0, "ss03", "cv01", "cv05" 0, "cv10", "ss01" 0, "zero" 0;
```

### Display (Syne) — Hero Only

- **Weight:** 600 or 700
- **Usage:** Hero H1 only — nowhere else
- **Line height:** 1.05–1.11 (tight, compressed)

### Type Scale

| Role | Font | Size | Weight | Line Height | Letter Spacing | Token |
|------|------|------|--------|-------------|----------------|-------|
| caption | Inter | 12px | 400 | 1.5 | -0.01em | `--text-caption` |
| body-sm | Inter | 14px | 400 | 1.43 | -0.01em | `--text-body-sm` |
| body | Inter | 16px | 400 | 1.5 | -0.01em | `--text-body` |
| subheading | Inter | 20px | 400 | 1.4 | -0.01em | `--text-subheading` |
| heading-sm | Inter | 24px | 600 | 1.33 | -0.01em | `--text-heading-sm` |
| heading | Inter | 36px | 600 | 1.21 | -0.02em | `--text-heading` |
| heading-lg | Inter | 48px | 600 | 1.2 | -0.025em | `--text-heading-lg` |
| display | Syne | 56–72px | 600–700 | 1.05 | -0.03em | `--text-display` |

### Letter Spacing by Size

| Size range | Tracking |
|------------|----------|
| ≤ 24px | -0.01em |
| 36px | -0.02em |
| 48px | -0.025em |
| 56–72px (display) | -0.03em |

### Text Color Mapping

| Element | Color | Weight |
|---------|-------|--------|
| Display headline (hero) | Ink | Syne 600–700 |
| Section H2 | Ink | Inter 600 |
| Card heading | Ink | Inter 600 |
| Body paragraph | Graphite | Inter 400 |
| Subheadline / description | Graphite | Inter 400 |
| Caption / helper | Pewter | Inter 400 |
| Nav items | Ink | Inter 500 |
| Nav CTA | Paper on Ember | Inter 600 |
| Footer headings | Paper | Inter 600 |
| Footer links | Mist / Pewter | Inter 400 |

---

## 5. Design Tokens — Spacing & Shapes

**Base unit:** 8px  
**Density:** Comfortable — generous breathing room, never packed

### Spacing Scale

| Token | Value | Usage |
|-------|-------|-------|
| `--spacing-8` | 8px | Element gap (icon + text, badge padding) |
| `--spacing-16` | 16px | Button padding horizontal, card inner gaps |
| `--spacing-24` | 24px | Card padding (compact), section sub-gaps |
| `--spacing-32` | 32px | Card padding (standard) |
| `--spacing-48` | 48px | Section gap (mobile), footer padding |
| `--spacing-72` | 72px | Section gap (desktop) |
| `--spacing-80` | 80px | Section vertical padding (Fog bands) |
| `--spacing-160` | 160px | Hero top/bottom padding (desktop) |

### Border Radius

| Element | Value | Token |
|---------|-------|-------|
| Tags, chips, badges | 6px | `--radius-tags` |
| Cards, buttons, inputs | 12px | `--radius-cards` / `--radius-buttons` |

**Rule:** Never use 8px or 10px as compromises. Tags = 6px, everything else interactive = 12px.

### Layout

| Property | Value |
|----------|-------|
| Page max-width | 1200px |
| Content max-width (body text) | 640px |
| Section gap | 48px (mobile) → 72–80px (desktop) |
| Card padding | 24px (mobile) → 32px (desktop) |
| Element gap | 8–16px |
| Navbar height | 64px |
| Sticky nav offset for scroll anchors | 80px |

---

## 6. Elevation & Surfaces

The system **deliberately avoids drop shadows** for cards and sections. Elevation is communicated through:

1. **Paper-on-Fog contrast** — alternating section backgrounds
2. **1px Mist hairline borders** — on inputs, outlined buttons, pricing card edges
3. **Soft shadow** — only for floating UI (mobile menu overlay, modals) if needed

### Surface Levels

| Level | Name | Value | Webbigan Usage |
|-------|------|-------|----------------|
| 0 | Paper Canvas | `#ffffff` | Default sections |
| 1 | Fog Section | `#f3f3f7` | Why Webbigan, How It Works, Final CTA, trust band |
| 2 | Card Surface | `#ffffff` | Benefit cards, pricing cards, project cards — on Fog bg |
| 3 | Dark Chrome | `#15191e` | Optional promo bar |
| 4 | Abyss Footer | `#000710` | Footer |

---

## 7. Components — Global

### 7.1 Promo Bar (Optional)

**Reference:** Brex announcement bar  
**Webbigan usage:** Slim bar above navbar — time-sensitive promo

| Property | Value |
|----------|-------|
| Background | Carbon `#15191e` |
| Padding | 8px vertical |
| Text | Inter 12px weight 500, Paper `#ffffff`, centered |
| Inline link | Ember `#ff5900`, underline on hover |

**Default copy:** *"Konsultasi gratis — hubungi kami via WhatsApp"* → Ember link

---

### 7.2 Primary Navigation

**Reference:** Brex primary nav

| Zone | Spec |
|------|------|
| Background | Paper, sticky top-0, z-50 |
| Scroll state | `backdrop-blur-md` + 1px Mist bottom border (no shadow) |
| Logo | "Webbigan" — Inter 18px weight 600, Ink |
| Nav links | Inter 14px weight 500, Ink — Layanan · Proses · Portfolio · Harga |
| Ghost link | None in v1 (Brex has "Sign in") |
| Primary CTA | **Ember filled button** — "Hubungi WhatsApp" |

**Ember CTA button (nav):**
```
Background: #ff5900
Text: Paper, Inter 14px weight 600
Padding: 8px 16px
Radius: 12px
Icon: WhatsApp or MessageCircle (Lucide), 16px, left of text
```

**Mobile:** Hamburger → full-screen Paper overlay, nav links stacked, Ember CTA full-width at bottom.

---

### 7.3 Ember CTA Button (Filled) — Primary

**Reference:** Brex "Get started"  
**Webbigan usage:** All high-intent conversion moments

| Property | Value |
|----------|-------|
| Background | Ember `#ff5900` |
| Text | Paper, Inter 14–16px weight 600 |
| Padding | 8px 16px (sm) · 12px 24px (lg — hero, final CTA) |
| Radius | 12px |
| Border | none |
| Icon | WhatsApp icon optional, 16–20px |
| Hover | `brightness(1.05)` or `#e64e00` — no scale, no shadow |
| Active | `brightness(0.95)` |

**Rule:** One Ember button per visible region. Never two competing Ember CTAs side-by-side at equal weight — use filled + ghost pairing instead.

---

### 7.4 Ghost Link Button — Secondary

**Reference:** Brex "See a demo"

| Property | Value |
|----------|-------|
| Background | none |
| Border | none |
| Text | Ink, Inter 14px weight 500 |
| Icon | ArrowRight or ExternalLink, 16px, Ember color optional |
| Hover | underline |

**Webbigan usage:** "Lihat Portfolio" in hero, "Lihat di byghani.com" in showcase.

---

### 7.5 Outlined Button — Tertiary

For "Pilih Paket" on non-popular pricing tiers, or "Reject" patterns.

| Property | Value |
|----------|-------|
| Background | Paper |
| Border | 1px Mist |
| Text | Ink, Inter 14px weight 600 |
| Radius | 12px |
| Hover | Fog background |

Popular tier uses **filled Ember** instead.

---

### 7.6 Tag / Badge

| Variant | Spec |
|---------|------|
| Type tag | 6px radius, Inter 12px weight 500, Fog bg, Graphite text — e.g. "Landing Page" |
| Popular badge | 6px radius, Inter 12px weight 600, Ember bg, Paper text — "Paling Populer" |
| Trust badge | 6px radius, Inter 12px weight 500, Fog bg, Pewter text — hero trust strip |

---

### 7.7 Section Heading Pattern

Reusable across all sections:

```
[Optional eyebrow — Inter 12px weight 600, Ember or Pewter, uppercase tracking 0.05em]
[Section H2 — Inter 36px weight 600, Ink, -0.02em tracking]
[Description — Inter 16–20px weight 400, Graphite, max-w 640px]
[48px gap to content below]
```

Section headings: **left-aligned** on desktop (Brex pattern). Centered only for trust band and Final CTA.

---

### 7.8 Accordion (FAQ)

**Reference:** Brex minimal flat components

| Property | Value |
|----------|-------|
| Item border | 1px Mist bottom border only |
| Question | Inter 16px weight 600, Ink |
| Answer | Inter 14px weight 400, Graphite, 16px top padding |
| Icon | ChevronDown, Steel, rotates 180° on open |
| Background | transparent — no card wrapper |

---

## 8. Components — Section Specs

### 8.1 Hero

**Reference:** Brex hero — asymmetric split, left text + right visual  
**Background:** Paper

#### Layout (Desktop ≥1024px)
```
┌────────────────────────────────────────────────────────┐
│  max-w 1200px, py 160px top / 80px bottom              │
│                                                        │
│  ┌─────────────────────┐  ┌──────────────────────┐  │
│  │ 45% — Text block    │  │ 55% — Visual          │  │
│  │                     │  │                       │  │
│  │ Display headline    │  │ Browser mockup with   │  │
│  │ (Syne 56-72px)      │  │ project screenshot    │  │
│  │                     │  │ (Tjangkir or Studio)  │  │
│  │ Subheadline         │  │                       │  │
│  │ (Inter 20px Graphite│  │ 12px radius frame     │  │
│  │                     │  │ 1px Mist border       │  │
│  │ [Ember WA CTA]      │  │                       │  │
│  │ [Ghost Portfolio]   │  │                       │  │
│  │                     │  │                       │  │
│  │ Trust badges row    │  │                       │  │
│  └─────────────────────┘  └──────────────────────┘  │
└────────────────────────────────────────────────────────┘
```

#### Typography
| Element | Spec |
|---------|------|
| Headline | Syne 56px (mobile) → 72px (desktop), Ink, -0.03em, lh 1.05 |
| Subheadline | Inter 20px, Graphite, max-w 480px, lh 1.4 |
| Trust badges | Inter 12px, Pewter, Fog pill badges with 6px radius |

#### Copy (locked)
- **Headline:** Feed kamu sudah bagus. Belum punya rumah digital sendiri.
- **Subheadline:** Webbigan bantu kamu punya Landing Page atau Company Profile yang proper — identitas brand di luar Instagram dan Linktree.
- **Primary CTA:** Hubungi via WhatsApp (Ember filled, lg)
- **Secondary CTA:** Lihat Portfolio (ghost)
- **Trust badges:** `4+ project live` · `Landing Page & Compro` · `Affordable`

#### Mobile (≤767px)
- Stack vertical: text → CTA → visual
- Display headline: 40–48px Syne
- Mockup: full-width, 16px horizontal margin

#### Animation (Framer Motion)
- Text block: stagger fade-up, 0.1s delay per element
- Mockup: fade-up + subtle translateY, delay 0.3s
- No parallax, no floating loops — Brex is static-precision

---

### 8.2 About

**Background:** Paper  
**Layout:** Split 50/50 — text left, stat cards right

| Element | Spec |
|---------|------|
| Section H2 | Inter 36px weight 600, Ink — "Tentang Webbigan" |
| Body | Inter 16px Graphite, max-w 640px, left-aligned |
| Link | Ink underline → byghani.com |
| Stat cards | Fog bg, 12px radius, 24px padding, Ink number Inter 36px weight 600, Pewter label Inter 14px |

**Stats (suggested):**
- `4+` Project Selesai
- `2` Layanan Utama
- `100%` Mobile-first

---

### 8.3 Why Webbigan (Kenapa Webbigan?)

**Reference:** Brex feature category cards  
**Background:** Fog  
**Layout:** 3×2 card grid (2×3 on mobile)

#### Benefit Card
| Property | Value |
|----------|-------|
| Background | Paper |
| Radius | 12px |
| Padding | 32px |
| Border | none — separation by 16px gap |
| Icon | Lucide 24px, Ember stroke — one icon per card |
| Heading | Inter 20px weight 600, Ink |
| Body | Inter 14px weight 400, Graphite |

**Hover:** No scale, no shadow — optional Ember underline on heading or icon color shift only.

**6 cards:** Bukan cuma link di bio · Feed tetap jalan · Affordable & jelas · Desain proper · Proses gampang · Bukti nyata

---

### 8.4 Services + Pricing

**Reference:** Brex tabbed product selector + pricing  
**Background:** Paper  
**Section IDs:** `#layanan`, `#harga`

#### Tab Switcher
| Property | Value |
|----------|-------|
| Container | Inline flex, 1px Mist border, 12px radius, Fog bg, p 4px |
| Tab (inactive) | Inter 14px weight 500, Graphite, px 16px py 8px, radius 8px |
| Tab (active) | Paper bg, Inter 14px weight 600, Ink, shadow-none |
| Active indicator | Paper fill — NOT Ember (Ember reserved for CTA) |

#### Pricing Card
| Property | Value |
|----------|-------|
| Background | Paper |
| Border | 1px Mist |
| Radius | 12px |
| Padding | 32px |
| Popular card | 2px Ember border (only differentiation — no shadow) |

| Element | Spec |
|---------|------|
| Plan name | Inter 20px weight 600, Ink |
| Price | Inter 36px weight 600, Ink — or "Hubungi kami" Inter 24px |
| Price note | Inter 14px Pewter — "mulai dari" |
| Feature list | Inter 14px Graphite, Lucide Check 16px Ember icon |
| CTA | Popular → Ember filled · Others → Outlined |

**Layout:** 3-column grid desktop, single column mobile with popular card first.

#### FAQ (below pricing)
Accordion pattern (§7.8), max-w 720px, centered or left-aligned under pricing grid.

---

### 8.5 How It Works

**Reference:** Brex process clarity — linear, numbered  
**Background:** Fog  
**Layout:** 4-column horizontal step grid (desktop) → vertical timeline (mobile)

#### Step Item
| Property | Value |
|----------|-------|
| Step number | Inter 14px weight 600, Ember — "01", "02", etc. |
| Connector | 1px Mist horizontal line between steps (desktop) |
| Title | Inter 20px weight 600, Ink |
| Description | Inter 14px Graphite |

**4 steps:** Hubungi WhatsApp → Pilih paket & desain → Review & revisi → Live & masuk bio

---

### 8.6 Project Showcase

**Reference:** Brex article/resource cards  
**Background:** Paper  
**Section ID:** `#portfolio`

#### Project Card
| Property | Value |
|----------|-------|
| Background | Paper |
| Border | 1px Mist |
| Radius | 12px |
| Overflow | hidden (screenshot respects 12px top radius) |
| Image | 16:10 crop, full-width top — `next/image` |
| Content padding | 24px |
| Type badge | Tag component (§7.6) — top-left over image or below title |
| Title | Inter 20px weight 600, Ink |
| Category | Inter 12px Pewter |
| Description | Inter 14px Graphite, 2 lines max |
| Link | Ghost "Lihat Detail" with ArrowRight Ember icon |

**Layout:** 2×2 grid desktop, single column mobile.  
**Featured order:** Tjangkir Kopi → Studio Wo → iadmin Notary → BurnCup

**BurnCup card:** Badge reads `Custom · Full-Stack` — Steel text on Fog bg (not Ember — not a primary offer).

#### Hover
- Image: subtle scale 1.02 inside overflow hidden container
- No card shadow lift — border shifts to Graphite optional

**Filter tabs (optional v1):** Same tab switcher pattern as pricing — All · Landing Page · Company Profile · Custom

---

### 8.7 Final CTA

**Reference:** Brex conversion band  
**Background:** Fog full-bleed  
**Layout:** Centered, max-w 640px

| Element | Spec |
|---------|------|
| Headline | Inter 36px weight 600, Ink, centered |
| Subheadline | Inter 16px Graphite, centered |
| CTA | Ember filled lg — "Hubungi via WhatsApp" |
| Below CTA | Inter 12px Pewter — "+62-821-7781-8767" |

**Copy:**
- **Headline:** Siap punya identitas digital di luar sosmed?
- **Subheadline:** Konsultasi gratis via WhatsApp — ceritakan kebutuhan bisnis kamu.

---

### 8.8 Footer

**Reference:** Brex dark footer (Abyss)  
**Background:** Abyss `#000710` full-bleed

| Zone | Spec |
|------|------|
| Logo | "Webbigan" Inter 18px weight 600, Paper |
| Tagline | Inter 14px Pewter — "Identitas digital di luar sosmed." |
| Column headers | Inter 14px weight 600, Paper |
| Links | Inter 14px weight 400, Mist — hover Paper |
| Contact | WhatsApp number in Pewter |
| Bottom bar | 1px border `#1a1f26`, copyright Inter 12px Steel |
| Credit | "Built by Ghani" → byghani.com, Mist link |

**Columns:**
1. **Layanan** — Landing Page, Company Profile
2. **Navigasi** — Proses, Portfolio, Harga
3. **Kontak** — WhatsApp, byghani.com

**Padding:** 64px vertical, max-w 1200px centered.

---

## 9. Imagery

### Project Screenshots
- High-key, clean — screenshot in browser chrome frame (12px radius, 1px Mist border)
- No lifestyle photography — the work speaks
- Format: WebP, 1440×900 source, displayed at card width
- Alt text: "{Project name} — {type} by Webbigan"

### Hero Mockup
- Browser window frame with thin Mist border
- Screenshot of Tjangkir Kopi or Studio Wo inside
- Optional: subtle Fog background rectangle behind mockup for depth (not shadow)

### Icons
- Lucide React, 16–24px
- Stroke: Steel (neutral) or Ember (accent context only)
- No filled icon sets — line icons only

---

## 10. Motion & Interaction

Aligned with Brex precision — **subtle, never decorative**.

| Interaction | Spec |
|-------------|------|
| Page load | Stagger fade-up, 400ms, ease-out |
| Scroll reveal | `whileInView` opacity 0→1 + translateY 24→0, once |
| Tab switch | Crossfade 250ms, AnimatePresence |
| Accordion | Height auto animate 200ms |
| Button hover | Color shift only — no scale |
| Card image hover | Scale 1.02 inside clip, 300ms |
| Nav scroll | Mist border-bottom fade-in, 200ms |
| Reduced motion | Disable all transforms — opacity only |

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 11. Do's and Don'ts

### Do
- Use Ember for **exactly one primary action** per visible region
- Apply Inter negative tracking at every size — compression is the signature
- Use 12px radius on buttons, cards, inputs; 6px on tags only
- Keep section gaps 48–80px and card padding 24–32px
- Default Paper canvas with Fog for section contrast
- Use Graphite for body, Pewter for captions — never Steel for paragraphs
- Left-align body text; center only section titles in CTA/trust bands
- Disable Inter calt/liga for engineered neutrality
- Use Syne **only** for hero display headline

### Don't
- Don't introduce a second accent color (no blue, green, purple)
- Don't use drop shadows on cards — Paper/Fog contrast + Mist borders only
- Don't use Syne for sub-headings or body — Inter only below hero
- Don't use Ember for inline paragraph links — Ink + underline
- Don't use Carbon bg inside page body — top bar and footer only
- Don't mix border-radius (no 8px or 10px compromises)
- Don't add gradient backgrounds — Brex/Webbigan is flat color system
- Don't use playful/bouncy animations — precision instrument feel

---

## 12. Responsive Breakpoints

| Breakpoint | Width | Notes |
|------------|-------|-------|
| sm | 640px | 2-col grids begin |
| md | 768px | Nav links visible, hero side-by-side begins |
| lg | 1024px | Full desktop layout, 3-col pricing |
| xl | 1280px | max-w 1200px container centered |

**Mobile-first:** All layouts stack by default, enhance at md/lg.

---

## 13. Implementation — CSS Custom Properties

```css
:root {
  /* Colors */
  --color-ember: #ff5900;
  --color-abyss: #000710;
  --color-carbon: #15191e;
  --color-ink: #000000;
  --color-paper: #ffffff;
  --color-fog: #f3f3f7;
  --color-mist: #b9bbc6;
  --color-steel: #8b8d98;
  --color-pewter: #6f737b;
  --color-graphite: #60646c;

  /* Typography — Families */
  --font-inter: 'Inter', ui-sans-serif, system-ui, sans-serif;
  --font-display: 'Syne', ui-sans-serif, system-ui, sans-serif;

  /* Typography — Scale */
  --text-caption: 12px;
  --text-body-sm: 14px;
  --text-body: 16px;
  --text-subheading: 20px;
  --text-heading-sm: 24px;
  --text-heading: 36px;
  --text-heading-lg: 48px;
  --text-display: 72px;

  /* Typography — Weights */
  --font-weight-regular: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;

  /* Spacing */
  --spacing-8: 8px;
  --spacing-16: 16px;
  --spacing-24: 24px;
  --spacing-32: 32px;
  --spacing-48: 48px;
  --spacing-72: 72px;
  --spacing-80: 80px;
  --spacing-160: 160px;

  /* Layout */
  --page-max-width: 1200px;
  --content-max-width: 640px;

  /* Border Radius */
  --radius-tags: 6px;
  --radius-cards: 12px;
  --radius-buttons: 12px;

  /* Surfaces */
  --surface-paper: #ffffff;
  --surface-fog: #f3f3f7;
  --surface-carbon: #15191e;
  --surface-abyss: #000710;
}
```

---

## 14. Implementation — Tailwind v4 `@theme`

```css
@import "tailwindcss";

@theme {
  /* Colors */
  --color-ember: #ff5900;
  --color-abyss: #000710;
  --color-carbon: #15191e;
  --color-ink: #000000;
  --color-paper: #ffffff;
  --color-fog: #f3f3f7;
  --color-mist: #b9bbc6;
  --color-steel: #8b8d98;
  --color-pewter: #6f737b;
  --color-graphite: #60646c;

  /* Fonts */
  --font-sans: var(--font-inter);
  --font-display: var(--font-display);

  /* Radius */
  --radius-sm: 6px;
  --radius-lg: 12px;

  /* Max width */
  --container-page: 1200px;
  --container-prose: 640px;
}
```

### Font Loading (`app/layout.tsx`)

```typescript
import { Inter, Syne } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
  display: "swap",
});
```

---

## 15. Component → Tailwind Quick Reference

| Component | Key Classes |
|-----------|-------------|
| Ember CTA | `bg-ember text-paper font-semibold rounded-lg px-4 py-2 text-sm` |
| Ghost link | `text-ink font-medium text-sm hover:underline` |
| Section (Paper) | `bg-paper py-20 lg:py-24` |
| Section (Fog) | `bg-fog py-20 lg:py-24` |
| Card | `bg-paper rounded-lg p-8 border border-mist` |
| Card (popular) | `bg-paper rounded-lg p-8 border-2 border-ember` |
| Section H2 | `text-heading font-semibold text-ink tracking-tight` |
| Body text | `text-body text-graphite leading-relaxed` |
| Caption | `text-caption text-pewter` |
| Container | `max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8` |

---

## 16. Section → Component Map

| Section | Background | Key Components |
|---------|------------|----------------|
| Promo bar | Carbon | Inline promo text |
| Navbar | Paper | Logo, nav links, Ember CTA |
| Hero | Paper | Syne headline, Ember CTA, ghost link, mockup frame |
| About | Paper | Split layout, stat cards |
| Why Webbigan | Fog | 6× benefit cards |
| Services + Pricing | Paper | Tab switcher, pricing cards, FAQ accordion |
| How It Works | Fog | 4-step timeline |
| Project Showcase | Paper | 4× project cards, filter tabs |
| Final CTA | Fog | Centered headline, Ember CTA lg |
| Footer | Abyss | Multi-column links, copyright |

---

## 17. Similar References

| Brand | Shared DNA with Webbigan |
|-------|--------------------------|
| [Brex](https://www.brex.com/) | Primary reference — white concrete, single ember, Inter compression |
| [Stripe](https://stripe.com/) | Monochrome fintech, single accent, 12px radii |
| [Linear](https://linear.app/) | Negative tracking, flat cards, no shadows |
| [Ramp](https://ramp.com/) | Finance precision instrument aesthetic |

---

## Appendix: Agent Prompt Guide

**Quick color reference**
- background: `#ffffff` (Paper)
- section alt: `#f3f3f7` (Fog)
- text primary: `#000000` (Ink)
- text body: `#60646c` (Graphite)
- border: `#b9bbc6` (Mist)
- primary action: `#ff5900` (Ember) — buttons only

**Example prompts for Webbigan sections**

1. *Hero:* Paper bg, max-w 1200px. Syne 72px Ink headline -0.03em. Inter 20px Graphite subtext. Ember filled WhatsApp button 12px radius. Ghost "Lihat Portfolio" link. Right: browser mockup 12px radius 1px Mist border with project screenshot.

2. *Pricing card:* Paper bg, 12px radius, 1px Mist border. Popular variant: 2px Ember border, no shadow. Inter 36px Ink price. Check list with Ember Lucide icons. Ember filled CTA on popular, outlined on others.

3. *Project card:* Paper, 12px radius, 1px Mist border, 16:10 screenshot top. Inter 20px Ink title. 6px Fog badge for type tag. Ghost link with Ember arrow.

4. *Footer:* Abyss full-bleed, 64px py. Webbigan wordmark Paper. Three link columns, headers weight 600 Paper, links Mist hover Paper.

5. *Why card:* Paper on Fog section. 12px radius, 32px padding, no border. Lucide Ember icon 24px. Inter 20px 600 Ink heading. Inter 14px Graphite body.
