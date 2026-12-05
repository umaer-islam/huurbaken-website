# HUURBAKEN — Direct Residential Property Acquisition

**Live Production URL:** https://huurbaken-website.vercel.app/
**Git Repository:** https://github.com/umaer-islam/huurbaken-website

Bilingual (**English & Dutch**) web application for **HUURBAKEN**, a fictional German company that acquires rented homes, multi-family buildings, and residential portfolios directly from their owners.

Built around one primary business objective: **making it calm, credible, and effortless for property owners to leave their details so Huurbaken can contact them.**

---

## Brand Identity

### Logo & Favicon Assets

All original Huurbaken SVG logo variants and the favicon are included in [`brand/`](./brand) and also available in the shared **Design & Brand Assets Drive Folder**: https://drive.google.com/drive/folders/1DPdRdVJEmEIF6Jo5Vlts41tcaUCteybS?usp=sharing

| Asset | File | Usage |
| --- | --- | --- |
| Primary Horizontal Wordmark (Light UI) | [`brand/huurbaken-logo-nav.svg`](./brand/huurbaken-logo-nav.svg) | Navigation bar & light surfaces |
| Stacked Wordmark (Dark UI) | [`brand/huurbaken-logo-footer.svg`](./brand/huurbaken-logo-footer.svg) | Deep Forest footer & dark surfaces |
| Architectural House & Horizon Mark | [`brand/huurbaken-icon.svg`](./brand/huurbaken-icon.svg) | Hero badge, `SiteIntro` curtain, & `<CircularText />` seal |
| Favicon | [`brand/favicon.png`](./brand/favicon.png) (`public/favicon.png`) | Browser tab & bookmark icon |

### Color Palette

Selected to evoke architectural permanence, private banking discretion, and calm clarity for European residential property owners:

| Token | Hex | Role |
| --- | --- | --- |
| **Deep Forest** | `#173B32` | Primary brand color, headings, CTAs, dark sections, and footer ground |
| **Warm Ivory** | `#F4F0E7` | Primary editorial canvas background |
| **Warm Ivory Muted** | `#EAE4D7` | Subtle surface separation, form wells, and image placeholders |
| **Muted Gold** | `#C7A77A` | Architectural accent, eyebrow hairlines, step numbers, and active highlights |
| **Muted Gold Dark** | `#9B7B4E` | High-contrast gold for small uppercase labels on light surfaces |
| **Pure White** | `#FFFFFF` | Elevated cards, form surfaces, and floating navigation bar |
| **Charcoal** | `#252B27` | Primary body text |
| **Charcoal Muted** | `#525B55` | Secondary descriptions, captions, and inactive controls |

### Typography

- **Display / Headings:** **`DM Serif Display`** (Google Fonts) — classic European editorial authority and warmth for headlines and section anchors.
- **Body / UI:** **`Inter`** (Google Fonts) — crisp geometric legibility for forms, comparison tables, navigation, and bilingual EN/NL copy.

---

## Product & Conversion Architecture

- **Conversion-First Homepage (`/`, `/nl`):**
  - Centered editorial Hero with immediate calls to action, trust signals, and German architectural photography.
  - **Direct Sale vs. Traditional Open-Market Comparison** addressing key landlord objections (listing privacy, tenant disruption, *Kauf bricht nicht Miete*, single counterparty, and German *Notar* transfer clarity).
  - **German Acquisition Profile & Interactive Regional Focus** — clicking any German region (e.g., North Rhine-Westphalia, Lower Saxony, Berlin, Hamburg, Rhine-Main, Bavaria) pre-fills and smoothly scrolls to the embedded **Quick Assessment Form** right on the homepage.
  - **Zero-Friction Embedded Lead Form** directly on the Homepage so owners can submit their contact and property details without leaving the landing page.
- **Dedicated Property Assessment Page (`/contact`, `/nl/contact`):**
  - Segmented **Quick Callback** vs. **Full Property Details** switcher to capture both hesitant and ready-to-share owners.
  - Sticky **"What to expect"** card + **3-step post-submission timeline** and privacy assurance.
  - Custom styled, keyboard-accessible form controls (`CustomSelect`, `CustomCheckbox`), strict `react-hook-form` + `zod` validation, honeypot spam guard, Formspree delivery, and a post-submission reference summary.
- **Trust & Objection Handling (`/how-it-works`, `/about`, `/faq`, `/privacy`):**
  - Four-stage acquisition timeline with GSAP ScrollTrigger progression.
  - Problem-solution About page explaining how Huurbaken handles tenanted properties, heirs, private landlords, and cross-border Dutch/international owners of German housing.
  - Interactive FAQ with live keyword search and topic category filters (*Process & Scope*, *Tenants & Law*, *Discretion & Data*).
- **True Bilingual Experience (`EN` / `NL`):**
  - 12 localized URLs (e.g. `/how-it-works` ↔ `/nl/hoe-het-werkt`, `/about` ↔ `/nl/over-ons`, `/faq` ↔ `/nl/veelgestelde-vragen`).
  - Smooth GPU-only language transition preserving scroll position on same-page language switches, plus `localStorage` persistence and dynamic `<html lang>` + localized SEO meta tags.

---

## Tech Stack & Engineering Highlights

- **Framework:** React 19.3 + Vite 8 + TypeScript 7 (`strict`, `noUncheckedIndexedAccess`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + semantic design tokens (`#173B32` Deep Forest, `#F4F0E7` Warm Ivory, `#C7A77A` Muted Gold) + `DM Serif Display` & `Inter`
- **Routing & Transitions:** React Router v7 + Animate UI `PageTransition` built on native React 19.3 View Transitions (`motion/react-animate-view`) with directional `nav-forward` / `nav-back` animations
- **Motion & Atmospheric UI:** Motion (`motion/react`), GSAP (`ScrollTrigger`), Lenis smooth scroll, React Bits `GradualBlur` (with bottom-of-page auto-hide), animated SVG horizon brand intro (`SiteIntro`), and generative canvas hills footer (`MeadowRiseFooter`) — all respecting `prefers-reduced-motion`
- **Forms & Validation:** `react-hook-form` + `zod` + `@hookform/resolvers` + Formspree (`VITE_FORMSPREE_ENDPOINT`)
- **Performance & Media:** Responsive `768w` and `1280w` AVIF + WebP `<picture>` assets, manual vendor chunk splitting, and Vercel SPA routing (`vercel.json`)

---

## Localized Routes

| Page | English (`/`) | Dutch (`/nl`) |
| --- | --- | --- |
| Home | `/` | `/nl` |
| How It Works | `/how-it-works` | `/nl/hoe-het-werkt` |
| About | `/about` | `/nl/over-ons` |
| FAQ | `/faq` | `/nl/veelgestelde-vragen` |
| Contact / Assessment | `/contact` | `/nl/contact` |
| Privacy Policy | `/privacy` | `/nl/privacy` |

---

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Copy `.env.example` to `.env` and set your Formspree endpoint:

   ```bash
   VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your_form_id
   ```

3. **Run local dev server**

   ```bash
   npm run dev
   ```

4. **Typecheck and build for production**

   ```bash
   npm run typecheck
   npm run build
   ```

---

## Deployment (Vercel)

1. Import the Git repository into Vercel with Framework Preset **Vite** (`npm run build`, output directory `dist`).
2. Add `VITE_FORMSPREE_ENDPOINT` under **Project Settings → Environment Variables**.
3. Direct refreshes on localized routes are handled by `vercel.json` (`/(.*) -> /index.html`).

---

## Transparency & Legal Notice

- Huurbaken is a fictional German property acquisition brand created for a hiring challenge.
- Statutory German **Impressum** details (company registration number, legal representative, physical office address, VAT ID) are intentionally omitted rather than fabricated.
- The Privacy Policy (`/privacy` and `/nl/privacy`) documents Formspree's role in forwarding submitted inquiry payloads.
