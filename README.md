# HUURBAKEN Website

Bilingual (English / Dutch) web application for **HUURBAKEN**, a German direct residential property acquisition brand.

## Tech Stack

- **Framework:** React 19 + Vite + TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + CSS custom properties
- **Routing:** React Router (`react-router-dom`) with Vercel SPA rewrites (`vercel.json`)
- **Localization:** `i18next` + `react-i18next`
- **Forms & Validation:** `react-hook-form` + `zod` + `@hookform/resolvers` (submitted to Formspree)
- **Motion & Icons:** `motion` + `lucide-react`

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
