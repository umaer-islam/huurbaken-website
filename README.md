# HUURBAKEN Website

Bilingual (English / Dutch) web application for **HUURBAKEN**, a fictional German direct residential property acquisition brand built for a technical challenge.

## Tech Stack

- **Framework:** React 19 + Vite + TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + CSS custom properties
- **Routing:** React Router (`react-router-dom`) with lazy-loaded route chunks and Vercel SPA rewrites (`vercel.json`)
- **Localization:** `i18next` + `react-i18next`
- **Forms & Validation:** `react-hook-form` + `zod` + `@hookform/resolvers` (submitted via `fetch` to Formspree)
- **Motion & Smooth Scroll:** `motion` + `gsap` (ScrollTrigger) + `lenis` + `lucide-react`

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

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Typecheck and build for production**

   ```bash
   npm run typecheck
   npm run build
   ```

## Localized Routes

| Page         | English (`/`)    | Dutch (`/nl`)              |
| ------------ | ---------------- | -------------------------- |
| Home         | `/`              | `/nl`                      |
| How It Works | `/how-it-works`  | `/nl/hoe-het-werkt`        |
| About        | `/about`         | `/nl/over-ons`             |
| FAQ          | `/faq`           | `/nl/veelgestelde-vragen`  |
| Contact      | `/contact`       | `/nl/contact`              |
| Privacy      | `/privacy`       | `/nl/privacy`              |

## Deployment (Vercel)

1. Import `https://github.com/umaer-islam/huurbaken-website` into Vercel and deploy from the **`main`** branch.
2. Set the Framework Preset to **Vite** (`npm run build`, output directory `dist`).
3. Add the environment variable `VITE_FORMSPREE_ENDPOINT` in **Project Settings → Environment Variables** for Production and Preview.
4. Direct page refreshes and localized routes are handled by `vercel.json` (`/(.*) -> /index.html`).
5. After deploying, test all 12 routes over HTTPS, submit a real test inquiry on `/contact`, and confirm email notification delivery in the Formspree target inbox.

## Legal & Content Limitations

- Huurbaken is a fictional brand created for a technical challenge. Statutory German **Impressum** details (company registration number, legal representative, physical address, VAT ID) are intentionally omitted rather than fabricated.
- Before any real commercial operation in Germany, a legally compliant Impressum and GDPR/DSGVO-reviewed privacy notice must be added.
- The Privacy Policy (`/privacy` and `/nl/privacy`) documents Formspree's role in forwarding submitted inquiry payloads.
